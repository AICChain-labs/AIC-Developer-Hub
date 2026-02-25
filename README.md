<div align="center">
<img width="1200" height="475" alt="AIC Developer Hub Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# AIC Developer Hub

The [AIC Developer Hub](https://dev.aicchain.io/) is the centralized portal for Web3 builders to interact with the Abu Dhabi Infrastructure Chain (AIC). This repository contains the frontend application that provides essential tools, configurations, and resources for developers to seamlessly build, test, and deploy dApps within the AIC ecosystem.

## ✨ Core Features

### 🌐 Network Configuration Station
- **One-Click Add to Wallet**: Native EIP-3085 integration (`wallet_addEthereumChain`) to instantly inject AIC Mainnet and Testnet configurations (RPC, Chain ID, Symbol, Explorer) directly into MetaMask and other compatible Web3 wallets.
- **Visual Network Pulse**: Real-time status indicators displaying operational conditions, Peak TPS, and Peak Validator metrics.

### 💧 Automated Testnet Faucet UI
- A beautifully crafted, fully integrated frontend for the AIC Testnet Faucet.
- Features invisible **Cloudflare Turnstile** protection rendering bot attacks useless.
- Includes Web3 EVM address validation and interactive processing states (Idle, Loading, Success, Error).
- Auto-generates direct hyperlinks to the blockchain explorer transaction hash upon successful token dispersal.
- *(Note: The backend service powering this faucet is hosted separately. See the backend section below.)*

### 🛠 Quick Start Scaffolding
- Specialized Developer terminal component providing single-click copy functionality (`npx create-eth@latest`) to immediately jumpstart local EVM dApp development.

### 🎨 Modern & Responsive Dev-UX
- **Dynamic Theming**: Fluid dark and light mode switches automatically synchronized with user system preferences.
- **Internationalization (i18n)**: Out-of-the-box native support for English (EN), Chinese (ZH), and Arabic (AR) languages, ensuring global accessibility.
- **Aesthetics**: Exquisite glassmorphism UI cards, ambient gradient background nodes, and meticulously tracked user state animations.

### 💎 Brand Assets Portal
- Embedded access section enabling developers and partners to view and download official AIC ecosystem brand assets (Logos, Icons, Typographies) in high resolution.

## 🔗 Faucet Backend Repository

This repository strictly contains the **frontend interface** for the Developer Hub.

The highly secure, rate-limited, and `ethers.js` powered Node.js backend that handles the actual Faucet token distribution (including SQLite cooldown mechanics and Cloudflare secondary verification) is located in its own official repository. 

👉 **[Access the AIC Testnet Faucet Backend here](https://github.com/AICChain-labs/AIC-Testnet-Faucet-Backend)**

If you are looking to self-host the Faucet infrastructure or audit the server-side configurations, please refer to the deployment guides in that repository.

## 🚀 Getting Started Locally

To run the AIC Developer Hub frontend on your local development machine:

### Prerequisites
- Node.js (v18.x or newer)
- npm, yarn, or pnpm

### Installation
```bash
# 1. Clone the repository
# git clone <your-repo-url>
# cd <repo-folder>

# 2. Install dependencies
npm install

# 3. Spin up the Vite development server 
npm run dev
```

## 🤝 Contributing
Issues and Pull Requests are always welcome! We are continually looking to expand the Developer Hub with more smart contract utilities, ABI tools, and ecosystem metrics. Let's build a rock-solid infrastructure frontier together.
