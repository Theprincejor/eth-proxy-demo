import hre from "hardhat";

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // 1️⃣ Deploy Logic Contract
  const LogicFactory = await hre.ethers.getContractFactory("DigitalNotaryLogic");
  const logic = await LogicFactory.deploy();
  await logic.waitForDeployment();
  console.log("Logic deployed at:", logic.target);

  // 2️⃣ Deploy Proxy Contract with Logic address and Admin
  const ProxyFactory = await hre.ethers.getContractFactory("DigitalNotaryProxy");
  const proxyAdmin = process.env.PROXY_ADMIN_ADDRESS;   // read from .env
  const proxy = await ProxyFactory.deploy(logic.target, proxyAdmin);
  await proxy.waitForDeployment();
  console.log("Proxy deployed at:", proxy.target);

  // 3️⃣ Interact via proxy as logic
  const proxiedLogic = await hre.ethers.getContractAt("DigitalNotaryLogic", proxy.target);
  console.log("Ready to interact with proxied logic at:", proxy.target);

  // Optional: Initialize proxy if needed
  // await proxiedLogic.initialize({ /* init args */ });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
