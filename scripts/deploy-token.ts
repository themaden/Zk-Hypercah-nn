import { ethers } from "hardhat";

async function main() {
  console.log("🪙 Deploying ZkToken (counterparty asset)...");
  
  // Deploy the contract
  const contract = await ethers.deployContract("ZkToken", [], {});
  
  // Wait for deployment
  await contract.waitForDeployment();
  
  // Get the address
  const address = await contract.getAddress();
  console.log(`✅ ZkToken address: ${address}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
