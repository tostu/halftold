<script lang="ts">
	/** 70s rainbow: four concentric rounded arcs. Purely decorative. */
	let { class: className = '' }: { class?: string } = $props();

	const rings = [
		{ r: 88, color: 'var(--color-accent)' },
		{ r: 68, color: '#e98f7b' },
		{ r: 48, color: 'var(--color-gold)' },
		{ r: 28, color: 'var(--color-cocoa)' }
	];
</script>

<svg viewBox="0 0 200 104" class={className} aria-hidden="true">
	{#each rings as ring (ring.r)}
		<path
			d="M {100 - ring.r} 96 A {ring.r} {ring.r} 0 0 1 {100 + ring.r} 96"
			fill="none"
			stroke={ring.color}
			stroke-width="15"
			stroke-linecap="round"
		/>
	{/each}
</svg>
