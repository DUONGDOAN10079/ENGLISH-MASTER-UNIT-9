import React from 'react';
import { 
  Award, 
  RotateCcw, 
  PlusCircle, 
  Printer, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  User, 
  Clock, 
  Calendar,
  Layers,
  Share2
} from 'lucide-react';
import { QuizResult } from '../types';
import { DIFFICULTY_LABELS, UNIT_9_INFO, UNIT_9_QUESTIONS } from '../data/unit9Data';

interface ScoreCardProps {
  result: QuizResult;
  onRetake: () => void;
  onNewQuiz: () => void;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ result, onRetake, onNewQuiz }) => {
  const { student, teacher, config, correctCount, totalQuestions, scoreOutOf10, percentage, difficultyBreakdown, teacherComment, teacherRating, completedAt } = result;

  const handlePrint = () => {
    window.print();
  };

  const getRatingBadge = (rating: string) => {
    switch (rating) {
      case 'Xuất sắc':
        return 'bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 border-yellow-300 font-black shadow-lg shadow-yellow-500/30';
      case 'Giỏi':
        return 'bg-gradient-to-r from-emerald-400 to-teal-500 text-emerald-950 border-emerald-300 font-black';
      case 'Khá':
        return 'bg-gradient-to-r from-blue-400 to-indigo-500 text-blue-950 border-blue-300 font-black';
      default:
        return 'bg-gradient-to-r from-amber-400 to-orange-500 text-orange-950 border-orange-300 font-bold';
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Printable Official Learning Report Sheet */}
      <div 
        id="official-scorecard"
        className="bg-[#240842] border-2 border-yellow-400/60 rounded-3xl p-6 sm:p-10 shadow-2xl shadow-purple-950/80 space-y-8 relative overflow-hidden text-purple-100"
      >
        {/* Certificate Watermark background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
          <GraduationCap className="w-96 h-96 text-yellow-400" />
        </div>

        {/* Certificate Header */}
        <div className="border-b-2 border-yellow-400/40 pb-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-yellow-300">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            HỆ THỐNG ÔN TẬP TIẾNG ANH 10 GLOBAL SUCCESS
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400">
            PHIẾU KẾT QUẢ HỌC TẬP & ĐÁNH GIÁ
          </h2>
          <p className="text-xs sm:text-sm font-semibold text-purple-200">
            {UNIT_9_INFO.title.toUpperCase()} • GIÁO VIÊN: <strong className="text-yellow-300 font-bold">Cô {UNIT_9_INFO.teacherName}</strong>
          </p>
        </div>

        {/* Student and Teacher Information Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-purple-950/80 border border-yellow-400/30">
          {/* Student Info */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-900 border border-yellow-400/50 flex items-center justify-center text-yellow-400 shrink-0">
              <User className="w-7 h-7" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-yellow-300/80 uppercase tracking-wider block">
                HỌC SINH THỰC HIỆN
              </span>
              <h3 className="text-lg font-bold text-yellow-300">
                {student.name}
              </h3>
              <div className="flex items-center gap-2 text-xs text-purple-300 font-medium">
                <span>Lớp: <strong className="text-yellow-200">{student.studentClass}</strong></span>
                <span>•</span>
                <span>Ngày: {completedAt}</span>
              </div>
            </div>
          </div>

          {/* Teacher Info */}
          <div className="flex items-center gap-4 sm:border-l sm:border-purple-500/30 sm:pl-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden bg-purple-900 border-2 border-yellow-400 shrink-0 shadow-md flex items-center justify-center">
              {teacher.photoUrl ? (
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <GraduationCap className="w-7 h-7 text-yellow-400" />
              )}
            </div>
            <div>
              <span className="text-[10px] font-bold text-yellow-300/80 uppercase tracking-wider block">
                GIÁO VIÊN ĐÁNH GIÁ
              </span>
              <h3 className="text-lg font-bold text-yellow-300">
                Cô {UNIT_9_INFO.teacherName}
              </h3>
              <p className="text-xs text-purple-300 font-medium">
                Tổ Ngoại Ngữ THPT • Chuyên đề Unit 9
              </p>
            </div>
          </div>
        </div>

        {/* Score and Rating Big Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/90 to-purple-950 border border-yellow-400/40 text-center space-y-1">
            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              ĐIỂM SỐ (THANG 10)
            </span>
            <div className="text-4xl sm:text-5xl font-black text-yellow-300">
              {scoreOutOf10}
              <span className="text-xl text-purple-400 font-bold">/10</span>
            </div>
            <div className="text-xs font-semibold text-emerald-300">
              Đúng {correctCount} / {totalQuestions} câu ({percentage}%)
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/90 to-purple-950 border border-yellow-400/40 text-center space-y-2 flex flex-col items-center justify-center">
            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              XẾP LOẠI HỌC TẬP
            </span>
            <div className={`px-4 py-1.5 rounded-xl text-base uppercase tracking-wider border ${getRatingBadge(teacherRating)}`}>
              {teacherRating}
            </div>
            <div className="text-[11px] text-purple-300">
              Đánh giá chuẩn năng lực Unit 9
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/90 to-purple-950 border border-yellow-400/40 text-center space-y-1">
            <span className="text-xs font-bold text-purple-300 uppercase tracking-wider">
              THỜI LƯỢNG LÀM BÀI
            </span>
            <div className="text-3xl sm:text-4xl font-black text-yellow-200">
              {Math.floor(result.timeSpentTotal / 60)}p {result.timeSpentTotal % 60}s
            </div>
            <div className="text-xs text-purple-300">
              Trung bình ~{Math.round(result.timeSpentTotal / totalQuestions)}s / câu
            </div>
          </div>
        </div>

        {/* 3 Difficulty Level Matrix Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-yellow-300 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-yellow-400" />
            Ma Trận Kết Quả Theo 3 Mức Độ Nhận Thức
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Nhận biết */}
            <div className="p-4 rounded-2xl bg-purple-950/80 border border-blue-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-300 uppercase">1. Nhận biết</span>
                <span className="text-xs font-bold text-yellow-300">
                  {difficultyBreakdown.nhan_biet.correct} / {difficultyBreakdown.nhan_biet.total}
                </span>
              </div>
              <div className="w-full bg-purple-900 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-400 h-full rounded-full"
                  style={{
                    width: difficultyBreakdown.nhan_biet.total > 0
                      ? `${(difficultyBreakdown.nhan_biet.correct / difficultyBreakdown.nhan_biet.total) * 100}%`
                      : '0%'
                  }}
                ></div>
              </div>
              <p className="text-[10px] text-purple-300">
                Từ vựng, phát âm, trọng âm SGK
              </p>
            </div>

            {/* Thông hiểu */}
            <div className="p-4 rounded-2xl bg-purple-950/80 border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300 uppercase">2. Thông hiểu</span>
                <span className="text-xs font-bold text-yellow-300">
                  {difficultyBreakdown.thong_hieu.correct} / {difficultyBreakdown.thong_hieu.total}
                </span>
              </div>
              <div className="w-full bg-purple-900 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-400 h-full rounded-full"
                  style={{
                    width: difficultyBreakdown.thong_hieu.total > 0
                      ? `${(difficultyBreakdown.thong_hieu.correct / difficultyBreakdown.thong_hieu.total) * 100}%`
                      : '0%'
                  }}
                ></div>
              </div>
              <p className="text-[10px] text-purple-300">
                Bản chất câu gián tiếp, đọc hiểu môi trường
              </p>
            </div>

            {/* Vận dụng */}
            <div className="p-4 rounded-2xl bg-purple-950/80 border border-amber-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300 uppercase">3. Vận dụng</span>
                <span className="text-xs font-bold text-yellow-300">
                  {difficultyBreakdown.van_dung.correct} / {difficultyBreakdown.van_dung.total}
                </span>
              </div>
              <div className="w-full bg-purple-900 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-400 h-full rounded-full"
                  style={{
                    width: difficultyBreakdown.van_dung.total > 0
                      ? `${(difficultyBreakdown.van_dung.correct / difficultyBreakdown.van_dung.total) * 100}%`
                      : '0%'
                  }}
                ></div>
              </div>
              <p className="text-[10px] text-purple-300">
                Chuyển đổi câu tường thuật, biến đổi thì & trạng từ
              </p>
            </div>
          </div>
        </div>

        {/* Teacher's Official Pedagogical Comment & Signature */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950 via-[#320e5c] to-purple-950 border-2 border-yellow-400/50 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-yellow-400/20 rounded-xl border border-yellow-400/40">
                <GraduationCap className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-yellow-300">
                  Nhận Xét Chuyên Môn Của Cô Giáo DƯƠNG ĐOÀN
                </h4>
                <p className="text-[11px] text-purple-300">
                  Đánh giá chi tiết phương pháp học tập & định hướng ôn tập
                </p>
              </div>
            </div>

            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-yellow-300 font-bold uppercase tracking-wider bg-purple-900 px-2.5 py-1 rounded-full border border-yellow-400/30">
                Xác nhận bởi Giáo viên
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-yellow-100/95 leading-relaxed italic bg-purple-900/40 p-4 rounded-xl border border-purple-500/30 font-medium">
            "{teacherComment}"
          </p>

          <div className="flex items-center justify-between pt-2">
            <div className="text-[11px] text-purple-300">
              📍 Môn Tiếng Anh 10 • Bộ sách Kết nối tri thức với cuộc sống (Global Success)
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-yellow-300 block">
                Cô {UNIT_9_INFO.teacherName}
              </span>
              <span className="text-[10px] text-purple-400 italic">
                (Đã ký điện tử)
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Question Review List */}
        <div className="space-y-4 pt-4 border-t border-purple-500/30">
          <div className="flex items-center justify-between">
            <h4 className="text-sm sm:text-base font-bold text-yellow-300 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-yellow-400" />
              Chi Tiết Bài Làm & Đáp Án ({result.answers.length} câu)
            </h4>
          </div>

          <div className="space-y-3">
            {result.answers.map((ans, idx) => {
              const q = UNIT_9_QUESTIONS.find((item) => item.id === ans.questionId);
              if (!q) return null;

              const isCorrect = ans.isCorrect;
              const selectedOptionText = ans.selectedOption !== null ? q.options[ans.selectedOption] : 'Chưa chọn';
              const correctOptionText = q.options[q.correctAnswer];

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border text-xs sm:text-sm space-y-2 transition-all ${
                    isCorrect
                      ? 'bg-purple-950/60 border-emerald-500/40 hover:border-emerald-400'
                      : 'bg-purple-950/60 border-red-500/40 hover:border-red-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-yellow-200">
                      Câu {idx + 1}: {q.question}
                    </div>
                    <div className="shrink-0">
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded-md border border-emerald-500/40 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-red-400 font-bold bg-red-950/80 px-2 py-0.5 rounded-md border border-red-500/40 text-[11px]">
                          <XCircle className="w-3.5 h-3.5" /> Sai
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div className={isCorrect ? 'text-emerald-300' : 'text-red-300 font-medium'}>
                      <strong>Lựa chọn của em:</strong> {ans.selectedOption !== null ? `${String.fromCharCode(65 + ans.selectedOption)}. ${selectedOptionText}` : 'Không trả lời'}
                    </div>
                    <div className="text-emerald-400 font-semibold">
                      <strong>Đáp án chính xác:</strong> {String.fromCharCode(65 + q.correctAnswer)}. {correctOptionText}
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-purple-900/50 border border-purple-500/20 text-[11px] text-purple-200">
                    <strong className="text-yellow-300">Giải thích:</strong> {q.explanation} • <span className="italic text-purple-300">{q.textbookRef}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Action Buttons: Print, Retake, New Quiz */}
      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 print:hidden">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 bg-purple-900/80 hover:bg-purple-800 border border-yellow-400/50 hover:border-yellow-400 text-yellow-300 font-bold text-xs sm:text-sm rounded-2xl shadow-lg transition-all hover:scale-105"
        >
          <Printer className="w-4 h-4" />
          In / Xuất Phiếu Kết Quả (PDF)
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onRetake}
            className="flex items-center gap-2 px-6 py-3 bg-purple-900/80 hover:bg-purple-800 border border-purple-500/40 text-purple-200 hover:text-white font-bold text-xs sm:text-sm rounded-2xl shadow transition-all hover:scale-105"
          >
            <RotateCcw className="w-4 h-4 text-yellow-400" />
            Làm lại đề này
          </button>

          <button
            onClick={onNewQuiz}
            className="flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-purple-950 font-black text-xs sm:text-sm rounded-2xl shadow-xl shadow-yellow-500/30 transition-all hover:scale-105"
          >
            <PlusCircle className="w-4 h-4 fill-purple-950" />
            Tạo bài thi mới
          </button>
        </div>
      </div>
    </div>
  );
};
