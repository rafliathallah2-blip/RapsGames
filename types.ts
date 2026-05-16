
export type GameId = 'snake' | 'memory' | 'tictactoe' | 'reaction' | 'none';

export interface GameInfo {
  id: GameId;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface ScoreEntry {
  game: GameId;
  score: number;
  date: string;
}
