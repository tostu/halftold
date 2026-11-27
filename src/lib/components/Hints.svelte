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

<ol class="space-y-5">
	{#each hints as hint, i (i)}
		<li class="grid grid-cols-[auto_1fr] gap-x-4">
			<span
				class="mt-1 flex size-7 items-center justify-center rounded-full border-2 border-ink font-display text-sm font-extrabold {i ===
				hints.length - 1
					? 'bg-ink text-paper'
					: 'opacity-50'}"
				aria-hidden="true"
			>
				{i + 1}
			</span>
			<div>
				<p class="text-xs font-bold tracking-widest uppercase opacity-60">Description {i + 1}</p>
				<p
					in:typewriter
					class="mt-1 font-mono text-lg leading-relaxed sm:text-xl {i === hints.length - 1
						? ''
						: 'opacity-60'}">{hint}</p>
			</div>
		</li>
	{/each}
</ol>
