/**
 * Audio Request Helper Module
 * Handles all audio file requests with format parameter support
 * Automatically adds format=mp3 parameter when device requires transcoding
 */

import { needsAudioTranscoding } from '$lib/stores.js';

/**
 * Get the current transcoding requirement status
 * This is a helper to get the store value synchronously where needed
 * @returns {boolean} Current transcoding requirement from store
 */
function getTranscodingRequired() {
	let requiresTranscoding = false;
	
	// Subscribe to get current value (synchronous check)
	const unsubscribe = needsAudioTranscoding.subscribe(value => {
		requiresTranscoding = value;
	});
	
	unsubscribe();
	return requiresTranscoding;
}

/**
 * Builds a URL for audio file requests with format parameter
 * Appends format=mp3 query parameter if device requires transcoding
 * @param {string} baseUrl - The base URL/path for the audio file
 * @returns {string} URL with format parameter if needed
 */
export function buildAudioUrl(baseUrl) {
	const requiresTranscoding = getTranscodingRequired();
	
	if (!baseUrl) {
		console.warn('[Audio Request] Empty baseUrl provided');
		return baseUrl;
	}

	// If transcoding is not needed, return URL as-is
	if (!requiresTranscoding) {
		return baseUrl;
	}

	// Add format parameter for MP3 format
	const separator = baseUrl.includes('?') ? '&' : '?';
	const audioUrl = `${baseUrl}${separator}format=mp3`;

	console.log('[Audio Request] Transcoding required. URL:', audioUrl);
	return audioUrl;
}

/**
 * Fetches audio file data, handling format requirements
 * Wraps standard fetch with automatic format parameter injection
 * @param {string} url - The URL to fetch
 * @param {Object} options - Optional fetch options
 * @returns {Promise<Response>} Fetch response
 */
export async function fetchAudio(url, options = {}) {
	const audioUrl = buildAudioUrl(url);
	
	try {
		const response = await fetch(audioUrl, options);
		if (!response.ok) {
			throw new Error(`Audio fetch failed: ${response.statusText}`);
		}
		return response;
	} catch (error) {
		console.error('[Audio Request] Fetch error:', error);
		throw error;
	}
}

/**
 * Builds a data URL for direct audio element src attribute
 * Used when audio needs to be played directly in HTML5 audio element
 * @param {string} baseSrc - The base source URL
 * @returns {string} Formatted source URL with format parameter if needed
 */
export function buildAudioSrc(baseSrc) {
	return buildAudioUrl(baseSrc);
}
