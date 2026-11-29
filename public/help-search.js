(function () {
	const form = document.getElementById('help-search-form');
	const input = document.getElementById('help-search-input');
	if (!(form instanceof HTMLFormElement) || !(input instanceof HTMLInputElement)) return;

	function openStarlightSearch(query) {
		const openBtn =
			document.querySelector('button[data-open-modal]') ||
			document.querySelector('button[aria-label="Search"]') ||
			document.querySelector('site-search button');

		if (openBtn instanceof HTMLElement) {
			openBtn.click();
		} else {
			window.dispatchEvent(
				new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }),
			);
		}

		if (!query) return;

		let tries = 0;
		const fill = () => {
			const modalInput = document.querySelector(
				'dialog[open] input, #starlight__search input, .pagefind-ui__search-input',
			);
			if (modalInput instanceof HTMLInputElement) {
				modalInput.focus();
				modalInput.value = query;
				modalInput.dispatchEvent(new Event('input', { bubbles: true }));
				modalInput.dispatchEvent(new Event('keyup', { bubbles: true }));
				return;
			}
			if (tries++ < 40) requestAnimationFrame(fill);
		};
		requestAnimationFrame(fill);
	}

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		openStarlightSearch(input.value.trim());
	});

	// Clicking the icon / empty area still opens search
	form.addEventListener('click', (event) => {
		if (event.target === input || event.target instanceof HTMLButtonElement) return;
		input.focus();
	});
})();
