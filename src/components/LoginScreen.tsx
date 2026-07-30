import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Sparkles, ArrowRight, BookOpen, Star, Award, ShieldCheck } from 'lucide-react';

interface LoginScreenProps {
  currentProfile: StudentProfile;
  onLogin: (name: string, avatar: string) => void;
}

const AVATAR_OPTIONS = [
  { emoji: '🦊', name: 'Smart Fox' },
  { emoji: '🦁', name: 'Brave Lion' },
  { emoji: '🦉', name: 'Wise Owl' },
  { emoji: '🐰', name: 'Speedy Bunny' },
  { emoji: '🐼', name: 'Panda Scholar' },
  { emoji: '🐻', name: 'Friendly Bear' },
  { emoji: '🦄', name: 'Magic Unicorn' },
  { emoji: '🤖', name: 'Robo Buddy' },
];

export const LoginScreen: React.FC<LoginScreenProps> = ({ currentProfile, onLogin }) => {
  const [name, setName] = useState<string>(currentProfile.name || 'Gita');
  const [selectedAvatar, setSelectedAvatar] = useState<string>(currentProfile.avatar || '🦊');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onLogin(name.trim(), selectedAvatar);
  };

  return (
    <div className="min-h-screen bg-[#faf9f0] text-[#2d2a26] font-sans flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Natural Tones Background Elements */}
      <div className="absolute top-12 left-12 w-64 h-64 rounded-full bg-[#f5f2e9] border border-[#e1dec9] opacity-60 blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-12 right-12 w-80 h-80 rounded-full bg-[#fff9db] border border-[#fced9b] opacity-70 blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full bg-white rounded-3xl border border-[#e1dec9] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 relative z-10 space-y-6">
        {/* Header Badge & Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#f5f2e9] px-4 py-1.5 rounded-full border border-[#e1dec9]">
            <span className="text-base">🌟</span>
            <span className="text-xs font-extrabold text-[#88a070] tracking-wide uppercase">
              Elementary School English Quest
            </span>
          </div>

          <div className="flex justify-center">
            <div className="w-20 h-20 bg-[#fff9db] rounded-3xl border-2 border-[#fced9b] flex items-center justify-center text-4xl shadow-inner my-1">
              {selectedAvatar}
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-[#2d2a26] leading-tight">
            Basic English 4
          </h1>
          <p className="text-xs text-[#8c857d] font-medium leading-relaxed max-w-xs mx-auto">
            Kurikulum Yudhistira Grade 4 • Lesson 1: <span className="font-bold text-[#5e5852]">They Are Reading Books in the Library</span>
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#4a443f] uppercase tracking-wider">
              Masukkan Nama Siswa (Name)
            </label>
            <div className="relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Gita, Hamizan, Wisnu..."
                maxLength={20}
                required
                className="w-full px-4 py-3.5 rounded-2xl bg-[#fdfcf0] border border-[#d4d1ba] text-[#2d2a26] font-bold text-base placeholder-[#8c857d] focus:outline-none focus:ring-2 focus:ring-[#88a070] focus:border-transparent transition"
              />
            </div>
            <p className="text-[11px] text-[#8c857d] italic">
              *Nama ini akan disapa langsung di halaman utama pembelajaran!
            </p>
          </div>

          {/* Avatar Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#4a443f] uppercase tracking-wider">
              Pilih Karakter Avatar (Avatar)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {AVATAR_OPTIONS.map((item) => {
                const isSelected = selectedAvatar === item.emoji;
                return (
                  <button
                    key={item.emoji}
                    type="button"
                    onClick={() => setSelectedAvatar(item.emoji)}
                    className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#fff9db] border-2 border-[#88a070] shadow-sm scale-105'
                        : 'bg-[#fdfcf0] border border-[#e1dec9] hover:bg-[#f5f2e9]'
                    }`}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-[9px] font-bold text-[#5e5852] mt-1 truncate max-w-full">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 px-6 bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-base rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <span>Access the Learning</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {/* Feature Highlights Footer */}
        <div className="pt-4 border-t border-[#e1dec9] grid grid-cols-3 gap-2 text-center">
          <div className="p-2 bg-[#f5f2e9] rounded-xl border border-[#e1dec9]">
            <BookOpen className="w-4 h-4 text-[#88a070] mx-auto mb-1" />
            <span className="text-[10px] font-bold text-[#5e5852] block">Yudhistira</span>
          </div>
          <div className="p-2 bg-[#f5f2e9] rounded-xl border border-[#e1dec9]">
            <Star className="w-4 h-4 text-amber-500 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-[#5e5852] block">+XP & Koin</span>
          </div>
          <div className="p-2 bg-[#f5f2e9] rounded-xl border border-[#e1dec9]">
            <ShieldCheck className="w-4 h-4 text-[#88a070] mx-auto mb-1" />
            <span className="text-[10px] font-bold text-[#5e5852] block">Latihan AI</span>
          </div>
        </div>
      </div>
    </div>
  );
};
