# India-Compliant Token Launchpad SDK

<div align="center">
  <p align="center">
    <img src="https://img.shields.io/npm/v/@codexxa/token-launchpad-sdk" alt="npm version">
    <img src="https://img.shields.io/npm/dm/@codexxa/token-launchpad-sdk" alt="npm downloads">
    <img src="https://img.shields.io/badge/Solidity-0.8.x-blue" alt="Solidity">
    <img src="https://img.shields.io/badge/SEBI-Ready-green" alt="SEBI">
    <img src="https://img.shields.io/badge/KYC-Aadhaar-orange" alt="KYC">
    <img src="https://img.shields.io/badge/license-MIT-green" alt="License">
  </p>
  <p align="center">
    <h3>SEBI-Compliant Token Issuance Platform for India</h3>
    <p>Built by <a href="https://codexxa.in" target="_blank">Codexxa Business Solutions Pvt Ltd</a> — India's Premier Regulatory Blockchain Company</p>
    <p>KYC Integration • SEBI Sandbox • Investor Whitelisting • Regulatory Reporting</p>
  </p>
</div>

---

## 🎯 Key Features

- **SEBI Sandbox Compliance** — Built for SEBI regulatory sandbox requirements
- **Aadhaar-Based KYC** — Indian identity verification integration
- **Investor Whitelisting** — Only verified investors can participate
- **Regulatory Reporting** — Automated compliance reports for SEBI
- **Token Utility Design** — Utility token architecture compliant with Indian regulations
- **Multi-Currency Support** — INR payment gateway integration
- **AI-Powered Disclosures** — Auto-generate regulatory disclosures and whitepaper sections
- **Investor Caps** — Automated investor limit enforcement
- **Cooling Period** — Regulatory-mandated token lock periods
- **Audit Trail** — Complete blockchain-based audit trail

---

## 🔗 Live Demo & Documentation

