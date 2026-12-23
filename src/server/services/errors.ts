import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { AuthError, CsrfError } from '@/server/auth';

export class ServiceError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: Record<string, unknown>;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ServiceError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const PRIVATE_NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, private, max-age=0',
  Pragma: 'no-cache',
} as const;

export function jsonOk<T>(data: T, status = 200): NextResponse {
  return NextResponse.json(data, {
    status,
    headers: PRIVATE_NO_STORE_HEADERS,
  });
}

export function jsonError(
  status: number,
  code: string,
  message: string,
  details?: Record<string, unknown>,
): NextResponse {
  return NextResponse.json(
    {
      error: message,
      message,
      code,
      ...(details ?? {}),
    },
    {
      status,
      headers: PRIVATE_NO_STORE_HEADERS,
    },
  );
}

/**
 * Converts service, auth, CSRF, and validation errors into consistent private no-store JSON responses
 * compatible with ClientApiError (top-level error, message, code, and structured details).
 */
export function handleApiError(err: unknown): NextResponse {
  if (err instanceof ServiceError) {
    return jsonError(err.status, err.code, err.message, err.details);
  }
  if (err instanceof CsrfError) {
    return jsonError(err.status, err.code, err.message);
  }
  if (err instanceof AuthError) {
    return jsonError(err.status, err.code, err.message, err.details);
  }
  if (err instanceof ZodError) {
    const first = err.issues[0];
    const message = first
      ? `${first.path.length ? `${first.path.join('.')}: ` : ''}${first.message}`
      : 'Please check the details entered.';
    return jsonError(400, 'VALIDATION_ERROR', message, {
      issues: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
    });
  }

  console.error('[API Error]', err instanceof Error ? err.message : 'Unexpected server error');
  return jsonError(500, 'INTERNAL_ERROR', 'Something went wrong. Please try again.');
}

/**
 * Safely parses JSON request body, throwing a clean 400 ServiceError on malformed JSON.
 */
export async function parseJsonBody(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new ServiceError(400, 'INVALID_JSON', 'Request body must be valid JSON.');
  }
}

export function extractOperationId(request: Request, body?: unknown): string | undefined {
  const fromHeader = request.headers.get('x-operation-id')?.trim();
  if (fromHeader) return fromHeader;
  if (
    body &&
    typeof body === 'object' &&
    !Array.isArray(body) &&
    typeof (body as Record<string, unknown>).operationId === 'string'
  ) {
    const val = ((body as Record<string, unknown>).operationId as string).trim();
    if (val) return val;
  }
  return undefined;
}
