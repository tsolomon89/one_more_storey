const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export class CsrfError extends Error {
  readonly status = 403;
  readonly code = "CSRF_ORIGIN_MISMATCH";

  constructor(message = "Cross-origin mutation request rejected") {
    super(message);
    this.name = "CsrfError";
  }
}

function normalizeOrigin(raw: string): string | null {
  try {
    return new URL(raw).origin.toLowerCase();
  } catch {
    return null;
  }
}

export function getAllowedOrigins(request: Request): Set<string> {
  const allowed = new Set<string>();

  const configured = (process.env.APP_ORIGIN ?? "").trim();
  if (configured) {
    for (const part of configured.split(",")) {
      const normalized = normalizeOrigin(part.trim());
      if (normalized) allowed.add(normalized);
    }
  }

  const reqOrigin = normalizeOrigin(request.url);
  if (reqOrigin) {
    allowed.add(reqOrigin);
  }

  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (host) {
    const cleanHost = host.split(",")[0]?.trim();
    if (cleanHost) {
      const protoHeader = request.headers.get("x-forwarded-proto");
      const proto = protoHeader
        ? protoHeader.split(",")[0]?.trim() || "https"
        : reqOrigin?.startsWith("https://")
          ? "https"
          : "http";
      const fromHost = normalizeOrigin(`${proto}://${cleanHost}`);
      if (fromHost) allowed.add(fromHost);
      // In local dev, allow both http and https for localhost / 127.0.0.1
      if (
        cleanHost.startsWith("localhost") ||
        cleanHost.startsWith("127.0.0.1")
      ) {
        const httpAlt = normalizeOrigin(`http://${cleanHost}`);
        if (httpAlt) allowed.add(httpAlt);
      }
    }
  }

  return allowed;
}

/**
 * Verifies same-origin for all state-changing HTTP requests (POST/PUT/PATCH/DELETE).
 * Checks Sec-Fetch-Site, Origin, and Referer headers against the request host & APP_ORIGIN.
 */
export function assertSameOrigin(request: Request): void {
  const method = request.method.toUpperCase();
  if (SAFE_METHODS.has(method)) {
    return;
  }

  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite === "cross-site") {
    throw new CsrfError("Cross-site mutation rejected by Sec-Fetch-Site");
  }

  const allowed = getAllowedOrigins(request);
  const originHeader = request.headers.get("origin");
  if (originHeader) {
    const normalized = normalizeOrigin(originHeader);
    if (!normalized || !allowed.has(normalized)) {
      throw new CsrfError(`Origin "${originHeader}" is not permitted`);
    }
    return;
  }

  const refererHeader = request.headers.get("referer");
  if (refererHeader) {
    const normalized = normalizeOrigin(refererHeader);
    if (!normalized || !allowed.has(normalized)) {
      throw new CsrfError("Referer origin is not permitted");
    }
    return;
  }

  // In production, browser mutations carrying cookies must include Origin or Referer
  if (
    process.env.NODE_ENV === "production" &&
    request.headers.get("cookie") &&
    process.env.OMS_ALLOW_PGLITE_IN_PROD !== "1"
  ) {
    throw new CsrfError("Missing Origin header on authenticated mutation");
  }
}
