import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Grid from '@mui/material/Grid';
import structures from '../data';

function Building() {
  const { id } = useParams();
  const idx = Number(id ?? 0);
  const item = structures[idx] ?? structures[0];

  return (
    <div>
      <Navbar active="1" />
      <Container maxWidth="lg" sx={{ mt: 2 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <Link to="/" style={{ textTransform: 'uppercase', color: '#5d8aa8' }}>
            Главная
          </Link>
          <Typography color="text.primary">{item.title}</Typography>
        </Breadcrumbs>

        <Typography variant="h4" align="center" sx={{ mb: 2 }}>
          {item.title}
        </Typography>

        <Box
          component="img"
          src={item.img}
          alt={item.title}
          sx={{ display: 'block', maxWidth: '100%', maxHeight: 500, m: '0 auto 24px' }}
        />

        <Grid container spacing={3}>
          {item.description.map((p, i) => (
            <Grid key={i} size={{ xs: 12, md: 6 }}>
              <Typography variant="body2" sx={{ textAlign: 'justify' }}>
                {p}
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </div>
  );
}

export default Building;
