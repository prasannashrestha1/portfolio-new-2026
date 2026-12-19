// Shared scroll helpers: eased page scrolling that cooperates with scroll-snap.

const root = document.documentElement;
let frame: number | null = null;
let settle: (() => void) | null = null;

export const prefersReducedMotion = (): boolean =>
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Distance from the top of the document to an element. */
export const docTop = (el: Element): number => el.getBoundingClientRect().top + window.scrollY;

/** Whether an eased scroll started by smoothScrollTo is still running. */
export const isScrollAnimating = (): boolean => frame !== null;

const easeInOutCubic = (t: number): number =>
	t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function stopScrollAnimation(): void {
	if (frame === null) return;
	cancelAnimationFrame(frame);
	frame = null;
	root.style.scrollSnapType = '';
	settle?.();
	settle = null;
}

/**
 * Scroll the page to `target` px with an eased animation, pausing snap while it runs.
 * Resolves when the scroll finishes or is interrupted.
 */
export function smoothScrollTo(target: number): Promise<void> {
	stopScrollAnimation();
	const max = root.scrollHeight - window.innerHeight;
	const top = Math.max(0, Math.min(max, target));
	const start = window.scrollY;
	const distance = top - start;

	if (prefersReducedMotion() || Math.abs(distance) < 2) {
		window.scrollTo({ top, behavior: 'instant' });
		return Promise.resolve();
	}

	const duration = Math.min(1100, 550 + Math.abs(distance) * 0.08);
	const t0 = performance.now();
	root.style.scrollSnapType = 'none';

	return new Promise((resolve) => {
		settle = resolve;
		const tick = (now: number) => {
			const progress = Math.min(1, (now - t0) / duration);
			window.scrollTo({ top: start + distance * easeInOutCubic(progress), behavior: 'instant' });
			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			} else {
				frame = null;
				root.style.scrollSnapType = '';
				settle = null;
				resolve();
			}
		};
		frame = requestAnimationFrame(tick);
	});
}

/** Run `callback` at most once per frame while the page scrolls or resizes. */
export function onScrollFrame(callback: () => void): void {
	let queued = false;
	const run = () => {
		queued = false;
		callback();
	};
	const queue = () => {
		if (queued) return;
		queued = true;
		requestAnimationFrame(run);
	};
	window.addEventListener('scroll', queue, { passive: true });
	window.addEventListener('resize', queue);
	callback();
}
