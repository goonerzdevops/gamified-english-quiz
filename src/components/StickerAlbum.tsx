import React, { useState } from 'react';
import { StudentProfile, ShopItem } from '../types';
import { SHOP_ITEMS, STAGES } from '../data/lessonData';
import { audioManager } from '../utils/audio';
import { Sparkles, Award, ShoppingBag, CheckCircle2, ChevronLeft, RotateCcw, ShieldAlert, Star, Coins } from 'lucide-react';

interface StickerAlbumProps {
  profile: StudentProfile;
  onUpdatePlacedStickers: (placedIds: string[]) => void;
  onGoToShop: () => void;
  onBack: () => void;
}

export const StickerAlbum: React.FC<StickerAlbumProps> = ({
  profile,
  onUpdatePlacedStickers,
  onGoToShop,
  onBack,
}) => {
  const [boardTheme, setBoardTheme] = useState<'pastel' | 'cork' | 'cosmic'>('pastel');

  // Gather all items owned:
  // 1. Stage Badges earned (from completed questions in stages)
  // 2. Purchased shop items
  const earnedStageBadges = STAGES.filter((stage) => {
    const totalQs = stage.questions.length;
    const completedQs = stage.questions.filter((q) => profile.completedQuestions[q.id]).length;
    return totalQs > 0 && completedQs === totalQs;
  }).map((stage) => ({
    id: `stage-badge-${stage.id}`,
    name: stage.badgeName,
    nameIndonesian: stage.titleIndonesian,
    category: 'badge' as const,
    price: 0,
    icon: stage.badgeIcon,
    description: `Lencana Kelulusan ${stage.title}`,
    rarity: 'Legendary' as const,
  }));

  const purchasedShopItems = SHOP_ITEMS.filter((item) =>
    profile.purchasedItems.includes(item.id)
  );

  const allOwnedItems: ShopItem[] = [...earnedStageBadges, ...purchasedShopItems];

  const currentPlacedIds = profile.placedStickers || allOwnedItems.map((item) => item.id);

  const handleTogglePlace = (itemId: string) => {
    let newPlaced: string[];
    if (currentPlacedIds.includes(itemId)) {
      newPlaced = currentPlacedIds.filter((id) => id !== itemId);
      audioManager.playWrongSound();
    } else {
      newPlaced = [...currentPlacedIds, itemId];
      audioManager.playCoinSound();
    }
    onUpdatePlacedStickers(newPlaced);
  };

  const handleStickAll = () => {
    audioManager.playCoinSound();
    onUpdatePlacedStickers(allOwnedItems.map((item) => item.id));
  };

  const handleClearAll = () => {
    audioManager.playWrongSound();
    onUpdatePlacedStickers([]);
  };

  const placedItemsList = allOwnedItems.filter((item) => currentPlacedIds.includes(item.id));

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#fdfcf0] border-2 border-[#e1dec9] p-5 rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2.5 rounded-2xl bg-[#f5f2e9] hover:bg-white text-[#2d2a26] border border-[#e1dec9] transition cursor-pointer"
            title="Kembali"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#fff9db] px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-[#4a443f] border border-[#fced9b]">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>Papan Pajangan Stiker & Lencana</span>
            </div>
            <h1 className="text-xl md:text-2xl font-black text-[#2d2a26] leading-tight">
              Album Koleksi Prestasi {profile.name} 🎨
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onGoToShop}
            className="inline-flex items-center gap-1.5 bg-[#88a070] hover:bg-[#6b7e58] text-white px-4 py-2 rounded-2xl text-xs font-bold transition shadow-sm cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Beli Stiker Baru</span>
          </button>
        </div>
      </div>

      {/* Main Sticker Board Display */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#2d2a26] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#88a070]" />
            <span>Papan Album Interaktif ({placedItemsList.length} Menempel)</span>
          </h2>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#8c857d]">Tema Papan:</span>
            <button
              onClick={() => setBoardTheme('pastel')}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer border ${
                boardTheme === 'pastel'
                  ? 'bg-[#fff9db] border-[#88a070] text-[#2d2a26]'
                  : 'bg-white border-[#e1dec9] text-[#8c857d]'
              }`}
            >
              📖 Buku Kliping
            </button>
            <button
              onClick={() => setBoardTheme('cork')}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer border ${
                boardTheme === 'cork'
                  ? 'bg-[#f5e2c8] border-[#b08451] text-[#4a2e12]'
                  : 'bg-white border-[#e1dec9] text-[#8c857d]'
              }`}
            >
              🪵 Papan Kayu
            </button>
            <button
              onClick={() => setBoardTheme('cosmic')}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition cursor-pointer border ${
                boardTheme === 'cosmic'
                  ? 'bg-[#2b2638] border-[#8e72c4] text-amber-200'
                  : 'bg-white border-[#e1dec9] text-[#8c857d]'
              }`}
            >
              ✨ Galaksi
            </button>
          </div>
        </div>

        {/* Board Canvas Area */}
        <div
          className={`relative min-h-[320px] md:min-h-[380px] rounded-3xl p-6 md:p-8 border-2 transition-all duration-300 shadow-inner flex flex-col justify-between ${
            boardTheme === 'pastel'
              ? 'bg-[#fdfbf3] border-[#e1dec9] bg-[radial-gradient(#e1dec9_1px,transparent_1px)] [background-size:16px_16px]'
              : boardTheme === 'cork'
              ? 'bg-[#f7e8d3] border-[#cbb393] bg-[radial-gradient(#d3ba9b_1px,transparent_1px)] [background-size:12px_12px]'
              : 'bg-[#1e1b29] border-[#3e3852] text-white bg-[radial-gradient(#3a3250_1px,transparent_1px)] [background-size:20px_20px]'
          }`}
        >
          {/* Profile Badge Tag top right */}
          <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-[#e1dec9] text-xs font-bold flex items-center gap-2 shadow-sm">
            <span className="text-xl">{profile.avatar}</span>
            <span className={boardTheme === 'cosmic' ? 'text-amber-200' : 'text-[#2d2a26]'}>
              {profile.name} • Grade 4
            </span>
          </div>

          {placedItemsList.length === 0 ? (
            <div className="my-auto text-center py-12 space-y-3">
              <div className="text-5xl animate-bounce">🖼️</div>
              <h3
                className={`font-extrabold text-base ${
                  boardTheme === 'cosmic' ? 'text-amber-200' : 'text-[#2d2a26]'
                }`}
              >
                Papan Album Masih Kosong!
              </h3>
              <p className="text-xs text-[#8c857d] max-w-sm mx-auto">
                Pilih stiker dan lencana dari kotak penyimpanan di bawah lalu klik "Tempel ke Album" untuk memajangnya di sini!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pt-8 pb-4">
              {placedItemsList.map((item, idx) => {
                const isCashout = item.id.includes('cashout');
                return (
                  <div
                    key={`${item.id}-${idx}`}
                    className={`relative group rounded-2xl p-3.5 flex flex-col items-center text-center transition-all duration-300 transform hover:scale-105 shadow-md ${
                      isCashout
                        ? 'bg-gradient-to-b from-amber-50 to-emerald-50 border-2 border-emerald-400'
                        : boardTheme === 'cosmic'
                        ? 'bg-[#2a243a] border border-[#4d4268] text-white'
                        : 'bg-white border-2 border-[#e1dec9]'
                    }`}
                  >
                    {/* Badge Icon */}
                    <div className="text-4xl md:text-5xl mb-2 drop-shadow-md select-none transform transition hover:rotate-6">
                      {item.icon}
                    </div>

                    <div className="text-[11px] font-extrabold leading-tight line-clamp-1 mb-1">
                      {item.nameIndonesian}
                    </div>

                    {isCashout && (
                      <span className="bg-emerald-600 text-white text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider mb-1">
                        Rp 200 Tunai
                      </span>
                    )}

                    <span
                      className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        item.rarity === 'Legendary'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : item.rarity === 'Rare'
                          ? 'bg-purple-100 text-purple-800 border border-purple-200'
                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {item.rarity}
                    </span>

                    {/* Quick Remove Button */}
                    <button
                      onClick={() => handleTogglePlace(item.id)}
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer shadow-md"
                      title="Lepas Stiker"
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Bottom Watermark */}
          <div className="flex items-center justify-between text-[10px] font-semibold text-[#8c857d] pt-4 border-t border-[#e1dec9]/40">
            <span>Basic English 4 • Album Prestasi Siswa</span>
            <span>Total Koin: 🪙 {profile.coins}</span>
          </div>
        </div>
      </div>

      {/* Inventory & Control Section */}
      <div className="bg-[#fdfcf0] border-2 border-[#e1dec9] rounded-3xl p-5 md:p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-black text-base text-[#2d2a26] flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#88a070]" />
              <span>Kotak Stiker & Lencana Dimiliki ({allOwnedItems.length})</span>
            </h3>
            <p className="text-xs text-[#5e5852]">
              Klik tombol "Tempelkan" untuk menayangkan stiker milikmu ke Papan Album!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleStickAll}
              className="bg-[#f5f2e9] hover:bg-white text-[#2d2a26] border border-[#e1dec9] px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              Tempel Semua
            </button>
            <button
              onClick={handleClearAll}
              className="bg-[#f5f2e9] hover:bg-rose-50 text-rose-700 border border-[#e1dec9] px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              Lepas Semua
            </button>
          </div>
        </div>

        {allOwnedItems.length === 0 ? (
          <div className="p-6 text-center bg-white rounded-2xl border border-[#e1dec9] space-y-2">
            <p className="text-xs font-bold text-[#5e5852]">
              Belum ada stiker atau lencana yang dimiliki!
            </p>
            <p className="text-[11px] text-[#8c857d]">
              Selesaikan latihan stage atau gunakan koinmu di Toko Stiker untuk membeli stiker pertama!
            </p>
            <button
              onClick={onGoToShop}
              className="mt-2 inline-flex items-center gap-1.5 bg-[#88a070] text-white px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer hover:bg-[#6b7e58]"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>Kunjungi Toko Reward</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {allOwnedItems.map((item) => {
              const isPlaced = currentPlacedIds.includes(item.id);
              const isCashout = item.id.includes('cashout');

              return (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 transition ${
                    isPlaced
                      ? 'bg-[#fff9db] border-[#fced9b]'
                      : 'bg-white border-[#e1dec9]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.icon}</span>
                    <div>
                      <div className="text-xs font-extrabold text-[#2d2a26]">
                        {item.nameIndonesian}
                      </div>
                      <div className="text-[10px] text-[#8c857d]">
                        {isCashout ? 'Uang Saku Ayah' : item.category === 'badge' ? 'Lencana Stage' : 'Stiker Toko'}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleTogglePlace(item.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer shrink-0 ${
                      isPlaced
                        ? 'bg-rose-100 hover:bg-rose-200 text-rose-800'
                        : 'bg-[#88a070] hover:bg-[#6b7e58] text-white'
                    }`}
                  >
                    {isPlaced ? 'Lepas' : 'Tempel'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
