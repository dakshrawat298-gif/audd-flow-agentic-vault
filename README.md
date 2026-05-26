# Audd Flow: Agentic Vault
Autonomous DeFi Yield & ERC-7677 Volume Engine on Base

## Protocol Links
- Live Website: [Insert Live Website URL Here]
- Demo Video: [Insert YouTube Video Link Here]

## Executive Summary
Audd Flow is a next-generation Agentic Vault built exclusively for the Base ecosystem. It serves as a "New Issuer" by allowing users to deposit USDC and mint 1:1 backed receipt tokens (aUSD). Behind the scenes, an autonomous off-chain Node.js AI Agent monitors the vault and executes micro-swaps, injecting verifiable ERC-7677 Builder Code payloads into the transaction calldata to drive and track protocol volume for the Thrive Hackathon.

## System Architecture

```mermaid
sequenceDiagram
    autonumber
    participant User as User (Coinbase Smart Wallet)
    participant Vault as Audd Flow Vault (Smart Contract)
    participant Agent as Autonomous AI Agent (Node.js)
    participant Base as Base Network (ERC-7677)

    User->>Vault: Connects & Deposits USDC
    Vault-->>User: Mints & Sends aUSD (1:1 Receipt)
    
    rect rgb(30, 30, 30)
    note right of Agent: Continuous Autonomous Action
    Agent->>Vault: Monitors Vault Liquidity
    Agent->>Base: Executes Micro-Swaps & Yield Strategies
    note right of Base: Injects Hex Payload:<br/>AUDD_FLOW_THRIVE_VOL_TRACKER
    Base-->>Agent: Confirms Transaction on Base
    end
```

## Tech Stack & Infrastructure
- Core Frontend: Next.js 14 (App Router), Tailwind CSS
- UI/UX Layout: Framer Motion (Glassmorphism Layout)
- Web3 Integration: Wagmi, Viem, Coinbase Smart Wallet
- Agentic Backend: Node.js, Ethers.js v5 (Autonomous Daemon)
- Smart Contracts: Solidity 0.8.24, Hardhat, OpenZeppelin (ERC-20 Standard)

## Deployed Contracts & On-Chain Proofs
The infrastructure is live and generating verifiable volume on the Base Sepolia Testnet.

- Vault Contract Address: 0x41539C551D7F08977d25ec93d5D8297b6ab2F199
- ERC-7677 Hex Payload Injected: AUDD_FLOW_THRIVE_VOL_TRACKER

## Developer Setup Run Locally

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/audd-flow-agentic-vault.git](https://github.com/YOUR_USERNAME/audd-flow-agentic-vault.git)
cd audd-flow-agentic-vault
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Backend Setup
```bash
cd backend
npm install
```
Zero Hardcoded Secrets: All private keys and RPC URLs are strictly managed via environment variables and .gitignore.
