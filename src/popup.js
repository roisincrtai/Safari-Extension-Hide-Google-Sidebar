const toggle = document.getElementById("hide-sidebar");

toggle.addEventListener("change", () => {
  browser.storage.local.set({ hideSidebar: toggle.checked });
});

browser.storage.local.get({ hideSidebar: true }).then(({ hideSidebar }) => {
  toggle.checked = hideSidebar;
  toggle.disabled = false;
});
