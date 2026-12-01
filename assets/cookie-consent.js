(() => {
  "use strict";

  const preferenceCookie = "atlas_cookie_preference";
  const sixMonths = 180 * 24 * 60 * 60;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";

  function getCookieNames() {
    return document.cookie.split(";").map(cookie => cookie.trim().split("=")[0]);
  }

  function readPreference() {
    const prefix = `${preferenceCookie}=`;
    const value = document.cookie.split(";").map(cookie => cookie.trim())
      .find(cookie => cookie.startsWith(prefix))?.slice(prefix.length);
    return value === "analytics" || value === "essential" ? value : null;
  }

  function clearAnalyticsCookies() {
    for (const name of getCookieNames().filter(name => /^_ga(?:_|$)/.test(name))) {
      const expired = `${name}=; Max-Age=0; Path=/; SameSite=Lax${secure}`;
      document.cookie = expired;
      if (window.location.hostname === "atlas-tracking.co.uk") {
        document.cookie = `${expired}; Domain=atlas-tracking.co.uk`;
      }
    }
  }

  const denied = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  };

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", denied);

  let preference = readPreference();
  let managerLoaded = false;

  function enableAnalytics() {
    if (managerLoaded) return;
    managerLoaded = true;
    window.gtag("consent", "update", { ...denied, analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-P5535KF6";
    document.head.append(script);
  }

  if (preference === "analytics") enableAnalytics();
  else if (preference === "essential") clearAnalyticsCookies();

  const banner = document.createElement("section");
  banner.id = "atlas-cookie-banner";
  banner.className = "atlas-cookie-banner";
  banner.setAttribute("aria-labelledby", "atlas-cookie-heading");
  banner.hidden = preference !== null;
  banner.innerHTML = `
    <h2 id="atlas-cookie-heading" tabindex="-1">Cookie choices</h2>
    <p>We store your cookie choice and use Cloudflare Turnstile to protect the contact form from spam. With your permission, Google Analytics helps us understand how people use the site.</p>
    <p class="atlas-cookie-current" hidden></p>
    <div class="atlas-cookie-actions">
      <button type="button" data-choice="essential">Use essential only</button>
      <button type="button" data-choice="analytics">Accept analytics</button>
    </div>
    <p class="atlas-cookie-links">
      <a href="https://t2k.group/legal/privacy.html">Privacy policy</a>
      <a href="https://t2k.group/legal/terms.html">Terms of service</a>
    </p>`;

  const settings = document.createElement("button");
  settings.type = "button";
  settings.className = "atlas-cookie-settings";
  settings.textContent = "Cookie settings";
  settings.setAttribute("aria-controls", banner.id);
  settings.setAttribute("aria-expanded", String(!banner.hidden));

  const footer = document.querySelector("footer");
  const settingsContainer = footer?.querySelector(".wrap > div") || footer || document.body;
  settingsContainer.append(settings);
  document.body.append(banner);

  let openedFromSettings = false;

  function closeBanner() {
    banner.hidden = true;
    settings.setAttribute("aria-expanded", "false");
    if (openedFromSettings) settings.focus({ preventScroll: true });
    openedFromSettings = false;
  }

  settings.addEventListener("click", () => {
    openedFromSettings = true;
    const current = banner.querySelector(".atlas-cookie-current");
    current.hidden = preference === null;
    current.textContent = preference === "analytics" ? "Current choice: analytics accepted." : "Current choice: essential only.";
    banner.hidden = false;
    settings.setAttribute("aria-expanded", "true");
    banner.querySelector("h2").focus();
  });

  banner.addEventListener("keydown", event => {
    if (event.key === "Escape" && preference) closeBanner();
  });

  banner.querySelectorAll("[data-choice]").forEach(button => {
    button.addEventListener("click", () => {
      preference = button.dataset.choice;
      document.cookie = `${preferenceCookie}=${preference}; Max-Age=${sixMonths}; Path=/; SameSite=Lax${secure}`;
      closeBanner();

      if (preference === "analytics") {
        enableAnalytics();
        return;
      }

      clearAnalyticsCookies();
      if (managerLoaded) {
        window.gtag("consent", "update", denied);
        // Reload to discard the previously loaded container and its tags.
        window.location.reload();
      }
    });
  });
})();
