import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import PokemonCard from '../components/PokemonCard'; 



const PokedexContainer = styled.div`
  padding: 20px;
`;

const Title = styled.h2`
  font-size: 2.5em;
  color: #333;
  text-align: center;
  margin-bottom: 30px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  justify-items: center;
`;

const LoadingMessage = styled.p`
    text-align: center;
    font-size: 1.5em;
    color: #CC0000;
`;


function PokedexPage({ favorites, toggleFavorite }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchPokemon = async () => {
      setLoading(true);
      try {
      
       
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await response.json();
        
        
        const detailedPromises = data.results.map(async (p, index) => {
            const detailResponse = await fetch(p.url);
            const detailData = await detailResponse.json();
            
           
            return {
                id: detailData.id,
                name: detailData.name,
                sprites: detailData.sprites,
                types: detailData.types,
                url: p.url 
            };
        });

        const detailedList = await Promise.all(detailedPromises);
        setPokemonList(detailedList);

      } catch (error) {
        console.error("Error fetching Pokémon list:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []); 

  if (loading) {
    return <LoadingMessage>Cargando Pokémon...</LoadingMessage>;
  }

  return (
    <PokedexContainer>
      <Title>Catálogo Pokedex</Title>
      
      <Grid>
        {pokemonList.map((pokemon) => (
          <PokemonCard 
            key={pokemon.id} 
            pokemon={pokemon}
            
            favorites={favorites} 
            toggleFavorite={toggleFavorite} 
          />
        ))}
      </Grid>
    </PokedexContainer>
  );
}

export default PokedexPage;