<script lang="ts">
	// Self-hosted fonts: Fraunces needs all axes (opsz, wght, SOFT, WONK).
	import '@fontsource-variable/fraunces/full.css';
	import '@fontsource-variable/rubik';
	import '@fontsource/courier-prime/400.css';
	import '@fontsource/courier-prime/700.css';
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<title>Halftold – Movies, badly told</title>
	<meta name="description" content="Halftold: guess the movie from a terrible description." />
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" /></svelte:head>

<!-- Content fills at least one screen, so the footer always sits below the fold. -->
<div class="flex min-h-dvh flex-col">
	{@render children()}
</div>
<SiteFooter movieCount={data.movieCount} />
