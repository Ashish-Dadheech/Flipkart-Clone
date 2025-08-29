import { Card, CardContent, CardMedia, Typography, CardActions, Button } from '@mui/material';
import ProtectedAction from './ProtectedAction';

export default function ProductCard({ product, onAddToCart, onBuyNow }) {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia component="img" image={product.image} alt={product.title} sx={{ objectFit: 'contain', height: 180 }} />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle1" noWrap title={product.title}>{product.title}</Typography>
        <Typography variant="body2" color="text.secondary" noWrap>{product.category}</Typography>
        <Typography variant="h6">₹{(product.price * 85).toFixed(0)}</Typography>
      </CardContent>
      <CardActions>
        <ProtectedAction action={() => onAddToCart(product)}>
          <Button size="small" variant="outlined">Add to Cart</Button>
        </ProtectedAction>
        <ProtectedAction action={() => onBuyNow(product)}>
          <Button size="small" variant="contained">Buy Now</Button>
        </ProtectedAction>
      </CardActions>
    </Card>
  );
}
