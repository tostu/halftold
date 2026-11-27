<script lang="ts">
	import { normalize, type Title } from '#lib/data/titles.js';

	type Props = {
		/** Everything suggestable, answers and decoys alike. */
		titles: Title[];
		exclude: string[];
		disabled?: boolean;
		onguess: (id: string) => void;
	};

	let { titles, exclude, disabled = false, onguess }: Props = $props();

	const listId = 'guess-options';
	/** Shorter queries list too much of the catalog to be useful. */
	const MIN_QUERY = 2;

	let query = $state('');
	let open = $state(false);
	let active = $state(0);
	let input = $state<HTMLInputElement>();

	const searchable = $derived(titles.map((t) => ({ ...t, key: normalize(t.title) })));

	const options = $derived.by(() => {
		const q = normalize(query);
		if (q.length < MIN_QUERY) return [];
		return searchable
			.filter((t) => !exclude.includes(t.id) && t.key.includes(q))
			.sort((a, b) => {
				const as = a.key.startsWith(q) ? 0 : 1;
				const bs = b.key.startsWith(q) ? 0 : 1;
				return as - bs || a.title.localeCompare(b.title) || a.year - b.year;
			})
			.slice(0, 8);
	});

	function choose(movie: Title) {
		query = '';
		open = false;
		active = 0;
		onguess(movie.id);
		input?.focus();
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			open = true;
			active = options.length ? (active + 1) % options.length : 0;
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			active = options.length ? (active - 1 + options.length) % options.length : 0;
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const pick = options[active] ?? options[0];
			if (pick) choose(pick);
		} else if (e.key === 'Escape') {
			open = false;
		}
	}
</script>

<div class="relative">
	<label for="guess-input" class="mb-2 block text-sm font-medium"> Which movie is this? </label>
	<input
		id="guess-input"
		bind:this={input}
		bind:value={query}
		{disabled}
		{onkeydown}
		oninput={() => {
			open = true;
			active = 0;
		}}
		onfocus={() => (open = true)}
		onblur={() => (open = false)}
		role="combobox"
		aria-expanded={open && options.length > 0}
		aria-controls={listId}
		aria-autocomplete="list"
		aria-activedescendant={open && options[active] ? `opt-${options[active].id}` : undefined}
		autocomplete="off"
		autocapitalize="off"
		spellcheck="false"
		placeholder="Start typing a title…"
		class="w-full rounded-2xl border-2 border-ticket-ink/15 bg-white/70 px-5 py-3.5 text-lg text-ticket-ink outline-none placeholder:text-ticket-ink/40 focus:border-accent focus:ring-4 focus:ring-accent/20 disabled:opacity-50"
	/>

	{#if open && options.length > 0}
		<ul
			id={listId}
			role="listbox"
			class="absolute z-10 mt-2 w-full overflow-hidden rounded-2xl bg-white p-1.5 text-ticket-ink shadow-xl ring-1 shadow-ticket-ink/15 ring-ticket-ink/10"
		>
			{#each options as movie, i (movie.id)}
				<!-- mousedown fires before input blur, so the click is not lost -->
				<li
					id={`opt-${movie.id}`}
					role="option"
					aria-selected={i === active}
					onmousedown={(e) => {
						e.preventDefault();
						choose(movie);
					}}
					onmouseenter={() => (active = i)}
					class="flex cursor-pointer items-baseline justify-between gap-4 rounded-xl px-4 py-2.5 {i ===
					active
						? 'bg-accent text-white'
						: ''}"
				>
					<span class="truncate">{movie.title}</span>
					<span class="shrink-0 text-sm opacity-60">{movie.year}</span>
				</li>
			{/each}
		</ul>
	{/if}
</div>
