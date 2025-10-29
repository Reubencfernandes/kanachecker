export interface User {
  id: number;
  username: string;
  email: string;
  score: number;
}

export interface KanaCharacter {
  char_id: string;
  character: string;
  romanization: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface TestState {
  currentCharacter: KanaCharacter | null;
  score: number;
  isCorrect: boolean | null;
  message: string;
}
