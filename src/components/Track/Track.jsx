// Track component - displays a single track with artist, song name, and album
// Shows either an "Add to Playlist" or "Remove from Playlist" button depending on context
import React from "react";
import styles from "./Track.module.css";

function Track({ id, name, artist, album, uri, onAddTrack, onRemoveTrack, isInPlaylist }) {

    return (
        <div className={styles.container}>
            {/* Track info - artist is displayed largest, followed by name and album */}
            <div>
                <h3>{artist}</h3>
                <h4>{name}</h4>
                <h5>{album}</h5>
            </div>

            {/* Conditionally render button based on whether track is in the playlist
                isInPlaylist=true: show Remove button
                isInPlaylist=false: show Add button */}
            {isInPlaylist ? (
                <button className={styles.button} onClick={() => onRemoveTrack({ id, name, artist, album })}>Remove from Playlist</button>
            ) : (<button className={styles.button} onClick={() => onAddTrack({ id, name, artist, album, uri })}>Add to Playlist</button>
            )}

        </div>
    );
}

export default Track;