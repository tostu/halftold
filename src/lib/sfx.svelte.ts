/**
 * Game sounds, synthesised with Web Audio: no files to load.
 *
 * Browsers only allow audio after a user gesture, so nothing plays until
 * `unlock()` has run from a click or key press. Until then every sound is a no-op,
 * which is also what happens on the server and when muted.
 */
const STORAGE_KEY = 'halftold:sound';

type Live = { ac: AudioContext; out: GainNode; t: number };

class Sfx {
	muted = $state(false);
	#ac: AudioContext | undefined;
	#out: GainNode | undefined;
	#noise: AudioBuffer | undefined;
	#lastKey = 0;
	#lastBell = 0;

	constructor() {
		try {
			this.muted = globalThis.localStorage?.getItem(STORAGE_KEY) === 'off';
		} catch {
			/* storage unavailable: keep sound on */
		}
	}

	toggle() {
		this.muted = !this.muted;
		try {
			localStorage.setItem(STORAGE_KEY, this.muted ? 'off' : 'on');
		} catch {
			/* ignore */
		}
		if (!this.muted) void this.unlock().then(() => this.key(true));
	}

	/** Call from a user gesture. Creates or resumes the audio context. */
	async unlock(): Promise<void> {
		if (this.muted || typeof AudioContext === 'undefined') return;
		if (!this.#ac) {
			this.#ac = new AudioContext();
			this.#out = this.#ac.createGain();
			this.#out.gain.value = 0.5;
			this.#out.connect(this.#ac.destination);
		}
		if (this.#ac.state === 'suspended') {
			try {
				await this.#ac.resume();
			} catch {
				/* still locked; try again on the next gesture */
			}
		}
	}

