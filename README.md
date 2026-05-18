# Jammming by SierraCS Studio

A React web application that allows users to search the Spotify library, create custom playlists, and save them directly to their Spotify account.

![Jammming Screenshot](public/screenshot.png)

---

## Features

- 🔍 **Search Spotify** - Search for songs by title, artist, or album
- ➕ **Build a Playlist** - Add tracks from search results to a custom playlist
- ➖ **Remove Tracks** - Remove songs from your playlist
- ✏️ **Rename Your Playlist** - Click the playlist name to edit it
- 📝 **Add a Description** - Give your playlist a custom description
- 💾 **Save to Spotify** - Export your playlist directly to your Spotify account
- 🔄 **Duplicate Prevention** - Adding the same song twice is blocked automatically

---

## Technologies Used

- **React** - Component-based UI
- **Vite** - Build tool and development server
- **CSS Modules** - Scoped component styling
- **Spotify Web API** - Search and playlist management
- **PKCE Authorization Flow** - Secure OAuth authentication (replaces deprecated Implicit Grant Flow)

---

## Getting Started

### Prerequisites
- Node.js installed
- A Spotify account (premium required Web API)
- A Spotify Developer account

### Installation

1. Clone the repository:
2. Navigate into the project folder
3. Install dependencies
4. Create a `.env` file in the root of the project
5. Set up your Spotify Developer app:
   - Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Create a new app
   - Add your redirect URI (e.g. `http://127.0.0.1:5173`) under app settings
   - Copy your Client ID into the `.env` file

6. Start the development server
7. 7. Open your browser and navigate to `http://127.0.0.1:5173`

---

## Usage

1. The app will prompt you to log in with your Spotify account
2. Search for a song, artist, or album using the search bar
3. Click **Add to Playlist** to add tracks to your custom playlist
4. Click the playlist name or description to edit them
5. Click **Save to Spotify** to export the playlist to your Spotify account

---

## Environment Variables

This project requires the following environment variable:

| Variable | Description |
|---|---|
| `VITE_SPOTIFY_CLIENT_ID` | Your Spotify app's Client ID from the Developer Dashboard |

---

## Author

**Sierra Stephenson** - [SierraCS Studio](https://github.com/sierra-cs)

---

## Acknowledgements

Built as part of the Codecademy Front-End Engineer Career Path.
