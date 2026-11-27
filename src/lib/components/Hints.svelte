<script lang="ts">
	import type { TransitionConfig } from 'svelte/transition';

	let { hints }: { hints: string[] } = $props();

	/** Types the text in character by character, like a typewriter. */
	function typewriter(node: HTMLElement, { speed = 1 }: { speed?: number } = {}): TransitionConfig {
		const text = (node.textContent ?? '').trim();
		const reduced =
			typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
		const duration = reduced ? 0 : text.length / (speed * 0.045);

		return {
			duration,
			tick: (t) => {
				node.textContent = text.slice(0, Math.trunc(text.length * t));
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
