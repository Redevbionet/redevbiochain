export interface Chain {
  name: string;
  ticker: string;
  type: 'Mainnet' | 'Testnet';
}

export interface ComparisonData {
  metric: string;
  chainstack: number;
  competitor: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
}