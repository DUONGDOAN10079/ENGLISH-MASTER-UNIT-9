import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  ArrowRight, 
  ArrowLeft, 
  Clock, 
  Volume2, 
  Sparkles, 
  Award, 
  Bookmark,
  BookOpen,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { Question, QuizConfig, QuizResult, QuizUserAnswer, StudentInfo, TeacherInfo } from '../types';
import { DIFFICULTY_LABELS, UNIT_9_INFO } from '../data/unit9Data';
import { playCorrectSound, playIncorrectSound, playCompletionSound, speakWord } from '../utils/audio';
import { fireConfettiCelebration, fireGrandFinaleConfetti } from '../utils/confetti';

interface QuizPlayerProps {
  questions: Question[];
  config: QuizConfig;
  student: StudentInfo;
  teacher: TeacherInfo;
  onFinish: (result: QuizResult) => void;
  onCancel: () => void;
}

export const QuizPlayer: React.FC<QuizPlayerProps> = ({
  questions,
  config,
  student,
  teacher,
  onFinish,
  onCancel,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number | null>>({});
  const [isAnswerRevealed, setIsAnswerRevealed] = useState<Record<number, boolean>>({});
  const [bookmarked, setBookmarked] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(config.timed ? questions.length * 60 : 0);
  const [timeSpent, setTimeSpent] = useState(0);
  const [encouragementMsg, setEncouragementMsg] = useState<{ text: string; isCorrect: boolean } | null>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const currentQuestion = questions[currentIndex];

  // Timer Effect
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeSpent((prev) => prev + 1);
      if (config.timed) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleAutoSubmit();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [config.timed, questions.length]);

  const handleSelectOption = (optionIndex: number) => {
    // If already answered this question, return
    if (userAnswers[currentIndex] !== undefined && userAnswers[currentIndex] !== null) {
      return;
    }

    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    
    // Update answer
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    setIsAnswerRevealed((prev) => ({ ...prev, [currentIndex]: true }));

    if (isCorrect) {
      // Epic celebratory sound + Confetti explosion (tung bông tung hoa)
      playCorrectSound();
      fireConfettiCelebration();

      const compliments = [
        'Xuất sắc! Câu trả lời hoàn toàn chính xác! 🎉',
        'Tuyệt vời! Em nắm vững kiến thức Unit 9 rất tốt! ⭐',
        'Chính xác 100%! Tiếp tục phát huy nhé! 🚀',
        `Rất chuẩn! Cô ${UNIT_9_INFO.teacherName} khen ngợi sự tập trung của em! 👏`
      ];
      setEncouragementMsg({
        text: compliments[Math.floor(Math.random() * compliments.length)],
        isCorrect: true
      });
    } else {
      // Gentle, encouraging chime + supportive message
      playIncorrectSound();
      const encouragement = [
        'Không sao cả em nhé! Hãy đọc kĩ lời giải thích để rút kinh nghiệm nào! 💡',
        'Đừng nản lòng! Hãy nhớ lại kiến thức câu gián tiếp và từ vựng Unit 9 nhé! 🌱',
        'Cố gắng lên em! Mỗi lỗi sai là một cơ hội để mình nhớ bài lâu hơn! 📖',
        `Cô ${UNIT_9_INFO.teacherName} tin em sẽ làm đúng ở câu tiếp theo! Hãy tự tin lên nhé! ✨`
      ];
      setEncouragementMsg({
        text: encouragement[Math.floor(Math.random() * encouragement.length)],
        isCorrect: false
      });
    }
  };

  const handleAutoSubmit = () => {
    handleSubmitQuiz();
  };

  const handleSubmitQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    const answersList: QuizUserAnswer[] = questions.map((q, idx) => {
      const selected = userAnswers[idx] ?? null;
      return {
        questionId: q.id,
        selectedOption: selected,
        isCorrect: selected === q.correctAnswer,
        timeSpent: Math.round(timeSpent / questions.length),
      };
    });

    const correctCount = answersList.filter((a) => a.isCorrect).length;
    const scoreOutOf10 = Number(((correctCount / questions.length) * 10).toFixed(1));
    const percentage = Math.round((correctCount / questions.length) * 100);

    // Calculate difficulty breakdown
    const difficultyBreakdown = {
      nhan_biet: { total: 0, correct: 0 },
      thong_hieu: { total: 0, correct: 0 },
      van_dung: { total: 0, correct: 0 },
    };

    questions.forEach((q, idx) => {
      const diff = q.difficulty;
      difficultyBreakdown[diff].total += 1;
      if (answersList[idx].isCorrect) {
        difficultyBreakdown[diff].correct += 1;
      }
    });

    // Rating & Teacher's personalized comment
    let teacherRating: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Cần cố gắng' = 'Cần cố gắng';
    let teacherComment = '';

    if (percentage >= 90) {
      teacherRating = 'Xuất sắc';
      teacherComment = `Cô ${UNIT_9_INFO.teacherName} nhiệt liệt biểu dương em ${student.name}! Em đã thể hiện sự xuất sắc vượt trội trong Unit 9: Protecting the Environment. Em nắm vững toàn bộ hệ thống từ vựng về hệ sinh thái, quy tắc chuyển đổi câu gián tiếp (Reported Speech) và các kiến thức thực tiễn về tổ chức bảo tồn WWF, Giờ Trái Đất. Hãy luôn duy trì phong độ đỉnh cao này nhé!`;
    } else if (percentage >= 75) {
      teacherRating = 'Giỏi';
      teacherComment = `Cô ${UNIT_9_INFO.teacherName} đánh giá rất cao kết quả của em ${student.name}! Em có tư duy ngôn ngữ tốt, hiểu đúng cấu trúc câu tường thuật và từ vựng trọng tâm Unit 9. Hãy chú ý thêm một vài chi tiết nhỏ ở mức độ Vận dụng nâng cao để đạt điểm 10 tuyệt đối nhé!`;
    } else if (percentage >= 50) {
      teacherRating = 'Khá';
      teacherComment = `Em ${student.name} đã hoàn thành tốt phần kiến thức Nhận biết và Thông hiểu cơ bản của Unit 9. Tuy nhiên, em cần xem lại kĩ bảng lùi thì, chuyển đổi trạng từ chỉ thời gian trong câu gián tiếp và từ vựng nâng cao. Cô tin em sẽ tiến bộ vượt bậc ở lần làm tiếp theo!`;
    } else {
      teacherRating = 'Cần cố gắng';
      teacherComment = `Em ${student.name} cần dành thêm thời gian ôn tập lại lý thuyết trọng tâm Unit 9 SGK Global Success 10 (trang 100 - 109). Hãy xem lại phần giải thích chi tiết từng câu trong phiếu kết quả này và làm lại bài thi để khắc sâu kiến thức nhé. Cô ${UNIT_9_INFO.teacherName} luôn đồng hành cùng em!`;
    }

    if (percentage >= 80) {
      fireGrandFinaleConfetti();
    }
    playCompletionSound(percentage);

    const result: QuizResult = {
      student,
      teacher,
      config,
      answers: answersList,
      totalQuestions: questions.length,
      correctCount,
      scoreOutOf10,
      percentage,
      timeSpentTotal: timeSpent,
      difficultyBreakdown,
      teacherComment,
      teacherRating,
      completedAt: new Date().toLocaleString('vi-VN'),
    };

    onFinish(result);
  };

  const answeredCount = Object.keys(userAnswers).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const diffBadge = DIFFICULTY_LABELS[currentQuestion.difficulty];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
      {/* Top Bar: Progress, Timer, Section Name */}
      <div className="bg-[#240842] border border-purple-500/30 rounded-2xl p-4 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-yellow-400 text-purple-950 rounded-xl font-black text-sm">
            CÂU {currentIndex + 1} / {questions.length}
          </div>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${diffBadge.badgeColor}`}>
            {diffBadge.label}
          </span>
          {currentQuestion.subTopic && (
            <span className="hidden sm:inline-block text-xs text-purple-300 font-medium">
              • {currentQuestion.subTopic}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {config.timed && (
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold border ${
              secondsLeft < 60
                ? 'bg-red-500/20 text-red-300 border-red-500/50 animate-pulse'
                : 'bg-purple-900/60 text-yellow-300 border-purple-500/40'
            }`}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTime(secondsLeft)}</span>
            </div>
          )}

          <button
            onClick={() => setBookmarked((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }))}
            className={`p-2 rounded-xl border transition-all ${
              bookmarked[currentIndex]
                ? 'bg-yellow-400 text-purple-950 border-yellow-300'
                : 'bg-purple-900/50 text-purple-300 hover:text-yellow-300 border-purple-500/30'
            }`}
            title="Đánh dấu câu hỏi cần xem lại"
          >
            <Bookmark className="w-4 h-4" />
          </button>

          <button
            onClick={onCancel}
            className="text-xs text-purple-300 hover:text-red-300 font-semibold px-2 py-1"
          >
            Thoát
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-purple-950 rounded-full h-2.5 overflow-hidden border border-purple-800">
        <div
          className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 h-full transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* Main Question Card */}
      <div className="bg-gradient-to-b from-[#2a0b4d] to-[#1e0738] border-2 border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
        {/* Question Header & Speech Audio */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1">
            <div className="text-xs font-semibold text-yellow-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <span>{UNIT_9_INFO.title}</span>
              <span>•</span>
              <span className="text-purple-300">{currentQuestion.textbookRef}</span>
            </div>
            <h3 className="text-lg sm:text-2xl font-bold text-yellow-100 leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          <button
            onClick={() => speakWord(currentQuestion.question)}
            className="p-3 bg-yellow-400/10 hover:bg-yellow-400/20 border border-yellow-400/30 hover:border-yellow-400 rounded-2xl text-yellow-300 transition-all shrink-0"
            title="Nghe phát âm tiếng Anh câu hỏi"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Options List (A, B, C, D) */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = userAnswers[currentIndex] === idx;
            const isRevealed = isAnswerRevealed[currentIndex];
            const isCorrectOption = idx === currentQuestion.correctAnswer;

            let optionStyle = 'bg-purple-950/60 hover:bg-purple-900/60 border-purple-500/40 text-purple-100';
            let badgeStyle = 'bg-purple-900 border-purple-500/50 text-yellow-300';

            if (isRevealed) {
              if (isCorrectOption) {
                optionStyle = 'bg-emerald-950/80 border-emerald-400 text-emerald-100 shadow-lg shadow-emerald-900/30 ring-2 ring-emerald-400';
                badgeStyle = 'bg-emerald-500 text-emerald-950 font-black';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = 'bg-red-950/80 border-red-400 text-red-100 shadow-lg shadow-red-900/30 ring-1 ring-red-400';
                badgeStyle = 'bg-red-500 text-white font-black';
              } else {
                optionStyle = 'bg-purple-950/30 border-purple-900/30 text-purple-400 opacity-60';
              }
            } else if (isSelected) {
              optionStyle = 'bg-yellow-400/20 border-yellow-400 text-yellow-200 ring-2 ring-yellow-400';
              badgeStyle = 'bg-yellow-400 text-purple-950 font-black';
            }

            const optionLetter = String.fromCharCode(65 + idx);

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 ${optionStyle}`}
              >
                <div className="flex items-center gap-3.5 flex-1">
                  <span className={`w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-bold shrink-0 transition-transform ${badgeStyle}`}>
                    {optionLetter}
                  </span>
                  <span className="text-sm sm:text-base font-medium">
                    {option}
                  </span>
                </div>

                {isRevealed && (
                  <div>
                    {isCorrectOption ? (
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : isSelected ? (
                      <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                    ) : null}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Feedback & Encouragement Banner */}
        {isAnswerRevealed[currentIndex] && encouragementMsg && (
          <div className={`mt-6 p-4 rounded-2xl border animate-slideDown flex items-start gap-3 ${
            encouragementMsg.isCorrect
              ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-200'
              : 'bg-indigo-950/60 border-yellow-400/40 text-yellow-200'
          }`}>
            {encouragementMsg.isCorrect ? (
              <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            )}
            <div className="text-xs sm:text-sm font-semibold">
              {encouragementMsg.text}
            </div>
          </div>
        )}

        {/* Detailed Explanation & Textbook Reference */}
        {isAnswerRevealed[currentIndex] && (
          <div className="mt-4 p-4 rounded-2xl bg-purple-950/80 border border-purple-500/30 text-xs sm:text-sm space-y-2 animate-fadeIn">
            <div className="flex items-center gap-2 text-yellow-300 font-bold">
              <BookOpen className="w-4 h-4 text-yellow-400" />
              <span>Giải thích chi tiết & Trích dẫn SGK Unit 9:</span>
            </div>
            <p className="text-purple-200 leading-relaxed font-medium">
              {currentQuestion.explanation}
            </p>
            <div className="text-[11px] text-yellow-400/80 font-semibold italic">
              Nguồn: {currentQuestion.textbookRef}
            </div>
          </div>
        )}

        {/* Navigation & Submit Buttons */}
        <div className="mt-8 pt-6 border-t border-purple-500/30 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => {
              if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
            }}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-950 border border-purple-500/40 text-purple-200 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-bold transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Câu trước
          </button>

          <div className="flex items-center gap-3">
            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex(currentIndex + 1)}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 font-bold text-xs sm:text-sm shadow-md shadow-yellow-500/20 hover:scale-105 transition-all"
              >
                Câu tiếp theo
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 text-emerald-950 font-black text-xs sm:text-sm shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all"
              >
                <Award className="w-4 h-4" />
                Nộp bài & Xem phiếu kết quả
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Jump Question Grid Palette */}
      <div className="bg-[#240842] border border-purple-500/30 rounded-3xl p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider">
            Bảng điều hướng nhanh ({answeredCount}/{questions.length} câu đã trả lời)
          </span>
          <button
            onClick={handleSubmitQuiz}
            className="text-xs font-bold text-emerald-300 hover:underline"
          >
            Nộp bài sớm
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const isAnswered = userAnswers[idx] !== undefined && userAnswers[idx] !== null;
            const isCurrent = currentIndex === idx;
            const isMarked = bookmarked[idx];
            const isCorrect = isAnswered && userAnswers[idx] === q.correctAnswer;

            let btnColor = 'bg-purple-950/70 border-purple-600/40 text-purple-300';
            if (isAnswered) {
              btnColor = isCorrect
                ? 'bg-emerald-500/30 border-emerald-400 text-emerald-300 font-bold'
                : 'bg-red-500/30 border-red-400 text-red-300 font-bold';
            }
            if (isCurrent) {
              btnColor += ' ring-2 ring-yellow-400 scale-105';
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-9 h-9 rounded-xl border flex items-center justify-center text-xs font-semibold transition-all ${btnColor}`}
              >
                {idx + 1}
                {isMarked && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-yellow-400 rounded-full border border-purple-950"></span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
