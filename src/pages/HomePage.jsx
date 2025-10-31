import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';


const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;


const glow = keyframes`
  0%, 100% {
    filter: drop-shadow(0 0 5px rgba(255, 255, 0, 0.7));
    opacity: 1;
  }
  50% {
    filter: drop_shadow(0 0 15px rgba(255, 255, 0, 1)) drop_shadow(0 0 30px rgba(255, 140, 0, 0.5));
    opacity: 0.9;
  }
`;


const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.01); }
  100% { transform: scale(1); }
`;



const HomeContainer = styled.div`
  padding: 60px 20px;
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  animation: ${pulse} 8s infinite ease-in-out;
`;

const HeroSection = styled.section`
  margin-bottom: 50px;
  
  h1 {
    font-size: 3.5em;
    color: #CC0000; /* Rojo Pokémon */
    margin-bottom: 10px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px; /* Espacio para los iconos */
  }

  h2 {
    font-size: 1.5em;
    color: #333;
    font-weight: 300;
  }
`;


const PokemonLogo = styled.svg`
    width: 60px; 
    height: 60px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
    transition: transform 0.3s;
    /* Aseguramos que el SVG sea un bloque y no tenga padding o margin extra */
    display: block; 

    &:hover {
        transform: rotate(360deg) scale(1.1); 
        animation: ${rotate} 0.8s linear infinite; 
    }
`;

const PurposeSection = styled.section`
  margin-bottom: 50px;
  text-align: left;
  
  h3 {
    font-size: 2em;
    color: #333;
    border-bottom: 3px solid #FFDE00; /* Amarillo Pokémon */
    display: inline-block;
    padding-bottom: 5px;
    margin-bottom: 20px;
  }

  p {
    font-size: 1.1em;
    line-height: 1.6;
    color: #555;
    margin-bottom: 15px;
  }
`;

const FeatureCard = styled.div`
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    border-radius: 10px;
    margin-bottom: 10px;
    background-color: #f7f7f7;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    
    span {
        font-size: 1.5em;
    }
    strong {
        color: #CC0000;
    }
`;

const CallToAction = styled(Link)`
  background-color: #FFDE00; /* Amarillo vibrante */
  color: #333;
  padding: 15px 30px;
  font-size: 1.2em;
  font-weight: bold;
  border-radius: 50px;
  text-decoration: none;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 6px 10px rgba(0, 0, 0, 0.2);
    background-color: #FFD54F; 
  }
`;

// --- Componentes SVG Reutilizables ---


const PokeballLogoSVG = () => (
    <PokemonLogo viewBox="0 0 100 100">
       
        <circle cx="50" cy="50" r="40" fill="#FFFFFF" stroke="#333333" strokeWidth="3" />
        
        
        <path d="M 10 50 A 40 40 0 0 1 90 50 L 50 50 Z" fill="#CC0000" /> 
        
        
        <rect x="10" y="47.5" width="80" height="5" fill="#333333" />
        
        
        <circle cx="50" cy="50" r="10" fill="#333333" />
        
        
        <circle cx="50" cy="50" r="6" fill="#FFFFFF" stroke="#333333" strokeWidth="2" />
    </PokemonLogo>
);


const ElectricLogoSVG = () => (
    <PokemonLogo viewBox="0 0 24 24">
        <path 
            fill="#FFDE00" 
            stroke="#CC0000" 
            strokeWidth="1.5"
            d="M13 1.967l-6 10.033h4l-4 10.033 11-14.033h-4l6-6z"
        />
    </PokemonLogo>
);

const GrassLogoSVG = () => (
    <PokemonLogo viewBox="0 0 24 24">
        <path 
            fill="#4CAF50" 
            stroke="#388E3C" 
            strokeWidth="1.5"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" /* Círculo de fondo */
            opacity="0.2"
        />
        <path 
            fill="#4CAF50" 
            stroke="#388E3C" 
            strokeWidth="1.5"
            d="M17.43 5.43c.8-.8 2.07-.75 2.82.1.8.85.74 2.15-.1 2.86l-9 9c-.77.77-2.05.77-2.83 0l-1.5-1.5c-.77-.77-.77-2.03 0-2.8L12.5 5.5l.5-.5c.78-.78 2.05-.78 2.83 0l1.6 1.6L16.2 9.2l-.5.5c-.2.2-.5.2-.7 0l-2.3-2.3c-.2-.2-.5-.2-.7 0l-1.6 1.6c-.2.2-.2.5 0 .7l.5.5 1.5 1.5c.2.2.5.2.7 0l1.6-1.6c-.2-.2.5-.2.7 0l.5.5c-.2.2.5.2.7 0l1.5-1.5c-.2-.2-.2-.5 0-.7L17.43 5.43zM15 13c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1z"
            transform="scale(0.8) translate(3, 3)" /* Ajuste para centrar el icono de hoja */
        />
        <path 
            fill="#FFFFFF" 
            d="M 12 12 V 24 L 24 12 Z" 
            opacity="0"
        />
        <path 
            fill="#388E3C" 
            d="M10 12l2 2 2-2V8H10z" 
            transform="translate(0, 0)"
            opacity="0"
        />
        <path 
            fill="#4CAF50" 
            d="M16 12l-2-2-2 2h4z" 
            transform="translate(0, 0)"
            opacity="0"
        />
    </PokemonLogo>
);


function HomePage() {
  return (
    <HomeContainer>
      <HeroSection>
       
        <h1>
          <PokeballLogoSVG />
          Tu Centro Pokémon de Gestión
          <PokeballLogoSVG />
        </h1>
        <h2>Gestiona tus pokémon, items y misiones de entrenamiento de forma eficiente.</h2>
      </HeroSection>

      <PurposeSection>
        <h3>¡Lleva tu Aventura Pokémon al Siguiente Nivel!</h3>
        <p>Esta es tu base de operaciones. Una herramienta diseñada para entrenadores que buscan la excelencia. Usa estas funciones para mantener un control exhaustivo y eficiente de tu progreso.</p>
        <FeatureCard>
          <span role="img" aria-label="Registro de Pokémon">📝</span>
          <p><strong>Registro de Pokémon:</strong> **Registra el estado, nivel, habilidades y movimientos** de cada pokémon en tu equipo. Sabrás exactamente cuándo están listos para la próxima batalla.</p>
        </FeatureCard>
        <FeatureCard>
          <span role="img" aria-label="Bag">🎒</span>
          <p><strong>Inventario de Ítems:</strong> **Nunca te quedes sin pociones.** Controla tus existencias de bayas, vitaminas, medicinas y MTs. ¡Mantén tu mochila organizada!</p>
        </FeatureCard>
        <FeatureCard>
          <span role="img" aria-label="Gym">💪</span>
          <p><strong>Registro de Entrenamientos:</strong> **Planifica rutas de entrenamiento y sesiones de mejora de EVs.** Registra las batallas clave para analizar el rendimiento de tu equipo y mejorar tus estrategias.</p>
        </FeatureCard>
        <p>Empieza a usar estas herramientas hoy mismo para organizar tu equipo y prepararte para ser el Campeón de la Liga Pokémon.</p>
      </PurposeSection>
      
      <CallToAction to="/pokedex"> {/* Mantenemos la ruta /pokedex ya que es la navegación. */}
        ¡Comienza tu Aventura!
      </CallToAction>
    </HomeContainer>
  );
}

export default HomePage;