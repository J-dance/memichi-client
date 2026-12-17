// The web build is the same in every environment, so the API address is picked
// at runtime from the hostname the page was loaded from. Staging and production
// entries get added when those environments exist.
const apiUrls: Partial<Record<string, string>> = {
  localhost: 'http://localhost:8787',
  '127.0.0.1': 'http://127.0.0.1:8787',
};

export function getApiUrl(): string {
  const url = apiUrls[window.location.hostname];
  if (!url) {
    throw new Error(
      `No API address configured for ${window.location.hostname}`,
    );
  }
  return url;
}
