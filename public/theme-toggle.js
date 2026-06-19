// theme-toggle.js — the light/dark toggle handler. Kept as a same-origin file
// (public/) and loaded with `defer` so it satisfies the strict `script-src
// 'self'` CSP (an Astro-bundled inline <script> would be blocked). The pre-paint
// /theme-init.js has already set data-theme; this only syncs the button + saves.
(function () {
	var root = document.documentElement;
	var btn = document.getElementById('theme-toggle');
	if (!btn) return;
	var icon = btn.querySelector('.theme-icon');
	var text = btn.querySelector('.theme-text');

	function render(theme) {
		var isDark = theme === 'dark';
		btn.setAttribute('aria-pressed', String(isDark));
		if (icon) icon.textContent = isDark ? '☾' : '☀';
		// Label names the theme you'd switch TO.
		if (text) text.textContent = isDark ? 'Light' : 'Dark';
	}

	render(root.getAttribute('data-theme') || 'light');

	btn.addEventListener('click', function () {
		var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
		root.setAttribute('data-theme', next);
		try {
			localStorage.setItem('theme', next);
		} catch (e) {
			/* storage blocked — the choice just won't persist */
		}
		render(next);
	});
})();
