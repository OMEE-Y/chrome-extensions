chrome.tabs.onUpdated.addListener(
  async (tabId, changeInfo, tab) => {
    if (!tab.url) return;

    const result =
      await chrome.storage.sync.get("sites");

    const blockedSites =
      result.sites || [];

    const shouldBlock =
      blockedSites.some(site =>
        tab.url.includes(site)
      );

    if (shouldBlock) {
      chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL(
          "blocked.html"
        )
      });
    }
  }
);