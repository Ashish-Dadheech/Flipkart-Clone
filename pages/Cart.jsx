import { Container, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, TextField, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, setQty, clearCart } from '../features/cart/cartSlice';

export default function Cart() {
  const items = useSelector((s) => s.cart.items);
  const dispatch = useDispatch();
  const total = items.reduce((a, c) => a + c.price * c.qty, 0);

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h5" gutterBottom>My Cart</Typography>
      <List>
        {items.map((item) => (
          <ListItem key={item.id}
            secondaryAction={
              <IconButton edge="end" onClick={() => dispatch(removeFromCart(item.id))}><DeleteIcon /></IconButton>
            }>
            <ListItemAvatar><Avatar src={item.image} variant="square" /></ListItemAvatar>
            <ListItemText primary={item.title} secondary={`₹${(item.price * 85).toFixed(0)} x ${item.qty}`} />
            <TextField type="number" size="small" sx={{ width: 80 }} value={item.qty}
              onChange={(e)=>dispatch(setQty({ id: item.id, qty: Math.max(1, Number(e.target.value)||1) }))}/>
          </ListItem>
        ))}
      </List>
      <Typography variant="h6" sx={{ mt: 2 }}>Total: ₹{(total * 85).toFixed(0)}</Typography>
      <Button variant="contained" sx={{ mt: 2, mr: 2 }} disabled={!items.length}>Proceed to Payment</Button>
      <Button variant="outlined" sx={{ mt: 2 }} onClick={()=>dispatch(clearCart())} disabled={!items.length}>Clear Cart</Button>
    </Container>
  );
}
