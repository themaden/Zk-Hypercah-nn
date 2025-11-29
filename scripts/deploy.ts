// Script that deploys a given contract to a network
import { ethers, network } from 'hardhat';

async function main() {
    
    console.log(`Deploying contract to network: ${network.name}`);

    const CONTRACT_NAME = "HyperBridge"; // Replace with your contract name

    const contract = await ethers.deployContract(CONTRACT_NAME, [], {});

    await contract.waitForDeployment();

    const contractAddress = await contract.getAddress();

   console.log(`✅ CONGRATS! HyperBridge bank opened at address: ${contractAddress}`);

} 

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
