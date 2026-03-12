import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia, mainnet } from 'wagmi/chains';

export const config = getDefaultConfig({
  appName: 'TradeAI Web3 Platform',
  projectId: 'YOUR_WALLETCONNECT_PROJECT_ID', // Replaced with a real one in production
  chains: [mainnet, sepolia],
  ssr: true, // If your dApp uses server side rendering (SSR)
});
