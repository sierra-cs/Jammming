// SearchResults component - displays the list of tracks returned from a Spotify search
// Passes search results down to Tracklist with isInPlaylist=false to show "Add to Playlist" buttons
import React from "react";
import Tracklist from "../Tracklist/Tracklist";
import styles from "./SearchResults.module.css";

function SearchResults({ searchResults, onAddTrack, isInPlaylist }) {

    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>Results</h2>

            {/* Tracklist renders each track with an "Add to Playlist" button */}
            <Tracklist tracks={searchResults} onAddTrack={onAddTrack} isInPlaylist={false} />
        </div>
    );

}

export default SearchResults;