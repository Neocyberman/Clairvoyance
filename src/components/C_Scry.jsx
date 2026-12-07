
import { useEffect, useState } from "react";

export default function C_Scry({ words = [], onCardsLoaded }) {
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getCards() {
            const searchWords = words
                .filter(word => typeof word === "string" && word.trim())
                .slice(0, 10);

            if (searchWords.length === 0) {
                setCards([]);
                if (onCardsLoaded) {
                    onCardsLoaded([]);
                }
                return;
            }

            setLoading(true);
            setError("");

            try {
                const query = searchWords
                    .map(word => `art:${word.trim()}`)
                    .join(" OR ");

                const url = `https://api.scryfall.com/cards/search?q=${encodeURIComponent(query)}`;

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Unable to retrieve cards from Scryfall.");
                }

                const data = await response.json();

                const cardResults = data.data.map(card => ({
                    id: card.id,
                    name: card.name,
                    image: card.image_uris?.normal ||
                        card.card_faces?.[0]?.image_uris?.normal ||
                        ""
                }));

                setCards(cardResults);

                if (onCardsLoaded) {
                    onCardsLoaded(cardResults);
                }

                console.log("Scryfall cards:", cardResults);

            } catch (err) {
                setError(err.message);
                setCards([]);
            } finally {
                setLoading(false);
            }
        }

        getCards();
    }, [words, onCardsLoaded]);

    return (
        <div>
            {loading && <p>Loading cards...</p>}

            {error && <p>{error}</p>}

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
                gap: "20px",
                padding: "20px"
            }}>
                {cards.slice(0, 10).map(card => (
                    <div key={card.id}>
                        {card.image && (
                            <img
                                src={card.image}
                                alt={card.name}
                                style={{
                                    width: "100%",
                                    borderRadius: "10px"
                                }}
                            />
                        )}
                        <p>{card.name}</p>
                    </div>
                ))}
            </div>

            {!loading && !error && words.length > 0 && cards.length === 0 && (
                <p>No cards found.</p>
            )}
        </div>
    );
}
