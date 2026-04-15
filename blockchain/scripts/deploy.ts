import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying registry with account:", deployer.address);

  const Registry = await ethers.getContractFactory("NayaayDocumentRegistry");
  const registry = await Registry.deploy();

  await registry.waitForDeployment();
  const address = await registry.getAddress();
  
  console.log("NayaayDocumentRegistry deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
