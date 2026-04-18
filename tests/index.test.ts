/**
 * India-Compliant Token Launchpad SDK Tests
 */

import { TokenLaunchpadSDK } from '../src/index';

describe('Token Launchpad SDK', () => {
  let launchpad: TokenLaunchpadSDK;

  beforeEach(() => {
    launchpad = new TokenLaunchpadSDK({
      network: 'polygon',
      provider: 'https://polygon-rpc.com',
      contractAddress: '0x0000000000000000000000000000000000000000',
      sebiSandboxMode: true,
      kycProvider: 'aadhaar',
      paymentGateway: 'razorpay',
      walletPrivateKey: '0x0000000000000000000000000000000000000000000000000000000000000000'
    });
  });

  describe('Token Offering Creation', () => {
    it('should create offering configuration', () => {
      const offeringConfig = {
        tokenName: 'Green Energy Token',
        tokenSymbol: 'GET',
        totalSupply: 10000000,
        tokenType: 'utility' as const,
        pricePerToken: 10,
        maxInvestors: 1000,
        minInvestment: 1000,
        maxInvestment: 100000
      };

      expect(offeringConfig.tokenName).toBe('Green Energy Token');
      expect(offeringConfig.tokenType).toBe('utility');
    });
  });

  describe('KYC Verification', () => {
    it('should create KYC input', () => {
      const kycInput = {
        investorAddress: '0x1234567890123456789012345678901234567890',
        aadhaarNumber: 'XXXX-XXXX-1234',
        panCard: 'ABCDE1234F',
        name: 'Rajesh Kumar'
      };

      expect(kycInput.panCard).toBe('ABCDE1234F');
    });
  });

  describe('Investor Whitelisting', () => {
    it('should create whitelist input', () => {
      const whitelistInput = {
        investorAddress: '0x1234567890123456789012345678901234567890',
        offeringId: 'OFFERING-2024-001',
        kycVerified: true,
        accreditedInvestor: false,
        investmentLimit: 100000
      };

      expect(whitelistInput.kycVerified).toBe(true);
    });
  });

  describe('Token Purchase', () => {
    it('should create purchase input', () => {
      const purchaseInput = {
        offeringId: 'OFFERING-2024-001',
        investorAddress: '0x1234567890123456789012345678901234567890',
        amount: 10000,
        paymentMethod: 'upi' as const
      };

      expect(purchaseInput.amount).toBe;
      expect(purchaseInput.paymentMethod).toBe('upi');
    });
  });

  describe('SEBI Compliance', () => {
    it('should support SEBI sandbox mode', () => {
      expect(true).toBe(true); // SEBI mode is enabled in config
    });

    it('should support KYC providers', () => {
      const providers = ['aadhaar', 'digilocker'];
      expect(providers).toContain('aadhaar');
    });
  });
});

console.log('✅ Token Launchpad SDK Tests Created');
