/** Visual effects that live outside the component tree. All respect reduced motion. */

export function motionOK(): boolean {
	return (
		typeof matchMedia === 'undefined' || !matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

/** Brand colours: marquee gold, accent orange, good green, ticket cream, cocoa. */
const COLORS = ['#e8b23a', '#e2552b', '#2f8f5b', '#fffaf1', '#6b3a22', '#e8b23a'];

/**
 * A burst of tiny paper tickets from a point on screen. Draws on a throwaway
 * full-screen canvas that removes itself when the last piece has fallen.
 */
export function confetti(x: number, y: number, count = 140) {
	if (typeof document === 'undefined' || !motionOK()) return;

	const canvas = document.createElement('canvas');
	canvas.setAttribute('aria-hidden', 'true');
	Object.assign(canvas.style, {
		position: 'fixed',
		inset: '0',
		width: '100%',
		height: '100%',
		pointerEvents: 'none',
		zIndex: '50'
	});
	const ctx = canvas.getContext('2d');
	if (!ctx) return;
	document.body.appendChild(canvas);

	const dpr = Math.min(devicePixelRatio || 1, 2);
	canvas.width = innerWidth * dpr;
	canvas.height = innerHeight * dpr;

	const pieces = Array.from({ length: count }, () => {
		const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
		const speed = 7 + Math.random() * 11;
		return {
			x,
			y,
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed,
			w: 7 + Math.random() * 6,
			h: 4 + Math.random() * 3,
			spin: Math.random() * Math.PI,
			vspin: (Math.random() - 0.5) * 0.35,
			flip: Math.random() * Math.PI,
			vflip: 0.08 + Math.random() * 0.2,
			color: COLORS[Math.floor(Math.random() * COLORS.length)]
		};
	});

	const start = performance.now();
	const life = 3200;
	let last = start;

	function frame(now: number) {
		const dt = Math.min((now - last) / 16.67, 3);
		last = now;
		const age = now - start;
		ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx!.clearRect(0, 0, innerWidth, innerHeight);
		ctx!.globalAlpha = age > life - 700 ? Math.max(0, (life - age) / 700) : 1;

		let alive = false;
		const drag = 0.983 ** dt;
		for (const p of pieces) {
			p.vx *= drag;
			p.vy = p.vy * drag + 0.32 * dt;
			p.x += p.vx * dt + Math.sin(p.flip) * 0.6;
			p.y += p.vy * dt;
			p.spin += p.vspin * dt;
			p.flip += p.vflip * dt;
			if (p.y > innerHeight + 20) continue;
			alive = true;
			ctx!.save();
			ctx!.translate(p.x, p.y);
			ctx!.rotate(p.spin);
			ctx!.scale(1, Math.cos(p.flip));
			ctx!.fillStyle = p.color;
			ctx!.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
			ctx!.restore();
		}

		if (alive && age < life) requestAnimationFrame(frame);
		else canvas.remove();
	}
	requestAnimationFrame(frame);
}

/** Jolt an element sideways, like a ticket being snatched at. */
export function shake(el: HTMLElement | undefined, strength = 6) {
	if (!el || !motionOK()) return;
	const s = strength;
	el.animate(
		[
			{ transform: 'none' },
			{ transform: `translateX(${-s}px) rotate(-0.5deg)` },
			{ transform: `translateX(${s * 0.8}px) rotate(0.4deg)` },
			{ transform: `translateX(${-s * 0.5}px) rotate(-0.2deg)` },
			{ transform: `translateX(${s * 0.25}px)` },
			{ transform: 'none' }
		],
		{ duration: 420, easing: 'ease-out' }
	);
}

/** A happy hop for the whole ticket. */
export function hop(el: HTMLElement | undefined) {
	if (!el || !motionOK()) return;
	el.animate(
		[
			{ transform: 'none' },
			{ transform: 'translateY(-10px) scale(1.012)', offset: 0.35 },
			{ transform: 'translateY(2px) scale(0.998)', offset: 0.7 },
			{ transform: 'none' }
		],
		{ duration: 520, easing: 'cubic-bezier(.3,.7,.4,1)' }
	);
}

/** The next reel slides into the projector. */
export function slideIn(el: HTMLElement | undefined) {
	if (!el || !motionOK()) return;
	el.animate(
		[
			{ transform: 'translateX(-24px) rotate(-0.6deg)', opacity: 0.2 },
			{ transform: 'none', opacity: 1 }
		],
		{ duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }
	);
}
