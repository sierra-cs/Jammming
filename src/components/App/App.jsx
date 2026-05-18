import React from 'react';
import { useState } from 'react';
import styles from './App.module.css';
import Playlist from "../Playlist/Playlist";
import SearchBar from "../SearchBar/SearchBar";
import SearchResults from "../SearchResults/SearchResults";
import Spotify from '../../utils/Spotify';

// Root component - manages all state and passes data down to child componets
function App() {
    // Stores the list of tracks returned from a Spotify search
    const [searchResults, setSearchResults] = useState([]);

    // Stores the tracks the user has added to their custom playlist
    const [playlistTracks, setPlaylistTracks] = useState([]);

    // Stores the name of the user's custom playlist
    const [playlistName, setPlaylistName] = useState("My Playlist");

    // Stoes the description of the user's custom playlist
    const [description, setDescription] = useState('Description');

    // Stores the current search term typed in the search bar
    const [searchTerm, setSearchTerm] = useState('');

    // Updates the playlist name as the user types in the playlist name input
    function handleNameChange(e) {
        setPlaylistName(e.target.value);
    }

    // Updates the playlist description as the user types in the description input
    function handleDescriptionChange(e) {
        setDescription(e.target.value);
    }

    // Adds a track to the playlist - checks for duplicates using uri before adding
    const onAddTrack = (track) => {
        if (playlistTracks.some(existingTrack => existingTrack.uri === track.uri)) {
            return;
        }
        setPlaylistTracks(prevTracks => [track, ...prevTracks]);
    };

    // Removes a track from the playlist by filtering out the matching track id
    const onRemoveTrack = (trackToRemove) => {
        setPlaylistTracks((tracks) => tracks.filter((track) => track.id !== trackToRemove.id));
    };

    // Saves the current playlist to the user's Spotify account
    // then resets the playlist name, tracks, and description back to defaults
    const savePlaylist = async () => {
        const trackURIs = playlistTracks.map(track => track.uri);
        await Spotify.savePlaylist(playlistName, trackURIs, description);
        setPlaylistName("New Playlist");
        setPlaylistTracks([]);
        setDescription("Description");
    };

    // Searches Spotify for tracks matching the search term
    // and updates searchResults state with the returned tracks
    const handleSearch = async (term) => {
        const results = await Spotify.search(term);
        setSearchResults(results);
    };

    

    return (
        <div className={styles.container}>
            {/* Header section containing the app title and search bar */}
            <div className={styles.header}>
                <h2 className={styles.title}>Jammming</h2>
                <SearchBar searchTerm={searchTerm} onTermChange={setSearchTerm} onSearch={handleSearch} />
            </div>

            {/* Main content area with search results on the left and playlist on the right */}
            <div className={styles.resultsContainer}>
                <SearchResults searchResults={searchResults} onAddTrack={onAddTrack} />
                <Playlist playlistTracks={playlistTracks} playlistName={playlistName} onRemoveTrack={onRemoveTrack} handleNameChange={handleNameChange} savePlaylist={savePlaylist} description={description} handleDescriptionChange={handleDescriptionChange} />
            </div>
        </div>
    );
}

export default App;