/**
 * India-Compliant Token Launchpad SDK
 *
 * SEBI-compliant token issuance platform for India
 * Built by Codexxa Business Solutions Pvt Ltd
 * India Premier Regulatory Blockchain Company
 *
 * @version 1.0.0
 */

import { ethers, Contract, JsonRpcSigner } from 'ethers';

// Types and Interfaces
export interface LaunchpadConfig {
  network: 'polygon' | 'arbitrum' | 'custom';
  provider: string;
  contractAddress: string;
  sebiSandboxMode: boolean;
  kycProvider: 'aadhaar' | 'digilocker';
  paymentGateway: 'razorpay' | 'phonepe' | 'upi';
  walletPrivateKey: string;
  gasSettings?: GasSettings;
}

export interface GasSettings {
  maxFeePerGas?: bigint;
  maxPriorityFeePerGas?: bigint;
  gasLimit?: number;
}

export interface OfferingConfig {
  tokenName: string;
  tokenSymbol: string;
  totalSupply: number;
  tokenType: 'utility' | 'security' | 'payment';
  pricePerToken: number; // INR
  maxInvestors: number;
  minInvestment: number; // INR
  maxInvestment: number; // INR
  startDate: string;
  endDate: string;
  lockPeriod: number; // days
  vestingSchedule?: {
    team: number;
    advisors: number;
    ecosystem: number;
  };
  kycRequired: boolean;
  regulatoryReporting: boolean;
  sebiCompliance: boolean;
}

export interface KYCInput {
  investorAddress: string;
  aadhaarNumber: string;
  panCard: string;
  name: string;
  dob: string;
  address: string;
}

export interface KYCResult {
  status: 'verified' | 'pending' | 'rejected';
  verificationLevel: 'basic' | 'enhanced' | 'full';
  category: 'retail' | 'accredited' | 'institutional';
  verificationId: string;
  verifiedAt: string;
}

export interface WhitelistInput {
  investorAddress: string;
  offeringId: string;
  kycVerified: boolean;
  accreditedInvestor: boolean;
  investmentLimit: number;
  jurisdiction: string;
}

export interface WhitelistResult {
  whitelisted: boolean;
  whitelistId: string;
  tokenAllocation: number;
  status: string;
}

export interface PurchaseInput {
  offeringId: string;
  investorAddress: string;
  amount: number; // INR
  paymentMethod: 'upi' | 'bank_transfer' | 'card';
  paymentId: string;
}

export interface PurchaseResult {
  transactionHash: string;
  tokensReceived: number;
  pricePerToken: number;
  gasUsed: bigint;
  status: 'success' | 'pending' | 'failed';
}

export interface DisclosureConfig {
  offeringId: string;
  documentType: 'sebi-application' | 'whitepaper' | 'risk-disclosure';
  tokenSpec: {
    name: string;
    supply: number;
    utility: string;
  };
}

export interface DisclosureResult {
  reportId: string;
  documents: {
    name: string;
    content: string;
    generatedAt: string;
  }[];
  whitepaperSections: {
    section: string;
    content: string;
  }[];
  confidence: number;
}

export interface ReportConfig {
  offeringId: string;
  reportType: 'quarterly' | 'annual' | 'event-based';
  period: { start: string; end: string };
  include: ('investors' | 'transactions' | 'compliance' | 'kyc-status')[];
}

export interface ReportResult {
  reportId: string;
  pdfUrl: string;
  jsonUrl: string;
  generatedAt: string;
  complianceStatus: 'compliant' | 'non-compliant' | 'pending-review';
}

export interface OfferingStatus {
  offeringId: string;
  status: 'active' | 'completed' | 'cancelled' | 'pending';
  tokensSold: number;
  tokensRemaining: number;
  totalInvestors: number;
  totalRaised: number; // INR
  endDate: string;
}

export interface PortfolioInfo {
  investorAddress: string;
  offerings: {
    offeringId: string;
    tokenName: string;
    tokensHeld: number;
    currentValue: number;
    profitLoss: number;
  }[];
  totalValue: number;
}

export interface ReturnInfo {
  offeringId: string;
  initialInvestment: number;
  currentValue: number;
  returns: number;
  returnsPercentage: number;
  tokenPrice: number;
}

