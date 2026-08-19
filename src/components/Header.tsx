import React from 'react';
import { Sparkles, User, BookOpen, Award, Info, BookCheck, GraduationCap, Camera } from 'lucide-react';
import { StudentInfo, TeacherInfo } from '../types';
import { UNIT_9_INFO } from '../data/unit9Data';

interface HeaderProps {
  student: StudentInfo;
  teacher: TeacherInfo;
  onOpenTeacherPhoto: () => void;
  onOpenStudentInfo: () => void;
  activeTab: 'quiz' | 'theory' | 'history' | 'teacher';
  setActiveTab: (tab: 'quiz' | 'theory' | 'history' | 'teacher') => void;
}

export const Header: React.FC<HeaderProps> = ({
  student,
  teacher,
  onOpenTeacherPhoto,
  onOpenStudentInfo,
  activeTab,
  setActiveTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#1e0836]/95 backdrop-blur-md border-b border-purple-500/30 shadow-xl shadow-purple-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & App Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('quiz')}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-yellow-400 via-amber-300 to-yellow-500 p-0.5 shadow-lg shadow-yellow-500/30 flex items-center justify-center">
              <div className="w-full h-full bg-[#20073B] rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-yellow-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 tracking-wider">
                  GRADE 10
                </span>
                <span className="text-xs font-medium text-purple-200">
                  Global Success
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 tracking-tight">
                ENGLISH MASTER
              </h1>
              <p className="text-xs text-yellow-200/90 font-medium">
                UNIT 9: PROTECTING THE ENVIRONMENT • GV: <strong className="text-yellow-300 font-bold">{UNIT_9_INFO.teacherFullTitle}</strong>
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 bg-purple-950/60 p-1.5 rounded-xl border border-purple-500/20">
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'quiz'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 shadow-md shadow-yellow-500/20'
                  : 'text-purple-200 hover:text-yellow-300 hover:bg-purple-900/40'
              }`}
            >
              <BookCheck className="w-4 h-4" />
              Luyện thi trắc nghiệm
            </button>
            <button
              onClick={() => setActiveTab('theory')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'theory'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 shadow-md shadow-yellow-500/20'
                  : 'text-purple-200 hover:text-yellow-300 hover:bg-purple-900/40'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Lý thuyết Unit 9
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'history'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 shadow-md shadow-yellow-500/20'
                  : 'text-purple-200 hover:text-yellow-300 hover:bg-purple-900/40'
              }`}
            >
              <Award className="w-4 h-4" />
              Phiếu kết quả
            </button>
            <button
              onClick={() => setActiveTab('teacher')}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'teacher'
                  ? 'bg-gradient-to-r from-yellow-400 to-amber-500 text-purple-950 shadow-md shadow-yellow-500/20'
                  : 'text-purple-200 hover:text-yellow-300 hover:bg-purple-900/40'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Cô Dương Đoàn
            </button>
          </nav>

          {/* Teacher Photo & Student Info Bar */}
          <div className="flex items-center gap-3">
            {/* Teacher Avatar with Upload Button */}
            <button
              onClick={onOpenTeacherPhoto}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-900/90 to-purple-800/90 hover:from-purple-800 hover:to-purple-700 p-1.5 pr-3 rounded-2xl border border-yellow-400/40 hover:border-yellow-400 transition-all shadow-md group"
              title="Bấm để tải ảnh hoặc đổi ảnh Cô giáo Dương Đoàn"
            >
              <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-purple-950 border border-yellow-400/70 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {teacher.photoUrl ? (
                  <img
                    src={teacher.photoUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GraduationCap className="w-5 h-5 text-yellow-400" />
                )}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 flex items-center justify-center transition-colors">
                  <Camera className="w-3.5 h-3.5 text-yellow-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
              <div className="text-left hidden sm:block">
                <div className="text-[10px] text-yellow-300/80 font-bold uppercase tracking-wider">
                  Giáo viên
                </div>
                <div className="text-xs font-bold text-yellow-300 group-hover:text-yellow-200 transition-colors">
                  Cô Dương Đoàn
                </div>
              </div>
            </button>

            {/* Student Info Quick Edit */}
            <button
              onClick={onOpenStudentInfo}
              className="flex items-center gap-2 bg-purple-950/70 hover:bg-purple-900/80 p-2 px-3 rounded-2xl border border-purple-500/30 hover:border-yellow-400/50 transition-all"
              title="Đổi tên và lớp học sinh"
            >
              <User className="w-4 h-4 text-purple-300" />
              <div className="text-left">
                <div className="text-xs font-bold text-purple-100 truncate max-w-[90px]">
                  {student.name || 'Học sinh'}
                </div>
                <div className="text-[10px] text-yellow-300 font-semibold">
                  {student.studentClass || '10A1'}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-purple-500/20 text-xs">
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              activeTab === 'quiz' ? 'text-yellow-300 font-bold bg-purple-900/80' : 'text-purple-300'
            }`}
          >
            Luyện thi
          </button>
          <button
            onClick={() => setActiveTab('theory')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              activeTab === 'theory' ? 'text-yellow-300 font-bold bg-purple-900/80' : 'text-purple-300'
            }`}
          >
            Lý thuyết
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              activeTab === 'history' ? 'text-yellow-300 font-bold bg-purple-900/80' : 'text-purple-300'
            }`}
          >
            Phiếu điểm
          </button>
          <button
            onClick={() => setActiveTab('teacher')}
            className={`px-2.5 py-1 rounded-md font-medium ${
              activeTab === 'teacher' ? 'text-yellow-300 font-bold bg-purple-900/80' : 'text-purple-300'
            }`}
          >
            Cô Dương Đoàn
          </button>
        </div>
      </div>
    </header>
  );
};
