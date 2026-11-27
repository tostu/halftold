<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<title>Halftold – Movies, badly told</title>
	<meta name="description" content="Halftold: guess the movie from a terrible description." />
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Fraunces:opsz,wght,SOFT,WONK@9..144,400..900,0..100,0..1&family=Rubik:wght@400..700&display=swap"
	/>
</svelte:head>

<!-- Content fills at least one screen, so the footer always sits below the fold. -->
<div class="flex min-h-dvh flex-col">
	{@render children()}
</div>
<SiteFooter />
