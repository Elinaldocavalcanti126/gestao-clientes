const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

let serviceAccount;

try {
  const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS || './serviceAccountKey.json';
  serviceAccount = require(path.resolve(credentialsPath));
} catch (error) {
  console.error('\n❌ ERRO: Não foi possível carregar o arquivo de credenciais do Firebase.');
  console.error('   Verifique se o arquivo "serviceAccountKey.json" existe na raiz do backend');
  console.error('   e se a variável GOOGLE_APPLICATION_CREDENTIALS no .env aponta para ele.');
  console.error('   Veja o README.md para o passo a passo de como gerar esse arquivo.\n');
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

module.exports = { admin, db };