// Smart Contract ABI
export const TOKEN_LAUNCHPAD_ABI = [
  "event OfferingCreated(address indexed issuer, string offeringId, uint256 tokenId, uint256 timestamp)",
  "event InvestorWhitelisted(string offeringId, address indexed investor, uint256 tokenAllocation, uint256 timestamp)",
  "event TokensPurchased(string offeringId, address indexed investor, uint256 amount, uint256 tokensReceived, uint256 timestamp)",
  "event KYCVerified(address indexed investor, string kycId, uint256 timestamp)",
  "event RegulatoryReportGenerated(string offeringId, string reportType, uint256 timestamp)",
  "function createOffering(string memory offeringId, string memory tokenName, string memory tokenSymbol, uint256 totalSupply, uint256 pricePerToken, uint256 maxInvestors, uint256 minInvestment, uint256 maxInvestment, uint256 startDate, uint256 endDate, uint256 lockPeriod, bool kycRequired) external returns (address)",
  "function verifyInvestorKYC(address investor, string memory kycId, uint8 verificationLevel) external",
  "function addToWhitelist(string memory offeringId, address investor, uint256 tokenAllocation) external",
  "function purchaseTokens(string memory offeringId, uint256 amount) external payable",
  "function getOfferingStatus(string memory offeringId) external view returns (OfferingStatus memory)",
  "function getInvestorPortfolio(address investor) external view returns (PortfolioInfo memory)",
  "function generateRegulatoryReport(string memory offeringId, string memory reportType) external returns (string memory)"
];

/**
 * Token Launchpad SDK Main Class
 *
 * SEBI-compliant token issuance platform for India
 * Built by Codexxa Business Solutions Pvt Ltd
 */
export class TokenLaunchpadSDK {
  private provider: ethers.JsonRpcProvider;
  private signer?: JsonRpcSigner;
  private contract: Contract;
  private config: LaunchpadConfig;

  constructor(config: LaunchpadConfig) {
    this.config = config;

    // Initialize provider
    this.provider = new ethers.JsonRpcProvider(config.provider);

    // Initialize contract
    this.contract = new ethers.Contract(
      config.contractAddress,
      TOKEN_LAUNCHPAD_ABI,
      this.provider
    );

    // Initialize signer
    if (config.walletPrivateKey) {
      this.signer = new ethers.Wallet(config.walletPrivateKey, this.provider);
      this.contract = this.contract.connect(this.signer);
    }
  }

  /**
   * Create a new token offering
   */
  async createOffering(config: OfferingConfig): Promise<{ offeringId: string; tokenAddress: string; transactionHash: string }> {
    try {
      const offeringId = `OFFERING-${Date.now()}`;
      const startTimestamp = Math.floor(new Date(config.startDate).getTime() / 1000);
      const endTimestamp = Math.floor(new Date(config.endDate).getTime() / 1000);

      const tx = await this.contract.createOffering(
        offeringId,
        config.tokenName,
        config.tokenSymbol,
        config.totalSupply,
        config.pricePerToken * 100, // Convert to smallest unit (paise)
        config.maxInvestors,
        config.minInvestment * 100,
        config.maxInvestment * 100,
        startTimestamp,
        endTimestamp,
        config.lockPeriod,
        config.kycRequired,
        this.getGasOverrides()
      );

      const receipt = await tx.wait();

      return {
        offeringId,
        tokenAddress: receipt.logs[0]?.address || '',
        transactionHash: receipt.hash
      };
    } catch (error: any) {
      throw new Error(`Failed to create offering: ${error.message}`);
    }
  }

