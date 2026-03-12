import { parseEther } from 'viem';

// In a real app, this would be your deployed smart contract ABI
export const MOCK_ROUTER_ABI = [
  {
    inputs: [
      { internalType: "string", name: "ticker", type: "string" },
      { internalType: "uint256", name: "quantity", type: "uint256" }
    ],
    name: "buyStockWithEth",
    outputs: [],
    stateMutability: "payable",
    type: "function"
  }
] as const;

// This would be the address of your contract on Sepolia or Mainnet
export const CONTRACT_ADDRESS = "0x0000000000000000000000000000000000000000"; // Mock Address

/**
 * Utility to calculate required ETH for a stock purchase
 * (Assuming 1 USD = 0.0003 ETH for this mockup)
 */
export function calculateEthRequired(stockPriceUsd: number, quantity: number): bigint {
  const totalUsd = stockPriceUsd * quantity;
  const ethRequired = totalUsd * 0.0003;
  
  // Format to string with 6 decimals precision max to avoid parsing errors, then parse to Wei
  const ethString = ethRequired.toFixed(6);
  return parseEther(ethString);
}
