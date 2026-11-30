// "A dish was shared with you" page (/apps/kya-khaun/dish?id=…): points "Open in the app"
// at that dish. On Android it tries the app straight away and falls back to Google Play
// when the app isn't installed; iPhones need a tap (Safari shows an error for unknown apps).
(function () {
  var raw = new URLSearchParams(location.search).get('id') || '';
  if (!raw || raw.length > 120) return; // no dish: the plain store buttons still work
  var id = encodeURIComponent(raw);
  var link = document.getElementById('open-dish');
  var play = 'https://play.google.com/store/apps/details?id=app.kyakhaun';
  if (/Android/i.test(navigator.userAgent)) {
    link.href = 'intent://recipe/' + id + '#Intent;scheme=kyakhaun;package=app.kyakhaun;S.browser_fallback_url=' + encodeURIComponent(play) + ';end';
    location.href = link.href;
  } else {
    link.href = 'kyakhaun://recipe/' + id;
  }
})();
