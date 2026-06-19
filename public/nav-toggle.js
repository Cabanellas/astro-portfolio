// nav-toggle.js — the mobile burger menu. Kept as a same-origin file (loaded
// with `defer`) so it satisfies the strict `script-src 'self'` CSP. Toggles the
// drawer open/closed, keeps the burger's aria-expanded in sync, and closes on
// Escape or when a nav link is followed.
(function () {
	var sidebar = document.getElementById('sidebar');
	if (!sidebar) return;
	var burger = sidebar.querySelector('.burger');
	if (!burger) return;

	function setOpen(open) {
		if (open) {
			sidebar.setAttribute('data-open', '');
		} else {
			sidebar.removeAttribute('data-open');
		}
		burger.setAttribute('aria-expanded', String(open));
		burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
	}

	burger.addEventListener('click', function () {
		setOpen(!sidebar.hasAttribute('data-open'));
	});

	// Close after choosing a destination.
	sidebar.querySelectorAll('.drawer a').forEach(function (a) {
		a.addEventListener('click', function () {
			setOpen(false);
		});
	});

	// Escape closes and returns focus to the burger.
	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && sidebar.hasAttribute('data-open')) {
			setOpen(false);
			burger.focus();
		}
	});
})();
