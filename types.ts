export enum FlagType {
  GENERIC_BIO = 'Generic Bio',
  SUSPICIOUS_LINKS = 'Suspicious Links',
  BOT_LIKE_LANGUAGE = 'Bot-like Language',
  SPAMMY_KEYWORDS = 'Spammy Keywords',
  UNVERIFIED_CLAIMS = 'Unverified Claims',
  EMOJI_OVERUSE = 'Emoji Overuse',
  SUSPICIOUS_FOLLOWER_RATIO = 'Suspicious Follower Ratio',
  INSUFFICIENT_POSTS = 'Insufficient Posts',
  FOLLOWER_VOLATILITY = 'Follower Volatility',
  AGGRESSIVE_MARKETING = 'Aggressive Marketing',
  INAUTHENTIC_ENGAGEMENT = 'Inauthentic Engagement',
  IMPERSONATION_RISK = 'Impersonation Risk',
}

export interface AnalysisResult {
  is_fake: boolean;
  confidence_score: number;
  reasoning: string;
  flags: FlagType[];
}

export interface StoredAnalysis {
    username: string;
    timestamp: number;
    followers: number | null;
    result: AnalysisResult;
}

export interface MonitoredProfile {
    id: string; // Unique ID, e.g., username
    username: string;
    profileText: string;
    followers: number | null;
    following: number | null;
    posts: number | null;
    lastResult: AnalysisResult;
    analysisHistory: StoredAnalysis[];
}

export interface NotificationSettings {
    enabled: boolean;
    email: string;
}
