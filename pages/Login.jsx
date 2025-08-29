import { Box, Button, Container, TextField, Typography, Alert } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../features/auth/authSlice';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Login() {
  const dispatch = useDispatch();
  const { status, error, token } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: 'mor_2314', password: '83r5^_' });
  const navigate = useNavigate();
  const { search } = useLocation();
  const next = new URLSearchParams(search).get('next') || '/';

  useEffect(() => { if (token) navigate(next, { replace: true }); }, [token, navigate, next]);

  const submit = (e) => { e.preventDefault(); dispatch(login(form)); };

  return (
    <Container sx={{ py: 6, maxWidth: 480 }}>
      <Typography variant="h5" gutterBottom>Login</Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2 }}>
        <TextField label="Username" value={form.username} onChange={(e)=>setForm({...form, username: e.target.value})} />
        <TextField label="Password" type="password" value={form.password} onChange={(e)=>setForm({...form, password: e.target.value})} />
        <Button type="submit" variant="contained" disabled={status==='loading'}>{status==='loading'?'Logging in…':'Login'}</Button>
      </Box>
      <Typography sx={{ mt: 2 }}>New here? <Link to="/signup">Create an account</Link></Typography>
    </Container>
  );
}
