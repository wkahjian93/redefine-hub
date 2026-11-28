// Settings for the REDEFINE home page. Edit here only.
window.RL_CONFIG = {
  // Set after the REDEFINE Login Worker is deployed (no secrets here; this is a public address).
  loginApi: 'https://redefine-login.dwz-rooms-server.workers.dev',

  // Apps on the same GitHub Pages site can offer "Continue as …" from this page's sign-in (normal browser only).
  // crossSite: true would put the sign-in in the link for an app on another site. Only set it for an app that
  // actually reads it (none yet): otherwise the sign-in just sits in that page's address and browser history.
  apps: [
    { id: 'calendar',  name: 'REDEFINE Calendar',          desc: 'Team calendar, appointments and MAE counting',  url: 'https://wkahjian93.github.io/redefine-calendar/' },
    { id: 'meeting',   name: 'REDEFINE Meeting App',       desc: 'New agent 90 Days training and team meetings',  url: 'https://wkahjian93.github.io/90days-kick-start/' },
    { id: 'prospect',  name: 'REDEFINE Prospecting',       desc: 'Referrals, roadshow lists and bonus',           url: 'https://wkahjian93.github.io/redefine-referrals-tracker/' },
    { id: 'cfg',       name: 'Career Finding Guide (team)', desc: 'Candidate results for leaders',                url: 'https://wkahjian93.github.io/career-finding-guide/leader.html' },
    { id: 'forms',     name: 'REDEFINE Form Filler',       desc: 'Fill and sign agency forms',                    url: 'https://wkahjian93.github.io/redefine-form-filler/' },
    { id: 'onfield',   name: 'REDEFINE On Field',          desc: 'Meeting notes and policy summary PDFs',         url: 'https://wkahjian93.github.io/policy-summary-power-tools/' },
    { id: 'ask',       name: 'No Need Ask IO',             desc: 'ePartner questions and answers',                url: 'https://wkahjian93.github.io/no-need-ask-io/' },
    { id: 'calc',      name: 'REDEFINE Calculator',        desc: 'Fund projector, TVM and loan calculators',      url: 'https://wkahjian93.github.io/what-if-fund-projector/' },
    { id: 'crm',       name: 'Customer Relationship App',  desc: 'Birthdays, anniversaries and 定联 routine',     url: 'https://remembered.dwz-rooms-server.workers.dev/' }
  ]
};
