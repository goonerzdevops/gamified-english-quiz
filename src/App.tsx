import React, { useState, useEffect } from 'react';
import { Stage, StudentProfile, ShopItem } from './types';
import { STAGES } from './data/lessonData';
import { LoginScreen } from './components/LoginScreen';
import { Navbar } from './components/Navbar';
import { StageSelector } from './components/StageSelector';
import { QuizCard } from './components/QuizCard';
import { RewardShop } from './components/RewardShop';
import { StickerAlbum } from './components/StickerAlbum';
import { ParentGuideModal } from './components/ParentGuideModal';
import { AiPracticeModal } from './components/AiPracticeModal';
import { AvatarSelector } from './components/AvatarSelector';
import { audioManager } from './utils/audio';

const PROFILE_KEY = 'basic_english_4_profile_v1';

const DEFAULT_PROFILE: StudentProfile = {
  name: 'Gita',
  avatar: '🦊',
  level: 1,
  xp: 0,
  coins: 50,
  streakDays: 1,
  completedQuestions: {},
  unlockedStages: ['stage-1'],
  earnedBadges: [],
  purchasedItems: [],
};

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed to load profile:', e);
    }
    return DEFAULT_PROFILE;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'stages' | 'quiz' | 'shop' | 'album'>('stages');
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [showParentGuide, setShowParentGuide] = useState<boolean>(false);
  const [showAiPractice, setShowAiPractice] = useState<boolean>(false);
  const [showAvatarModal, setShowAvatarModal] = useState<boolean>(false);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.warn('Failed to save profile:', e);
    }
  }, [profile]);

  // Auto-unlock stages on mount if previous stages were completed
  useEffect(() => {
    setProfile((prev) => {
      let changed = false;
      const newUnlocked = [...prev.unlockedStages];

      STAGES.forEach((stage, idx) => {
        const completedInStage = stage.questions.filter((q) => prev.completedQuestions[q.id]).length;
        // If at least 1 question is completed in stage OR stage is completed, or if previous stage has completed questions
        if (completedInStage > 0 || idx === 0) {
          if (!newUnlocked.includes(stage.id)) {
            newUnlocked.push(stage.id);
            changed = true;
          }
        }
        // Unlock next stage if current stage has completed questions or all done
        if (completedInStage === stage.questions.length && stage.questions.length > 0 && idx < STAGES.length - 1) {
          const nextStageId = STAGES[idx + 1].id;
          if (!newUnlocked.includes(nextStageId)) {
            newUnlocked.push(nextStageId);
            changed = true;
          }
        }
      });

      if (changed) {
        return { ...prev, unlockedStages: newUnlocked };
      }
      return prev;
    });
  }, []);

  const handleLogin = (name: string, avatar: string) => {
    setProfile((prev) => ({ ...prev, name, avatar }));
    setIsLoggedIn(true);
  };

  const handleSaveProfile = (name: string, avatar: string) => {
    setProfile((prev) => ({ ...prev, name, avatar }));
  };

  const handleToggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    audioManager.soundEnabled = nextVal;
  };

  const handleQuestionCompleted = (questionId: string, xpReward: number, coinReward: number) => {
    setProfile((prev) => {
      if (prev.completedQuestions[questionId]) return prev;

      const newCompleted = { ...prev.completedQuestions, [questionId]: true };
      const newXp = prev.xp + xpReward;
      const newCoins = prev.coins + coinReward;
      const newLevel = Math.floor(newXp / 100) + 1;

      // Unlock next stages if stage questions completed
      let newUnlocked = [...prev.unlockedStages];
      STAGES.forEach((stage, idx) => {
        const stageQs = stage.questions;
        const allDone = stageQs.length > 0 && stageQs.every((q) => newCompleted[q.id]);
        if (allDone && idx < STAGES.length - 1) {
          const nextStageId = STAGES[idx + 1].id;
          if (!newUnlocked.includes(nextStageId)) {
            newUnlocked.push(nextStageId);
          }
        }
      });

      return {
        ...prev,
        completedQuestions: newCompleted,
        xp: newXp,
        coins: newCoins,
        level: newLevel,
        unlockedStages: newUnlocked,
      };
    });
  };

  const handleUnlockAllStages = () => {
    const allStageIds = STAGES.map((s) => s.id);
    setProfile((prev) => ({
      ...prev,
      unlockedStages: allStageIds,
    }));
  };

  const handleUpdatePlacedStickers = (placedIds: string[]) => {
    setProfile((prev) => ({
      ...prev,
      placedStickers: placedIds,
    }));
  };

  const handleBuyItem = (item: ShopItem) => {
    setProfile((prev) => {
      if (prev.coins < item.price || prev.purchasedItems.includes(item.id)) return prev;
      return {
        ...prev,
        coins: prev.coins - item.price,
        purchasedItems: [...prev.purchasedItems, item.id],
      };
    });
  };

  const handleRewardAi = (xpReward: number, coinReward: number) => {
    setProfile((prev) => {
      const newXp = prev.xp + xpReward;
      const newCoins = prev.coins + coinReward;
      const newLevel = Math.floor(newXp / 100) + 1;
      return {
        ...prev,
        xp: newXp,
        coins: newCoins,
        level: newLevel,
      };
    });
  };

  const handleSelectStage = (stage: Stage) => {
    setSelectedStage(stage);
    setActiveTab('quiz');
  };

  const handleResetProgress = () => {
    if (window.confirm('Apakah kamu yakin ingin mereset seluruh progress latihan soal?')) {
      const resetProf: StudentProfile = {
        ...profile,
        xp: 0,
        coins: 50,
        level: 1,
        completedQuestions: {},
        unlockedStages: ['stage-1'],
        purchasedItems: [],
      };
      setProfile(resetProf);
      try {
        localStorage.setItem(PROFILE_KEY, JSON.stringify(resetProf));
      } catch (e) {
        console.warn('Failed to reset local storage:', e);
      }
    }
  };

  // Render Login screen if user has not entered name yet
  if (!isLoggedIn) {
    return <LoginScreen currentProfile={profile} onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#faf9f0] text-[#2d2a26] font-sans antialiased pb-12">
      {/* Top Navigation */}
      <Navbar
        profile={profile}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenParentGuide={() => setShowParentGuide(true)}
        onOpenAiPractice={() => setShowAiPractice(true)}
        onOpenShop={() => setActiveTab('shop')}
        onOpenAlbum={() => setActiveTab('album')}
        onGoHome={() => {
          setActiveTab('stages');
          setSelectedStage(null);
        }}
        onLogout={() => setIsLoggedIn(false)}
        activeTab={activeTab}
      />

      {/* Main Content Views */}
      <main className="container mx-auto">
        {activeTab === 'stages' && (
          <StageSelector
            stages={STAGES}
            profile={profile}
            onSelectStage={handleSelectStage}
            onOpenAvatarModal={() => setShowAvatarModal(true)}
            onLogout={() => setIsLoggedIn(false)}
            onResetProgress={handleResetProgress}
            onUnlockAllStages={handleUnlockAllStages}
          />
        )}

        {activeTab === 'quiz' && selectedStage && (
          <QuizCard
            stage={selectedStage}
            onBack={() => {
              setActiveTab('stages');
              setSelectedStage(null);
            }}
            onQuestionCompleted={handleQuestionCompleted}
          />
        )}

        {activeTab === 'shop' && (
          <RewardShop
            profile={profile}
            onBuyItem={handleBuyItem}
            onBack={() => {
              setActiveTab('stages');
            }}
          />
        )}

        {activeTab === 'album' && (
          <StickerAlbum
            profile={profile}
            onUpdatePlacedStickers={handleUpdatePlacedStickers}
            onGoToShop={() => setActiveTab('shop')}
            onBack={() => setActiveTab('stages')}
          />
        )}
      </main>

      {/* Modals */}
      {showParentGuide && <ParentGuideModal onClose={() => setShowParentGuide(false)} />}

      {showAiPractice && (
        <AiPracticeModal
          onClose={() => setShowAiPractice(false)}
          onReward={handleRewardAi}
        />
      )}

      {showAvatarModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <AvatarSelector
            profile={profile}
            onSaveProfile={handleSaveProfile}
            onClose={() => setShowAvatarModal(false)}
          />
        </div>
      )}
    </div>
  );
}
