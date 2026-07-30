import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { Sparkles, Check, X } from 'lucide-react';

interface AvatarSelectorProps {
  profile: StudentProfile;
  onSaveProfile: (name: string, avatar: string) => void;
  onClose?: () => void;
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

export const AvatarSelector: React.FC<AvatarSelectorProps> = ({ profile, onSaveProfile, onClose }) => {
  const [name, setName] = useState(profile.name || 'Gita');
  const [selectedAvatar, setSelectedAvatar] = useState(profile.avatar || '🦊');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSaveProfile(name.trim(), selectedAvatar);
    if (onClose) onClose();
  };

  return (
    <div className="bg-white rounded-3xl p-6 max-w-md w-full border-2 border-[#e1dec9] shadow-[0_8px_30px_rgb(0,0,0,0.08)] relative">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#8c857d] hover:text-[#2d2a26] hover:bg-[#f5f2e9] rounded-full transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#fff9db] border border-[#fced9b] text-3xl mb-3 shadow-inner">
          {selectedAvatar}
        </div>
        <h2 className="text-2xl font-black text-[#2d2a26]">Profil Siswa Cerdas</h2>
        <p className="text-xs text-[#8c857d] mt-1">
          Pilih karakter favoritmu dan masukkan nama panggilan untuk petualangan Bahasa Inggris!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-bold text-[#4a443f] mb-1.5 uppercase tracking-wider">
            Nama Panggilan Siswa
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Gita, Hamizan, Wisnu..."
            maxLength={18}
            className="w-full px-4 py-3 rounded-2xl bg-[#fdfcf0] border border-[#d4d1ba] text-[#2d2a26] font-bold focus:outline-none focus:ring-2 focus:ring-[#88a070] text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#4a443f] mb-2 uppercase tracking-wider">
            Pilih Karakter Avatar
          </label>
          <div className="grid grid-cols-4 gap-2.5">
            {AVATAR_OPTIONS.map((item) => {
              const isSelected = selectedAvatar === item.emoji;
              return (
                <button
                  key={item.emoji}
                  type="button"
                  onClick={() => setSelectedAvatar(item.emoji)}
                  className={`p-3 rounded-2xl flex flex-col items-center justify-center transition cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#fff9db] border-2 border-[#88a070] shadow-sm scale-105'
                      : 'bg-[#fdfcf0] border border-[#e1dec9] hover:bg-[#f5f2e9]'
                  }`}
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-[10px] font-semibold text-[#5e5852] mt-1 truncate max-w-full">
                    {item.name}
                  </span>
                  {isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 bg-[#88a070] text-white rounded-full p-0.5 shadow">
                      <Check className="w-3 h-3" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-4 bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-sm rounded-2xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#fff9db]" />
          <span>Simpan Profil & Lanjut Belajar</span>
        </button>
      </form>
    </div>
  );
};
