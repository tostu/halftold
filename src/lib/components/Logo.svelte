<script lang="ts">
	/**
	 * Wordmark in the soft display face. "told" is the marquee part: accent colored,
	 * and two of its letters are worn-out bulbs that sputter now and then.
	 */
	type Letter = { char: string; loop?: number };

	const told: Letter[] = [
		{ char: 't' },
		{ char: 'o', loop: 7.3 },
		{ char: 'l' },
		{ char: 'd', loop: 11.9 }
	];
</script>

<span class="font-display leading-none font-black tracking-tight">
	<span class="sr-only">Halftold</span>
	<span aria-hidden="true">
		Half<span class="text-accent"
			>{#each told as letter, i (i)}<span
					class="bulb {letter.loop ? 'bulb-dying' : ''}"
					style:--bulb-delay="{i * 90}ms"
					style:--bulb-loop={letter.loop ? `${letter.loop}s` : undefined}>{letter.char}</span
				>{/each}</span
		>
	</span>
</span>
