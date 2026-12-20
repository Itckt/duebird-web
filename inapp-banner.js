(function () {
  "use strict";

  var STORAGE_KEY = "duebird_inapp_dismissed";
  var INAPP_RE = /Instagram|Barcelona|FBAN|FBAV|FB_IAB|MicroMessenger|\bLine\//i;

  var ua = (typeof navigator !== "undefined" && navigator.userAgent) ? navigator.userAgent : "";
  if (!INAPP_RE.test(ua)) return;

  try {
    if (window.sessionStorage && window.sessionStorage.getItem(STORAGE_KEY) === "1") {
      return;
    }
  } catch (_) {}

  function getMessage() {
    if (/iPhone|iPad|iPod/i.test(ua)) {
      return "你而家用緊 App 內置瀏覽器，功課資料轉返 Safari 可能會唔見。請按右上角「⋯」揀「在瀏覽器中開啟」（Safari），仲可以加到主畫面當 App 用！";
    }
    if (/Android/i.test(ua)) {
      return "你而家用緊 App 內置瀏覽器，功課資料轉返 Chrome 可能會唔見。請按右上角「⋮」揀「在外部瀏覽器開啟」（Chrome），仲可以加到主畫面當 App 用！";
    }
    return "建議用 Safari 或 Chrome 開啟 Duebird，功課資料先會安全保存喺你部機，亦可加到主畫面當 App 用。";
  }

  function mountBanner() {
    if (!document.body || document.getElementById("inapp-banner")) return;

    var banner = document.createElement("div");
    banner.id = "inapp-banner";
    banner.className = "inapp-banner";
    banner.setAttribute("role", "alert");

    var inner = document.createElement("div");
    inner.className = "inapp-banner__inner";

    var text = document.createElement("p");
    text.className = "inapp-banner__text";
    text.textContent = getMessage();

    var actions = document.createElement("div");
    actions.className = "inapp-banner__actions";

    var copyBtn = document.createElement("button");
    copyBtn.type = "button";
    copyBtn.className = "inapp-banner__btn inapp-banner__btn--primary";
    copyBtn.textContent = "複製網址";

    var fallbackUrl = null;
    copyBtn.addEventListener("click", function () {
      var hash = window.location.hash;
      var cleanUrl = window.location.origin + window.location.pathname + (/^#share=[a-zA-Z0-9_-]{1,1780}$/.test(hash) ? hash : "");
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(cleanUrl).then(function () {
          copyBtn.textContent = "已複製！";
          window.setTimeout(function () {
            copyBtn.textContent = "複製網址";
          }, 2200);
        }).catch(function () {
          showFallbackUrl(cleanUrl);
        });
      } else {
        showFallbackUrl(cleanUrl);
      }
    });

    function showFallbackUrl(url) {
      if (!fallbackUrl) {
        fallbackUrl = document.createElement("span");
        fallbackUrl.className = "inapp-banner__url";
        fallbackUrl.textContent = url;
        inner.appendChild(fallbackUrl);
      }
      copyBtn.textContent = "請手動複製";
    }

    var dismissBtn = document.createElement("button");
    dismissBtn.type = "button";
    dismissBtn.className = "inapp-banner__btn";
    dismissBtn.textContent = "知道了";
    dismissBtn.addEventListener("click", function () {
      try {
        if (window.sessionStorage) {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        }
      } catch (_) {}
      if (banner.parentNode) {
        banner.parentNode.removeChild(banner);
      }
    });

    actions.appendChild(copyBtn);
    actions.appendChild(dismissBtn);
    inner.appendChild(text);
    inner.appendChild(actions);
    banner.appendChild(inner);

    document.body.insertBefore(banner, document.body.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBanner);
  } else {
    mountBanner();
  }
})();
