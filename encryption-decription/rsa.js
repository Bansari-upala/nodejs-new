const crypto = require('crypto');

// generate keys
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
});

// Encrypt
function encrypt(text) {
  return crypto.publicEncrypt(publicKey, Buffer.from(text));
}

// Decrypt
function decrypt(encryptedData) {
  return crypto.privateDecrypt(privateKey, encryptedData);
}

module.exports = { encrypt, decrypt };