import { Box, Button, Container, TextField, Typography, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { signup } from '../features/auth/authSlice';
import { useState } from 'react';

export default function Signup() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({
    email: 'john@gmail.com',
    username: 'johnd',
    password: 'm38rmF$',
    name: { firstname: 'John', lastname: 'Doe' },
    address: { city: 'delhi', street: 'main', number: 1, zipcode: '110001', geolocation: { lat: '0', long: '0' } },
    phone: '1-570-236-7033',
  });

  const submit = (e) => { e.preventDefault(); dispatch(signup(form)); };

  return (
    <Container sx={{ py: 6, maxWidth: 480 }}>
      <Typography variant="h5" gutterBottom>Sign Up</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2 }}>
        <TextField label="Email" value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} />
        <TextField label="Username" value={form.username} onChange={(e)=>setForm({...form, username: e.target.value})} />
        <TextField label="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} />
        <Button type="submit" variant="contained" disabled={status==='loading'}>{status==='loading'?'Creating…':'Create Account'}</Button>
      </Box>
      <Alert severity="info" sx={{ mt: 2 }}>Tip: FakeStore sample data chalta hai; real email/phone zaroori nahi.</Alert>
    </Container>
  );
}
