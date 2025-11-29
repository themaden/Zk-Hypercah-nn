import { ethers } from "hardhat";

async function main() {
  // 🟢 1. UPDATE THIS: your HyperBridge (vault) address
  const BRIDGE_ADDRESS = "0x22D151A1313d9B517Fa437F1F5B3744E636D8790";

  if (BRIDGE_ADDRESS.includes("YOUR")) {
    console.error("❌ ERROR: you forgot to paste the address into deposit.ts!");
    return;
  }

  console.log("💰 Connecting to the vault...");
  
  // Get the contract instance
  const contract = await ethers.getContractAt("HyperBridge", BRIDGE_ADDRESS);

  // Perform the transaction: deposit 0.01 ETH
  console.log("💸 Depositing 0.01 ETH...");
  
  const tx = await contract.deposit({
    value: ethers.parseEther("0.01") // Amount to send
  });

  console.log(`⏳ Transaction sent, waiting for confirmation... (Hash: ${tx.hash})`);
  
  await tx.wait();

  // Balance check
  const [signer] = await ethers.getSigners();
  const balance = await contract.balances(signer.address);

  console.log("✅ TRANSACTION SUCCESSFUL!");
  console.log(`🏦 Your vault balance: ${ethers.formatEther(balance)} ETH`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
