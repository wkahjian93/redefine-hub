// Shared sign-in helper for REDEFINE apps on the same GitHub Pages site (wkahjian93.github.io).
// Copy this file into an app and add <script src="rl-shared.js"></script> before the app script.
// It reads the sign-in the REDEFINE home page saved, and checks it with the login service.
//
// Usage:
//   RL.signedIn().then(function (agent) { if (!agent) { /* show "Sign in at the REDEFINE home page" */ } else { /* start app */ } });
//   RL.signOut();  // only when the agent taps the app's Sign out
(function () {
  var TOKEN = 'rl.token', AGENT = 'rl.agent';
  var LOGIN_API = 'https://redefine-login.dwz-rooms-server.workers.dev';   // same value as hub/config.js
  var HOME = 'https://wkahjian93.github.io/redefine-hub/';        // REDEFINE home page (one link for all agents)

  // Sign-in can also arrive in the link from another site: #rltoken=... (see the home page).
  function takeFromFragment() {
    var m = /[#&]rltoken=([^&]+)/.exec(location.hash || '');
    if (!m) return;
    try { localStorage.setItem(TOKEN, decodeURIComponent(m[1])); } catch (e) {}
    history.replaceState(null, '', location.pathname + location.search);
  }

  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }

  var RL = {
    homeUrl: HOME,
    token: function () { return read(TOKEN); },
    // Resolves with {id, name} when signed in, or null when the agent must sign in at the home page.
    // Only a clear "signed_out" answer clears the stored sign-in; a network problem keeps it, so
    // an agent with a weak signal is not logged out.
    signedIn: function () {
      takeFromFragment();
      var token = read(TOKEN);
      if (!token) return Promise.resolve(null);
      return fetch(LOGIN_API + '/api/check', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token },
        body: '{}'
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.ok) { store(AGENT, j.agent.name); return j.agent; }
        store(TOKEN, null); store(AGENT, null);
        return null;
      }).catch(function () {
        var name = read(AGENT);
        return name ? { id: null, name: name, offline: true } : null;
      });
    },
    signOut: function () {
      var token = read(TOKEN);
      store(TOKEN, null); store(AGENT, null);
      if (token) {
        fetch(LOGIN_API + '/api/logout', {
          method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + token }, body: '{}'
        }).catch(function () {});
      }
    }
  };
  window.RL = RL;
})();
