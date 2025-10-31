import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';


const essays = [
  {
    id: 'legendary_psyche',
    title: 'La Psique de los Legendarios',
    summary: 'Análisis de la singularidad emocional y cognitiva de Pokémon como Mew, Ho-Oh y las Aves Legendarias, y su rol como pilares del equilibrio mundial.',
    content: `
      <p>La inteligencia de un Pokémon Legendario trasciende lo puramente biológico. Al observar a Mew, se percibe una conciencia lúdica pero milenaria, capaz de canalizar el poder de todos los tipos. Por otro lado, la soledad y la carga de Guardianes (como Ho-Oh o Lugia) imponen una psique estoica, marcada por ciclos de vigilancia y hibernación. Su existencia es una paradoja: inmensamente poderosos, pero sujetos a un propósito cósmico que limita su libre albedrío.</p>
      <p>La clave para interactuar con ellos no reside en la fuerza bruta, sino en la resonancia mental. Mewtwo, al ser una creación artificial que rivaliza con ellos, posee una perspectiva única sobre su aislamiento y su poder, entendiendo que la "leyenda" es a menudo una prisión de expectativas.</p>
    `,
  },
  {
    id: 'social_biology',
    title: 'Biología Social y Roles en el Ecosistema',
    summary: 'Estudio de la formación de manadas, la jerarquía y los patrones de migración de especies comunes, y cómo estos dictan la estrategia de captura humana.',
    content: `
      <p>El ecosistema Pokémon opera bajo leyes sociales complejas. Los Pokémon tipo insecto suelen tener estructuras de colonia con roles definidos (como la cadena evolutiva de Wurmple). Los tipo Roca y Tierra, como Geodude o Onix, tienen patrones de agregación basados en la estabilidad geológica, siendo menos sociales y más territoriales.</p>
      <p>La biología social de los Pokémon determina la dificultad de su entrenamiento. Un Pokémon con fuertes lazos de manada, como Eevee o Growlithe, valorará más el vínculo con su entrenador. Comprender estos roles sociales es vital para un entrenamiento ético y efectivo.</p>
    `,
  },
  {
    id: 'evolution_theory',
    title: 'La Evolución y el Origen de los Tipos',
    summary: 'Disertación sobre el mecanismo detrás de la evolución (más allá del nivel) y las teorías sobre por qué ciertos tipos de Pokémon dominan regiones específicas (por ejemplo, el Tipo Agua en Hoenn).',
    content: `
      <p>La "evolución" Pokémon es más una metamorfosis potenciada que una selección natural darwiniana. Se desencadena por factores externos (piedras elementales, intercambios) o por una acumulación crítica de experiencia (nivel), lo que sugiere una programación genética activada por energía externa.</p>
      <p>El origen de los tipos elementales (Fuego, Agua, Planta, etc.) se remonta a la propia formación del planeta. La preponderancia del Tipo Agua en Hoenn se debe a la influencia de Kyogre y la expansión marina. En contraste, Kanto tiene una distribución más equilibrada, lo que indica un ecosistema más antiguo y maduro, donde las influencias primigenias se han dispersado.</p>
    `,
  },
];


const redGlow = keyframes`
  0% { box-shadow: 0 0 5px #CC0000; }
  50% { box-shadow: 0 0 20px #FFCCCC, 0 0 30px #FF3333; } /* Tonos de rojo más brillantes */
  100% { box-shadow: 0 0 5px #CC0000; }
`;



const DescriptionsContainer = styled.div`
  padding: 40px 20px;
  text-align: center;
  background-color: #f0f0f5; /* Un fondo gris claro para contraste */
  min-height: 100vh;
`;

const Title = styled.h2`
  font-size: 2.8em;
  color: #CC0000; /* Rojo principal */
  margin-bottom: 40px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
`;

const ContentWrapper = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  gap: 30px;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;


const MenuSection = styled.div`
  flex: 1; /* Ocupa 1/3 del espacio */
  min-width: 300px;
  background-color: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: left;
`;

const MenuTitle = styled.h3`
  font-size: 1.5em;
  color: #CC0000; /* Rojo */
  border-bottom: 2px solid #E0E0E0;
  padding-bottom: 10px;
  margin-bottom: 20px;
`;


const EssayTab = styled.button`
  width: 100%;
  padding: 15px;
  margin-bottom: 10px;
  border: none;
  border-radius: 8px;
  background-color: ${props => props.$isactive ? '#FFDCDC' : 'transparent'}; /* Rojo muy claro para activo */
  color: ${props => props.$isactive ? '#CC0000' : '#333'}; /* Rojo oscuro para texto activo */
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: ${props => props.$isactive ? 'bold' : 'normal'};
  border-left: ${props => props.$isactive ? '5px solid #CC0000' : '5px solid transparent'}; /* Borde activo rojo */

  &:hover {
    background-color: #FFEEEE; /* Rojo pastel muy suave al pasar el ratón */
  }

  p {
    margin: 0;
    font-size: 0.9em;
    color: #555;
    margin-top: 5px;
  }
`;


const ContentSection = styled.div`
  flex: 2; /* Ocupa 2/3 del espacio */
  background-color: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  text-align: left;
  line-height: 1.8;
  color: #444;

  /* Aplica la animación de resplandor cuando el contenido está cargado */
  animation: ${redGlow} 5s infinite alternate ease-in-out; 
  border: 1px solid #CC0000; /* Borde rojo */

  h4 {
    font-size: 1.8em;
    color: #CC0000; /* Rojo para el título del ensayo */
    margin-bottom: 20px;
    border-bottom: 1px dashed #E0E0E0;
    padding-bottom: 10px;
  }

  p {
    margin-bottom: 1.5em;
    font-size: 1.1em;
  }
`;

function DescriptionsPage() {
  
  const [activeEssayId, setActiveEssayId] = useState(essays[0].id);

  
  const activeEssay = essays.find(essay => essay.id === activeEssayId);

  return (
    <DescriptionsContainer>
      <Title>Descripción de Pokemons: Análisis Detallados</Title>
      
      <ContentWrapper>
        
        
        <MenuSection>
          <MenuTitle>Temas de Reflexión</MenuTitle>
          {essays.map((essay) => (
            <EssayTab
              key={essay.id}
              $isactive={activeEssayId === essay.id}
              onClick={() => setActiveEssayId(essay.id)}
            >
              <strong>{essay.title}</strong>
              <p>{essay.summary}</p>
            </EssayTab>
          ))}
        </MenuSection>

        
        <ContentSection>
          {activeEssay ? (
            <>
              <h4>{activeEssay.title}</h4>
              
              <div dangerouslySetInnerHTML={{ __html: activeEssay.content }} />
            </>
          ) : (
            <p>Selecciona un tema del "Diario de Mewtwo" para ver el análisis detallado.</p>
          )}
        </ContentSection>

      </ContentWrapper>
    </DescriptionsContainer>
  );
}

export default DescriptionsPage;