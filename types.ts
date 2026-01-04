
export interface PlatformSentiment {
  name: string;
  positive: number;
  neutral: number;
  negative: number;
}

export interface Emotions {
  fear: number;
  greed: number;
  optimism: number;
  panic: number;
}

export interface PredictionData {
  crypto: string;
  overallSentiment: number;
  platforms: PlatformSentiment[];
  prediction: {
    direction: 'UP' | 'DOWN' | 'SIDEWAYS';
    change: string;
    confidence: number;
  };
  reasonsUp: string[];
  reasonsDown: string[];
  summary: string;
  emotions: Emotions;
  timestamp: string;
}

export interface CryptoAsset {
  id: string;
  symbol: string;
  name: string;
  icon: string;
  color: string;
}

export interface SocialSource {
  id: string;
  name: string;
  iconName: string;
}
