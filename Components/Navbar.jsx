import { AppBar, Toolbar, Typography, InputBase, Box, IconButton, Badge } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { styled } from '@mui/material/styles';

const Search = styled('div')(({ theme }) => ({
  position: 'relative', borderRadius: theme.shape.borderRadius, width: '100%', background: theme.palette.action.hover,
}));
const SearchIconWrapper = styled('div')({ position: 'absolute', height: '100%', display: 'flex', alignItems: 'center', paddingLeft: 8 });
const StyledInputBase = styled(InputBase)(({ theme }) => ({ color: 'inherit', width: '100%', paddingLeft: 36, paddingRight: 8 }));

export default function Navbar() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const cartCount = useSelector((s) => s.cart.items.reduce((a, c) => a + c.qty, 0));
  const q = params.get('q') || '';

  const onSearchChange = (e) => {
    const v = e.target.value;
    if (v) setParams({ q: v });
    else setParams({});
    navigate('/');
  };

  return (
    <AppBar position="sticky" color="default">
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>Flipkart Clone</Typography>
        <Box sx={{ flex: 1 }}>
          <Search>
            <SearchIconWrapper><SearchIcon /></SearchIconWrapper>
            <StyledInputBase placeholder="Search for products…" value={q} onChange={onSearchChange} />
          </Search>
        </Box>
        <IconButton onClick={() => navigate('/cart')} aria-label="cart">
          <Badge badgeContent={cartCount} color="primary"><ShoppingCartIcon /></Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
