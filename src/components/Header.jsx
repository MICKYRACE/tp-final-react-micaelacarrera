import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeaderBar = styled.header`
  background-color: #CC0000; /* Rojo Pokémon */
  padding: 15px 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: 1.8em;
  color: white;
  text-shadow: 2px 2px 0 #333;
  margin: 0;
  
  /* Asegura que el logo también sea un enlace a la Home */
  & > a {
    text-decoration: none;
    color: inherit;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 25px;
  align-items: center;
`;

const NavItem = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 1.1em;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 5px;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
`;

// NUEVO: Estilo para el botón de favoritos con contador
const FavoriteLink = styled(NavItem)`
    position: relative;
    background-color: transparent; 
    
    &:hover {
        background-color: rgba(255, 255, 255, 0.2);
    }
`;

const FavoriteCount = styled.span`
    position: absolute;
    top: -8px;
    right: -10px;
    background-color: #333; /* Negro oscuro para buen contraste */
    color: white;
    border-radius: 50%;
    padding: 2px 6px;
    font-size: 0.7em;
    font-weight: bold;
    min-width: 20px;
    text-align: center;
    line-height: 1.2;
`;


// MODIFICADO: Ahora recibe la lista de favoritos como prop
function Header({ favorites = [] }) {
  // Calculamos el número de favoritos
  const favoritesCount = favorites.length;

  return (
    <HeaderBar>
      <Logo>
        <Link to="/">Pokedex App</Link>
      </Logo>
      <NavLinks>
        <NavItem to="/pokedex">Pokedex</NavItem>
        <NavItem to="/descriptions">Descripciones</NavItem>
        
        {/* ENLACE A FAVORITOS */}
        <FavoriteLink to="/favorites">
            ❤️ Favoritos
            {/* MOSTRAR EL CONTADOR si hay favoritos */}
            {favoritesCount > 0 && <FavoriteCount>{favoritesCount}</FavoriteCount>}
        </FavoriteLink>

      </NavLinks>
    </HeaderBar>
  );
}

export default Header;