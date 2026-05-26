# MASTER ARCHITECTURE: AUDD FLOW AGENTIC VAULT

## 1. PROJECT IDENTITY & CORE CONSTRAINTS
- Project Name: Audd Flow Agentic Vault
- Target Network: Base Mainnet (Ethereum Layer 2)
- Primary Objective: Maximize provable on-chain transaction volume via continuous, autonomous AI-driven micro-swaps to win the Thrive protocol grant.
- Mandatory Integration: Base Builder Codes (ERC-7677) MUST be appended to ALL outbound transaction payloads from the agent. This is non-negotiable.

## 2. SYSTEM COMPONENTS

### A. Smart Contract Architecture (Solidity/Hardhat)
- The Vault Contract: A highly optimized, non-custodial USDC vault deployed on Base.
- Access Control (Crucial): Strict whitelisting. Only the designated Off-Chain AI Agent's wallet address is authorized to trigger trade executions. Users retain full withdrawal rights at all times.
- State: Zero fake transactions. The contract must handle real on-chain assets.

### B. Off-Chain Agentic Engine (Node.js)
- Role: The autonomous negotiation and trading brain.
- Logic: The agent fetches real-time market data, runs autonomous negotiation consensus mechanics to determine optimal entry/exit points, and pushes cryptographically signed transactions to the on-chain vault.

### C. Frontend Architecture (Next.js App Router)
- Tech Stack: Next.js, Tailwind CSS, Framer Motion, wagmi/viem.
- Design System: Pure Dark Mode. Premium Apple-level Glassmorphism (translucent overlapping cards). Strictly Mobile-First engineering.
- Dashboard Metrics: Only show Total Value Locked (TVL) in USDC, Live Agent Status, and Real-Time Volume Generated.

## 3. UNIVERSAL AI PROMPTING DIRECTIVE
ATTENTION ALL AI AGENTS (Google AI Studio): Before generating any code, you MUST adhere strictly to the rules, tech stack, and aesthetic guidelines specified in this document. Do not invent unauthorized features. Prioritize gas optimization, mobile-first rendering, and absolute ERC-7677 compliance.
