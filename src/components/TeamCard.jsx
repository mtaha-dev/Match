
function TeamCard({ teamName, players }) {

    return (
        <div className="team">

            <h2>{teamName} <small>( {players.length} players )</small></h2>

            {players.map((player, index) => (

                <p key={index}>
                    {index + 1}. {player}
                </p>

            ))}

        </div>
    );
}

export default TeamCard;
