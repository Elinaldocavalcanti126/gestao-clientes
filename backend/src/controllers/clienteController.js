const clienteService = require('../services/clienteService');

const CAMPOS_OBRIGATORIOS = ['nome', 'cnpj', 'segmento'];

function validarCamposObrigatorios(body) {
  const faltando = CAMPOS_OBRIGATORIOS.filter((campo) => !body[campo] || String(body[campo]).trim() === '');
  return faltando;
}

async function criar(req, res) {
  try {
    const camposFaltando = validarCamposObrigatorios(req.body);
    if (camposFaltando.length > 0) {
      return res.status(400).json({
        erro: `Campos obrigatórios não informados: ${camposFaltando.join(', ')}`,
      });
    }

    const {
      nome,
      cnpj,
      segmento,
      cep = '',
      endereco = '',
      numero = '',
      bairro = '',
      cidade = '',
      estado = '',
    } = req.body;

    const novoCliente = await clienteService.criarCliente({
      nome,
      cnpj,
      segmento,
      cep,
      endereco,
      numero,
      bairro,
      cidade,
      estado,
    });

    return res.status(201).json(novoCliente);
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    return res.status(500).json({ erro: 'Erro interno ao cadastrar cliente.' });
  }
}

async function listar(req, res) {
  try {
    const clientes = await clienteService.listarClientes();
    return res.status(200).json(clientes);
  } catch (error) {
    console.error('Erro ao listar clientes:', error);
    return res.status(500).json({ erro: 'Erro interno ao listar clientes.' });
  }
}

async function buscarPorId(req, res) {
  try {
    const { id } = req.params;
    const cliente = await clienteService.buscarClientePorId(id);

    if (!cliente) {
      return res.status(404).json({ erro: 'Cliente não encontrado.' });
    }

    return res.status(200).json(cliente);
  } catch (error) {
    console.error('Erro ao buscar cliente:', error);
    return res.status(500).json({ erro: 'Erro interno ao buscar cliente.' });
  }
}

async function excluir(req, res) {
  try {
    const { id } = req.params;
    const excluido = await clienteService.excluirCliente(id);

    if (!excluido) {
      return res.status(404).json({ erro: 'Cliente não encontrado.' });
    }

    return res.status(200).json({ mensagem: 'Cliente excluído com sucesso.' });
  } catch (error) {
    console.error('Erro ao excluir cliente:', error);
    return res.status(500).json({ erro: 'Erro interno ao excluir cliente.' });
  }
}

module.exports = {
  criar,
  listar,
  buscarPorId,
  excluir,
};
