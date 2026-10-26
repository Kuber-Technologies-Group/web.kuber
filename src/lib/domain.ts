
const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

/**
 * "Acme", "acme.co.zw" and
 * "https://www.acme.co.zw/about" all become "acme.co.zw".
 *
 * Returns null when the result is not a valid .co.zw domain.
 */
export function normalizeName(input: string): string | null {
  let v = input.trim().toLowerCase();

  v = v.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];

  if (v.endsWith(".co.zw")) {
    v = v.slice(0, -".co.zw".length);
  }

  // Reject invalid labels and reserved xn-- prefixes.
  if (!LABEL.test(v) || v.slice(2, 4) === "--") {
    return null;
  }

  return `${v}.co.zw`;
}