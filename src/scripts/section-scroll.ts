// One section per scroll gesture.
//
// On mouse / trackpad devices, each wheel gesture (or arrow / Page / Space key) moves the page to
// the next or previous snap point with an eased animation. Snap points are the elements the CSS
// already marks with `snap-start` / `snap-end` (including the four Experience steps), so the stops
// follow the layout automatically. A section taller than the screen is paged through one screen
// at a time, so nothing gets skipped. Inside a section, elements marked data-scroll-stop="end"
// (the skill rows) add a stop that brings their bottom edge on screen, so a long list is
// revealed a row at a time before the page moves on.
//
// Touch screens keep native scrolling with the CSS snap points.

import { docTop, isScrollAnimating, smoothScrollTo } from './scroll';

const root = document.documentElement;
const TOLERANCE = 4; // px: positions this close count as "at" a stop
const MIN_DELTA = 24; // px of wheel travel before a gesture moves the page
const QUIET_MS = 180; // a pause this long between wheel events starts a new gesture
// A section overflowing the screen by less than this (about its bottom padding) is treated as
// fitting: it gets no extra stop, so a gesture never moves the page just a few pixels.
const OVERFLOW_SLACK = 48;
const REVEAL_GAP = 40; // px left below a row revealed by a data-scroll-stop="end" stop

/** Document position from layout alone (ignores transforms such as the reveal animation). */
function layoutTop(el: HTMLElement): number {
	let y = 0;
	for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop;
	return y;
}

/** True if `el` sits inside a scroll container other than the page (e.g. the apps carousel). */
function insideInnerScroller(el: HTMLElement): boolean {
	for (let parent = el.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
		const { overflowX, overflowY } = getComputedStyle(parent);
		if (/auto|scroll|hidden/.test(overflowX + overflowY)) return true;
	}
	return false;
}

/** Sorted scroll positions the page can rest at. */
function collectStops(): number[] {
	const viewport = window.innerHeight;
	const max = root.scrollHeight - viewport;
	const stops = [0, max];

	for (const el of document.querySelectorAll<HTMLElement>('[class*="snap-"]')) {
		if (!el.getClientRects().length) continue; // display: none
		const align = getComputedStyle(el).scrollSnapAlign;
		if (/^none( none)?$/.test(align)) continue;
		if (insideInnerScroller(el)) continue; // snaps within its own container, not the page
		const top = docTop(el);
		const height = el.offsetHeight;
		stops.push(align.includes('end') ? top + height - viewport : top);
		// Let a tall section rest with its bottom edge on screen too.
		if (height > viewport + OVERFLOW_SLACK) stops.push(top + height - viewport);
	}

	for (const el of document.querySelectorAll<HTMLElement>('[data-scroll-stop="end"]')) {
		if (!el.getClientRects().length) continue;
		const sectionTop = layoutTop(el.closest('section') ?? el);
		const stop = layoutTop(el) + el.offsetHeight + REVEAL_GAP - viewport;
		// Only rows that are actually cut off when the section first arrives get a stop.
		if (stop > sectionTop + OVERFLOW_SLACK) stops.push(stop);
	}

	return stops
		.map((v) => Math.round(Math.max(0, Math.min(max, v))))
		.sort((a, b) => a - b)
		.filter((v, i, all) => i === 0 || v - all[i - 1] > TOLERANCE);
}

/** Move to the neighbouring stop, but never more than one screen at a time. */
function move(direction: 1 | -1): void {
	const y = window.scrollY;
	const viewport = window.innerHeight;
	const stops = collectStops();

	const stop =
		direction > 0
			? stops.find((s) => s > y + TOLERANCE)
			: [...stops].reverse().find((s) => s < y - TOLERANCE);
	if (stop === undefined) return;

	// Go straight to the stop unless it's clearly more than a screen away (inside a tall section).
	const farAway = Math.abs(stop - y) > viewport + OVERFLOW_SLACK;
	smoothScrollTo(farAway ? y + direction * viewport : stop);
}

/** True when the wheel should scroll something inside the page (e.g. a textarea) instead. */
function innerScrollerTakes(target: EventTarget | null, deltaY: number): boolean {
	for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
		const { overflowY } = getComputedStyle(el);
		if (overflowY !== 'auto' && overflowY !== 'scroll') continue;
		if (el.scrollHeight <= el.clientHeight) continue;
		const atTop = el.scrollTop <= 0;
		const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
		if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
	}
	return false;
}

const menuIsOpen = () => root.style.overflow === 'hidden';

export function initSectionScroll(): void {
	const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
	let enabled = false;
	const update = () => {
		enabled = finePointer.matches;
		root.toggleAttribute('data-section-scroll', enabled); // turns CSS snap off (global.css)
	};
	update();
	finePointer.addEventListener('change', update);

	// --- Wheel and trackpad -------------------------------------------------------------------
	// A trackpad swipe sends a burst of events and then a long "inertia" tail of shrinking ones.
	// Only the first part of a burst moves the page; the rest is swallowed until the wheel goes
	// quiet, or until a clearly stronger push shows the user swiped again.
	let lastEventAt = 0;
	let lastSize = 0;
	let travel = 0;
	let gestureUsed = false;

	window.addEventListener(
		'wheel',
		(event) => {
			if (!enabled || event.ctrlKey || event.defaultPrevented || menuIsOpen()) return;

			const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
			const deltaY = event.deltaY * scale;
			if (Math.abs(event.deltaX * scale) > Math.abs(deltaY)) return; // sideways: carousels
			if (innerScrollerTakes(event.target, deltaY)) return;

			event.preventDefault();

			const now = performance.now();
			const size = Math.abs(deltaY);
			const quietGap = now - lastEventAt > QUIET_MS;
			const freshPush = gestureUsed && !isScrollAnimating() && size >= 40 && size > lastSize * 2;
			if (quietGap || freshPush) {
				travel = 0;
				gestureUsed = false;
			}
			lastEventAt = now;
			lastSize = size;

			if (gestureUsed || isScrollAnimating()) return;
			travel += deltaY;
			if (Math.abs(travel) < MIN_DELTA) return;

			gestureUsed = true;
			move(travel > 0 ? 1 : -1);
		},
		{ passive: false },
	);

	// --- Keyboard ----------------------------------------------------------------------------
	window.addEventListener('keydown', (event) => {
		if (!enabled || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || menuIsOpen()) return;
		const target = event.target instanceof Element ? event.target : null;
		if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;

		let direction: 1 | -1;
		switch (event.key) {
			case 'ArrowDown':
			case 'PageDown':
				direction = 1;
				break;
			case 'ArrowUp':
			case 'PageUp':
				direction = -1;
				break;
			case ' ':
				if (target?.closest('button, a, summary')) return; // Space activates these
				direction = event.shiftKey ? -1 : 1;
				break;
			default:
				return;
		}

		event.preventDefault();
		if (!isScrollAnimating()) move(direction);
	});
}
