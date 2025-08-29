import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const TOKEN_KEY = 'fk_token';
const USER_KEY = 'fk_user';

export const login = createAsyncThunk('auth/login', async ({ username, password }) => {
  const res = await fetch('https://fakestoreapi.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) throw new Error('Invalid credentials');
  return res.json(); // { token }
});

export const signup = createAsyncThunk('auth/signup', async (payload) => {
  const res = await fetch('https://fakestoreapi.com/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Signup failed');
  return res.json();
});

const initialState = {
  token: localStorage.getItem(TOKEN_KEY) || null,
  user: JSON.parse(localStorage.getItem(USER_KEY) || 'null'),
  status: 'idle',
  error: null,
};

const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.token = null; state.user = null;
      localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY);
    },
    setUser(state, { payload }) {
      state.user = payload;
      localStorage.setItem(USER_KEY, JSON.stringify(payload));
    },
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => { s.status = 'loading'; s.error = null; })
     .addCase(login.fulfilled, (s, { payload }) => {
       s.status = 'succeeded'; s.token = payload.token;
       localStorage.setItem(TOKEN_KEY, payload.token);
     })
     .addCase(login.rejected, (s, { error }) => { s.status = 'failed'; s.error = error.message; })
     .addCase(signup.fulfilled, (s, { payload }) => {
       s.user = payload; localStorage.setItem(USER_KEY, JSON.stringify(payload));
     });
  },
});

export const { logout, setUser } = slice.actions;
export default slice.reducer;
