
import { CryptoAsset, SocialSource } from './types';

export const SUPPORTED_CRYPTO: CryptoAsset[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', icon: '₿', color: '#F7931A' },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', icon: 'Ξ', color: '#627EEA' },
  { id: 'binance-coin', symbol: 'BNB', name: 'Binance Coin', icon: 'BNB', color: '#F3BA2F' },
  { id: 'solana', symbol: 'SOL', name: 'Solana', icon: 'SOL', color: '#14F195' },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano', icon: 'ADA', color: '#0033AD' },
];

export const SOCIAL_SOURCES: SocialSource[] = [
  { id: 'twitter', name: 'Twitter / X', iconName: 'Twitter' },
  { id: 'reddit', name: 'Reddit', iconName: 'MessageSquare' },
  { id: 'telegram', name: 'Telegram', iconName: 'Send' },
  { id: 'youtube', name: 'YouTube Comments', iconName: 'Youtube' },
  { id: 'news', name: 'News Headlines', iconName: 'Globe' },
];
