export type QuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'verb_ing_transform'
  | 'true_false'
  | 'sentence_writing';

export interface Question {
  id: string;
  stageId: string;
  partName: string;
  pageRef?: string;
  question: string;
  questionIndonesian?: string;
  imageHintUrl?: string;
  type: QuestionType;
  options?: string[];
  correctAnswer: string | string[]; // Can accept multiple valid forms e.g. ["She is riding a bike", "She is cycling"]
  placeholder?: string;
  hint: string;
  explanation: string;
  audioText?: string;
  xpReward: number;
  coinReward: number;
}

export interface Stage {
  id: string;
  title: string;
  titleIndonesian: string;
  description: string;
  bookReference: string;
  badgeIcon: string;
  badgeName: string;
  questions: Question[];
  unlockedByDefault?: boolean;
}

export interface StudentProfile {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  coins: number;
  streakDays: number;
  completedQuestions: Record<string, boolean>; // questionId -> isCorrect
  unlockedStages: string[];
  earnedBadges: string[];
  purchasedItems: string[];
  placedStickers?: string[]; // IDs of items placed on the sticker album board
}

export interface ShopItem {
  id: string;
  name: string;
  nameIndonesian: string;
  category: 'badge' | 'sticker' | 'theme' | 'reward';
  price: number;
  icon: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Legendary';
}

export interface ParentKeySection {
  title: string;
  bookPages: string;
  answers: {
    questionNum: string;
    questionText: string;
    answerText: string;
    explanationText: string;
  }[];
}
