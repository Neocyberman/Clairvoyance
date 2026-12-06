
import { useState } from "react";
import LemmaB from "./Lemma_B";

export default function C_Input({ onLyricsFound }) {
    const [artist, setArtist] = useState("");
    const [song, setSong] = useState("");
    const [lyrics, setLyrics] = useState("");
    const [error, setError] = useState("");

    async function getLyrics() {
        if (!artist.trim() || !song.trim()) {
            setError("Enter both artist name and song title.");
            return;
        }

        setError("");
        setLyrics("Loading...");


        try {
            const url = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(song)}`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Lyrics not found.");
            }

            const data = await response.json();

            const foundLyrics = data.plainLyrics || data.syncedLyrics;

            if (!foundLyrics) {
                throw new Error("No lyrics available.");
            }

            setLyrics(foundLyrics);

            if (onLyricsFound) {
                onLyricsFound(foundLyrics);
            }

        } catch (err) {
            setLyrics("");
            setError(err.message);
        }
    }

    return (
        <div>
            <h2>Find Song Lyrics</h2>

            <input
                type="text"
                placeholder="Artist name"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
            />

            <input
                type="text"
                placeholder="Song title"
                value={song}
                onChange={(e) => setSong(e.target.value)}
            />

            <button type="button" onClick={getLyrics}>
                Get Lyrics
            </button>

            {error && <p>{error}</p>}

            <pre style={{ whiteSpace: "pre-wrap" }}>
                {lyrics}
            </pre>
            <LemmaB song={lyrics}/>
        </div>
    );
}