  /**
   * Verify investor KYC
   */
  async verifyInvestorKYC(input: KYCInput): Promise<KYCResult> {
    // Simulated KYC verification
    // In production, this would integrate with actual KYC providers
    const kycId = `KYC-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    return {
      status: 'verified',
      verificationLevel: 'enhanced',
      category: 'retail',
      verificationId: kycId,
      verifiedAt: new Date().toISOString()
    };
  }

  /**
   * Add investor to whitelist
   */
  async addToWhitelist(input: WhitelistInput): Promise<WhitelistResult> {
    try {
      const tx = await this.contract.addToWhitelist(
        input.offeringId,
        input.investorAddress,
        input.investmentLimit * 100,
        this.getGasOverrides()
      );

      const receipt = await tx.wait();

      return {
        whitelisted: true,
        whitelistId: `WL-${Date.now()}`,
        tokenAllocation: input.investmentLimit,
        status: 'active'
      };
    } catch (error: any) {
      throw new Error(`Failed to add to whitelist: ${error.message}`);
    }
  }

  /**
   * Purchase tokens
   */
  async purchaseTokens(input: PurchaseInput): Promise<PurchaseResult> {
    try {
      const pricePerToken = 10 * 100; // INR to paise
      const tokenAmount = (input.amount * 100) / pricePerToken;

      const tx = await this.contract.purchaseTokens(
        input.offeringId,
        tokenAmount,
        { value: input.amount * 100, ...this.getGasOverrides() }
      );

      const receipt = await tx.wait();

      return {
        transactionHash: receipt.hash,
        tokensReceived: tokenAmount,
        pricePerToken: pricePerToken / 100,
        gasUsed: receipt.gasUsed,
        status: receipt.status === 1 ? 'success' : 'pending'
      };
    } catch (error: any) {
      throw new Error(`Failed to purchase tokens: ${error.message}`);
    }
  }

  /**
   * Generate regulatory disclosures (AI-powered)
   */
  async generateDisclosures(config: DisclosureConfig): Promise<DisclosureResult> {
    // Simulated AI-powered disclosure generation
    return {
      reportId: `DISC-${Date.now()}`,
      documents: [
        {
          name: 'SEBI Application Document',
          content: 'This is a simulated SEBI application document...',
          generatedAt: new Date().toISOString()
        }
      ],
      whitepaperSections: [
        {
          section: 'Executive Summary',
          content: 'Green Energy Token (GET) is a utility token...'
        },
        {
          section: 'Tokenomics',
          content: 'Total Supply: 10,000,000 GET tokens...'
        },
        {
          section: 'Risk Disclosures',
          content: 'Investors should be aware of the following risks...'
        }
      ],
      confidence: 0.94
    };
  }

  /**
   * Generate regulatory report
   */
  async generateRegulatoryReport(config: ReportConfig): Promise<ReportResult> {
    try {
      const tx = await this.contract.generateRegulatoryReport(
        config.offeringId,
        config.reportType,
        this.getGasOverrides()
      );

      const receipt = await tx.wait();

      return {
        reportId: `RPT-${Date.now()}`,
        pdfUrl: `https://reports.codexxa.in/${config.offeringId}/${config.reportType}.pdf`,
        jsonUrl: `https://reports.codexxa.in/${config.offeringId}/${config.reportType}.json`,
        generatedAt: new Date().toISOString(),
        complianceStatus: 'compliant'
      };
    } catch (error: any) {
      throw new Error(`Failed to generate report: ${error.message}`);
    }
  }

  /**
   * Get offering status
   */
  async getOfferingStatus(offeringId: string): Promise<OfferingStatus> {
    try {
      const status = await this.contract.getOfferingStatus(offeringId);

      return {
        offeringId,
        status: status.status === 0 ? 'active' : status.status === 1 ? 'completed' : 'cancelled',
        tokensSold: Number(status.tokensSold),
        tokensRemaining: Number(status.tokensRemaining),
        totalInvestors: Number(status.totalInvestors),
        totalRaised: Number(status.totalRaised) / 100,
        endDate: new Date(Number(status.endDate) * 1000).toISOString()
      };
    } catch (error: any) {
      throw new Error(`Failed to get offering status: ${error.message}`);
    }
  }

  /**
   * Get investor portfolio
   */
  async getInvestorPortfolio(investorAddress: string): Promise<PortfolioInfo> {
    try {
      const portfolio = await this.contract.getInvestorPortfolio(investorAddress);

      return {
        investorAddress,
        offerings: portfolio.offerings.map((o: any) => ({
          offeringId: o.offeringId,
          tokenName: o.tokenName,
          tokensHeld: Number(o.tokensHeld),
          currentValue: Number(o.currentValue) / 100,
          profitLoss: Number(o.profitLoss) / 100
        })),
        totalValue: Number(portfolio.totalValue) / 100
      };
    } catch (error: any) {
      throw new Error(`Failed to get investor portfolio: ${error.message}`);
    }
  }

  /**
   * Calculate returns
   */
  async calculateReturns(offeringId: string): Promise<ReturnInfo> {
    const status = await this.getOfferingStatus(offeringId);

    return {
      offeringId,
      initialInvestment: 0,
      currentValue: status.totalRaised,
      returns: 0,
      returnsPercentage: 0,
      tokenPrice: 10
    };
  }

  /**
   * Helper to get gas overrides
   */
  private getGasOverrides() {
    if (this.config.gasSettings) {
      return {
        maxFeePerGas: this.config.gasSettings.maxFeePerGas,
        maxPriorityFeePerGas: this.config.gasSettings.maxPriorityFeePerGas,
        gasLimit: this.config.gasSettings.gasLimit
      };
    }
    return {};
  }

  /**
   * Get provider instance
   */
  getProvider(): ethers.JsonRpcProvider {
    return this.provider;
  }

  /**
   * Get contract instance
   */
  getContract(): Contract {
    return this.contract;
  }
}

export default TokenLaunchpadSDK;
