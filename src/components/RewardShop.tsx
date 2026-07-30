import React from 'react';
import { ShopItem, StudentProfile } from '../types';
import { SHOP_ITEMS } from '../data/lessonData';
import { audioManager } from '../utils/audio';
import { ShoppingBag, Check, Lock, ChevronLeft, Coins } from 'lucide-react';

interface RewardShopProps {
  profile: StudentProfile;
  onBuyItem: (item: ShopItem) => void;
  onBack: () => void;
}

export const RewardShop: React.FC<RewardShopProps> = ({ profile, onBuyItem, onBack }) => {
  const purchasedSet = new Set(profile.purchasedItems || []);
  const [claimedRewardModal, setClaimedRewardModal] = React.useState<ShopItem | null>(null);

  const handleBuy = (item: ShopItem) => {
    if (purchasedSet.has(item.id)) return;
    if (profile.coins < item.price) {
      audioManager.playWrongSound();
      alert('Koinmu belum cukup! Kerjakan lebih banyak soal latihan untuk mengumpulkan 2000 koin! 🪙');
      return;
    }
    audioManager.playCoinSound();
    onBuyItem(item);

    if (item.category === 'reward' || item.id.includes('cashout')) {
      setClaimedRewardModal(item);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-[#2d2a26] bg-[#f5f2e9] hover:bg-[#e1dec9] px-3.5 py-2 rounded-xl border border-[#e1dec9] transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 text-[#88a070]" />
          <span>Kembali ke Peta</span>
        </button>

        <div className="flex items-center gap-2 bg-[#fff9db] text-[#2d2a26] px-3.5 py-1.5 rounded-2xl text-xs font-extrabold border border-[#fced9b]">
          <span>Dompet Koinmu:</span>
          <span className="flex items-center gap-1">
            <Coins className="w-4 h-4 text-amber-600 fill-amber-300 inline-block" />
            {profile.coins} Koin
          </span>
        </div>
      </div>

      {/* Featured Special Reward Banner */}
      <div className="bg-gradient-to-r from-[#fff9db] via-[#fdfcf0] to-[#eaf3e3] border-2 border-amber-300 rounded-3xl p-6 text-[#2d2a26] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-black border border-amber-300 mb-2">
            <span>💵 DUKUNGAN KELUARGA & AYAH</span>
          </div>
          <h1 className="text-xl md:text-2xl font-black text-[#2d2a26]">
            Tukar 2000 Koin -&gt; Uang Saku Tunai ke Ayah! 🎁
          </h1>
          <p className="text-xs text-[#5e5852] mt-1.5 font-medium leading-relaxed">
            Kumpulkan koin dari menuntaskan 10 stage latihan Bahasa Inggris. Bila koinmu mencapai 2000, tukarkan dengan hadiah riil uang saku tunai dari Ayah / Ibu!
          </p>
        </div>
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-7xl opacity-20 md:opacity-100 pointer-events-none select-none">
          💵
        </div>
      </div>

      {/* Shop Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SHOP_ITEMS.map((item) => {
          const isOwned = purchasedSet.has(item.id);
          const canAfford = profile.coins >= item.price;
          const isSpecialCashout = item.id.includes('cashout');

          return (
            <div
              key={item.id}
              className={`rounded-3xl p-5 border flex flex-col justify-between transition-all relative ${
                isSpecialCashout
                  ? 'bg-gradient-to-b from-[#fffef8] to-[#f0f9eb] border-2 border-emerald-500 shadow-md ring-2 ring-emerald-200/50'
                  : isOwned
                  ? 'bg-[#fdfcf0] border-[#88a070] shadow-sm'
                  : 'bg-white border-[#e1dec9] shadow-sm hover:shadow-md hover:border-[#d4d1ba]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-3xl shadow-inner ${
                    isSpecialCashout
                      ? 'bg-emerald-100 border-emerald-300'
                      : 'bg-[#fff9db] border-[#fced9b]'
                  }`}>
                    {item.icon}
                  </div>
                  <span
                    className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                      isSpecialCashout
                        ? 'bg-emerald-600 text-white font-black'
                        : item.rarity === 'Legendary'
                        ? 'bg-[#fff9db] text-amber-900 border border-[#fced9b]'
                        : item.rarity === 'Rare'
                        ? 'bg-purple-50 text-purple-900 border border-purple-200'
                        : 'bg-[#f5f2e9] text-[#88a070] border border-[#e1dec9]'
                    }`}
                  >
                    {isSpecialCashout ? 'SPESIAL AYAH' : item.rarity}
                  </span>
                </div>

                <h3 className="font-extrabold text-[#2d2a26] text-base">{item.nameIndonesian}</h3>
                <p className="text-xs text-[#5e5852] mt-1 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-[#e1dec9] flex items-center justify-between gap-2">
                <div className="font-extrabold text-[#2d2a26] text-sm flex items-center gap-1.5">
                  <Coins className="w-4 h-4 text-amber-600 fill-amber-300" />
                  <span>{item.price} Koin</span>
                </div>

                {isOwned ? (
                  <span className="inline-flex items-center gap-1 bg-[#f5f2e9] text-[#88a070] text-xs font-bold px-3 py-1.5 rounded-xl border border-[#88a070]">
                    <Check className="w-3.5 h-3.5 text-[#88a070]" />
                    {isSpecialCashout ? 'Terklaim' : 'Terbeli'}
                  </span>
                ) : (
                  <button
                    onClick={() => handleBuy(item)}
                    disabled={!canAfford}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer flex items-center gap-1.5 ${
                      canAfford
                        ? isSpecialCashout
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                          : 'bg-[#88a070] hover:bg-[#6b7e58] text-white shadow-sm'
                        : 'bg-[#e1dec9] text-[#8c857d] cursor-not-allowed'
                    }`}
                  >
                    {!canAfford && <Lock className="w-3.5 h-3.5" />}
                    <span>{isSpecialCashout ? 'Tukar Reward' : 'Beli'}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Claimed Cashout Reward Popup Dialog */}
      {claimedRewardModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#fdfcf0] border-4 border-[#88a070] rounded-3xl p-6 md:p-8 max-w-md w-full text-center space-y-4 shadow-2xl">
            <div className="text-6xl animate-bounce">🎉💵</div>
            <div className="space-y-1">
              <span className="bg-emerald-100 text-emerald-800 text-[11px] font-black px-3 py-1 rounded-full uppercase border border-emerald-300">
                BEHASIL DITUKAR!
              </span>
              <h2 className="text-2xl font-black text-[#2d2a26]">
                Selamat {profile.name}!
              </h2>
            </div>

            <div className="bg-white border-2 border-[#e1dec9] rounded-2xl p-4 text-xs font-medium text-[#2d2a26] space-y-2">
              <p className="font-extrabold text-sm text-emerald-700">
                💵 {claimedRewardModal.nameIndonesian}
              </p>
              <p className="text-[#5e5852]">
                Kamu telah membuktikan kerja kerasmu belajar Bahasa Inggris hingga mengumpulkan <strong>2000 Koin Emas</strong>!
              </p>
              <p className="font-bold text-[#2d2a26] bg-[#fff9db] p-2.5 rounded-xl border border-[#fced9b]">
                Tunjukkan layar pesan ini kepada Ayah / Ibu untuk menerima kado uang saku tunai milikmu! 🎁
              </p>
            </div>

            <button
              onClick={() => setClaimedRewardModal(null)}
              className="w-full bg-[#88a070] hover:bg-[#6b7e58] text-white py-3 rounded-2xl font-extrabold text-sm transition cursor-pointer shadow-md"
            >
              Mantap, Mengerti! 👍
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
