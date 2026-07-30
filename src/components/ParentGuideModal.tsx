import React, { useState } from 'react';
import { PARENT_ANSWER_KEY } from '../data/lessonData';
import { X, FileText } from 'lucide-react';

interface ParentGuideModalProps {
  onClose: () => void;
}

export const ParentGuideModal: React.FC<ParentGuideModalProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border-2 border-[#e1dec9] overflow-hidden animate-fadeIn">
        {/* Modal Header */}
        <div className="bg-[#f5f2e9] p-5 text-[#2d2a26] border-b border-[#e1dec9] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#88a070] flex items-center justify-center text-white text-xl">
              📖
            </div>
            <div>
              <h2 className="font-black text-lg leading-tight text-[#2d2a26]">
                Kunci Jawaban & Panduan Orang Tua / Guru
              </h2>
              <p className="text-xs text-[#8c857d] font-medium">
                Basic English 4 (Yudhistira) - Lesson 1: They Are Reading Books in the Library
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#e1dec9] text-[#5e5852] rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex border-b border-[#e1dec9] bg-[#faf9f0] p-2.5 gap-2 overflow-x-auto">
          {PARENT_ANSWER_KEY.map((sec, idx) => (
            <button
              key={sec.title}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                activeTab === idx
                  ? 'bg-[#88a070] text-white shadow-sm'
                  : 'bg-white text-[#5e5852] border border-[#e1dec9] hover:bg-[#f5f2e9]'
              }`}
            >
              {sec.bookPages}
            </button>
          ))}
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 bg-[#faf9f0]">
          <div className="flex items-center justify-between bg-[#fdfcf0] p-3 rounded-2xl border border-[#e1dec9]">
            <span className="font-extrabold text-xs text-[#2d2a26]">
              {PARENT_ANSWER_KEY[activeTab].title}
            </span>
            <span className="text-[11px] font-bold text-[#88a070] bg-white px-2.5 py-0.5 rounded-lg border border-[#e1dec9]">
              {PARENT_ANSWER_KEY[activeTab].bookPages}
            </span>
          </div>

          <div className="space-y-3">
            {PARENT_ANSWER_KEY[activeTab].answers.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 border border-[#e1dec9] space-y-2 hover:border-[#88a070] transition"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-extrabold bg-[#f5f2e9] text-[#88a070] px-2.5 py-0.5 rounded-md border border-[#e1dec9]">
                    No. {item.questionNum}
                  </span>
                  <div className="text-xs font-bold text-[#2d2a26] bg-[#fff9db] px-3 py-1 rounded-xl border border-[#fced9b]">
                    Kunci: <span className="font-black text-[#88a070]">{item.answerText}</span>
                  </div>
                </div>

                <p className="text-xs font-bold text-[#2d2a26]">{item.questionText}</p>

                <p className="text-[11px] text-[#5e5852] bg-[#fdfcf0] p-2.5 rounded-xl border border-[#e1dec9]">
                  💡 <span className="font-bold text-[#2d2a26]">Penjelasan:</span> {item.explanationText}
                </p>
              </div>
            ))}
          </div>

          {/* Grammar Quick Cheatsheet for Parents */}
          <div className="p-4 rounded-2xl bg-[#fff9db] border border-[#fced9b] space-y-2 mt-4">
            <h4 className="font-black text-xs text-[#2d2a26] flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#88a070]" />
              <span>Ringkasan Rumus Present Continuous Tense (Grade 4)</span>
            </h4>
            <div className="text-[11px] text-[#5e5852] font-medium space-y-1">
              <p>• <strong>Subjek I</strong> → am + Verb-ing (Contoh: I am studying)</p>
              <p>• <strong>Subjek He / She / It / Nama Tunggal</strong> → is + Verb-ing (Contoh: Gita is reading)</p>
              <p>• <strong>Subjek You / We / They / Nama Jamak</strong> → are + Verb-ing (Contoh: They are playing)</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#f5f2e9] border-t border-[#e1dec9] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#88a070] hover:bg-[#6b7e58] text-white font-extrabold text-xs transition shadow-sm cursor-pointer"
          >
            Tutup Panduan
          </button>
        </div>
      </div>
    </div>
  );
};
