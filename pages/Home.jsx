import { Container, Grid, CircularProgress, Alert } from '@mui/material';
import { useGetAllProductsQuery, useSearchProductsQuery } from '../features/products/productsApi';
import ProductCard from '../Components/ProductCard';
import { useDispatch } from 'react-redux';
import { addToCartLocal } from '../features/cart/cartSlice';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function Home() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const { data: all, isLoading, isError } = useGetAllProductsQuery();
  const { data: filtered } = useSearchProductsQuery(q);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const products = q ? filtered : all;

  if (isLoading) return <Container sx={{ py: 4, display: 'flex', justifyContent: 'center' }}><CircularProgress /></Container>;
  if (isError) return <Container sx={{ py: 4 }}><Alert severity="error">Failed to load products.</Alert></Container>;

  const onAddToCart = (p) => dispatch(addToCartLocal(p));
  const onBuyNow = (p) => navigate(`/product/${p.id}?buynow=1`);

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        {products?.map((p) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={p.id}>
            <ProductCard product={p} onAddToCart={onAddToCart} onBuyNow={onBuyNow} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
