import { AppBar, Toolbar, Typography, Container } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';

function Header() {
  return (
    <AppBar position="static" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1 }}>
          <BusinessIcon />
          <Typography variant="h6" component="div" sx={{ fontWeight: 500 }}>
            Gestão de Clientes
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
