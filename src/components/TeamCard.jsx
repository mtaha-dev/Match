
function TeamCard({ teamName, players }) {

    return (
        <div className="team">

            <h2>{teamName}</h2>

            {players.map((player, index) => (

                <p key={index}>
                    {index + 1}. {player}
                </p>

            ))}

            <p>Total: {players.length} players</p>

        </div>
    );
}

export default TeamCard;
