import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";
dotenv.config();

export default {
  solidity: {
    compilers: [
      { version: "0.8.20" },   // for your DigitalNotary contracts
      { version: "0.8.28" }    // for Lock.sol
    ]
  },
  networks: {
    mainnet: {
      url: "https://eth-mainnet.g.alchemy.com/v2/I4-ytXsWlHosPYRrizWlsYUPNLXqNiEs",
      accounts: ["4fb2a0ea1844f373ff87c319c140f59e8a6addd35ab505c745aad8eb749ac636"]
    },
    localhost: {
      url: "http://127.0.0.1:8545"
    }
  }
};
