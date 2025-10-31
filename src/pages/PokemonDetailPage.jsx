// src/pages/PokemonDetailPage.jsx - CÓDIGO COMPLETO CORREGIDO

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
// IMPORTACIÓN CORREGIDA: Se usa el nombre de función unificado
import { getPokemonDetail } from '../api/pokeApi' 

// Colores de los tipos (usados en los badges)
const typeColors = {
  fire: '#FFAD99', grass: '#C0D8B4', electric: '#FFE082', water: '#B3E5FC',
  ground: '#F5DEB3', rock: '#D7CCC8', fairy: '#F8BBD0', poison: '#E1BEE7',
  bug: '#DCEDC8', dragon: '#BBDEFB', psychic: '#FFCDD2', flying: '#E0F7FA',
  fighting: '#D7CCC8', normal: '#F5F5F5', ghost: '#B39DDB', ice: '#B2EBF2',
  steel: '#CFD8DC', dark: '#9E9E9E',
};

const DetailContainer = styled.div`
  padding: 40px 20px;
  background-color: white; /* Tema claro */
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const BackButton = styled.button`
  background-color: #61dafb;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 1em;
  cursor: pointer;
  margin-bottom: 30px;
  transition: background-color 0.3s ease, transform 0.2s ease;

  &:hover {
    background-color: #4fa3d1;
    transform: translateY(-2px);
  }
`;

const PokemonInfoCard = styled.div`
  background-color: #f8f8f8; /* Un gris muy claro para el fondo del detalle */
  border-radius: 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  padding: 30px;
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 700px;
  width: 100%;
  border: 1px solid #eee;
`;

const PokemonImage = styled.img`
  width: 200px;
  height: 200px;
  object-fit: contain;
  margin-bottom: 20px;
  filter: drop-shadow(0px 0px 8px rgba(0,0,0,0.2));
`;

const PokemonName = styled.h2`
  font-size: 3em;
  color: #333;
  margin-bottom: 10px;
  text-transform: capitalize;
`;

const PokemonId = styled.span`
  font-size: 1.5em;
  color: #777;
  margin-bottom: 20px;
`;

const TypeBadges = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 25px;
`;

const TypeBadge = styled.span`
  background-color: ${(props) => typeColors[props.$type] || '#666'};
  color: #333;
  padding: 8px 15px;
  border-radius: 25px;
  font-size: 1em;
  font-weight: bold;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  text-transform: capitalize;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  width: 100%;
  margin-bottom: 30px;

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background-color: white;
  padding: 15px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
`;

const InfoLabel = styled.span`
  font-weight: bold;
  color: #555;
  font-size: 0.9em;
  margin-bottom: 5px;
`;

const InfoValue = styled.span`
  font-size: 1.1em;
  color: #333;
  text-transform: capitalize;
`;

const StatsSection = styled.div`
  width: 100%;
  margin-top: 30px;
  text-align: left;
`;

const StatsTitle = styled.h3`
  font-size: 2em;
  color: #333;
  margin-bottom: 20px;
`;

const StatBarContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  font-size: 1em;
  color: #555;
`;

const StatName = styled.span`
  width: 80px;
  font-weight: bold;
  text-transform: uppercase;
`;

const StatBarBackground = styled.div`
  flex-grow: 1;
  height: 12px;
  background-color: #eee;
  border-radius: 6px;
  margin-left: 15px;
  position: relative;
  overflow: hidden;
`;

const StatBarFill = styled.div`
  height: 100%;
  width: ${(props) => (props.$value / 255) * 100}%; 
  background-color: ${(props) => {
    if (props.$value > 150) return '#4CAF50'; 
    if (props.$value > 100) return '#8BC34A'; 
    if (props.$value > 70) return '#FFEB3B'; 
    if (props.$value > 40) return '#FFC107'; 
    return '#FF5722'; 
  }};
  border-radius: 6px;
  transition: width 0.5s ease-out;
`;

const StatValue = styled.span`
  width: 40px;
  text-align: right;
  font-weight: bold;
  color: #333;
`;

const AudioPlayerButton = styled.button`
  background-color: #FF1493; 
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 25px;
  font-size: 1.1em;
  cursor: pointer;
  margin-top: 30px;
  transition: background-color 0.3s ease, transform 0.2s ease, box-shadow 0.3s ease;
  box-shadow: 0 0 10px 3px rgba(255, 20, 147, 0.5); /* Sombra suave para el botón */

  &:hover {
    background-color: #CC007A;
    transform: translateY(-3px);
  }

  &:disabled {
    background-color: #cccccc;
    box-shadow: none;
    cursor: not-allowed;
  }
`;

const LoadingErrorText = styled.p`
  font-size: 1.5em;
  color: #D32F2F;
  margin-top: 50px;
