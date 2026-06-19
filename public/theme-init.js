// theme-init.js — runs render-blocking in <head> BEFORE first paint so there is
// no flash of the wrong theme. Served from the same origin (public/), so it
// satisfies the site's strict `script-src 'self'` CSP without 'unsafe-inline'.
//
// Resolution order: a previously stored choice wins; otherwise follow the OS.
(function () {
	try {
		var stored = localStorage.getItem('theme');
		var theme =
			stored === 'light' || stored === 'dark'
				? stored
				: window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light';
		document.documentElement.setAttribute('data-theme', theme);
	} catch (e) {
		// localStorage/matchMedia unavailable — fall back to the CSS media query.
	}
})();
