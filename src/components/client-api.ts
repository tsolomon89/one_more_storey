'use client';

export type ApiErrorKind =
  | 'network'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'conflict'
  | 'stale_quote'
  | 'stale_revision'
  | 'validation'
  | 'rate_limited'
  | 'server';

export class ClientApiError extends Error {
  readonly status: number;
  readonly kind: ApiErrorKind;
  readonly code?: string;
  readonly details?: Record<string, unknown>;

  constructor(
    message: string,
    status: number,
    kind: ApiErrorKind,
    code?: string,
    details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ClientApiError';
    this.status = status;
    this.kind = kind;
    this.code = code;
    this.details = details;
  }
}

export function createOperationId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `op-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function classifyError(status: number, code?: string): ApiErrorKind {
  if (status === 0) return 'network';
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 429) return 'rate_limited';
  if (status === 409) {
    if (code === 'STALE_QUOTE' || code === 'QUOTE_CHANGED' || code === 'PRICE_CHANGED') {
      return 'stale_quote';
    }
    if (code === 'STALE_REVISION' || code === 'REVISION_CONFLICT') {
      return 'stale_revision';
    }
    return 'conflict';
  }
  if (status >= 400 && status < 500) return 'validation';
  return 'server';
}

export interface ApiFetchOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  operationId?: string;
  signal?: AbortSignal;
}

export async function apiFetch<T>(url: string, options: ApiFetchOptions = {}): Promise<T> {
  const { method = 'GET', body, operationId, signal } = options;
  const headers: Record<string, string> = {
    Accept: 'application/json',
  };

  let payload: string | undefined;
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    const enriched =
      operationId && typeof body === 'object' && body !== null && !Array.isArray(body)
        ? { operationId, ...(body as Record<string, unknown>) }
        : body;
    payload = JSON.stringify(enriched);
  }
  if (operationId) {
    headers['X-Operation-Id'] = operationId;
  }

  let res: Response;
  try {
    res = await fetch(url, {
      method,
      headers,
      body: payload,
      cache: 'no-store',
      credentials: 'same-origin',
      signal,
    });
  } catch (err) {
    const message =
      err instanceof Error && err.name === 'AbortError'
        ? 'The request timed out before finishing.'
        : 'Could not reach the server. Check your connection and try again.';
    throw new ClientApiError(message, 0, 'network');
  }

  const contentType = res.headers.get('content-type') ?? '';
  let data: unknown = null;
  if (contentType.includes('application/json')) {
    try {
      data = await res.json();
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const obj = typeof data === 'object' && data !== null ? (data as Record<string, unknown>) : {};
    const nestedErr =
      typeof obj.error === 'object' && obj.error !== null
        ? (obj.error as Record<string, unknown>)
        : null;
    const code =
      typeof nestedErr?.code === 'string'
        ? nestedErr.code
        : typeof obj.code === 'string'
          ? obj.code
          : undefined;
    const message =
      typeof nestedErr?.message === 'string'
        ? nestedErr.message
        : typeof obj.error === 'string'
          ? obj.error
          : typeof obj.message === 'string'
            ? obj.message
            : res.status === 401
              ? 'Please sign in to continue.'
              : res.status === 429
                ? 'Too many tries. Please wait a moment and try again.'
                : 'That could not be saved right now.';
    const details =
      typeof nestedErr?.details === 'object' && nestedErr.details !== null
        ? (nestedErr.details as Record<string, unknown>)
        : obj;
    throw new ClientApiError(message, res.status, classifyError(res.status, code), code, details);
  }

  return data as T;
}
