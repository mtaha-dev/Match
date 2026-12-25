
export function generateTeams(players) {

    const shuffledPlayers = [...players];

    // Shuffle players randomly
    for (let i = shuffledPlayers.length - 1; i > 0; i--) {

        const random = Math.floor(Math.random() * (i + 1));

        [shuffledPlayers[i], shuffledPlayers[random]] =
            [shuffledPlayers[random], shuffledPlayers[i]];

    }

    const middle = shuffledPlayers.length / 2;

    const team1 = shuffledPlayers.slice(0, middle);
    const team2 = shuffledPlayers.slice(middle);

    return { team1, team2 };
}
