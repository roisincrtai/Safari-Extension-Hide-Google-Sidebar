// The sidebar is hidden by default; the popup's switch stores hideSidebar.
function apply(hideSidebar) {
  if (hideSidebar) {
    delete document.documentElement.dataset.googleSidebar;
  } else {
    document.documentElement.dataset.googleSidebar = "show";
  }
}

async function applySaved() {
  const { hideSidebar } = await browser.storage.local.get({ hideSidebar: true });
  apply(hideSidebar);
}

browser.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.hideSidebar) {
    apply(changes.hideSidebar.newValue ?? true);
  }
});

// Pages restored by the Back button may have missed a change.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) applySaved();
});

applySaved();
