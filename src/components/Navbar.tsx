import React from 'react';
import { StudentProfile } from '../types';
import { Volume2, VolumeX, BookOpen, Sparkles, ShoppingBag, UserCheck, Coins, Award } from 'lucide-react';

interface NavbarProps {
  profile: StudentProfile;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenParentGuide: () => void;
  onOpenAiPractice: () => void;
  onOpenShop: () => void;
  onOpenAlbum: () => void;
  onGoHome: () => void;
  onLogout?: () => void;
  activeTab: 'stages' | 'quiz' | 'shop' | 'album';
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  soundEnabled,
  onToggleSound,
  onOpenParentGuide,
  onOpenAiPractice,
  onOpenShop,
  onOpenAlbum,
  onGoHome,
  onLogout,
  activeTab,
}) => {
  const currentLevelXp = profile.xp % 100;
  const xpPercentage = Math.min(100, Math.max(0, currentLevelXp));

  return (
    <header className="sticky top-0 z-40 bg-[#fdfcf0]/95 backdrop-blur-md border-b border-[#e1dec9] shadow-sm px-4 py-3 text-[#2d2a26]">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Home */}
        <div className="flex items-center gap-3">
          <button
            onClick={onGoHome}
            className="flex items-center gap-2.5 group text-left cursor-pointer transition"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#88a070] flex items-center justify-center text-white text-xl shadow-sm group-hover:scale-105 transition-transform">
              📚
            </div>
            <div>
              <h1 className="font-black text-[#2d2a26] text-lg leading-tight flex items-center gap-1.5">
                Basic English 4
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#f5f2e9] text-[#88a070] font-extrabold border border-[#e1dec9]">
                  Grade 4
                </span>
              </h1>
              <p className="text-xs text-[#8c857d] font-medium">Lesson 1: Library & Tenses</p>
            </div>
          </button>
        </div>

        {/* Student Stats Pill */}
        <div className="flex items-center gap-3 bg-[#f5f2e9] px-3.5 py-1.5 rounded-2xl border border-[#e1dec9]">
          {/* Avatar & Name */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">{profile.avatar}</span>
            <div className="hidden sm:block">
              <div className="text-xs font-black text-[#2d2a26] truncate max-w-[110px]">{profile.name}</div>
              <div className="text-[10px] font-semibold text-[#88a070]">Level {profile.level} Student</div>
            </div>
          </div>

          <div className="h-6 w-[1px] bg-[#e1dec9] hidden sm:block"></div>

          {/* XP Bar */}
          <div className="w-24 sm:w-28 flex flex-col justify-center">
            <div className="flex justify-between items-center text-[10px] font-bold text-[#5e5852] mb-0.5">
              <span>XP</span>
              <span>{profile.xp} / {(profile.level + 1) * 100}</span>
            </div>
            <div className="w-full bg-[#e1dec9]/60 rounded-full h-2 overflow-hidden p-0.5">
              <div
                className="bg-[#88a070] h-full rounded-full transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="h-6 w-[1px] bg-[#e1dec9]"></div>

          {/* Coins Badge */}
          <div className="flex items-center gap-1.5 bg-[#fff9db] text-[#2d2a26] px-2.5 py-1 rounded-xl text-xs font-extrabold border border-[#fced9b]">
            <Coins className="w-4 h-4 text-amber-600 fill-amber-300" />
            <span>{profile.coins}</span>
          </div>

          {/* Streak Badge */}
          <div className="flex items-center gap-1 bg-rose-50 text-rose-800 px-2.5 py-1 rounded-xl text-xs font-extrabold border border-rose-200">
            <span>🔥</span>
            <span>{profile.streakDays}d</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Sticker Album Showcase */}
          <button
            onClick={onOpenAlbum}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
              activeTab === 'album'
                ? 'bg-[#88a070] text-white'
                : 'bg-white text-[#4a443f] border border-[#e1dec9] hover:bg-[#f5f2e9]'
            }`}
            title="Papan Pajangan Stiker & Lencana"
          >
            <Award className="w-3.5 h-3.5 text-[#88a070]" />
            <span className="hidden md:inline">Album Stiker</span>
          </button>

          {/* Shop */}
          <button
            onClick={onOpenShop}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
              activeTab === 'shop'
                ? 'bg-[#88a070] text-white'
                : 'bg-white text-[#4a443f] border border-[#e1dec9] hover:bg-[#f5f2e9]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#88a070]" />
            <span className="hidden md:inline">Toko Stiker</span>
          </button>

          {/* AI Generator */}
          <button
            onClick={onOpenAiPractice}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#88a070] hover:bg-[#6b7e58] text-white shadow-sm transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#fff9db] animate-pulse" />
            <span className="hidden md:inline">Soal AI</span>
          </button>

          {/* Parent & Teacher Key */}
          <button
            onClick={onOpenParentGuide}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#f5f2e9] text-[#4a443f] border border-[#e1dec9] hover:bg-[#e1dec9]/40 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#88a070]" />
            <span className="hidden lg:inline">Kunci Jawaban</span>
          </button>

          {/* Switch User / Logout */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="p-2 rounded-xl border border-[#e1dec9] bg-white hover:bg-[#f5f2e9] text-[#5e5852] text-xs transition cursor-pointer"
              title="Ganti Siswa / Login"
            >
              <UserCheck className="w-4 h-4" />
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={onToggleSound}
            className={`p-2 rounded-xl border text-xs transition cursor-pointer ${
              soundEnabled
                ? 'bg-[#fff9db] text-[#2d2a26] border-[#fced9b]'
                : 'bg-[#f5f2e9] text-[#8c857d] border-[#e1dec9]'
            }`}
            title={soundEnabled ? 'Matikan Suara' : 'Nyalakan Suara'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
