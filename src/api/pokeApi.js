


export const getPokemons = async (limit = 20, offset = 0) => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const data = await res.json();
    return data.results; 
};


export const getPokemonDetail = async (urlOrId) => { 
    
    const endpoint = urlOrId.includes('http') 
        ? urlOrId 
        : `https://pokeapi.co/api/v2/pokemon/${urlOrId}`;
        
    const res = await fetch(endpoint);
    return res.json();
};