import { ethers } from "hardhat";

// Sleep helper
function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
  // 🟢 1. ADDRESS: HyperBridge (Vault) address
  const BRIDGE_ADDRESS = "0x22D151A1313d9B517Fa437F1F5B3744E636D8790";
  
  // 🟢 2. ADDRESS: ZkToken (Mint) address (the one you just deployed)
  const TOKEN_ADDRESS = "0x82778c3185fD0666d3f34F8930B4287405D9fBe4";

  if (BRIDGE_ADDRESS.includes("YOUR") || TOKEN_ADDRESS.includes("YOUR")) {
    console.error("❌ ERROR: You forgot to paste the addresses!");
    return;
  }

  // Connect to both contracts
  const bridgeContract = await ethers.getContractAt("HyperBridge", BRIDGE_ADDRESS);
  const tokenContract = await ethers.getContractAt("ZkToken", TOKEN_ADDRESS);

  console.log("🤖 ------------------------------------------------");
  console.log("🤖 ACTIVE MONITORING BOT (POLLING) STARTED");
  console.log("🤖 ------------------------------------------------");
  console.log(`👀 Watching vault: ${BRIDGE_ADDRESS}`);
  console.log(`🖨️ Mint destination: ${TOKEN_ADDRESS}`);

  // Starting block
  let lastCheckedBlock = await ethers.provider.getBlockNumber();
  console.log(`🧱 Starting block: ${lastCheckedBlock} - listening...`);

  // MAIN LOOP
  while (true) {
    try {
      const currentBlock = await ethers.provider.getBlockNumber();

      if (currentBlock > lastCheckedBlock) {
        // Fetch events
        const events = await bridgeContract.queryFilter("Deposit", lastCheckedBlock + 1, currentBlock);

        for (const event of events) {
          // Use "as any" to avoid a TypeScript typing issue
          const eventObj = event as any;
          
          if (eventObj.args) {
            const sender = eventObj.args[0];
            const amount = eventObj.args[1];

            console.log("\n🚨 🚨 ALERT! NEW DEPOSIT DETECTED! 🚨 🚨");
            console.log(`👤 Depositor: ${sender}`);
            console.log(`💰 Deposited: ${ethers.formatEther(amount)} ETH`);
            console.log("🔄 ...Bot taking action...");
            
            // 🚀 CRITICAL MOMENT: mint on the destination chain
            console.log("🚀 Sending mint command to the target chain (ZkToken)...");
            
            const tx = await tokenContract.mint(sender, amount);
            console.log(`✍️ Transaction submitted: ${tx.hash}`);
            
            await tx.wait();
            
            console.log(`✅ SUCCESS! Minted ${ethers.formatEther(amount)} zETH for the user!\n`);
          }
        }

        lastCheckedBlock = currentBlock;
      }

      await sleep(3000); // Wait 3 seconds

    } catch (error) {
      console.error("⚠️ An error occurred, retrying...", error);
      await sleep(3000);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
