// Tracklist component - maps over an array of tracks and renders a Track component for each one
// Used by both SearchResults and Playlist to display their respective track lists
import React from "react";
import Track from "../Track/Track";
import styles from "./Tracklist.module.css";

function Tracklist({ tracks, onAddTrack, onRemoveTrack, isInPlaylist }) {
    return (
        <div>
            {/* Map over the tracks array and render a Track component for each track
                key prop is required by React to efficiently update the DOM */}
            {tracks.map((singleTrack) => (
                <Track
                    key={singleTrack.id}            // Unique identifier for React's rendering
                    id={singleTrack.id}             // Track ID used for remove functionality
                    name={singleTrack.name}         // Song name
                    artist={singleTrack.artist}     // Artist name
                    album={singleTrack.album}       // Album name
                    uri={singleTrack.uri}           // Spotify URI used for saving to playlists
                    onAddTrack={onAddTrack}         // Handler for adding track to playlist
                    onRemoveTrack={onRemoveTrack}   // Handler for removing track from playlist
                    isInPlaylist={isInPlaylist}     // Determines which button to show
                />
            ))}
        </div>
    );
}

export default Tracklist;