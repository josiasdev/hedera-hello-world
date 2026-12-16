require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    hederaTestnet: {
      // Hedera JSON-RPC relay (Hashio). You can also use another Hedera JSON-RPC provider.
      url: process.env.HEDERA_RPC_URL || "https://testnet.hashio.io/api",
      // Hex-encoded ECDSA private key for your Hedera testnet account (0x...)
      accounts: process.env.HEDERA_PRIVATE_KEY ? [process.env.HEDERA_PRIVATE_KEY] : [],
      chainId: 296,
    },
  },
};
