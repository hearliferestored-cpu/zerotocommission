/* Zero to Commission: cookie notice + Google Analytics 4.
   Google Analytics loads ONLY after the visitor clicks Accept.
   Decline (or no choice) = nothing is loaded and no analytics cookies are set.
   The choice is kept in localStorage ("ztc-consent"); the Privacy Policy has a
   "Change your cookie choice" link that calls ztcCookieSettings(). */
(function () {
  var KEY = 'ztc-consent';
  var TAG_ID = 'GTM-NC4BTGQN'; // Google tag for GA4 stream G-M5B33WP9D3

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (window.__ztcGA) return;
    window.__ztcGA = true;
    window.gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + TAG_ID;
    document.head.appendChild(s);
  }

  function clearAnalyticsCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0) {
        ['', '; domain=.zerotocommission.com', '; domain=zerotocommission.com'].forEach(function (d) {
          document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function removeBanner() {
    var b = document.getElementById('ztc-consent');
    if (b) b.parentNode.removeChild(b);
  }

  function showBanner() {
    if (document.getElementById('ztc-consent')) return;
    var b = document.createElement('div');
    b.id = 'ztc-consent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Cookie choice');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:640px;margin:0 auto;' +
      'background:#161622;color:#F4F0E8;border:1px solid rgba(200,164,90,0.45);border-radius:8px;padding:16px 18px;' +
      'box-shadow:0 8px 30px rgba(0,0,0,0.45);font:15px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;';
    b.innerHTML =
      '<p style="margin:0 0 12px">We&#x27;d like to use Google Analytics cookies to count visits and see which pages help. ' +
      'No ads, and we never sell your data. <a href="/legal.html#privacy" style="color:#C8A45A">Privacy policy</a></p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
      '<button type="button" data-c="granted" style="cursor:pointer;background:#C8A45A;color:#080810;border:0;border-radius:4px;padding:9px 18px;font:inherit;font-weight:600">Accept</button>' +
      '<button type="button" data-c="denied" style="cursor:pointer;background:transparent;color:#F4F0E8;border:1px solid rgba(200,164,90,0.45);border-radius:4px;padding:9px 18px;font:inherit">Decline</button>' +
      '</div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-c');
      if (!v) return;
      setChoice(v);
      removeBanner();
      if (v === 'granted') {
        loadAnalytics();
      } else {
        clearAnalyticsCookies();
        if (window.__ztcGA) location.reload();
      }
    });
    document.body.appendChild(b);
  }

  window.ztcCookieSettings = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    showBanner();
    return false;
  };

  var choice = getChoice();
  if (choice === 'granted') {
    loadAnalytics();
  } else if (choice !== 'denied') {
    if (document.body) showBanner();
    else document.addEventListener('DOMContentLoaded', showBanner);
  }
})();
