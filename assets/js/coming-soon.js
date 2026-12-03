// Store badges marked data-coming-soon open the "Coming soon" message,
// naming the store that was tapped.
(function () {
  var dialog = document.getElementById("coming-soon");
  if (!dialog || typeof dialog.showModal !== "function") return;
  var storeName = dialog.querySelector("[data-store-name]");

  document.querySelectorAll("[data-coming-soon]").forEach(function (badge) {
    badge.addEventListener("click", function () {
      if (storeName) storeName.textContent = badge.dataset.comingSoon;
      dialog.showModal();
      // Start on the message itself, so no button looks picked.
      dialog.focus();
    });
  });

  // A tap on the dimmed area around the message closes it.
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });
})();
