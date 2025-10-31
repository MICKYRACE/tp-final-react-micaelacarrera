import React, { useState } from 'react'; 
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header'; 
import HomePage from './pages/HomePage';
import PokedexPage from './pages/PokedexPage'; 
import PokemonDetailPage from './pages/PokemonDetailPage'; 
import DescriptionsPage from './pages/DescriptionsPage';
import FavoritesPage from './pages/FavoritesPage'; 
import styled from 'styled-components';


const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  /* TEMA CLARO: Fondo blanco */
  background-color: white; 
  /* TEMA CLARO: Texto oscuro general */
  color: #333;
`;

const MainContent = styled.main`
  flex-grow: 1;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
`;


function App() {
  
  const [favorites, setFavorites] = useState([]);

  
  
  const toggleFavorite = (pokemon) => {
    
    if (favorites.some(fav => fav.id === pokemon.id)) {
      
      setFavorites(favorites.filter(fav => fav.id !== pokemon.id));
    } else {
      
      setFavorites([...favorites, pokemon]);
    }
  };

  return (
    
    <AppContainer>
      
      <Header favorites={favorites} />
      <MainContent>
        <Routes>
          <Route path="/" element={<HomePage />} />
          
          
          <Route 
            path="/pokedex" 
            element={<PokedexPage favorites={favorites} toggleFavorite={toggleFavorite} />} 
          />
          <Route 
            path="/pokemon/:name" 
            element={<PokemonDetailPage favorites={favorites} toggleFavorite={toggleFavorite} />} 
          /> 
          
          <Route path="/descriptions" element={<DescriptionsPage />} />
          
          
          <Route 
            path="/favorites" 
            element={<FavoritesPage favorites={favorites} toggleFavorite={toggleFavorite} />} 
          />
          
          <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
        </Routes>
      </MainContent>
    </AppContainer>
    
  );
}

export default App;