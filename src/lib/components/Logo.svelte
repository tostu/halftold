<script lang="ts">
	/**
	 * Marquee logo. "HALF" burns steady, "TOLD" is lit too, but two of its
	 * bulbs are close to dying and sputter now and then on their own loops.
	 */
	type Bulb = { letter: string; loop?: number; kind?: 'dying' };

	const words: { id: string; bulbs: Bulb[] }[] = [
		{
			id: 'half',
			bulbs: [{ letter: 'H' }, { letter: 'a' }, { letter: 'l' }, { letter: 'f' }]
		},
		{
			id: 'told',
			bulbs: [
				{ letter: 't' },
				{ letter: 'o', loop: 7.3, kind: 'dying' },
				{ letter: 'l' },
				{ letter: 'd', loop: 11.9, kind: 'dying' }
			]
		}
	];
</script>

<span class="font-display leading-none font-black tracking-tight uppercase">
	<span class="sr-only">Halftold</span>
	<span class="marquee-lit inline-flex items-baseline" aria-hidden="true">
		{#each words as word, w (word.id)}
			{#each word.bulbs as bulb, i (i)}
				<span
					class="bulb {bulb.kind ? `bulb-${bulb.kind}` : ''}"
					style:--bulb-delay="{(w * 4 + i) * 90}ms"
					style:--bulb-loop={bulb.loop ? `${bulb.loop}s` : undefined}>{bulb.letter}</span
				>
			{/each}
		{/each}
	</span>
</span>
