export  const PokemonCards = ({pokemonData}) =>{
return <li className="pokemon-card  " >
    <figure>
        <img className="pokemon-image" src={pokemonData.sprites.other.dream_world.front_default} alt={pokemonData.name} />
    </figure>
    <h1 className="pokemon-name">{pokemonData.name}</h1>
    <div className="pokemon-info pokemon-highlight">
        <p>
            {pokemonData.types.map((curPokemon)=> curPokemon.type.name).join(", ")}
        </p>
    </div>
    <div className="pokemon-info pokemon-highlight">
        <p>
        <p className="pokemon-info move">  <span>Moves: <span> {pokemonData.moves.slice(0,1).map((curPokemon)=> curPokemon.move.name).join(", ")}</span></span></p>
        </p>
    </div>

    <div className="grid-three-cols">
        <p className="pokemon-info">
            <span>Height: <span>{pokemonData.height}</span></span>
        </p>
       
        <p className="pokemon-info">  <span>Height: <span>{pokemonData.height}</span></span></p>
        <p className="pokemon-info">  <span>Height: <span>{pokemonData.height}</span></span></p>
        <p className="pokemon-info">  <span>Height: <span>{pokemonData.height}</span></span></p>
    </div>
</li>
};