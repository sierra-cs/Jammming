// Spotify API config
const clientId = import.meta.env.VITE_SPOTIFY_CLIENT_ID; // Spotify app's client ID
const redirectUri = 'http://127.0.0.1:5173'; // URI Spotify redirects to after authentication
let accessToken; // Storess the access token for API requests

const Spotify = {

    // Generates a random string used as the PKCE code verifier
    // length: how long the string should be (128 is recommended)
    generateCodeVerifier(length) {
        let text = '';
        let possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        // Loop through and randomly pick characters from the possible string
        for (let i = 0; i < length; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    },

    // Transforms the code verifier into a SHA-256 hashed code challenge
    // Required by Spotify's PKCE authorization flow for security
    async generateCodeChallenge(codeVerifier) {
        const data = new TextEncoder().encode(codeVerifier); // Convert string to bytes
        const digest = await window.crypto.subtle.digest('SHA-256', data); // Hash the bytes

        // Convert to base64url format (URL-safe version of base64)
        return btoa(String.fromCharCode(...new Uint8Array(digest)))
            .replace(/\+/g, '-')
            .replace(/\//g, '_')
            .replace(/=+$/, '')
    },

    // Handles the full Spotify authentication flow using PKCE
    // Returns an access token that can be used to make API requests
    async getAccessToken() {
        // If token already exists in memory, return it immediately
        if (accessToken) return accessToken;

        // Check if token was previously stored in localStorage
        const storedToken = localStorage.getItem('accessToken');
        if (storedToken) {
            accessToken = storedToken;
            return accessToken;
        }

        // Check if Spotify redirected back with an authorization code in the URl
        const params = new URLSearchParams(window.location.search);
        const code = params.get('code');

        if (!code) {
            // No code in URL - redirect user to Spotify login page
            const verifier = Spotify.generateCodeVerifier(128);
            const challenge = await Spotify.generateCodeChallenge(verifier);
            // Store verifier in localStorage so you can use it after the redirect
            localStorage.setItem('verifier', verifier);

            // Build the Spotify authorization URL with required PKCE parameters
            const authParams = new URLSearchParams({
                client_id: clientId,
                response_type: 'code',
                redirect_uri: redirectUri,
                scope: 'playlist-modify-public playlist-modify-private', // Permissions you need
                code_challenge_method: 'S256', // SHA-256 hashing method
                code_challenge: challenge
            });
            // Redirect user to Spotify login
            window.location = `https://accounts.spotify.com/authorize?${authParams.toString()}`;
        } else {
            // Code exists in URL = exchange it for an access token
            const verifier = localStorage.getItem('verifier');

            // Build the token exchange request body
            const body = new URLSearchParams({
                client_id: clientId,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: redirectUri,
                code_verifier: verifier // Proves you initiated the auth flow
            });

            // Post to Spotify's token endpoint to exchange code for access token
            const response = await fetch('https://accounts.spotify.com/api/token', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: body
            });

            const data = await response.json();
            accessToken = data.access_token; // Stoes token in memory
            localStorage.setItem('accessToken', accessToken); // Stores token in localStorage
            window.history.pushState('', null, '/'); // Clears the code from the URL
            return accessToken;
        }
    },

    // Searches Spotify's library for tracks matching the given term
    // Returns an array of track objects with id, name, artist, album, and uri
    async search(term) {
        const accessToken = await Spotify.getAccessToken();
        return fetch(`https://api.spotify.com/v1/search?q=${term}&type=track`, {
            headers: { Authorization: `Bearer ${accessToken}` } // Attach access token to request
        })
            .then(response => response.json())
            .then(jsonData => {

                // Map Spotify's response format to our app's track object format
                return jsonData.tracks.items.map(track => ({
                    id: track.id,
                    name: track.name,
                    artist: track.artists[0].name, // Get first artist's name
                    album: track.album.name,
                    uri: track.uri // Spotify URI used for saving to playlists
                }));

            });
    },

    // Saves the user's custom playlist to their Spotify account
    // name: playlist name, trackURIs: array of Spotify URIs, description: playlist description
    async savePlaylist(name, trackURIs, description) {
        // Don't save if there's no name or no tracks
        if (!name || !trackURIs.length) {
            return;
        }

        const accessToken = await Spotify.getAccessToken();

        // Step 1: Get the current user's Spotify ID
        return fetch('https://api.spotify.com/v1/me', {
            headers: { Authorization: `Bearer ${accessToken}` }
        })
            .then(response => response.json())
            .then(jsonData => {

                // Step 2: Create a new playlist on the user's account
                return fetch(`https://api.spotify.com/v1/me/playlists`, {
                    method: 'POST',
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name: name, description: description })
                })
                    .then(response => response.json())
                    .then(playlistData => {
                        const playlistId = playlistData.id; // Get the newly created playlist's ID

                        // Step 3: Add tracks to the new playlist using their URIs
                        return fetch(`https://api.spotify.com/v1/playlists/${playlistId}/items`, {
                            method: 'POST',
                            headers: {
                                Authorization: `Bearer ${accessToken}`,
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ uris: trackURIs }) // Send array of track URIs
                        })
                    })
            })
    }
}

export default Spotify;