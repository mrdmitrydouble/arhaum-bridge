(function () {
  "use strict";

  function showStatus(el, text) {
    if (!el) return;
    el.textContent = text;
    if (el._clearTimer) {
      clearTimeout(el._clearTimer);
    }
    el._clearTimer = setTimeout(function () {
      el.textContent = "";
    }, 3000);
  }

  function fallbackCopy(text, statusEl) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      showStatus(statusEl, ok ? "Скопировано" : "Выдели текст и скопируй вручную");
    } catch (e) {
      showStatus(statusEl, "Выдели текст и скопируй вручную");
    }
  }

  function copyText(text, statusEl) {
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        function () {
          showStatus(statusEl, "Скопировано");
        },
        function () {
          fallbackCopy(text, statusEl);
        }
      );
    } else {
      fallbackCopy(text, statusEl);
    }
  }

  function init() {
    var buttons = document.querySelectorAll("[data-copy-target]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function () {
        var targetId = this.getAttribute("data-copy-target");
        var statusId = this.getAttribute("data-copy-status");
        var targetEl = targetId ? document.getElementById(targetId) : null;
        var statusEl = statusId ? document.getElementById(statusId) : null;
        if (!targetEl) return;
        copyText((targetEl.textContent || "").trim(), statusEl);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
