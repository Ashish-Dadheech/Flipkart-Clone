import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useGetProductByIdQuery } from '../features/products/productsApi';
import { Container, Grid, Typography, Button, CircularProgress } from '@mui/material';
import { useDispatch } from 'react-redux';
import { addToCartLocal } from '../features/cart/cartSlice';
import ProtectedAction from '../Components/ProtectedAction';

export default function ProductDetail() {
  const { id } = useParams();
  const { data: p, isLoading } = useGetProductByIdQuery(id);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const buynow = params.get('buynow');

  if (isLoading) return <Container sx={{ py: 4, display: 'flex', justifyContent: 'center' }}><CircularProgress /></Container>;
  if (!p) return null;

  const onAdd = () => dispatch(addToCartLocal(p));
  const onBuyNow = () => { dispatch(addToCartLocal(p)); navigate('/cart?checkout=1'); };

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}><img src={p.image} alt={p.title} style={{ maxWidth: '100%', objectFit: 'contain' }} /></Grid>
        <Grid item xs={12} md={6}>
          <Typography variant="h5" gutterBottom>{p.title}</Typography>
          <Typography variant="body1" gutterBottom>{p.description}</Typography>
          <Typography variant="h6" gutterBottom>₹{(p.price * 85).toFixed(0)}</Typography>
          <ProtectedAction action={onAdd}><Button variant="outlined" sx={{ mr: 2 }}>Add to Cart</Button></ProtectedAction>
          <ProtectedAction action={onBuyNow}><Button variant="contained">Buy Now</Button></ProtectedAction>
          {buynow && <Typography sx={{ mt: 2 }} color="text.secondary">Complete your purchase in the cart.</Typography>}
        </Grid>
      </Grid>
    </Container>
  );
}
