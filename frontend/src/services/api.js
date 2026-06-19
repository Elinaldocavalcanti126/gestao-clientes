import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function listarClientes() {
  const { data } = await api.get('/clientes');
  return data;
}

export async function buscarClientePorId(id) {
  const { data } = await api.get(`/clientes/${id}`);
  return data;
}

export async function cadastrarCliente(cliente) {
  const { data } = await api.post('/clientes', cliente);
  return data;
}

export async function excluirCliente(id) {
  const { data } = await api.delete(`/clientes/${id}`);
  return data;
}

export default api;
