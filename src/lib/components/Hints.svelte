<script lang="ts">
	import type { TransitionConfig } from 'svelte/transition';
	import { motionOK } from '#lib/fx.js';
	import { sfx } from '#lib/sfx.svelte.js';

	let { hints }: { hints: string[] } = $props();

	/** Types the text in character by character, like a typewriter, keys clacking and all. */
	function typewriter(node: HTMLElement, { speed = 1 }: { speed?: number } = {}): TransitionConfig {
		const text = (node.textContent ?? '').trim();
		const duration = motionOK() ? text.length / (speed * 0.045) : 0;
		let shown = 0;

		return {
			duration,
			tick: (t) => {
				const n = Math.trunc(text.length * t);
				if (n > shown && text[n - 1] !== ' ') sfx.key();
				if (t === 1 && shown < text.length) sfx.bell();
				shown = n;
				node.textContent = text.slice(0, n);
			}
		};
	}
</script>

<ol class="space-y-6">
	{#each hints as hint, i (i)}
		{@const latest = i === hints.length - 1}
		<li class={latest ? '' : 'opacity-45'}>
			<p class="flex items-center gap-2 text-sm font-medium">
				<span
					class="flex size-6 items-center justify-center rounded-full text-xs font-bold {latest
						? 'bg-accent text-white'
						: 'border border-current'}"
					aria-hidden="true">{i + 1}</span
				>
				Description {i + 1}
			</p>
			<p in:typewriter class="mt-2 font-mono text-xl leading-snug sm:text-2xl">{hint}</p>
		</li>
	{/each}
</ol>
