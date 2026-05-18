// Playlist component - displays the user's custom playlist
// Allows users to rename the playlist, add a description, remove tracks, and save to Spotify
import React from "react";
import Tracklist from "../Tracklist/Tracklist";
import styles from "./Playlist.module.css";

function Playlist({ playlistTracks, playlistName, onRemoveTrack, isInPlaylist, handleNameChange, savePlaylist, description, handleDescriptionChange }) {

    return (
        <div className={styles.container}>
            {/* Editable playlist name input - user can click and type to rename */}
            <div>
                <input className={styles.heading} type="text" value={playlistName} onChange={handleNameChange} />
            </div>

            {/* Editable playlist description input */}
            <div>
                <input className={styles.notes} type="text" value={description} onChange={handleDescriptionChange} />
            </div>
            {/* Tracklist displays the playlist tracks with remove buttons */}
            <Tracklist tracks={playlistTracks} onRemoveTrack={onRemoveTrack} isInPlaylist={true} />

            {/* Save button - sends the playlist to the user's Spotify account */}
            <button className={styles.button} onClick={savePlaylist}>Save to Spotify</button>
        </div>
    );
}

export default Playlist;