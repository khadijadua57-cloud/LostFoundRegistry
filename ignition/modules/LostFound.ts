import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("LostFoundModule", (m) => {

  const lostFound = m.contract("LostFound");

  return { lostFound };

});