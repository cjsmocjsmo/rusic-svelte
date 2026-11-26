/**
 * Tizen Device Detection Module
 * Detects Samsung Tizen browsers and audio codec support
 * Used to determine if audio files need transcoding to MP3 format
 */

/**
 * Detects if the page is being viewed on a Samsung Tizen device
 * @returns {boolean} True if running on Tizen browser
 */
export function isSamsungTizen() {
	if (typeof window === 'undefined') return false;

	const ua = navigator.userAgent.toLowerCase();

	// Check for Tizen-specific identifiers in user agent
	const tizenPatterns = [
		/tizen/i,
		/samsung.*smarttv/i,
		/smarttv.*samsung/i,
		/smashtv/i
	];

	return tizenPatterns.some(pattern => pattern.test(ua));
}

/**
 * Detects if the browser supports FLAC audio playback
 * @returns {boolean} True if FLAC is supported
 */
export function supportsFlac() {
	if (typeof window === 'undefined') return false;

	try {
		const audio = document.createElement('audio');
		const flacSupport = audio.canPlayType('audio/flac');
		return flacSupport !== '' && flacSupport !== 'no';
	} catch (error) {
		console.warn('Error checking FLAC support:', error);
		return false;
	}
}

/**
 * Detects if the browser supports MP3 audio playback
 * @returns {boolean} True if MP3 is supported
 */
export function supportsMp3() {
	if (typeof window === 'undefined') return false;

	try {
		const audio = document.createElement('audio');
		const mp3Support = audio.canPlayType('audio/mpeg');
		return mp3Support !== '' && mp3Support !== 'no';
	} catch (error) {
		console.warn('Error checking MP3 support:', error);
		return false;
	}
}

/**
 * Detects if Tizen APIs are available on the device
 * Some Tizen devices expose specific APIs
 * @returns {boolean} True if Tizen-specific APIs are detected
 */
export function hasTizenAPIs() {
	if (typeof window === 'undefined') return false;

	return typeof window.tizen !== 'undefined' || typeof window.webapis !== 'undefined';
}

/**
 * Determines if audio transcoding is needed
 * Returns true if the device cannot reliably play FLAC files
 * @returns {boolean} True if MP3 format should be requested from backend
 */
export function needsAudioTranscoding() {
	const isTizen = isSamsungTizen() || hasTizenAPIs();
	const flacSupport = supportsFlac();

	// Need transcoding if:
	// 1. Device is Tizen (regardless of codec support), OR
	// 2. FLAC is not supported by the browser
	return isTizen || !flacSupport;
}

/**
 * Gets complete device capability information
 * Useful for logging and debugging
 * @returns {Object} Object containing device capability flags
 */
export function getDeviceCapabilities() {
	return {
		isTizen: isSamsungTizen(),
		hasTizenAPIs: hasTizenAPIs(),
		supportsFlac: supportsFlac(),
		supportsMp3: supportsMp3(),
		needsTranscoding: needsAudioTranscoding(),
		userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown'
	};
}
