// Entrance animation: every `.reveal` container fades up once, the first time it comes into view.
// Containers that enter together (e.g. on first load, or when a section scrolls in) are staggered
// top-to-bottom, left-to-right. The hidden starting state only applies once `html.js` is set (an
// inline script in Layout.astro), so without JavaScript everything is simply visible.
// Containers inside a [data-reveal-group] (the apps carousel) all animate together as soon as one
// of them is seen, so cards that are off to the side never slide in blank.

const STAGGER_MS = 90;
const MAX_STAGGER_STEPS = 6;

export function initReveal(): void {
	const containers = [...document.querySelectorAll<HTMLElement>('.reveal')];

	const show = (el: HTMLElement, delay = 0) => {
		el.style.setProperty('--reveal-delay', `${delay}ms`);
		el.classList.add('is-revealed');
	};

	if (!('IntersectionObserver' in window)) {
		containers.forEach((el) => show(el));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			entries
				.filter((entry) => entry.isIntersecting)
				.sort(
					(a, b) =>
						a.boundingClientRect.top - b.boundingClientRect.top ||
						a.boundingClientRect.left - b.boundingClientRect.left,
				)
				.flatMap((entry) => {
					const group = entry.target.closest('[data-reveal-group]');
					return group ? [...group.querySelectorAll<HTMLElement>('.reveal')] : [entry.target as HTMLElement];
				})
				.filter((el, i, list) => list.indexOf(el) === i && !el.classList.contains('is-revealed'))
				.forEach((el, i) => {
					show(el, Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS);
					observer.unobserve(el);
				});
		},
		// Start a little before the container is fully on screen.
		{ rootMargin: '0px 0px -6% 0px' },
	);

	containers.forEach((el) => observer.observe(el));
}
