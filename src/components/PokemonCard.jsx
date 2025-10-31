import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom'; 

// Colores de los tipos (Definición para que la tarjeta se vea bien)
const typeColors = {
  fire: '#FFAD99', grass: '#C0D8B4', electric: '#FFE082', water: '#B3E5FC',
  ground: '#F5DEB3', rock: '#D7CCC8', fairy: '#F8BBD0', poison: '#E1BEE7',
  bug: '#DCEDC8', dragon: '#BBDEFB', psychic: '#FFCDD2', flying: '#E0F7FA',
  fighting: '#D7CCC8', normal: '#F5F5F5', ghost: '#B39DDB', ice: '#B2EBF2',
  steel: '#CFD8DC', dark: '#9E9E9E',
};

const CardContainer = styled.div`
  position: relative; /* Necesario para posicionar el botón de favorito */
  background-color: ${(props) => typeColors[props.$mainType.toLowerCase()] || '#f4f4f4'};
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: transform 0.3s ease-out, box-shadow 0.3s ease-out;
  max-width: 300px;
  margin: auto;
  
  &:hover {
    transform: translateY(-5px); 
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
`;

const PokemonId = styled.span`
  font-size: 1em;
  color: rgba(51, 51, 51, 0.7);
  margin-bottom: 5px;
  font-weight: bold;
`;

const PokemonImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin-bottom: 15px;
  filter: drop-shadow(2px 4px 6px rgba(0,0,0,0.3));
`;

const PokemonName = styled.h3`
  font-size: 1.8em;
  color: #333;
  margin-bottom: 10px;
  text-transform: capitalize;
  text-shadow: 1px 1px 1px rgba(255, 255, 255, 0.5);
`;

const TypeBadges = styled.div`
  display: flex;
  gap: 8px;
`;

const TypeBadge = styled.span`
  background-color: white;
  color: #333;
  padding: 5px 10px;
  border-radius: 20px;
  font-size: 0.9em;
  font-weight: bold;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  text-transform: capitalize;
`;

// NUEVO: Componente para el botón de favoritos
const FavoriteButton = styled.button`
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 1.5em;
    cursor: pointer;
    /* El color cambia si es favorito (rojo) o no (blanco/gris) */
    color: ${props => props.$isFavorite ? '#FF6B6B' : 'rgba(255, 255, 255, 0.8)'}; 
    transition: transform 0.2s;
    z-index: 10;
    
    &:hover {
        transform: scale(1.2);
    }
`;

// NUEVO: Div para el área de la tarjeta que sí navega
const NavigableArea = styled.div`
    width: 100%;
    text-align: center;
    cursor: pointer; /* Solo esta área tiene el cursor de puntero */
`;


// MODIFICADO: Ahora recibe las props de favoritos
function PokemonCard({ pokemon, favorites, toggleFavorite }) {
  const navigate = useNavigate(); 
  
  // Asumimos que el primer elemento de types es el objeto {type: {name: 'tipo'}}
  const mainType = pokemon.types[0]?.type?.name || 'normal'; 
  
  // LÓGICA: Determinamos si el Pokémon es favorito
  const isFavorite = favorites?.some(fav => fav.id === pokemon.id);

  // FUNCIÓN DE NAVEGACIÓN
  const handleCardClick = () => {
      navigate(`/pokemon/${pokemon.name}`); 
  };
  
  // FUNCIÓN PARA GESTIONAR FAVORITOS
  const handleFavoriteClick = (e) => {
      e.stopPropagation(); // ESTO ES CLAVE: Evita que el clic en el botón active la navegación de la tarjeta
      toggleFavorite(pokemon);
  };
  
  return (
    <CardContainer $mainType={mainType}>
      
      {/* BOTÓN DE FAVORITOS (Posicionado en la esquina superior derecha) */}
      <FavoriteButton onClick={handleFavoriteClick} $isFavorite={isFavorite}>
          {isFavorite ? '❤️' : '♡'} 
      </FavoriteButton>
      
      {/* Contenedor clicable para la navegación (el cuerpo de la tarjeta) */}
      <NavigableArea onClick={handleCardClick}>
          <PokemonId>#{String(pokemon.id).padStart(3, '0')}</PokemonId>
          
          <PokemonImage 
            src={pokemon.sprites.front_default} 
            alt={pokemon.name} 
          />
          
          <PokemonName>{pokemon.name}</PokemonName>
      </NavigableArea>
      
      {/* Tipos siempre se muestran */}
      <TypeBadges>
        {pokemon.types.map((typeInfo) => (
          <TypeBadge key={typeInfo.type.name} $type={typeInfo.type.name.toLowerCase()}>
            {typeInfo.type.name}
          </TypeBadge>
        ))}
      </TypeBadges>
    </CardContainer>
  );
}

export default PokemonCard;