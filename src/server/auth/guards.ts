import { NextResponse } from "next/server";
import { getDb, type AppDatabase } from "@/db";
import { assertSameOrigin, CsrfError } from "./csrf";
import {
  getCurrentAccount,
  getGuestGrantTokenFromRequest,
  validateGuestGrantToken,
  type AuthenticatedAccount,
  type ValidatedGuestGrant,
} from "./session";

export class AuthError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Record<string, unknown>
  ) {
    super(message);
    this.name = "AuthError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function isAuthError(err: unknown): err is AuthError {
  return err instanceof AuthError || err instanceof CsrfError;
}

export async function requireAuth(
  request?: Request,
  db: AppDatabase = getDb()
): Promise<AuthenticatedAccount> {
  const account = await getCurrentAccount(request, db);
  if (!account) {
    throw new AuthError(401, "UNAUTHENTICATED", "Please sign in first.");
  }
  return account;
}

export async function requireParent(
  request?: Request,
  db: AppDatabase = getDb()
): Promise<AuthenticatedAccount> {
  const account = await requireAuth(request, db);
  if (account.role !== "parent") {
    throw new AuthError(
      403,
      "PARENT_REQUIRED",
      "Only a parent account can perform this action."
    );
  }
  return account;
}

export async function requireReader(
  request?: Request,
  db: AppDatabase = getDb()
): Promise<AuthenticatedAccount> {
  const account = await requireAuth(request, db);
  if (account.role !== "reader") {
    throw new AuthError(
      403,
      "READER_REQUIRED",
      "This action is only available to a reader account."
    );
  }
  return account;
}

export async function requireGuestGrant(
  request?: Request,
  db: AppDatabase = getDb()
): Promise<{ visitor: AuthenticatedAccount; grant: ValidatedGuestGrant }> {
  const visitor = await requireAuth(request, db);
  const grantToken = await getGuestGrantTokenFromRequest(request);
  if (!grantToken) {
    throw new AuthError(
      401,
      "GUEST_GRANT_MISSING",
      "Your visit has ended. Enter the house key to visit again."
    );
  }
  const grant = await validateGuestGrantToken(grantToken, visitor.id, db);
  if (!grant) {
    throw new AuthError(
      403,
      "GUEST_GRANT_REVOKED",
      "This house visit is no longer active."
    );
  }
  return { visitor, grant };
}

export function requireFamilyScope(
  actor: AuthenticatedAccount,
  targetFamilyId: string
): void {
  if (actor.familyId !== targetFamilyId) {
    throw new AuthError(
      403,
      "FAMILY_SCOPE_DENIED",
      "You cannot access records outside your family."
    );
  }
}

export function requireReaderSelfOrParent(
  actor: AuthenticatedAccount,
  target: { id: string; familyId: string }
): void {
  requireFamilyScope(actor, target.familyId);
  if (actor.role === "parent") return;
  if (actor.id !== target.id) {
    throw new AuthError(
      403,
      "READER_SCOPE_DENIED",
      "You can only access your own house and books."
    );
  }
}

export function requireMutationGuards(request: Request): void {
  assertSameOrigin(request);
}

export function authErrorToResponse(err: unknown): NextResponse | null {
  if (err instanceof CsrfError) {
    return NextResponse.json(
      { error: { code: err.code, message: err.message } },
      {
        status: err.status,
        headers: { "Cache-Control": "no-store, private" },
      }
    );
  }
  if (err instanceof AuthError) {
    return NextResponse.json(
      {
        error: {
          code: err.code,
          message: err.message,
          ...(err.details ? { details: err.details } : {}),
        },
      },
      {
        status: err.status,
        headers: { "Cache-Control": "no-store, private" },
      }
    );
  }
  return null;
}
