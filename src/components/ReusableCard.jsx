import { Card, CardMedia, CardContent, Typography, IconButton } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'
import { useDispatch, useSelector } from 'react-redux'
import { addFavorite, removeFavorite } from '../features/favoritesSlice'
import { Link } from 'react-router-dom'

export default function ReusableCard({ pokemon }) {
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.favorites.list)
  const isFav = favorites.some(p => p.name === pokemon.name)

  const handleFav = () => {
    if (isFav) dispatch(removeFavorite(pokemon.name))
    else dispatch(addFavorite(pokemon))
  }

  return (
    <Card sx={{ maxWidth: 250, textAlign: 'center', p: 1, borderRadius: 3 }}>
      <Link to={`/pokemon/${pokemon.name}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <CardMedia
          component="img"
          image={pokemon.image}
          alt={pokemon.name}
          sx={{ width: 150, height: 150, margin: 'auto' }}
        />
        <CardContent>
          <Typography variant="h6" textTransform="capitalize">
            {pokemon.name}
          </Typography>
        </CardContent>
      </Link>
      <IconButton onClick={handleFav} color={isFav ? 'error' : 'default'}>
        <FavoriteIcon />
      </IconButton>
    </Card>
  )
}