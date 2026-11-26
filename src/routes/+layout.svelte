<script>
	import { currentPlayingImg, deviceCapabilities, needsAudioTranscoding } from '$lib/stores.js';
	import { getDeviceCapabilities } from '$lib/tizenDetection.js';
	import { onMount } from 'svelte';
	import './styles.css';
	import Header from './Header.svelte';
	import RusicHowler from '$lib/Comps/rusichowel.svelte';
	/**
	 * @typedef {Object} Props
	 * @property {import('svelte').Snippet} [children]
	 */

	/** @type {Props} */
	let { children } = $props();

	// Initialize device detection on component mount (client-side only)
	onMount(() => {
		const capabilities = getDeviceCapabilities();
		deviceCapabilities.set(capabilities);
		needsAudioTranscoding.set(capabilities.needsTranscoding);

		if (capabilities.isTizen || capabilities.needsTranscoding) {
			console.log(
				'[Tizen Detection] Device requires audio transcoding:',
				capabilities
			);
		}
	});
</script>

<div class="app">
	<Header />

	<main>
		{@render children?.()}
	</main>

	<footer>
		<div class="footerDiv">
			<RusicHowler imgSrc={$currentPlayingImg} />
		</div>
	</footer>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	main {
		flex: 1;
		display: flex;
		flex-direction: column;
		padding: 1rem;
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		box-sizing: border-box;
	}

	footer {
		position: sticky;
		bottom: 0;
	}

	.footerDiv {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		padding: 12px;
		background-color: black;
	}
</style>
