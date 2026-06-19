import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Button,
  IconButton,
  Chip,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Snackbar,
  Tooltip,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import RefreshIcon from '@mui/icons-material/Refresh';
import Header from '../components/Header.jsx';
import { listarClientes, excluirCliente } from '../services/api.js';

function ListaClientes() {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const [clienteParaExcluir, setClienteParaExcluir] = useState(null);
  const [excluindo, setExcluindo] = useState(false);

  const [snackbar, setSnackbar] = useState({ aberto: false, mensagem: '', severidade: 'success' });

  async function carregarClientes() {
    setCarregando(true);
    setErro('');
    try {
      const dados = await listarClientes();
      setClientes(dados);
    } catch (err) {
      console.error(err);
      setErro('Não foi possível carregar os clientes. Verifique se o backend está em execução.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarClientes();
  }, []);

  function abrirConfirmacaoExclusao(cliente) {
    setClienteParaExcluir(cliente);
  }

  function fecharConfirmacaoExclusao() {
    if (excluindo) return;
    setClienteParaExcluir(null);
  }

  async function confirmarExclusao() {
    if (!clienteParaExcluir) return;
    setExcluindo(true);
    try {
      await excluirCliente(clienteParaExcluir.id);
      setClientes((prev) => prev.filter((c) => c.id !== clienteParaExcluir.id));
      setSnackbar({ aberto: true, mensagem: 'Cliente excluído com sucesso.', severidade: 'success' });
    } catch (err) {
      console.error(err);
      setSnackbar({ aberto: true, mensagem: 'Erro ao excluir cliente.', severidade: 'error' });
    } finally {
      setExcluindo(false);
      setClienteParaExcluir(null);
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Clientes
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Atualizar lista">
              <span>
                <IconButton onClick={carregarClientes} disabled={carregando} color="primary">
                  <RefreshIcon />
                </IconButton>
              </span>
            </Tooltip>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => navigate('/clientes/novo')}
            >
              NOVO
            </Button>
          </Box>
        </Box>

        {erro && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {erro}
          </Alert>
        )}

        <Paper elevation={2}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.100' }}>
                  <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Nome</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>CNPJ</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Segmento</TableCell>
                  <TableCell sx={{ fontWeight: 600 }} align="center">
                    Ações
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {carregando && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <CircularProgress size={28} />
                    </TableCell>
                  </TableRow>
                )}

                {!carregando && clientes.length === 0 && !erro && (
                  <TableRow>
                    <TableCell colSpan={5} align="center" sx={{ py: 6 }}>
                      <Typography color="text.secondary">
                        Nenhum cliente cadastrado ainda. Clique em "NOVO" para começar.
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}

                {!carregando &&
                  clientes.map((cliente) => (
                    <TableRow key={cliente.id} hover>
                      <TableCell sx={{ fontFamily: 'monospace', fontSize: 13, color: 'text.secondary' }}>
                        {cliente.id}
                      </TableCell>
                      <TableCell>{cliente.nome}</TableCell>
                      <TableCell>{cliente.cnpj}</TableCell>
                      <TableCell>
                        <Chip label={cliente.segmento} size="small" color="primary" variant="outlined" />
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="Excluir cliente">
                          <IconButton
                            color="error"
                            onClick={() => abrirConfirmacaoExclusao(cliente)}
                            aria-label={`Excluir cliente ${cliente.nome}`}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>

      {/* Diálogo de confirmação de exclusão */}
      <Dialog open={Boolean(clienteParaExcluir)} onClose={fecharConfirmacaoExclusao}>
        <DialogTitle>Excluir cliente</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Tem certeza que deseja excluir o cliente{' '}
            <strong>{clienteParaExcluir?.nome}</strong>? Esta ação não pode ser desfeita.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={fecharConfirmacaoExclusao} disabled={excluindo}>
            Cancelar
          </Button>
          <Button onClick={confirmarExclusao} color="error" variant="contained" disabled={excluindo}>
            {excluindo ? <CircularProgress size={20} color="inherit" /> : 'Excluir'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar de feedback */}
      <Snackbar
        open={snackbar.aberto}
        autoHideDuration={4000}
        onClose={() => setSnackbar((s) => ({ ...s, aberto: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severidade}
          onClose={() => setSnackbar((s) => ({ ...s, aberto: false }))}
          variant="filled"
        >
          {snackbar.mensagem}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default ListaClientes;