`;


function PokemonDetailPage() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [audioPlaying, setAudioPlaying] = useState(false); 

  useEffect(() => {
      const fetchDetail = async () => {
          setLoading(true);
          setError(null);
          
          try {
              // LLAMADA CORREGIDA: Usa getPokemonDetail con el parámetro 'name' de la URL
              const data = await getPokemonDetail(name); 
              
              if (data) {
                  // Mapeo de datos (asumiendo que necesitas hacer esto para que coincida con tus componentes)
                  const mappedData = {
                      id: data.id,
                      name: data.name,
                      // Imagen: Usa la URL del sprite frontal
                      image: data.sprites.other['official-artwork'].front_default || data.sprites.front_default,
                      height: data.height,
                      weight: data.weight,
                      base_experience: data.base_experience,
                      abilities: data.abilities.map(a => a.ability.name),
                      types: data.types.map(t => t.type.name),
                      // Stats: Mapea a un array de {name: "hp", value: 45}
                      stats: data.stats.map(s => ({ 
                          name: s.stat.name.replace('-', ' '), 
                          value: s.base_stat 
                      })),
                      // Grito (Cry): Si existe, si no, usa el placeholder de la API
                      cries: data.cries?.latest || null, 
                  };
                  setPokemon(mappedData);
              } else {
                  setError('No se pudo encontrar el Pokémon.');
              }
          } catch (err) {
              console.error("Error al obtener detalle:", err);
              setError('Hubo un error al cargar el detalle.');
          } finally {
              setLoading(false);
          }
      };

      // Se llama a la función asíncrona dentro del useEffect
      fetchDetail();
  }, [name]); // La dependencia 'name' es correcta

  const playCry = () => {
    // La lógica de playCry es correcta, pero se modificó para usar 'pokemon.cries' mapeado
    if (pokemon?.cries) {
      const audio = new Audio(pokemon.cries);
      audio.volume = 0.3; 
      audio.play();
      audio.onplaying = () => setAudioPlaying(true);
      audio.onended = () => setAudioPlaying(false);
      audio.onerror = () => {
        console.error("Error playing audio.");
        setAudioPlaying(false);
        alert("No se pudo reproducir el sonido del Pokémon.");
      };
    } else {
      alert("Este Pokémon no tiene sonido disponible.");
    }
  };

  if (loading) return <DetailContainer><LoadingErrorText>Cargando detalle del Pokémon...</LoadingErrorText></DetailContainer>;
  if (error) return <DetailContainer><LoadingErrorText>{error}</LoadingErrorText><BackButton onClick={() => navigate('/pokedex')}>Volver al Listado</BackButton></DetailContainer>;
  if (!pokemon) return null; 

  return (
    <DetailContainer>
      <BackButton onClick={() => navigate('/pokedex')}>Volver al Listado</BackButton>
      <PokemonInfoCard>
        <PokemonImage 
            // Usa la propiedad 'image' mapeada
            src={pokemon.image} 
            alt={pokemon.name} 
        />
        <PokemonName>{pokemon.name}</PokemonName>
        <PokemonId>#{String(pokemon.id).padStart(3, '0')}</PokemonId>
        <TypeBadges>
          {/* El mapeo de tipos es correcto */}
          {pokemon.types.map((type) => (
            <TypeBadge key={type} $type={type.toLowerCase()}>{type}</TypeBadge>
          ))}
        </TypeBadges>

        <InfoGrid>
          <InfoItem>
            <InfoLabel>Altura:</InfoLabel>
            {/* Las divisiones por 10 son correctas (dm a m, hg a kg) */}
            <InfoValue>{(pokemon.height / 10).toFixed(1)} m</InfoValue> 
          </InfoItem>
          <InfoItem>
            <InfoLabel>Peso:</InfoLabel>
            <InfoValue>{(pokemon.weight / 10).toFixed(1)} kg</InfoValue> 
          </InfoItem>
          <InfoItem>
            <InfoLabel>Experiencia Base:</InfoLabel>
            <InfoValue>{pokemon.base_experience}</InfoValue>
          </InfoItem>
          <InfoItem>
            <InfoLabel>Habilidades:</InfoLabel>
            {/* El mapeo de habilidades es correcto */}
            <InfoValue>{pokemon.abilities.map(ability => ability.replace('-', ' ')).join(', ')}</InfoValue>
          </InfoItem>
        </InfoGrid>

        <AudioPlayerButton onClick={playCry} disabled={audioPlaying}>
          {audioPlaying ? 'Reproduciendo...' : 'Reproducir Grito Pokémon'}
        </AudioPlayerButton>

        <StatsSection>
          <StatsTitle>Estadísticas Base</StatsTitle>
          {/* El mapeo de stats es correcto */}
          {pokemon.stats.map((stat) => (
            <StatBarContainer key={stat.name}>
              <StatName>{stat.name}</StatName>
              <StatBarBackground>
                <StatBarFill $value={stat.value} />
              </StatBarBackground>
              <StatValue>{stat.value}</StatValue>
            </StatBarContainer>
          ))}
        </StatsSection>
      </PokemonInfoCard>
    </DetailContainer>
  );
}

export default PokemonDetailPage;