	/** One typewriter key strike. Throttled so overlapping typing does not pile up. */
	key(force = false) {
		const now = performance.now();
		if (!force && now - this.#lastKey < 38) return;
		const live = this.#live();
		if (!live) return;
		this.#lastKey = now;
		const { t } = live;
		this.#burst(live, t, 0.028, 'bandpass', 2400 + Math.random() * 1600, 2.5, 0.35);
		this.#tone(live, t, 150 + Math.random() * 40, 0.045, { gain: 0.12 });
	}

	/** Carriage-return bell when a description has finished typing. */
	bell() {
		const now = performance.now();
		if (now - this.#lastBell < 400) return;
		const live = this.#live();
		if (!live) return;
		this.#lastBell = now;
		const t = live.t + 0.04;
		this.#tone(live, t, 1760, 0.9, { gain: 0.07 });
		this.#tone(live, t, 4840, 0.35, { gain: 0.02 });
	}

	/** Wrong guess: a stub segment ripped off the ticket. */
	tear() {
		const live = this.#live();
		if (!live) return;
		const { ac, out, t } = live;
		const dur = 0.42;
		const src = this.#source(ac);
		const filter = ac.createBiquadFilter();
		filter.type = 'bandpass';
		filter.Q.value = 0.9;
		filter.frequency.setValueAtTime(900, t);
		filter.frequency.exponentialRampToValueAtTime(3400, t + dur);
		// Jagged envelope: paper fibres giving way one after another.
		const steps = 40;
		const curve = new Float32Array(steps);
		for (let i = 0; i < steps; i++) {
			const p = i / (steps - 1);
			const env = Math.min(1, p * 8) * (1 - p) ** 1.4;
			curve[i] = env * (0.25 + Math.random() * 0.75) * 0.7 + 0.0001;
		}
		const gain = ac.createGain();
		gain.gain.setValueCurveAtTime(curve, t, dur);
		src.connect(filter).connect(gain).connect(out);
		src.start(t, Math.random() * 0.4);
		src.stop(t + dur + 0.02);
	}

	/** Rubber stamp hitting the ticket. `delay` lines it up with the CSS animation. */
	stamp(delay = 0) {
		const live = this.#live();
		if (!live) return;
		const t = live.t + delay;
		this.#tone(live, t, 170, 0.2, { gain: 0.55, to: 45 });
		this.#burst(live, t, 0.09, 'lowpass', 700, 0.7, 0.35);
	}

	win() {
		const live = this.#live();
		if (!live) return;
		const { t } = live;
		[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
			const at = t + i * 0.075;
			this.#tone(live, at, f, 0.5, { type: 'triangle', gain: 0.16 });
			this.#tone(live, at, f * 2, 0.3, { gain: 0.04 });
		});
		for (const f of [1046.5, 1318.5, 1568]) {
			this.#tone(live, t + 0.32, f, 1.1, { gain: 0.045, attack: 0.02 });
		}
		this.stamp(0.2);
	}

	/** Out of guesses or gave up: a sad descending "wah wah". */
	lose() {
		const live = this.#live();
		if (!live) return;
		const { ac, out, t } = live;
		const notes = [311.13, 293.66, 277.18, 261.63];
		notes.forEach((f, i) => {
			const last = i === notes.length - 1;
			const at = t + 0.12 + i * 0.27;
			const dur = last ? 0.85 : 0.26;
			const osc = ac.createOscillator();
			osc.type = 'sawtooth';
			osc.frequency.setValueAtTime(f, at);
			if (last) {
				const lfo = ac.createOscillator();
				const depth = ac.createGain();
				lfo.frequency.value = 5.5;
				depth.gain.value = 5;
				lfo.connect(depth).connect(osc.frequency);
				lfo.start(at);
				lfo.stop(at + dur);
			}
			const filter = ac.createBiquadFilter();
			filter.type = 'lowpass';
			filter.frequency.setValueAtTime(500, at);
			filter.frequency.linearRampToValueAtTime(1300, at + 0.08);
			filter.frequency.exponentialRampToValueAtTime(400, at + dur);
			const gain = ac.createGain();
			gain.gain.setValueAtTime(0.0001, at);
			gain.gain.exponentialRampToValueAtTime(0.13, at + 0.03);
			gain.gain.setValueAtTime(0.13, at + dur - 0.06);
			gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
			osc.connect(filter).connect(gain).connect(out);
			osc.start(at);
			osc.stop(at + dur + 0.02);
		});
		this.stamp(0.05);
	}

	/** New round: the projector rattles into the next reel. */
	reel() {
		const live = this.#live();
		if (!live) return;
		const { t } = live;
		for (let i = 0; i < 9; i++) {
			const at = t + i * 0.042;
			this.#burst(live, at, 0.022, 'bandpass', 1300 + Math.random() * 300, 3, 0.28 * (1 - i / 11));
		}
		this.#tone(live, t, 55, 0.45, { gain: 0.09, attack: 0.05, to: 70 });
	}

	#live(): Live | null {
		if (this.muted || !this.#ac || !this.#out || this.#ac.state !== 'running') return null;
		return { ac: this.#ac, out: this.#out, t: this.#ac.currentTime };
	}

	#source(ac: AudioContext) {
		if (!this.#noise) {
			const length = ac.sampleRate;
			this.#noise = ac.createBuffer(1, length, ac.sampleRate);
			const data = this.#noise.getChannelData(0);
			for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
		}
		const src = ac.createBufferSource();
		src.buffer = this.#noise;
		return src;
	}

	#burst(
		{ ac, out }: Live,
		at: number,
		dur: number,
		type: BiquadFilterType,
		freq: number,
		q: number,
		level: number
	) {
		const src = this.#source(ac);
		const filter = ac.createBiquadFilter();
		filter.type = type;
		filter.frequency.value = freq;
		filter.Q.value = q;
		const gain = ac.createGain();
		gain.gain.setValueAtTime(level, at);
		gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
		src.connect(filter).connect(gain).connect(out);
		src.start(at, Math.random() * 0.5);
		src.stop(at + dur + 0.02);
	}

	#tone(
		{ ac, out }: Live,
		at: number,
		freq: number,
		dur: number,
		{
			type = 'sine',
			gain = 0.2,
			attack = 0.004,
			to
		}: { type?: OscillatorType; gain?: number; attack?: number; to?: number } = {}
	) {
		const osc = ac.createOscillator();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, at);
		if (to) osc.frequency.exponentialRampToValueAtTime(to, at + dur);
		const env = ac.createGain();
		env.gain.setValueAtTime(0.0001, at);
		env.gain.exponentialRampToValueAtTime(gain, at + attack);
		env.gain.exponentialRampToValueAtTime(0.0001, at + dur);
		osc.connect(env).connect(out);
		osc.start(at);
		osc.stop(at + dur + 0.02);
	}
}

export const sfx = new Sfx();
