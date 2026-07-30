import React, { useState, useEffect } from 'react';
import { Question, Stage } from '../types';
import { audioManager } from '../utils/audio';
import confetti from 'canvas-confetti';
import {
  Volume2,
  HelpCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  BookOpen,
  Sparkles,
  ChevronLeft,
  Coins,
} from 'lucide-react';

interface QuizCardProps {
  stage: Stage;
  onBack: () => void;
  onQuestionCompleted: (questionId: string, xp: number, coins: number) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ stage, onBack, onQuestionCompleted }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [textInput, setTextInput] = useState<string>('');
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const currentQuestion: Question = stage.questions[currentIndex];

  useEffect(() => {
    // Reset state for new question
    setSelectedOption('');
    setTextInput('');
    setIsAnswered(false);
    setIsCorrect(false);
    setShowHint(false);
  }, [currentIndex]);

  const handleSpeak = (text?: string) => {
    if (!text) return;
    audioManager.speakEnglish(text);
  };

  const handleCheckAnswer = () => {
    if (isAnswered) return;

    let userVal = '';
    if (currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false') {
      userVal = selectedOption;
    } else {
      userVal = textInput.trim();
    }

    if (!userVal) return;

    // Normalize for comparison
    const normUser = userVal.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '').trim();

    let correct = false;
    if (Array.isArray(currentQuestion.correctAnswer)) {
      correct = currentQuestion.correctAnswer.some(
        (ans) => ans.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '').trim() === normUser
      );
    } else {
      const normCorrect = currentQuestion.correctAnswer
        .toLowerCase()
        .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, '')
        .trim();
      correct = normUser === normCorrect;
    }

    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      audioManager.playCorrectSound();
      audioManager.playCoinSound();
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#88a070', '#f59e0b', '#3b82f6', '#ec4899'],
      });
      onQuestionCompleted(currentQuestion.id, currentQuestion.xpReward, currentQuestion.coinReward);
    } else {
      audioManager.playWrongSound();
    }
  };

  const handleNext = () => {
    if (currentIndex < stage.questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
      {/* Top Header Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-[#2d2a26] bg-[#f5f2e9] hover:bg-[#e1dec9] px-3.5 py-2 rounded-xl border border-[#e1dec9] transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 text-[#88a070]" />
          <span>Kembali ke Peta</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-[#88a070] bg-[#f5f2e9] px-3 py-1 rounded-full border border-[#e1dec9]">
            {stage.partName}
          </span>
          <span className="text-xs font-extrabold text-[#2d2a26]">
            Soal {currentIndex + 1} dari {stage.questions.length}
          </span>
        </div>
      </div>

      {/* Progress Dots */}
      <div className="flex items-center gap-1.5">
        {stage.questions.map((q, idx) => (
          <div
            key={q.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full flex-1 transition-all cursor-pointer ${
              idx === currentIndex
                ? 'bg-[#88a070] scale-y-125'
                : idx < currentIndex
                ? 'bg-[#d4d1ba]'
                : 'bg-[#f0ede2]'
            }`}
          />
        ))}
      </div>

      {/* Question Worksheet Card - Natural Tones Theme */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#e1dec9] shadow-[0_8px_30px_rgb(0,0,0,0.04)] space-y-6 relative">
        {/* Book Reference Badge */}
        {currentQuestion.pageRef && (
          <div className="inline-flex items-center gap-1.5 bg-[#f5f2e9] text-[#5e5852] text-xs font-bold px-3 py-1 rounded-xl border border-[#e1dec9]">
            <BookOpen className="w-3.5 h-3.5 text-[#88a070]" />
            <span>Open Book Ref: {currentQuestion.pageRef}</span>
          </div>
        )}

        {/* Question Prompt */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-black text-[#2d2a26] leading-snug">
              {currentQuestion.question}
            </h2>
            <button
              onClick={() => handleSpeak(currentQuestion.audioText || currentQuestion.question)}
              className="p-2.5 bg-[#f5f2e9] hover:bg-[#e1dec9] text-[#2d2a26] rounded-2xl transition cursor-pointer flex-shrink-0 border border-[#e1dec9]"
              title="Dengarkan Pengucapan Bahasa Inggris"
            >
              <Volume2 className="w-5 h-5 text-[#88a070]" />
            </button>
          </div>

          {currentQuestion.questionIndonesian && (
            <p className="text-xs font-medium text-[#8c857d] italic">
              💡 {currentQuestion.questionIndonesian}
            </p>
          )}
        </div>

        {/* Question Type Inputs */}
        <div className="pt-1">
          {/* Option A: Multiple Choice or True/False */}
          {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false') && (
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options?.map((opt) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    onClick={() => !isAnswered && setSelectedOption(opt)}
                    disabled={isAnswered}
                    className={`p-4 rounded-2xl border-2 text-left font-bold text-sm transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#fdfcf0] border-[#88a070] text-[#2d2a26] shadow-sm'
                        : 'bg-[#faf9f0] border-[#e1dec9] hover:bg-[#f5f2e9] text-[#4a443f]'
                    } ${isAnswered ? 'cursor-default' : ''}`}
                  >
                    <span>{opt}</span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeak(opt);
                      }}
                      className="p-1 text-[#88a070] hover:text-[#6b7e58] transition"
                      title="Dengarkan kata"
                    >
                      <Volume2 className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Option B: Fill in the Blank / Verb Transformer / Sentence Writing */}
          {(currentQuestion.type === 'fill_blank' ||
            currentQuestion.type === 'verb_ing_transform' ||
            currentQuestion.type === 'sentence_writing') && (
            <div className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => !isAnswered && setTextInput(e.target.value)}
                  disabled={isAnswered}
                  placeholder={currentQuestion.placeholder || 'Ketik jawabanmu di sini...'}
                  className="w-full p-4 pr-12 rounded-2xl bg-[#fdfcf0] border-2 border-[#d4d1ba] font-bold text-[#2d2a26] text-base focus:outline-none focus:border-[#88a070] transition"
                />
                <button
                  type="button"
                  onClick={() => handleSpeak(textInput)}
                  className="absolute right-3 top-3.5 p-1.5 text-[#88a070] hover:text-[#6b7e58] transition"
                  title="Dengarkan yang kamu ketik"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>

              {/* Helpful word suggestions for verb transformer */}
              {currentQuestion.type === 'verb_ing_transform' && (
                <div className="flex items-center gap-2 text-xs text-[#5e5852] font-medium">
                  <span>Petunjuk Rumus:</span>
                  <span className="bg-[#f5f2e9] text-[#88a070] font-bold px-2.5 py-0.5 rounded-md border border-[#e1dec9]">
                    Verb + ing
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Feedback Display */}
        {isAnswered && (
          <div
            className={`p-4 rounded-2xl border flex items-start gap-3 transition-all ${
              isCorrect
                ? 'bg-[#fdfcf0] border-[#88a070] text-[#2d2a26]'
                : 'bg-rose-50/80 border-rose-200 text-rose-900'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="w-6 h-6 text-[#88a070] flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div className="font-black text-sm">
                {isCorrect ? 'Hebat! Jawabanmu Benar 🎉' : 'Belum Tepat, Ayo Coba Lagi!'}
              </div>
              <div className="text-xs font-medium leading-relaxed text-[#5e5852]">
                {currentQuestion.explanation}
              </div>
              {isCorrect && (
                <div className="text-xs font-bold text-[#88a070] pt-1 flex items-center gap-2">
                  <span>+ {currentQuestion.xpReward} XP</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    + {currentQuestion.coinReward} Koin
                    <Coins className="w-3.5 h-3.5 text-amber-600 fill-amber-300 inline-block" />
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Hint Modal Toggle */}
        {showHint && (
          <div className="p-4 rounded-2xl bg-[#fff9db] border border-[#fced9b] text-[#2d2a26] text-xs space-y-1 animate-fadeIn">
            <div className="font-black flex items-center gap-1.5 text-[#2d2a26]">
              <HelpCircle className="w-4 h-4 text-[#88a070]" />
              <span>Petunjuk Bantuan:</span>
            </div>
            <p className="font-medium text-[#5e5852]">{currentQuestion.hint}</p>
          </div>
        )}

        {/* Bottom Actions Bar */}
        <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#e1dec9]">
          <button
            onClick={() => setShowHint(!showHint)}
            className="flex items-center gap-1.5 text-xs font-bold text-[#5e5852] bg-[#f5f2e9] hover:bg-[#e1dec9] px-3.5 py-2 rounded-xl border border-[#e1dec9] transition cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-[#88a070]" />
            <span>{showHint ? 'Sembunyikan Hint' : 'Butuh Hint?'}</span>
          </button>

          <div className="flex items-center gap-2">
            {!isAnswered ? (
              <button
                onClick={handleCheckAnswer}
                disabled={
                  (currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false')
                    ? !selectedOption
                    : !textInput.trim()
                }
                className={`px-5 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center gap-1.5 cursor-pointer ${
                  ((currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false') && selectedOption) ||
                  (textInput.trim() !== '')
                    ? 'bg-[#88a070] hover:bg-[#6b7e58] text-white shadow-sm'
                    : 'bg-[#e1dec9] text-[#8c857d] cursor-not-allowed'
                }`}
              >
                <span>Cek Jawaban</span>
                <Sparkles className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={currentIndex === stage.questions.length - 1}
                className={`px-5 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center gap-1.5 cursor-pointer ${
                  currentIndex < stage.questions.length - 1
                    ? 'bg-[#88a070] hover:bg-[#6b7e58] text-white shadow-sm'
                    : 'bg-[#e1dec9] text-[#8c857d] cursor-not-allowed'
                }`}
              >
                <span>Soal Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
