const { db } = require('../config/firebase');

const COLLECTION = 'clientes';

/**
 * Cria um novo cliente no Firestore.
 * @param {Object} clienteData
 * @returns {Promise<Object>} cliente criado, incluindo o id gerado
 */
async function criarCliente(clienteData) {
  const docRef = await db.collection(COLLECTION).add({
    ...clienteData,
    criadoEm: new Date().toISOString(),
  });
  const docSnap = await docRef.get();
  return { id: docSnap.id, ...docSnap.data() };
}

/**
 * Lista todos os clientes cadastrados.
 * @returns {Promise<Array>}
 */
async function listarClientes() {
  const snapshot = await db.collection(COLLECTION).orderBy('criadoEm', 'desc').get();
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

/**
 * Busca um cliente pelo ID.
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
async function buscarClientePorId(id) {
  const docSnap = await db.collection(COLLECTION).doc(id).get();
  if (!docSnap.exists) {
    return null;
  }
  return { id: docSnap.id, ...docSnap.data() };
}

/**
 * Exclui um cliente pelo ID.
 * @param {string} id
 * @returns {Promise<boolean>} true se o cliente existia e foi excluído
 */
async function excluirCliente(id) {
  const docRef = db.collection(COLLECTION).doc(id);
  const docSnap = await docRef.get();
  if (!docSnap.exists) {
    return false;
  }
  await docRef.delete();
  return true;
}

module.exports = {
  criarCliente,
  listarClientes,
  buscarClientePorId,
  excluirCliente,
};
