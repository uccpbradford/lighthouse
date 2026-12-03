// The theme button. Each press steps System -> Light -> Dark, as the
// app's button does. The choice is kept in this browser only
// (localStorage), and "System" clears it.
(function () {
  var order = ["system", "light", "dark"];
  var labels = { system: "System", light: "Light", dark: "Dark" };
  // The browser bar colors: the header background in each mode.
  var barColors = { light: "#ffffff", dark: "#121212" };

  var root = document.documentElement;
  var button = document.querySelector(".theme-toggle");
  if (!button) return;

  function saved() {
    try {
      var theme = localStorage.getItem("theme");
      return theme === "light" || theme === "dark" ? theme : "system";
    } catch (e) {
      return "system";
    }
  }

  function save(mode) {
    try {
      if (mode === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", mode);
    } catch (e) {}
  }

  function show(mode) {
    if (mode === "system") delete root.dataset.theme;
    else root.dataset.theme = mode;

    // Each theme-color tag is for light or dark. A picked mode uses its
    // own color in both; System gives each tag back its own color.
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      var own = (meta.getAttribute("media") || "").indexOf("dark") >= 0 ? "dark" : "light";
      meta.setAttribute("content", barColors[mode === "system" ? own : mode]);
    });

    var next = order[(order.indexOf(mode) + 1) % order.length];
    button.dataset.mode = mode;
    button.title = "Theme: " + labels[mode];
    button.setAttribute("aria-label", "Theme: " + labels[mode] + ". Switches to " + labels[next] + ".");
  }

  show(saved());
  button.hidden = false;

  button.addEventListener("click", function () {
    var mode = order[(order.indexOf(button.dataset.mode) + 1) % order.length];
    save(mode);
    show(mode);
  });
})();
