const express = require('express');
const clienteController = require('../controllers/clienteController');

const router = express.Router();

// POST /clientes -> cadastrar cliente
router.post('/', clienteController.criar);

// GET /clientes -> listar todos os clientes
router.get('/', clienteController.listar);

// GET /clientes/:id -> recuperar cliente por ID
router.get('/:id', clienteController.buscarPorId);

// DELETE /clientes/:id -> excluir cliente
router.delete('/:id', clienteController.excluir);

module.exports = router;
