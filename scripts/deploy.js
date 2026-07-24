import { network } from "hardhat";

async function main() {

  const { ethers } = await network.connect();

  const LostFound = await ethers.getContractFactory("LostFound");

  const lostFound = await LostFound.deploy();

  await lostFound.waitForDeployment();

  console.log(
    "LostFound deployed to:",
    await lostFound.getAddress()
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});