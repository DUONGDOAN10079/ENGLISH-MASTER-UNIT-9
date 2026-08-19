import React from 'react';
import { Award, Calendar, Clock, RotateCcw, Eye, Trash2, GraduationCap } from 'lucide-react';
import { QuizResult } from '../types';
import { DIFFICULTY_LABELS } from '../data/unit9Data';

interface HistorySectionProps {
  history: QuizResult[];
  onViewResult: (result: QuizResult) => void;
  onClearHistory: () => void;
  onNewQuiz: () => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({
  history,
  onViewResult,
  onClearHistory,
  onNewQuiz,
}) => {
  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16 px-4 bg-[#240842] border border-purple-500/30 rounded-3xl shadow-xl space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-purple-900/60 border border-yellow-400/30 flex items-center justify-center mx-auto">
          <Award className="w-8 h-8 text-yellow-400" />
        </div>
        <h3 className="text-xl font-bold text-yellow-300">
          Chưa Có Phiếu Kết Quả Nào
        </h3>
        <p className="text-xs text-purple-300 max-w-md mx-auto">
          Em chưa thực hiện bài kiểm tra nào trong phiên học này. Hãy bắt đầu làm bài luyện thi trắc nghiệm để nhận phiếu kết quả và lời nhận xét từ Cô Dương Đoàn nhé!
        </p>
        <button
          onClick={onNewQuiz}
          className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 font-bold text-xs rounded-xl shadow-lg shadow-yellow-500/20 hover:scale-105 transition-all"
        >
          Làm bài thi trắc nghiệm ngay
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-16">
      <div className="flex items-center justify-between bg-[#240842] p-4 rounded-2xl border border-purple-500/30">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-yellow-400" />
          <h3 className="text-base font-bold text-yellow-300">
            Lịch Sử Phiếu Kết Quả Học Tập ({history.length} bài)
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClearHistory}
            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 font-semibold px-2 py-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xóa lịch sử
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {history.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#240842] border border-purple-500/30 hover:border-yellow-400/60 rounded-2xl p-5 shadow-lg transition-all flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="w-14 h-14 rounded-2xl bg-purple-900 border border-yellow-400/40 flex flex-col items-center justify-center shrink-0">
                <span className="text-xl font-black text-yellow-300">
                  {item.scoreOutOf10}
                </span>
                <span className="text-[10px] text-purple-300 font-bold">/10</span>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-yellow-300">
                    {item.student.name} ({item.student.studentClass})
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-900 text-yellow-300 font-bold border border-yellow-400/30">
                    {item.teacherRating}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-purple-300">
                  <span>Đúng: <strong>{item.correctCount}/{item.totalQuestions} ({item.percentage}%)</strong></span>
                  <span>•</span>
                  <span>Mức độ: <strong>{DIFFICULTY_LABELS[item.config.difficulty]?.label}</strong></span>
                  <span>•</span>
                  <span>Ngày: {item.completedAt}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                onClick={() => onViewResult(item)}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 font-bold text-xs rounded-xl shadow transition-all hover:scale-105"
              >
                <Eye className="w-3.5 h-3.5" />
                Xem lại phiếu điểm
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
