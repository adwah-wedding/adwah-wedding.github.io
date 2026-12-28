// Loads the saved details first, then starts the invitation.
(async () => {
  const run = () => { const s = document.createElement('script'); s.src = 'app.js'; document.body.append(s); };
  const online = location.protocol.startsWith('http'), preview = new URLSearchParams(location.search).has('preview') && window.parent !== window;
  if (online && !preview) {
    try { // newest saved details, skipping the browser cache
      const s = await (await fetch('data.js?' + Date.now(), {cache: 'no-store'})).text();
      window.INVITE = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1));
    } catch (e) {} // data.js is already loaded as a fallback
  }
  run();
})();
