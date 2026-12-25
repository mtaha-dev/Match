
import { useState } from "react";

import PlayerList from "./components/PlayerList";
import TeamCard from "./components/TeamCard";

import { generateTeams } from "./utils/teamGenerator";

import "./App.css";

function App() {

    const [players, setPlayers] = useState([
        "Taha Mohamed",
        "Wadie Saidi",
        "Ennaqui Ilyass",
        "ElMzabite M.Taha",
        "Salah Lamrani",
        "Qayss Ilyass",
        "Adam Bahja",
        "Rayan Lasfar",
        "Haytam Chafik",
        "Yasser Zouhal",
        "Ziyad",
        "Hamza"
        
    ]);

    const [team1, setTeam1] = useState([]);
    const [team2, setTeam2] = useState([]);

    // Reset teams when players change
    function resetTeams() {
        setTeam1([]);
        setTeam2([]);
    }

    // Add player
    function handleAddPlayer(name) {

        const cleanName = name.trim();

        if (
            players.some(
                player => player.toLowerCase() === cleanName.toLowerCase()
            )
        ) {
            alert("This player already exists!");
            return;
        }

        setPlayers([...players, cleanName]);
        resetTeams();
    }

    // Edit player
    function handleEditPlayer(index, newName) {

        const cleanName = newName.trim();

        if (!cleanName) return;

        if (
            players.some(
                (player, i) =>
                    i !== index &&
                    player.toLowerCase() === cleanName.toLowerCase()
            )
        ) {
            alert("This player already exists!");
            return;
        }

        const updatedPlayers = [...players];

        updatedPlayers[index] = cleanName;

        setPlayers(updatedPlayers);
        resetTeams();
    }

    // Delete player
    function handleDeletePlayer(index) {

        const updatedPlayers = players.filter(
            (_, i) => i !== index
        );

        setPlayers(updatedPlayers);
        resetTeams();
    }

    // Generate teams
    function handleGenerateTeams() {

        if (players.length < 2 || players.length % 2 !== 0) {
            return;
        }

        const { team1, team2 } = generateTeams(players);

        setTeam1(team1);
        setTeam2(team2);
    }

    return (

        <div className="container">

            <h1>Random Team Generator</h1>

            <PlayerList
                players={players}
                onAdd={handleAddPlayer}
                onEdit={handleEditPlayer}
                onDelete={handleDeletePlayer}
            />

            <div className="generate-section">

                <p>
                    Total Players: {players.length}
                </p>

                {players.length % 2 !== 0 && (
                    <p className="warning">
                        Add or remove a player to get an even number.
                    </p>
                )}

                <button
                    onClick={handleGenerateTeams}
                    disabled={players.length < 2 || players.length % 2 !== 0}
                >
                    Generate Teams
                </button>

            </div>

            <div className="teams">

                <TeamCard
                    teamName="Team 1"
                    players={team1}
                />

                <TeamCard
                    teamName="Team 2"
                    players={team2}
                />

            </div>

        </div>
    );
}

export default App;
