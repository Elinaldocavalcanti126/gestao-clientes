import { Routes, Route } from 'react-router-dom';
import ListaClientes from './pages/ListaClientes.jsx';
import CadastroCliente from './pages/CadastroCliente.jsx';

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListaClientes />} />
      <Route path="/clientes/novo" element={<CadastroCliente />} />
    </Routes>
  );
}

export default App;
