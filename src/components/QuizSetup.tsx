import React from 'react';
import { 
  BookOpen, 
  Layers, 
  HelpCircle, 
  Sparkles, 
  Play, 
  User, 
  Edit3, 
  GraduationCap,
  Camera,
  CheckCircle2,
  Clock,
  Upload
} from 'lucide-react';
import { Difficulty, QuizConfig, StudentInfo, TeacherInfo, Unit9Section } from '../types';
import { DIFFICULTY_LABELS, SECTION_NAMES, UNIT_9_INFO, UNIT_9_QUESTIONS } from '../data/unit9Data';

interface QuizSetupProps {
  student: StudentInfo;
  teacher: TeacherInfo;
  onOpenTeacherPhoto: () => void;
  onOpenStudentInfo: () => void;
  onUpdateStudent: (info: StudentInfo) => void;
  config: QuizConfig;
  setConfig: React.Dispatch<React.SetStateAction<QuizConfig>>;
  onStartQuiz: () => void;
}

export const QuizSetup: React.FC<QuizSetupProps> = ({
  student,
  teacher,
  onOpenTeacherPhoto,
  onOpenStudentInfo,
  onUpdateStudent,
  config,
  setConfig,
  onStartQuiz,
}) => {
  // Compute available question count for current filter
  const matchingQuestions = UNIT_9_QUESTIONS.filter((q) => {
    const matchSection = config.section === 'all' || q.section === config.section;
    const matchDifficulty = config.difficulty === 'all' || q.difficulty === config.difficulty;
    return matchSection && matchDifficulty;
  });

  const availableCount = matchingQuestions.length;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Teacher & Student Banner Card */}
      <div className="bg-gradient-to-r from-[#2c0b52] via-[#3b116e] to-[#250847] border-2 border-yellow-400/50 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          {/* Teacher Profile Photo with Upload action */}
          <div className="flex items-center gap-5">
            <div className="relative group cursor-pointer" onClick={onOpenTeacherPhoto}>
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-yellow-400 shadow-xl shadow-yellow-400/25 bg-purple-950 flex items-center justify-center">
                {teacher.photoUrl ? (
                  <img
                    src={teacher.photoUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GraduationCap className="w-12 h-12 text-yellow-400" />
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-purple-950 p-1.5 rounded-xl shadow-md border border-purple-900 flex items-center justify-center">
                <Camera className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-xs font-bold mb-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
                Giáo viên phụ trách & Giảng dạy
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-200">
                Cô {UNIT_9_INFO.teacherName}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-purple-200 mt-0.5">
                Chuyên đề Unit 9: Protecting the Environment • Tiếng Anh 10 Global Success
              </p>
            </div>
          </div>

          {/* Teacher Photo Upload Button */}
          <button
            onClick={onOpenTeacherPhoto}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-yellow-400/50 hover:border-yellow-400 text-yellow-300 text-xs font-bold transition-all shadow-md group hover:scale-105"
          >
            <Upload className="w-4 h-4" />
            Tải ảnh Cô giáo lên
          </button>
        </div>

        {/* Student Info Quick Input Fields directly in Banner */}
        <div className="mt-6 pt-5 border-t border-purple-500/30 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[11px] font-bold text-yellow-300 uppercase tracking-wider mb-1">
              Họ và tên học sinh:
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={student.name}
                onChange={(e) => onUpdateStudent({ ...student, name: e.target.value })}
                placeholder="Nhập tên học sinh..."
                className="w-full pl-10 pr-3 py-2 bg-purple-950/80 border border-purple-500/40 rounded-xl text-yellow-100 placeholder-purple-400 text-xs font-bold focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-yellow-300 uppercase tracking-wider mb-1">
              Lớp học:
            </label>
            <input
              type="text"
              value={student.studentClass}
              onChange={(e) => onUpdateStudent({ ...student, studentClass: e.target.value })}
              placeholder="Nhập lớp học (vd: 10A1)..."
              className="w-full px-3.5 py-2 bg-purple-950/80 border border-purple-500/40 rounded-xl text-yellow-100 placeholder-purple-400 text-xs font-bold focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
            />
          </div>
        </div>
      </div>

      {/* Setup Options Grid */}
      <div className="bg-[#240842]/90 border border-purple-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8">
        
        {/* 1. Chọn Bài (Topic / Section Selection) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="flex items-center gap-2 text-sm font-bold text-yellow-300 uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-yellow-400" />
              1. Chọn bài học / Chuyên đề Unit 9
            </label>
            <span className="text-xs text-purple-300 font-medium">
              Chuẩn SGK Global Success 10
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {Object.entries(SECTION_NAMES).map(([key, name]) => (
              <button
                key={key}
                type="button"
                onClick={() => setConfig((prev) => ({ ...prev, section: key as Unit9Section }))}
                className={`p-3.5 rounded-2xl text-left text-xs font-semibold transition-all flex items-start justify-between gap-2 border ${
                  config.section === key
                    ? 'bg-gradient-to-r from-purple-800 to-indigo-900 border-yellow-400 text-yellow-200 shadow-md shadow-yellow-400/10 ring-1 ring-yellow-400'
                    : 'bg-purple-950/50 hover:bg-purple-900/40 border-purple-500/30 text-purple-200 hover:text-white'
                }`}
              >
                <span>{name}</span>
                {config.section === key && (
                  <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Chọn Mức Độ Nhận Thức (Difficulty Level) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="flex items-center gap-2 text-sm font-bold text-yellow-300 uppercase tracking-wider">
              <Layers className="w-4 h-4 text-yellow-400" />
              2. Chọn mức độ nhận thức
            </label>
            <span className="text-xs text-yellow-300/80 font-medium">
              3 mức độ chuẩn kiến thức & kỹ năng
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(['nhan_biet', 'thong_hieu', 'van_dung', 'all'] as Difficulty[]).map((level) => {
              const diffInfo = DIFFICULTY_LABELS[level];
              const isSelected = config.difficulty === level;

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, difficulty: level }))}
                  className={`p-4 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-b from-purple-800 to-indigo-950 border-yellow-400 text-yellow-200 shadow-lg shadow-yellow-400/20 ring-2 ring-yellow-400'
                      : 'bg-purple-950/50 hover:bg-purple-900/40 border-purple-500/30 text-purple-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${diffInfo.badgeColor}`}>
                        {level === 'all' ? 'TỔNG HỢP' : level.toUpperCase()}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-yellow-400" />}
                    </div>
                    <div className="text-sm font-bold text-yellow-300 mb-1">
                      {diffInfo.label}
                    </div>
                    <p className="text-[11px] text-purple-300 leading-relaxed">
                      {diffInfo.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Chọn Số Lượng Câu Hỏi (Tối đa 20 câu 1 lần làm) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="flex items-center gap-2 text-sm font-bold text-yellow-300 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-yellow-400" />
              3. Chọn số lượng câu hỏi (Tối đa 20 câu / lần)
            </label>
            <span className="text-xs text-yellow-300 font-semibold bg-yellow-400/10 px-2.5 py-1 rounded-full border border-yellow-400/30">
              Có sẵn trong hệ thống: {availableCount} câu
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[5, 10, 15, 20].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setConfig((prev) => ({ ...prev, questionCount: num }))}
                className={`py-3.5 px-4 rounded-2xl font-black text-center transition-all border ${
                  config.questionCount === num
                    ? 'bg-gradient-to-r from-yellow-400 to-amber-400 text-purple-950 border-yellow-300 shadow-lg shadow-yellow-400/30 scale-105'
                    : 'bg-purple-950/60 hover:bg-purple-900 border-purple-500/30 text-yellow-200'
                }`}
              >
                <div className="text-lg">{num} CÂU</div>
                <div className="text-[10px] font-semibold opacity-80">
                  {num === 20 ? 'Tối đa 1 lần' : `Thời lượng ~${num} phút`}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-4 border-t border-purple-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-purple-300">
            <Clock className="w-4 h-4 text-yellow-400" />
            <span>Âm thanh chúc mừng hoành tráng & tung hoa khi làm đúng, khích lệ khi sai.</span>
          </div>

          <button
            onClick={onStartQuiz}
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 hover:from-yellow-300 hover:to-amber-400 text-purple-950 font-black text-base shadow-xl shadow-yellow-500/30 transition-all hover:scale-105 active:scale-95"
          >
            <Play className="w-5 h-5 fill-purple-950" />
            BẮT ĐẦU LÀM BÀI NGAY
          </button>
        </div>

      </div>
    </div>
  );
};
