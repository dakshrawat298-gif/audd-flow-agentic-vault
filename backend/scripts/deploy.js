import hre from "hardhat";

async function main() {
  console.log("\n[Audd Flow System] ߚ Initiating V2 New Issuer Deployment...");
  
  const [deployer] = await hre.ethers.getSigners();
  console.log(`[Audd Flow System] ߑ Deployer Account: ${deployer.address}`);

  // Base Sepolia USDC Address
  const USDC_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

  const Vault = await hre.ethers.getContractFactory("AuddFlowAgenticVault");
  
  // Deploying with USDC and Deployer as the Initial Agent
  const vault = await Vault.deploy(USDC_ADDRESS, deployer.address);

  // Ethers v5 / v6 compatibility
  if (vault.waitForDeployment) {
    await vault.waitForDeployment();
  } else {
    await vault.deployed();
  }

  const contractAddress = vault.target || vault.address;
  
  console.log("\n==================================================");
  console.log("✅ V2 NEW ISSUER CONTRACT DEPLOYED SUCCESSFULLY!");
  console.log(`ߏ Contract Address: ${contractAddress}`);
  console.log("==================================================\n");
}

main().catch((error) => {
  console.error("[Audd Flow System] ❌ ERROR: Deployment Failed.");
  console.error(error);
  process.exitCode = 1;
});