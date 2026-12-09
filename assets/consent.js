/*
 * Google Analytics 4 with a cookie-consent banner (Consent Mode v2).
 *
 * Usage: <script src="assets/consent.js" data-ga-id="G-XXXXXXX" defer></script>
 * build.py fills data-ga-id from site.config.json. When it is empty (or still
 * an unreplaced placeholder) this script does nothing at all: no banner, no
 * request to Google.
 *
 * Analytics storage stays "denied" until the visitor taps "موافق". The choice
 * is remembered in localStorage; if storage is unavailable the banner simply
 * shows again on the next visit.
 */
(function () {
  var script = document.currentScript;
  var gaId = script && script.getAttribute('data-ga-id');
  if (!gaId || !/^G-[A-Z0-9]+$/.test(gaId)) return;

  var KEY = 'sawa_consent_v1';
  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* ignore */ }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var choice = readChoice();
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: choice === 'granted' ? 'granted' : 'denied'
  });
  gtag('js', new Date());
  gtag('config', gaId, { anonymize_ip: true });

  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
  document.head.appendChild(tag);

  if (choice === 'granted' || choice === 'denied') return;

  var css = document.createElement('style');
  css.textContent =
    '.sc-consent{position:fixed;inset-inline:16px;bottom:16px;z-index:100;max-width:560px;margin-inline:auto;' +
    'background:#1B1330;color:#F1ECFB;border:1px solid #33254D;border-radius:16px;padding:16px 18px;' +
    'box-shadow:0 14px 30px rgba(0,0,0,.35);font-family:Cairo,Tahoma,sans-serif;font-size:14px;line-height:1.7}' +
    '.sc-consent p{margin:0 0 12px}.sc-consent a{color:#C4B5FD}' +
    '.sc-consent-actions{display:flex;gap:10px;flex-wrap:wrap}' +
    '.sc-consent button{font:inherit;font-weight:700;border-radius:10px;padding:8px 18px;cursor:pointer;border:1px solid #6D28D9}' +
    '.sc-consent .sc-yes{background:#7C3AED;color:#fff}.sc-consent .sc-no{background:transparent;color:#F1ECFB;border-color:#4B3A6B}';
  document.head.appendChild(css);

  var box = document.createElement('div');
  box.className = 'sc-consent';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'الموافقة على ملفات تعريف الارتباط');
  box.innerHTML =
    '<p>بنستخدم Google Analytics عشان نعرف عدد زوار الموقع ونحسّنه. مش بنستخدمه في إعلانات، ' +
    'ومش بيوصل لأي بيانات جوه التطبيق. <a href="privacy.html#website">اعرف أكتر</a></p>' +
    '<div class="sc-consent-actions"><button type="button" class="sc-yes">موافق</button>' +
    '<button type="button" class="sc-no">لا، شكرًا</button></div>';

  function close(value) {
    saveChoice(value);
    if (value === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
    box.remove();
  }
  box.querySelector('.sc-yes').addEventListener('click', function () { close('granted'); });
  box.querySelector('.sc-no').addEventListener('click', function () { close('denied'); });

  function mount() { document.body.appendChild(box); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
