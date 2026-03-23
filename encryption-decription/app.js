const aes = require('./aes');
const rsa = require('./rsa');
const hash = require('./hash');
const bcrypt = require('./bcrypt');

(async () => {

  console.log("\n🔐 AES Example:");
  const encrypted = aes.encrypt("Hello World");
  console.log("Encrypted:", encrypted);
  console.log("Decrypted:", aes.decrypt(encrypted));

  console.log("\n🔐🔓 RSA Example:");
  const rsaEncrypted = rsa.encrypt("Hello RSA");
  console.log("Encrypted:", rsaEncrypted.toString('base64'));
  console.log("Decrypted:", rsa.decrypt(rsaEncrypted).toString());

  console.log("\n🔑 SHA Hash:");
  console.log(hash.hashData("Hello Hash"));

  console.log("\n🔑 bcrypt:");
  const hashed = await bcrypt.hashPassword("mypassword");
  console.log("Hash:", hashed);

  const match = await bcrypt.comparePassword("mypassword", hashed);
  console.log("Password Match:", match);

})();