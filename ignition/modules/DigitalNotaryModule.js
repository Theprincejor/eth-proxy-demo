// ./ignition/modules/DigitalNotaryModule.js

import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("DigitalNotaryModule", (m) => {
  // 1. Deploy the logic contract
  const logic = m.contract("DigitalNotaryLogic");

  // 2. Deploy the proxy, passing ONLY the logic contract's address as the argument
  const proxy = m.contract("DigitalNotaryProxy", [logic]);

  // Return the deployed contracts
  return { logic, proxy };
});