export const ADMIN_COOKIE = "admin-session";
export const ADMIN_HINT_COOKIE = "nw-admin"; // UI hint only, grants no access
export const ADMIN_SESSION_SECONDS = 60 * 60 * 12;

const encoder = new TextEncoder();

function secret(): string {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 32) {
    throw new Error("ADMIN_SESSION_SECRET must be set (32+ characters)");
  }
  return value;
}

const hmacKey = (usage: KeyUsage[]) =>
  crypto.subtle.importKey(
    "raw",
    encoder.encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usage,
  );

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

function fromHex(hex: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[a-f0-9]+$/.test(hex) || hex.length % 2 !== 0) return null;
  const bytes = new Uint8Array(new ArrayBuffer(hex.length / 2));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

export async function createAdminSession(): Promise<string> {
  const expires = String(Date.now() + ADMIN_SESSION_SECONDS * 1000);
  const key = await hmacKey(["sign"]);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(expires),
  );
  return `${expires}.${toHex(signature)}`;
}

export async function verifyAdminSession(token?: string): Promise<boolean> {
  if (!token) return false;
  try {
    const [expires, signature] = token.split(".");
    if (!expires || !signature || Number(expires) < Date.now()) return false;
    const bytes = fromHex(signature);
    if (!bytes) return false;
    const key = await hmacKey(["verify"]);
    return await crypto.subtle.verify(
      "HMAC",
      key,
      bytes,
      encoder.encode(expires),
    );
  } catch {
    return false;
  }
}
