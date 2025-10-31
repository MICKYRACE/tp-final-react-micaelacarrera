import React from 'react';
import styled from 'styled-components';
import PokemonCard from '../components/PokemonCard'; // Importamos el componente de tarjeta
import { useNavigate } from 'react-router-dom';

const FavoritesContainer = styled.div`
  padding: 40px 20px;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.5em;
  color: #333;
  margin-bottom: 30px;
`;

const PokemonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  justify-items: center;
  margin-top: 40px;
`;

const EmptyMessage = styled.p`
    font-size: 1.2em;
    color: #777;
    margin-top: 50px;
`;

const BackButton = styled.button`
    background-color: #f00040; /* Rojo distintivo de favoritos */
    color: white;
    border: none;
    border-radius: 8px;
    padding: 12px 25px;
    font-size: 1.1em;
    font-weight: bold;
    cursor: pointer;
    margin-top: 25px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    transition: background-color 0.3s ease, transform 0.2s;

    &:hover {
        background-color: #cc0033;
        transform: translateY(-2px);
    }
`;


// Este componente recibe la lista de favoritos y la función de toggle desde App.jsx
function FavoritesPage({ favorites, toggleFavorite }) {
    const navigate = useNavigate();

    return (
        <FavoritesContainer>
            <Title>❤️ Mis Pokémon Favoritos</Title>
            <p style={{color: '#555'}}>Aquí puedes ver todos los Pokémon que has marcado como favoritos.</p>

            {favorites.length === 0 ? (
                // 1. Mostrar mensaje si la lista está vacía
                <>
                    <EmptyMessage>
                        Aún no has añadido ningún Pokémon. ¡Ve al Pokedex y marca tus preferidos!
                    </EmptyMessage>
                    <BackButton onClick={() => navigate('/pokedex')}>
                        Explorar el Pokedex
                    </BackButton>
                </>
            ) : (
                // 2. Mostrar la cuadrícula de favoritos
                <PokemonGrid>
                    {favorites.map((pokemon) => (
                        // 3. Renderizamos las tarjetas, reutilizando PokemonCard
                        <PokemonCard 
                            key={pokemon.id} 
                            pokemon={pokemon} 
                            favorites={favorites} 
                            toggleFavorite={toggleFavorite}
                        />
                    ))}
                </PokemonGrid>
            )}
        </FavoritesContainer>
    );
}

export default FavoritesPage;