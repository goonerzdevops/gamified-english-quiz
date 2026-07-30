import React from 'react';
import { Stage, StudentProfile } from '../types';
import { Star, Lock, BookOpen, ChevronRight, Award, CheckCircle2, UserCheck, HardDrive, RefreshCw, Unlock } from 'lucide-react';

interface StageSelectorProps {
  stages: Stage[];
  profile: StudentProfile;
  onSelectStage: (stage: Stage) => void;
  onOpenAvatarModal: () => void;
  onLogout?: () => void;
  onResetProgress?: () => void;
  onUnlockAllStages?: () => void;
}

export const StageSelector: React.FC<StageSelectorProps> = ({
  stages,
  profile,
  onSelectStage,
  onOpenAvatarModal,
  onLogout,
  onResetProgress,
  onUnlockAllStages,
}) => {
  const totalCompletedQs = Object.keys(profile.completedQuestions || {}).length;

  return (
    <div className="space-y-8 max-w-4xl mx-auto px-4 py-6">
      {/* Welcome Banner - Natural Tones Theme */}
      <div className="relative overflow-hidden rounded-3xl bg-[#fdfcf0] border-2 border-[#e1dec9] p-6 md:p-8 text-[#2d2a26] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-lg">
            <div className="inline-flex items-center gap-2 bg-[#f5f2e9] px-3.5 py-1 rounded-full text-xs font-bold text-[#88a070] border border-[#e1dec9]">
              <span>🌟 Elementary School English Quest • Grade 4</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-[#2d2a26] leading-tight">
              Halo, {profile.name}! 👋
            </h1>
            <p className="text-xs md:text-sm text-[#5e5852] font-medium leading-relaxed">
              Siapkan buku cetak <span className="font-bold underline decoration-[#88a070]">Basic English 4 (Yudhistira)</span>. 
              Selesaikan 10 Stage interaktif dari Halaman 1-13 & kumpulkan koin reward!
            </p>

            {/* Local Storage Indicator Badge & Stage Unlock Button */}
            <div className="pt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-[#fff9db] text-[#4a443f] text-[11px] font-extrabold px-3 py-1 rounded-xl border border-[#fced9b]">
                <HardDrive className="w-3.5 h-3.5 text-[#88a070]" />
                Progress Tersimpan di Local Storage ({totalCompletedQs} Soal Selesai)
              </span>

              {onUnlockAllStages && (
                <button
                  onClick={onUnlockAllStages}
                  className="inline-flex items-center gap-1.5 bg-[#88a070] hover:bg-[#6b7e58] text-white text-[11px] font-extrabold px-3 py-1 rounded-xl transition cursor-pointer shadow-sm"
                  title="Buka akses langsung ke semua 10 stage"
                >
                  <Unlock className="w-3.5 h-3.5 text-[#fff9db]" />
                  <span>Buka Semua Stage</span>
                </button>
              )}

              {onResetProgress && (
                <button
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1 bg-[#f5f2e9] hover:bg-rose-50 text-[#8c857d] hover:text-rose-800 text-[11px] font-bold px-2.5 py-1 rounded-xl border border-[#e1dec9] transition cursor-pointer"
                  title="Reset Semua Progress Soal & Koin"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Reset Progress</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#f5f2e9] p-2.5 rounded-2xl border border-[#e1dec9]">
            <button
              onClick={onOpenAvatarModal}
              className="flex items-center gap-3 hover:bg-white px-3 py-2 rounded-xl transition cursor-pointer text-left border border-transparent hover:border-[#e1dec9]"
              title="Ubah Nama & Avatar"
            >
              <span className="text-3xl">{profile.avatar}</span>
              <div>
                <div className="text-xs font-bold text-[#2d2a26]">{profile.name}</div>
                <div className="text-[10px] font-semibold text-[#88a070]">Siswa Grade 4 ✎</div>
              </div>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="px-3 py-2 rounded-xl text-[11px] font-bold text-[#8c857d] hover:text-[#2d2a26] hover:bg-white transition cursor-pointer border border-transparent hover:border-[#e1dec9] flex items-center justify-center gap-1"
                title="Ganti Siswa / Kembali ke Login"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Ganti Login</span>
              </button>
            )}
          </div>
        </div>

        {/* Natural decorative background accent */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#fff9db] rounded-full blur-2xl pointer-events-none opacity-80"></div>
      </div>

      {/* Stage Grid Map (Stages 1-10) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-[#2d2a26] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#88a070]" />
              Peta Petualangan Belajar (Stage 1 - 10)
            </h2>
            <p className="text-xs text-[#8c857d] font-medium">
              Selesaikan setiap stage secara berurutan untuk membuka stage berikutnya!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {stages.map((stage, idx) => {
            const isUnlocked = stage.unlockedByDefault || profile.unlockedStages.includes(stage.id) || idx === 0;
            const completedCount = stage.questions.filter((q) => profile.completedQuestions[q.id]).length;
            const totalCount = stage.questions.length;
            const isFullyCompleted = completedCount === totalCount && totalCount > 0;

            return (
              <div
                key={stage.id}
                className={`relative rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                  isUnlocked
                    ? isFullyCompleted
                      ? 'bg-[#fdfcf0] border-[#88a070] shadow-sm hover:shadow-md hover:-translate-y-0.5'
                      : 'bg-white border-[#e1dec9] shadow-[0_4px_20px_rgb(0,0,0,0.02)] hover:shadow-md hover:border-[#d4d1ba] hover:-translate-y-0.5'
                    : 'bg-[#f5f2e9]/60 border-[#e1dec9] opacity-65'
                }`}
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#fff9db] flex items-center justify-center text-2xl shadow-inner border border-[#fced9b]">
                        {stage.badgeIcon}
                      </div>
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#88a070] block">
                          Stage {idx + 1}
                        </span>
                        <h3 className="font-extrabold text-[#2d2a26] text-base leading-tight">
                          {stage.titleIndonesian}
                        </h3>
                      </div>
                    </div>

                    {isFullyCompleted ? (
                      <span className="inline-flex items-center gap-1 bg-[#f5f2e9] text-[#88a070] text-xs font-bold px-2.5 py-1 rounded-full border border-[#88a070]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#88a070]" />
                        Selesai!
                      </span>
                    ) : isUnlocked ? (
                      <span className="inline-flex items-center gap-1 bg-[#fff9db] text-[#4a443f] text-xs font-bold px-2.5 py-1 rounded-full border border-[#fced9b]">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {completedCount}/{totalCount} Soal
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-[#e1dec9]/50 text-[#8c857d] text-xs font-bold px-2.5 py-1 rounded-full">
                        <Lock className="w-3.5 h-3.5" />
                        Terkunci
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#5e5852] font-medium mb-3 line-clamp-2">
                    {stage.description}
                  </p>

                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#88a070] bg-[#f5f2e9] px-2.5 py-1 rounded-lg border border-[#e1dec9] mb-4">
                    <BookOpen className="w-3.5 h-3.5 text-[#88a070]" />
                    <span>{stage.bookReference}</span>
                  </div>
                </div>

                {/* Progress Bar & Play Button */}
                <div className="pt-3 border-t border-[#e1dec9]/80 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-bold text-[#5e5852] mb-1">
                      <span>Progres Stage</span>
                      <span>{Math.round((completedCount / totalCount) * 100)}%</span>
                    </div>
                    <div className="w-full bg-[#f0ede2] rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-[#88a070] h-full rounded-full transition-all duration-300"
                        style={{ width: `${(completedCount / totalCount) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  <button
                    onClick={() => isUnlocked && onSelectStage(stage)}
                    disabled={!isUnlocked}
                    className={`px-4 py-2.5 rounded-xl font-extrabold text-xs flex items-center gap-1.5 transition cursor-pointer ${
                      isUnlocked
                        ? 'bg-[#88a070] hover:bg-[#6b7e58] text-white shadow-sm'
                        : 'bg-[#e1dec9] text-[#8c857d] cursor-not-allowed'
                    }`}
                  >
                    <span>{isFullyCompleted ? 'Ulangi' : 'Kerjakan'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
