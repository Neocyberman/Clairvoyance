
import React, { useState } from 'react';
import C_Input from './C_Input';
import C_Scry from './C_Scry';

function Home() {
 const [words, setWords] = useState([]);

    async function handleLyricsFound(lyrics) {
        try {
            const response = await fetch("http://127.0.0.1:5000/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ content: lyrics })
            });

            if (!response.ok) {
                throw new Error("Unable to process lyrics.");
            }

            const data = await response.json();
            console.log(data);
            setWords(data || []);

            console.log("Lemmatized words:", data);
        } catch (error) {
            console.error("Lemmatization error:", error);
        }
    }

    return (
        <div>
            <h2>Home</h2>
            <C_Input onLyricsFound={handleLyricsFound} />
            <C_Scry words={words} />
        </div>
    );
}
export default Home;
