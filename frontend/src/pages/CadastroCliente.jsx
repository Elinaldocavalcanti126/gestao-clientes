import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Grid,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import SearchIcon from '@mui/icons-material/Search';
import Header from '../components/Header.jsx';
import { cadastrarCliente } from '../services/api.js';

const ESTADO_INICIAL = {
  nome: '',
  cnpj: '',
  segmento: '',
  cep: '',
  endereco: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
};

function formatarCNPJ(valor) {
  const digitos = valor.replace(/\D/g, '').slice(0, 14);
  return digitos
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

function formatarCEP(valor) {
  const digitos = valor.replace(/\D/g, '').slice(0, 8);
  return digitos.replace(/^(\d{5})(\d)/, '$1-$2');
}

function CadastroCliente() {
  const navigate = useNavigate();

  const [form, setForm] = useState(ESTADO_INICIAL);
  const [salvando, setSalvando] = useState(false);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erro, setErro] = useState('');
  const [erroCep, setErroCep] = useState('');
  const [camposInvalidos, setCamposInvalidos] = useState({});

  function handleChange(campo, valor) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
  }

  function validar() {
    const obrigatorios = ['nome', 'cnpj', 'segmento'];
    const invalidos = {};
    obrigatorios.forEach((campo) => {
      if (!form[campo] || form[campo].trim() === '') {
        invalidos[campo] = true;
      }
    });
    setCamposInvalidos(invalidos);
    return Object.keys(invalidos).length === 0;
  }

  async function buscarEnderecoPorCep() {
    const cepLimpo = form.cep.replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      setErroCep('Informe um CEP válido com 8 dígitos.');
      return;
    }

    setErroCep('');
    setBuscandoCep(true);
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        setErroCep('CEP não encontrado.');
        return;
      }

      setForm((prev) => ({
        ...prev,
        endereco: dados.logradouro || prev.endereco,
        bairro: dados.bairro || prev.bairro,
        cidade: dados.localidade || prev.cidade,
        estado: dados.uf || prev.estado,
      }));
    } catch (err) {
      console.error(err);
      setErroCep('Não foi possível buscar o CEP agora. Preencha o endereço manualmente.');
    } finally {
      setBuscandoCep(false);
    }
  }

  async function handleSalvar(event) {
    event.preventDefault();
    setErro('');

    if (!validar()) {
      setErro('Preencha os campos obrigatórios: Nome, CNPJ e Segmento.');
      return;
    }

    setSalvando(true);
    try {
      await cadastrarCliente(form);
      navigate('/');
    } catch (err) {
      console.error(err);
      setErro('Não foi possível cadastrar o cliente. Verifique se o backend está em execução.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <IconButton onClick={() => navigate('/')} aria-label="Voltar para a listagem">
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Novo Cliente
          </Typography>
        </Box>

        <Paper elevation={2} sx={{ p: { xs: 2, sm: 4 } }}>
          <Box component="form" onSubmit={handleSalvar} noValidate>
            {erro && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {erro}
              </Alert>
            )}

            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Dados da empresa
            </Typography>
            <Grid container spacing={2} sx={{ mb: 1 }}>
              <Grid item xs={12} sm={8}>
                <TextField
                  label="Nome"
                  fullWidth
                  required
                  value={form.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                  error={Boolean(camposInvalidos.nome)}
                  helperText={camposInvalidos.nome ? 'Campo obrigatório' : ''}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="CNPJ"
                  fullWidth
                  required
                  placeholder="00.000.000/0000-00"
                  value={form.cnpj}
                  onChange={(e) => handleChange('cnpj', formatarCNPJ(e.target.value))}
                  error={Boolean(camposInvalidos.cnpj)}
                  helperText={camposInvalidos.cnpj ? 'Campo obrigatório' : ''}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Segmento"
                  fullWidth
                  required
                  placeholder="Ex: Varejo, Tecnologia, Indústria..."
                  value={form.segmento}
                  onChange={(e) => handleChange('segmento', e.target.value)}
                  error={Boolean(camposInvalidos.segmento)}
                  helperText={camposInvalidos.segmento ? 'Campo obrigatório' : ''}
                />
              </Grid>
            </Grid>

            <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 3, mb: 2 }}>
              Endereço
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="CEP"
                  fullWidth
                  placeholder="00000-000"
                  value={form.cep}
                  onChange={(e) => handleChange('cep', formatarCEP(e.target.value))}
                  error={Boolean(erroCep)}
                  helperText={erroCep}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={buscarEnderecoPorCep} disabled={buscandoCep} edge="end">
                          {buscandoCep ? <CircularProgress size={20} /> : <SearchIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Endereço"
                  fullWidth
                  value={form.endereco}
                  onChange={(e) => handleChange('endereco', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={2}>
                <TextField
                  label="Número"
                  fullWidth
                  value={form.numero}
                  onChange={(e) => handleChange('numero', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  label="Bairro"
                  fullWidth
                  value={form.bairro}
                  onChange={(e) => handleChange('bairro', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={5}>
                <TextField
                  label="Cidade"
                  fullWidth
                  value={form.cidade}
                  onChange={(e) => handleChange('cidade', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <TextField
                  label="Estado"
                  fullWidth
                  placeholder="UF"
                  inputProps={{ maxLength: 2, style: { textTransform: 'uppercase' } }}
                  value={form.estado}
                  onChange={(e) => handleChange('estado', e.target.value.toUpperCase())}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
              <Button variant="outlined" onClick={() => navigate('/')} disabled={salvando}>
                Cancelar
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={salvando ? <CircularProgress size={18} color="inherit" /> : <SaveIcon />}
                disabled={salvando}
              >
                {salvando ? 'Salvando...' : 'SALVAR'}
              </Button>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

export default CadastroCliente;
