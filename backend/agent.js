import { ethers } from "ethers";
import "dotenv/config";

// ==========================================
// [Audd Flow AI] Configuration & Environment
// ==========================================
const RPC_URL = process.env.RPC_URL || "https://sepolia.base.org";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

// ⚡ FIX: Naya V2 "New Issuer" Contract Address Lock Kar Diya!
const CONTRACT_ADDRESS = "0x41539C551D7F08977d25ec93d5D8297b6ab2F199"; 

if (!PRIVATE_KEY) {
    console.error("[Audd Flow AI] ❌ ERROR: Missing PRIVATE_KEY in .env file.");
    process.exit(1);
}

const provider = new ethers.providers.JsonRpcProvider(RPC_URL);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

const vaultAbi = [
    "function executeTrade(address target, uint256 value, bytes calldata data) external returns (bytes)"
];

const vaultContract = new ethers.Contract(CONTRACT_ADDRESS, vaultAbi, wallet);

// ==========================================
// [Audd Flow AI] Core Agent Logic
// ==========================================
async function runAutonomousTrade() {
    console.log("\n[Audd Flow AI] ⚡ Initiating autonomous trade sequence...");
    console.log(`[Audd Flow AI] ߤ Authenticated Agent: ${wallet.address}`);
    console.log(`[Audd Flow AI] ߏ Target Vault: ${CONTRACT_ADDRESS}`);

    try {
        const targetAddress = "0x327Df1E6de05895d2ab08513aaDD9313Fe505d86"; 
        const tradeValue = 0; 
        const tradeData = "0x"; 
        
        console.log("[Audd Flow AI] ⚙️  Constructing transaction payload...");
        
        const txRequest = await vaultContract.populateTransaction.executeTrade(
            targetAddress,
            tradeValue,
            tradeData
        );

        const builderCodeStr = "AUDD_FLOW_THRIVE_VOL_TRACKER";
        const builderCodeHex = ethers.utils.hexlify(ethers.utils.toUtf8Bytes(builderCodeStr)).replace("0x", "");
        txRequest.data = txRequest.data + builderCodeHex;
        
        txRequest.gasLimit = 100000; 

        console.log(`[Audd Flow AI] ߓ Injecting Builder Code Suffix: ${builderCodeStr}`);

        const tx = await wallet.sendTransaction(txRequest);

        console.log(`[Audd Flow AI] ߚ Transaction broadcasted! Hash: ${tx.hash}`);
        console.log("[Audd Flow AI] ⏳ Awaiting network confirmations...");

        const receipt = await tx.wait();

        console.log(`[Audd Flow AI] ✅ Trade successfully executed in block ${receipt.blockNumber}!`);
        console.log(`[Audd Flow AI] ⛽ Gas Used: ${receipt.gasUsed.toString()}`);

    } catch (error) {
        console.error("[Audd Flow AI] ❌ ERROR: Trade sequence failed.");
        console.error(error.message || error);
    }
    
    console.log("[Audd Flow AI] ߒ Entering standby mode. Awaiting next cycle...\n");
}

runAutonomousTrade();