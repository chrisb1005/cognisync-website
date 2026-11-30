const storageKey = 'cognisync_attribution';
const campaignFields = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'msclkid',
];

let pageAttribution;

export function getAttribution() {
  if (pageAttribution) return { ...pageAttribution };

  const query = new URLSearchParams(window.location.search);
  const referrer = document.referrer;
  let landingPage = window.location.pathname;
  let blogQuery;

  // The static blog can pass its landing URL through the same-origin referrer.
  try {
    const referringPage = new URL(referrer);
    if (referringPage.origin === window.location.origin && referringPage.pathname.startsWith('/blog/')) {
      landingPage = referringPage.pathname;
      blogQuery = referringPage.searchParams;
    }
  } catch {
    // Direct visits can have an empty referrer.
  }

  let stored;
  try {
    stored = JSON.parse(window.sessionStorage.getItem(storageKey));
  } catch {
    // Storage may be blocked or contain invalid JSON.
  }

  pageAttribution = {
    referrer: typeof stored?.referrer === 'string' ? stored.referrer : referrer,
    landing_page: stored?.landing_page || landingPage,
  };
  for (const field of campaignFields) {
    pageAttribution[field] = stored?.[field] || query.get(field) || blogQuery?.get(field) || '';
  }

  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(pageAttribution));
  } catch {
    // Keep the landing data in memory for this page.
  }
  return { ...pageAttribution };
}
