import React, { useState } from 'react';
import { Question } from '../types';
import { audioManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import { Sparkles, X, Volume2, ArrowRight, Loader2, Coins } from 'lucide-react';

interface AiPracticeModalProps {
  onClose: () => void;
  onReward: (xp: number, coins: number) => void;
}

export const AiPracticeModal: React.FC<AiPracticeModalProps> = ({ onClose, onReward }) => {
  const [topic, setTopic] = useState<string>('Present Continuous Tense (is/am/are + verb-ing)');
  const [loading, setLoading] = useState<boolean>(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const generateAiQuestions = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/gemini/generate-practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.questions) && data.questions.length > 0) {
        const formatted: Question[] = data.questions.map((q: any, idx: number) => ({
          id: `ai-q-${Date.now()}-${idx}`,
          stageId: 'ai-stage',
          partName: 'AI Challenge',
          question: q.question,
          questionIndonesian: q.questionIndonesian,
          type: q.type === 'fill_blank' ? 'fill_blank' : 'multiple_choice',
          options: q.options || [],
          correctAnswer: q.correctAnswer,
          hint: q.hint || 'Ingat rumus to be + verb-ing!',
          explanation: q.explanation || 'Bagus sekali!',
          audioText: q.question,
          xpReward: 30,
          coinReward: 15,
        }));
        setQuestions(formatted);
        setCurrentIndex(0);
        setSelectedOption('');
        setTextInput('');
        setIsAnswered(false);
      } else {
        setErrorMsg('Gagal membuat soal. Pastikan koneksi aman dan coba lagi!');
      }
    } catch (err: any) {
      setErrorMsg('Gagal terhubung ke server AI.');
    } finally {
      setLoading(false);
    }
  };

  const currentQ = questions[currentIndex];

  const handleCheckAnswer = () => {
    if (!currentQ || isAnswered) return;
    const userVal = currentQ.type === 'multiple_choice' ? selectedOption : textInput.trim();
    if (!userVal) return;

    const normUser = userVal.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '').trim();
    const normCorrect = (Array.isArray(currentQ.correctAnswer) ? currentQ.correctAnswer[0] : currentQ.correctAnswer)
      .toLowerCase()
      .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '')
      .trim();

    const correct = normUser === normCorrect;
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      audioManager.playCorrectSound();
      audioManager.playCoinSound();
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 }, colors: ['#88a070', '#f59e0b', '#3b82f6'] });
      onReward(currentQ.xpReward, currentQ.coinReward);
    } else {
      audioManager.playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption('');
      setTextInput('');
      setIsAnswered(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border-2 border-[#e1dec9] relative animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e1dec9] mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#88a070] flex items-center justify-center text-white text-xl shadow-sm">
              ✨
            </div>
            <div>
              <h2 className="font-black text-[#2d2a26] text-base">Generasi Soal AI Interaktif</h2>
              <p className="text-xs text-[#8c857d]">Didukung AI Gemini 3.6 Flash untuk Latihan Tanpa Batas!</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#8c857d] hover:text-[#2d2a26] hover:bg-[#f5f2e9] rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Generator Form */}
        {questions.length === 0 ? (
          <div className="space-y-4 py-3">
            <div>
              <label className="block text-xs font-bold text-[#4a443f] uppercase tracking-wider mb-1.5">
                Pilih Topik Bahasa Inggris
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-[#fdfcf0] border border-[#d4d1ba] text-[#2d2a26] font-bold text-xs focus:outline-none focus:ring-2 focus:ring-[#88a070]"
              >
                <option value="Present Continuous Tense (is/am/are + verb-ing)">
                  Present Continuous Tense (is/am/are + verb-ing)
                </option>
                <option value="Library Vocabulary & Reading Comprehension">
                  Library Vocabulary & Reading Comprehension
                </option>
                <option value="Daily Action Verbs & School Activities">
                  Daily Action Verbs & School Activities
                </option>
              </select>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 text-rose-800 rounded-2xl border border-rose-200 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            <button
              onClick={generateAiQuestions}
              disabled={loading}
              className="w-full py-3.5 bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-xs rounded-2xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#fff9db]" />
                  <span>Sedang Membuat Soal AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-[#fff9db]" />
                  <span>Buat Soal Latihan AI Sekarang</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Active Question Card */
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-[#2d2a26] bg-[#f5f2e9] p-2.5 rounded-2xl border border-[#e1dec9]">
              <span>Soal AI {currentIndex + 1} dari {questions.length}</span>
              <span className="text-[#88a070] flex items-center gap-1">
                +30 XP • +15 Koin
                <Coins className="w-3.5 h-3.5 text-amber-600 fill-amber-300 inline-block" />
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-black text-[#2d2a26] text-lg leading-snug">{currentQ.question}</h3>
                <button
                  onClick={() => audioManager.speakEnglish(currentQ.question)}
                  className="p-2 bg-[#f5f2e9] hover:bg-[#e1dec9] rounded-xl text-[#2d2a26] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#88a070]" />
                </button>
              </div>
              {currentQ.questionIndonesian && (
                <p className="text-xs text-[#8c857d] italic">💡 {currentQ.questionIndonesian}</p>
              )}
            </div>

            {/* Inputs */}
            {currentQ.type === 'multiple_choice' ? (
              <div className="grid grid-cols-1 gap-2">
                {currentQ.options?.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => !isAnswered && setSelectedOption(opt)}
                    className={`p-3 rounded-2xl border text-left text-xs font-bold transition cursor-pointer ${
                      selectedOption === opt
                        ? 'bg-[#fff9db] border-[#88a070] text-[#2d2a26] shadow-sm'
                        : 'bg-[#fdfcf0] border-[#e1dec9] hover:bg-[#f5f2e9] text-[#4a443f]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="text"
                value={textInput}
                onChange={(e) => !isAnswered && setTextInput(e.target.value)}
                placeholder="Ketik jawabanmu..."
                className="w-full p-3 rounded-2xl bg-[#fdfcf0] border border-[#d4d1ba] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#88a070]"
              />
            )}

            {/* Answer Feedback */}
            {isAnswered && (
              <div
                className={`p-3 rounded-2xl border text-xs font-medium ${
                  isCorrect ? 'bg-[#fdfcf0] border-[#88a070] text-[#2d2a26]' : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                <div className="font-bold mb-1">
                  {isCorrect ? 'Benar Sekali! 🎉' : 'Kurang Tepat.'}
                </div>
                <div>{currentQ.explanation}</div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => {
                  setQuestions([]);
                }}
                className="text-xs font-bold text-[#88a070] hover:underline cursor-pointer"
              >
                Buat Soal Lain
              </button>

              {!isAnswered ? (
                <button
                  onClick={handleCheckAnswer}
                  className="px-4 py-2 bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-xs rounded-xl shadow-sm cursor-pointer"
                >
                  Cek Jawaban
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={currentIndex === questions.length - 1}
                  className="px-4 py-2 bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-xs rounded-xl shadow-sm flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
