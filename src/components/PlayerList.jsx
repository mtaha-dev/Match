
import { useState } from "react";

function PlayerList({ players, onAdd, onEdit, onDelete }) {

    const [newPlayer, setNewPlayer] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingName, setEditingName] = useState("");

    function handleAdd(e) {
        e.preventDefault();

        if (!newPlayer.trim()) return;

        onAdd(newPlayer);
        setNewPlayer("");
    }

    function handleEdit(index) {
        setEditingIndex(index);
        setEditingName(players[index]);
    }

    function handleSave(index) {
        if (!editingName.trim()) return;

        onEdit(index, editingName);

        setEditingIndex(null);
        setEditingName("");
    }

    return (
        <div className="player-list">

            <h2>Players ({players.length})</h2>

            <form onSubmit={handleAdd} className="add-player">

                <input
                    type="text"
                    placeholder="Enter player name..."
                    value={newPlayer}
                    onChange={(e) => setNewPlayer(e.target.value)}
                />

                <button type="submit">
                    Add Player
                </button>

            </form>

            <div className="players">

                {players.map((player, index) => (

                    <div className="player-item" key={index}>

                        {editingIndex === index ? (

                            <>
                                <input
                                    value={editingName}
                                    onChange={(e) =>
                                        setEditingName(e.target.value)
                                    }
                                />

                                <button onClick={() => handleSave(index)}>
                                    Save
                                </button>

                                <button
                                    onClick={() => setEditingIndex(null)}
                                >
                                    Cancel
                                </button>
                            </>

                        ) : (

                            <>
                                <span>{player}</span>

                                <div className="player-actions">

                                    <button
                                        onClick={() => handleEdit(index)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => onDelete(index)}
                                    >
                                        Delete
                                    </button>

                                </div>
                            </>

                        )}

                    </div>

                ))}

                {players.length === 0 && (
                    <p>No players available.</p>
                )}

            </div>

        </div>
    );
}

export default PlayerList;
