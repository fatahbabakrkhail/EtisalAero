const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = new URL(configuredSiteUrl || "https://etisalaero.com");

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}
