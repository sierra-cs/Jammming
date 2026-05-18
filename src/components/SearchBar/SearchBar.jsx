// SearchBar component - allows users to type a search term and trigger a Spotify search
import React from "react";
import styles from "./SearchBar.module.css";

function SearchBar({ searchTerm, onTermChange, onSearch }) {

    return (
        <div>
            {/* Controlled input - updates searchTerm state as the user types */}
            <input
                type="text"
                placeholder="Enter a Song, Album, or Artist"
                className={styles.input}
                value={searchTerm}
                onChange={(e) => onTermChange(e.target.value)}
            />

            {/* Search button - triggers the Spotify search with the current search term */}
            <button className={styles.button} onClick={() => onSearch(searchTerm)}>Search</button>
        </div>
    );
}

export default SearchBar;