| Resource | Link |
|----------|------|
| **Live Demo** | [codexxa.in/project-name-come-here](https://codexxa.in/project-name-come-here) |
| **Company Website** | [codexxa.in](https://codexxa.in) |
| **Full Documentation** | [docs.codexxa.in](https://docs.codexxa.in) |
| **Token Launchpad** | [codexxa.in/token-launchpad](https://codexxa.in/token-launchpad) |
| **Regulatory Solutions** | [codexxa.in/regulatory-blockchain](https://codexxa.in/regulatory-blockchain) |
| **Request Consultation** | [codexxa.in/contact](https://codexxa.in/contact) |

---

## 🚀 Quick Start

### Installation

```bash
npm install @codexxa/token-launchpad-sdk
# or
yarn add @codexxa/token-launchpad-sdk
# or
pnpm add @codexxa/token-launchpad-sdk
```

### Initialize SDK

```javascript
import { TokenLaunchpadSDK } from '@codexxa/token-launchpad-sdk';

const launchpad = new TokenLaunchpadSDK({
  network: 'polygon', // 'polygon' | 'arbitrum'
  provider: 'https://polygon-rpc.com',
  contractAddress: '0x...',
  sebiSandboxMode: true,
  kycProvider: 'aadhaar', // 'aadhaar' | ' DigiLocker'
  paymentGateway: 'razorpay', // 'razorpay' | 'phonepe'
  walletPrivateKey: process.env.WALLET_PRIVATE_KEY
});
```

---

## 📋 Core Features

### 1. Create Token Offering

```javascript
// Create a SEBI-compliant token offering
const offering = await launchpad.createOffering({
  tokenName: 'Green Energy Token',
  tokenSymbol: 'GET',
  totalSupply: 10000000,
  tokenType: 'utility', // 'utility' | 'security' | 'payment'
  pricePerToken: 10, // INR
  maxInvestors: 1000,
  minInvestment: 1000, // INR
  maxInvestment: 100000, // INR
  startDate: '2024-06-01',
  endDate: '2024-08-01',
  lockPeriod: 365, // days
  vestingSchedule: {
    team: 365, // 1 year lock
    advisors: 180,
    ecosystem: 90
  },
  kycRequired: true,
  regulatoryReporting: true,
  sebiCompliance: true
});

console.log('Offering Created:', offering.offeringId);
console.log('Contract Address:', offering.tokenAddress);
```

### 2. KYC Verification

```javascript
// Verify investor KYC
const kycResult = await launchpad.verifyInvestorKYC({
  investorAddress: '0x123...',
  aadhaarNumber: 'XXXX-XXXX-1234', // Masked for privacy
  panCard: 'ABCDE1234F',
  name: 'Rajesh Kumar',
  dob: '1990-05-15',
  address: 'Mumbai, Maharashtra'
});

console.log('KYC Status:', kycResult.status);
console.log('Verification Level:', kycResult.verificationLevel);
console.log('Investor Category:', kycResult.category);
```

### 3. Investor Whitelisting

```javascript
// Add investor to whitelist
const whitelistResult = await launchpad.addToWhitelist({
  investorAddress: '0x456...',
  offeringId: offering.offeringId,
  kycVerified: true,
  accreditedInvestor: false,
  investmentLimit: 100000, // INR
  jurisdiction: 'india'
});

console.log('Whitelisted:', whitelistResult.whitelisted);
console.log('Token Allocation:', whitelistResult.tokenAllocation);
```

### 4. Token Purchase

```javascript
// Purchase tokens (INR payment)
const purchase = await launchpad.purchaseTokens({
  offeringId: 'OFFERING-2024-001',
  investorAddress: '0x456...',
  amount: 10000, // INR
  paymentMethod: 'upi',
  paymentId: 'UPI-TRANSACTION-ID'
});

console.log('Tokens Purchased:', purchase.tokensReceived);
console.log('Transaction Hash:', purchase.transactionHash);
```

### 5. AI-Powered Regulatory Disclosures

```javascript
// Generate regulatory disclosures
const disclosures = await launchpad.generateDisclosures({
  offeringId: 'OFFERING-2024-001',
  documentType: 'sebi-application',
  tokenSpec: {
    name: 'Green Energy Token',
    supply: 10000000,
    utility: 'Discount on solar panel installation'
  }
});

console.log('Disclosures Generated:', disclosures.documents.length);
console.log('Whitepaper Sections:', disclosures.whitepaperSections);
```

### 6. Regulatory Reporting

```javascript
// Generate SEBI-compliant report
const report = await launchpad.generateRegulatoryReport({
  offeringId: 'OFFERING-2024-001',
  reportType: 'quarterly',
  period: { start: '2024-01-01', end: '2024-03-31' },
  include: ['investors', 'transactions', 'compliance', 'kyc-status']
});

console.log('Report ID:', report.reportId);
console.log('PDF URL:', report.pdfUrl);
```

---

## 🏛️ SEBI Compliance Features

### Regulatory Requirements

| Requirement | Implementation | Status |
|-------------|-----------------|--------|
| **KYC Verification** | Aadhaar/DigiLocker integration | ✅ |
| **Investor Limits** | Automated cap enforcement | ✅ |
| **Cooling Period** | Token lock smart contracts | ✅ |
| **Reporting** | Automated quarterly reports | ✅ |
| **Audit Trail** | On-chain transaction logging | ✅ |
| **Whitepaper** | AI-generated disclosures | ✅ |
| **Risk Disclosures** | Standardized risk documents | ✅ |
| **AML/KYC** | Anti-money laundering checks | ✅ |

### Token Types Supported

| Token Type | Use Case | SEBI Compliance |
|-----------|----------|-----------------|
| **Utility Token** | Platform discounts, services | ✅ Full compliance |
| **Payment Token** | Store of value, exchange | ⚠️ Limited |
| **Security Token** | Profit-sharing, dividends | ⚠️ Requires securities license |

---

## 📊 SDK API Reference

### Initialization Options

```typescript
interface LaunchpadConfig {
  network: 'polygon' | 'arbitrum' | 'custom';
  provider: string;
  contractAddress: string;
  sebiSandboxMode: boolean;
  kycProvider: 'aadhaar' | 'digilocker';
  paymentGateway: 'razorpay' | 'phonepe' | 'upi';
  walletPrivateKey: string;
  gasSettings?: GasSettings;
}
```

### Core Methods

| Method | Parameters | Returns | Description |
|--------|------------|---------|-------------|
| `createOffering()` | OfferingConfig | Transaction | Create token offering |
| `verifyInvestorKYC()` | KYCInput | KYCResult | Verify investor identity |
| `addToWhitelist()` | WhitelistInput | WhitelistResult | Add investor to whitelist |
| `purchaseTokens()` | PurchaseInput | PurchaseResult | Purchase tokens |
| `generateDisclosures()` | DisclosureConfig | DisclosureResult | Generate regulatory docs |
| `generateRegulatoryReport()` | ReportConfig | ReportResult | Generate compliance report |
| `getOfferingStatus()` | offeringId | OfferingStatus | Get offering status |
| `getInvestorPortfolio()` | investorAddress | PortfolioInfo | Get investor holdings |
| `calculateReturns()` | offeringId | ReturnInfo | Calculate investor returns |

---

## 🛠️ Development

### Setup Development Environment

```bash
# Clone the repository
git clone https://github.com/codexxa/token-launchpad-sdk.git
cd token-launchpad-sdk

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Run tests
npm test

# Deploy to testnet
npm run deploy:testnet

# Deploy to mainnet
npm run deploy:mainnet
```

### Environment Variables

```bash
# .env
WALLET_PRIVATE_KEY=your_private_key_here
POLYGON_RPC_URL=https://polygon-rpc.com
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
SEBI_SANDBOX_MODE=true
KYC_PROVIDER=aadhaar
```

---

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test
npm test -- --grep "token offering"
```

---

## 📚 Related SDKs from Codexxa

Looking for more blockchain solutions? Codexxa offers comprehensive Web3 SDKs:

| SDK | Description | Repository |
|-----|-------------|------------|
| **[Supply Chain Traceability SDK](https://github.com/codexxa/supply-chain-traceability-sdk)** | Enterprise blockchain supply chain tracking | [codexxa/supply-chain-traceability-sdk](https://github.com/codexxa/supply-chain-traceability-sdk) |
| **[Smart Contract Audit SDK](https://github.com/codexxa/smart-contract-audit-sdk)** | Smart contract security auditing | [codexxa/smart-contract-audit-sdk](https://github.com/codexxa/smart-contract-audit-sdk) |
| **[Academic Credential SDK](https://github.com/codexxa/academic-credential-sdk)** | Blockchain-based credential verification | [codexxa/academic-credential-sdk](https://github.com/codexxa/academic-credential-sdk) |
| **[Hyperledger Fabric SDK](https://github.com/codexxa/hyperledger-fabric-sdk)** | Enterprise blockchain reference network | [codexxa/hyperledger-fabric-sdk](https://github.com/codexxa/hyperledger-fabric-sdk) |

---

## 🏛️ Real-World Use Cases

### Use Case 1: Green Energy Token (SEBI Sandbox)

Utility token for renewable energy discounts.

```javascript
// Create SEBI-compliant utility token for green energy
const greenEnergyToken = await launchpad.createOffering({
  tokenName: 'Green Energy Token',
  tokenSymbol: 'GET',
  totalSupply: 10000000,
  tokenType: 'utility',
  pricePerToken: 10, // INR
  maxInvestors: 1000,
  minInvestment: 1000,
  maxInvestment: 100000,
  startDate: '2024-06-01',
  endDate: '2024-08-01',
  lockPeriod: 365,
  vestingSchedule: { team: 365, advisors: 180, ecosystem: 90 },
  kycRequired: true,
  regulatoryReporting: true,
  sebiCompliance: true
});

// Verify investor KYC before whitelisting
const kycResult = await launchpad.verifyInvestorKYC({
  investorAddress: '0xInvestorAddress',
  aadhaarNumber: 'XXXX-XXXX-5678',
  panCard: 'ABCDE5678F',
  name: 'Rajesh Kumar',
  dob: '1990-05-15'
});

// Add investor to whitelist
await launchpad.addToWhitelist({
  investorAddress: '0xInvestorAddress',
  offeringId: greenEnergyToken.offeringId,
  kycVerified: true,
  investmentLimit: 50000
});
```

### Use Case 2: Real Estate Tokenization (Fractional Ownership)

Fractional property ownership compliant with SEBI sandbox.

```javascript
// Property tokenization on Polygon
const propertyToken = await launchpad.createOffering({
  tokenName: 'Mumbai Property Token',
  tokenSymbol: 'MPT',
  totalSupply: 100000,
  tokenType: 'utility',
  pricePerToken: 500, // INR per token = 1 sq ft
  maxInvestors: 100,
  minInvestment: 5000, // Min 10 sq ft
  maxInvestment: 500000,
  lockPeriod: 730, // 2 years lock
  kycRequired: true,
  regulatoryReporting: true
});
console.log('Property Token Offering:', propertyToken.offeringId);
```

### Use Case 3: Healthcare Token

Healthcare rewards and discount token.

```javascript
// Healthcare utility token
const healthToken = await launchpad.createOffering({
  tokenName: 'HealthCare Token',
  tokenSymbol: 'HCT',
  totalSupply: 5000000,
  tokenType: 'utility',
  pricePerToken: 5,
  maxInvestors: 5000,
  minInvestment: 500,
  maxInvestment: 50000,
  lockPeriod: 180,
  kycRequired: true,
  regulatoryReporting: true
});
```

---

## 📖 Complete Step-by-Step Implementation Guide

### Step 1: Install the SDK

```bash
npm install @codexxa/token-launchpad-sdk
```

### Step 2: Setup Environment Variables

Create a `.env` file:

```bash
# .env
WALLET_PRIVATE_KEY=0x_your_64_character_hex_private_key
POLYGON_RPC_URL=https://polygon-rpc.com
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
SEBI_SANDBOX_MODE=true
KYC_PROVIDER=aadhaar
```

### Step 3: Initialize the Launchpad

```javascript
const { TokenLaunchpadSDK } = require('@codexxa/token-launchpad-sdk');

// Initialize SEBI-compliant token launchpad
const launchpad = new TokenLaunchpadSDK({
  network: 'polygon',
  provider: process.env.POLYGON_RPC_URL,
  contractAddress: '0x_your_deployed_contract_address',
  sebiSandboxMode: true,
  kycProvider: 'aadhaar',
  paymentGateway: 'razorpay',
  walletPrivateKey: process.env.WALLET_PRIVATE_KEY
});
```

### Step 4: Deploy Launchpad Contract (First Time)

```bash
npx hardhat compile
npx hardhat run scripts/deploy-launchpad.js --network polygon
```

Or programmatically:

```javascript
const deployResult = await launchpad.deployContract({
  contractName: 'TokenLaunchpad',
  sebiCompliance: true
});
console.log('Launchpad deployed at:', deployResult.contractAddress);
```

### Step 5: Create Your First Token Offering

```javascript
async function createFirstOffering() {
  // Create SEBI-compliant token offering
  const offering = await launchpad.createOffering({
    tokenName: 'Solar Energy Token',
    tokenSymbol: 'SET',
    totalSupply: 10000000,  // 10 million tokens
    tokenType: 'utility',
    pricePerToken: 10,      // 10 INR per token
    maxInvestors: 1000,
    minInvestment: 1000,   // Min 100 tokens = 1000 INR
    maxInvestment: 100000,  // Max 10000 tokens = 100000 INR
    startDate: '2024-06-01',
    endDate: '2024-08-01',
    lockPeriod: 365,         // 1 year lock
    vestingSchedule: {
      team: 365,            // 1 year team lock
      advisors: 180,         // 6 months advisor lock
      ecosystem: 90         // 3 months ecosystem lock
    },
    kycRequired: true,
    regulatoryReporting: true,
    sebiCompliance: true
  });

  console.log('✅ Token Offering Created!');
  console.log('Offering ID:', offering.offeringId);
  console.log('Token Contract:', offering.tokenAddress);
  console.log('Transaction:', offering.transactionHash);
}

createFirstOffering();
```

### Step 6: Verify Investor KYC

```javascript
async function verifyInvestorKYC() {
  // Verify investor identity using Aadhaar
  const kycResult = await launchpad.verifyInvestorKYC({
    investorAddress: '0xInvestorWalletAddress',
    aadhaarNumber: 'XXXX-XXXX-5678',  // Masked for privacy
    panCard: 'ABCDE5678F',
    name: 'Priya Sharma',
    dob: '1992-03-15',
    address: 'Bandra West, Mumbai, Maharashtra 400050'
  });

  console.log('📋 KYC Verification Result:');
  console.log('Status:', kycResult.status);
  console.log('Verification Level:', kycResult.verificationLevel);
  console.log('Investor Category:', kycResult.category);
  console.log('Verification ID:', kycResult.verificationId);

  return kycResult;
}

verifyInvestorKYC();
```

### Step 7: Add Investor to Whitelist

```javascript
async function whitelistInvestor() {
  // Get offering ID from Step 5
  const offeringId = 'OFFERING-2024-001';

  // Add verified investor to whitelist
  const whitelistResult = await launchpad.addToWhitelist({
    investorAddress: '0xInvestorWalletAddress',
    offeringId: offeringId,
    kycVerified: true,
    accreditedInvestor: false,
    investmentLimit: 50000, // INR
    jurisdiction: 'india'
  });

  console.log('✅ Investor Whitelisted!');
  console.log('Whitelist ID:', whitelistResult.whitelistId);
  console.log('Token Allocation:', whitelistResult.tokenAllocation);
}

whitelistInvestor();
```

### Step 8: Generate Regulatory Disclosures (AI-Powered)

```javascript
async function generateDisclosures() {
  // Generate SEBI-compliant disclosures automatically
  const disclosures = await launchpad.generateDisclosures({
    offeringId: 'OFFERING-2024-001',
    documentType: 'sebi-application',
    tokenSpec: {
      name: 'Solar Energy Token',
      supply: 10000000,
      utility: '20% discount on solar panel installation and maintenance'
    }
  });

  console.log('📄 Generated Documents:', disclosures.documents.length);
  disclosures.documents.forEach(doc => {
    console.log(`  - ${doc.name}`);
  });

  console.log('\n📑 Whitepaper Sections:', disclosures.whitepaperSections.length);
  disclosures.whitepaperSections.forEach(section => {
    console.log(`  - ${section.section}`);
  });

  console.log('\n🤖 AI Confidence:', (disclosures.confidence * 100).toFixed(1) + '%');
}

generateDisclosures();
```

### Step 9: Investor Purchases Tokens

```javascript
async function purchaseTokens() {
  // Investor purchases tokens with UPI payment
  const purchase = await launchpad.purchaseTokens({
    offeringId: 'OFFERING-2024-001',
    investorAddress: '0xInvestorWalletAddress',
    amount: 10000,           // 10000 INR
    paymentMethod: 'upi',
    paymentId: 'GPay/UPI-Transaction-ID-123456'
  });

  console.log('✅ Token Purchase Successful!');
  console.log('Tokens Received:', purchase.tokensReceived);
  console.log('Price per Token:', purchase.pricePerToken);
  console.log('Transaction Hash:', purchase.transactionHash);
  console.log('Gas Used:', purchase.gasUsed.toString());
}

purchaseTokens();
```

### Step 10: Generate Regulatory Reports

```javascript
async function generateQuarterlyReport() {
  // Generate SEBI-compliant quarterly report
  const report = await launchpad.generateRegulatoryReport({
    offeringId: 'OFFERING-2024-001',
    reportType: 'quarterly',
    period: {
      start: '2024-04-01',
      end: '2024-06-30'
    },
    include: [
      'investors',        // Investor list with KYC status
      'transactions',    // All token transactions
      'compliance',      // SEBI compliance check
      'kyc-status'       // KYC verification status
    ]
  });

  console.log('📊 Regulatory Report Generated!');
  console.log('Report ID:', report.reportId);
  console.log('PDF URL:', report.pdfUrl);
  console.log('JSON URL:', report.jsonUrl);
  console.log('Compliance Status:', report.complianceStatus);
}

generateQuarterlyReport();
```

### Full Example: Complete Token Launch Workflow

```javascript
const { TokenLaunchpadSDK } = require('@codexxa/token-launchpad-sdk');
require('dotenv').config();

async function completeTokenLaunch() {
  console.log('🚀 Starting Complete SEBI-Compliant Token Launch...\n');

  // Initialize launchpad
  const launchpad = new TokenLaunchpadSDK({
    network: 'polygon',
    provider: process.env.POLYGON_RPC_URL,
    contractAddress: process.env.LAUNCHPAD_CONTRACT_ADDRESS,
    sebiSandboxMode: true,
    kycProvider: 'aadhaar',
    paymentGateway: 'razorpay',
    walletPrivateKey: process.env.WALLET_PRIVATE_KEY
  });

  // Step 1: Create offering
  console.log('📝 Step 1: Creating token offering...');
  const offering = await launchpad.createOffering({
    tokenName: 'Agricultural Yield Token',
    tokenSymbol: 'AYT',
    totalSupply: 5000000,
    tokenType: 'utility',
    pricePerToken: 8,
    maxInvestors: 500,
    minInvestment: 800,
    maxInvestment: 80000,
    startDate: '2024-07-01',
    endDate: '2024-09-01',
    lockPeriod: 365,
    kycRequired: true,
    regulatoryReporting: true,
    sebiCompliance: true
  });
  console.log('   ✅ Offering ID:', offering.offeringId);

  // Step 2: Verify investor KYC
  console.log('\n📝 Step 2: Verifying investor KYC...');
  const kyc = await launchpad.verifyInvestorKYC({
    investorAddress: '0xFarmerInvestorAddress',
    aadhaarNumber: 'XXXX-XXXX-1234',
    panCard: 'XYZAB1234C',
    name: 'Ramesh Kumar',
    dob: '1985-07-20'
  });
  console.log('   ✅ KYC Status:', kyc.status);

  // Step 3: Add to whitelist
  console.log('\n📝 Step 3: Adding investor to whitelist...');
  const whitelist = await launchpad.addToWhitelist({
    investorAddress: '0xFarmerInvestorAddress',
    offeringId: offering.offeringId,
    kycVerified: true,
    investmentLimit: 50000
  });
  console.log('   ✅ Whitelisted:', whitelist.whitelisted);

  // Step 4: Generate disclosures
  console.log('\n📝 Step 4: Generating regulatory disclosures...');
  const disclosures = await launchpad.generateDisclosures({
    offeringId: offering.offeringId,
    documentType: 'sebi-application',
    tokenSpec: {
      name: 'Agricultural Yield Token',
      supply: 5000000,
      utility: 'Yield insurance and agricultural inputs discount'
    }
  });
  console.log('   ✅ Documents:', disclosures.documents.length);

  // Step 5: Process token purchase
  console.log('\n📝 Step 5: Processing token purchase...');
  const purchase = await launchpad.purchaseTokens({
    offeringId: offering.offeringId,
    investorAddress: '0xFarmerInvestorAddress',
    amount: 10000,
    paymentMethod: 'upi',
    paymentId: 'PhonePe-Txn-789'
  });
  console.log('   ✅ Tokens:', purchase.tokensReceived);

  // Step 6: Check offering status
  console.log('\n📝 Step 6: Checking offering status...');
  const status = await launchpad.getOfferingStatus(offering.offeringId);
  console.log('   Status:', status.status);
  console.log('   Tokens Sold:', status.tokensSold);
  console.log('   Total Investors:', status.totalInvestors);
  console.log('   Total Raised:', status.totalRaised + ' INR');

  console.log('\n🎉 Token launch workflow completed!');
}

// Run the complete workflow
completeTokenLaunch().catch(console.error);
```

Codexxa Business Solutions Pvt Ltd specializes in:

- **SEBI Compliance Solutions** — Regulatory blockchain for Indian markets
- **Token Launchpad Development** — End-to-end token issuance platforms
- **KYC/AML Integration** — Aadhaar, DigiLocker, PAN verification
- **Regulatory Reporting** — Automated SEBI compliance reports
- **Smart Contract Development** — Custom smart contracts with compliance
- **Blockchain Consulting** — Enterprise tokenization strategy

### Contact Us

- **Website:** [codexxa.in](https://codexxa.in)
- **Project Demo:** [codexxa.in/project-name-come-here](https://codexxa.in/project-name-come-here)
- **Token Launchpad:** [codexxa.in/token-launchpad](https://codexxa.in/token-launchpad)
- **Regulatory Solutions:** [codexxa.in/regulatory-blockchain](https://codexxa.in/regulatory-blockchain)
- **Contact:** [codexxa.in/contact](https://codexxa.in/contact)
- **Email:** contact@codexxa.in

---

## 🔒 Security Disclosure

If you discover security vulnerabilities, please report to security@codexxa.in. Our smart contracts are audited by leading security firms.

---

## 📄 License

MIT License - Copyright © 2024 [Codexxa Business Solutions Pvt Ltd](https://codexxa.in)

All credits belong to **Codexxa Business Solutions Pvt Ltd** — India's Expert Token Launchpad Development Company

---

<div align="center">
  <p>
    <strong>Built with ❤️ by <a href="https://codexxa.in" target="_blank">Codexxa Business Solutions Pvt Ltd</a></strong>
  </p>
  <p>
    <a href="https://codexxa.in">Website</a> •
    <a href="https://codexxa.in/project-name-come-here">Project Demo</a> •
    <a href="https://codexxa.in/token-launchpad">Token Launchpad</a> •
    <a href="https://codexxa.in/contact">Contact</a>
  </p>
</div>
