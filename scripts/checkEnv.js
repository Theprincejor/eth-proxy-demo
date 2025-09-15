import * as dotenv from "dotenv";
dotenv.config(); // Load .env variables

console.log("RPC URL:", process.env.MAINNET_RPC_URL);
console.log("Private Key:", process.env.DEPLOYER_PRIVATE_KEY);
