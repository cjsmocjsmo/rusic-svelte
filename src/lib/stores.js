import { writable } from 'svelte/store';
import MainImg from '$lib/images/playing.jpg';

export const currentPlayingImg = writable(MainImg);

export const currentPlayingSong = writable('');

export const currentPlayingArtist = writable('');

export const albumForArtistArtistId = writable('');

export const albumForArtistAlbumId = writable('');

export const songsForAlbum = writable('');

export const isPlaying = writable(false);

// Tizen/transcoding detection store
export const deviceCapabilities = writable({
	isTizen: false,
	hasTizenAPIs: false,
	supportsFlac: false,
	supportsMp3: false,
	needsTranscoding: false,
	userAgent: ''
});

export const needsAudioTranscoding = writable(false);
