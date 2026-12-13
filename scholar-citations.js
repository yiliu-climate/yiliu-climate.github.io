const scholarCitationsEndpoint = document.currentScript.dataset.endpoint;

if (scholarCitationsEndpoint) {
  fetch(scholarCitationsEndpoint, {
    cache: 'no-store',
    credentials: 'omit',
    signal: AbortSignal.timeout(12000),
  })
    .then(response => response.ok ? response.json() : null)
    .then(data => {
      if (!data?.counts) return;

      for (const badge of document.querySelectorAll('[data-scholar-id]')) {
        const count = data.counts[badge.dataset.scholarId];
        if (Number.isSafeInteger(count) && count >= 0) {
          badge.textContent = count.toLocaleString('en-US');
        }
      }
    })
    .catch(() => {
      // Leave the last verified numbers visible if the lookup fails.
    });
}
