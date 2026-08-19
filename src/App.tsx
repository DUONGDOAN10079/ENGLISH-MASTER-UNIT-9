import React, { useState } from 'react';
import { Header } from './components/Header';
import { TeacherPhotoUploadModal } from './components/TeacherPhotoUploadModal';
import { StudentInfoModal } from './components/StudentInfoModal';
import { QuizSetup } from './components/QuizSetup';
import { QuizPlayer } from './components/QuizPlayer';
import { ScoreCard } from './components/ScoreCard';
import { TheorySection } from './components/TheorySection';
import { TeacherGreeting } from './components/TeacherGreeting';
import { HistorySection } from './components/HistorySection';
import { Question, QuizConfig, QuizResult, StudentInfo, TeacherInfo } from './types';
import { UNIT_9_INFO, UNIT_9_QUESTIONS } from './data/unit9Data';

const INITIAL_TEACHER: TeacherInfo = {
  name: 'DƯƠNG ĐOÀN',
  title: 'Cô giáo',
  photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
};

const INITIAL_STUDENT: StudentInfo = {
  name: 'Nguyễn Văn An',
  studentClass: '10A1',
};

export default function App() {
  const [teacher, setTeacher] = useState<TeacherInfo>(() => {
    const saved = localStorage.getItem('english_master_teacher_g10');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_TEACHER;
      }
    }
    return INITIAL_TEACHER;
  });

  const [student, setStudent] = useState<StudentInfo>(() => {
    const saved = localStorage.getItem('english_master_student_g10');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return INITIAL_STUDENT;
      }
    }
    return INITIAL_STUDENT;
  });

  const [history, setHistory] = useState<QuizResult[]>(() => {
    const saved = localStorage.getItem('english_master_history_g10');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return [];
      }
    }
    return [];
  });

  const [isTeacherPhotoModalOpen, setIsTeacherPhotoModalOpen] = useState(false);
  const [isStudentInfoModalOpen, setIsStudentInfoModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'quiz' | 'theory' | 'history' | 'teacher'>('quiz');
  const [quizState, setQuizState] = useState<'setup' | 'playing' | 'result'>('setup');

  const [config, setConfig] = useState<QuizConfig>({
    section: 'all',
    difficulty: 'all',
    questionCount: 15,
    timed: true,
    timePerQuestion: 60,
  });

  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentResult, setCurrentResult] = useState<QuizResult | null>(null);

  // Save teacher to localStorage
  const handleSaveTeacher = (updatedTeacher: TeacherInfo) => {
    setTeacher(updatedTeacher);
    localStorage.setItem('english_master_teacher_g10', JSON.stringify(updatedTeacher));
  };

  // Save student to localStorage
  const handleSaveStudent = (updatedStudent: StudentInfo) => {
    setStudent(updatedStudent);
    localStorage.setItem('english_master_student_g10', JSON.stringify(updatedStudent));
  };

  // Start Quiz generator
  const handleStartQuiz = () => {
    let pool = UNIT_9_QUESTIONS.filter((q) => {
      const matchSection = config.section === 'all' || q.section === config.section;
      const matchDifficulty = config.difficulty === 'all' || q.difficulty === config.difficulty;
      return matchSection && matchDifficulty;
    });

    if (pool.length === 0) {
      pool = UNIT_9_QUESTIONS;
    }

    // Shuffle pool
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(config.questionCount, 20));

    setActiveQuestions(selected);
    setQuizState('playing');
  };

  // Quiz Finish
  const handleFinishQuiz = (result: QuizResult) => {
    setCurrentResult(result);
    setQuizState('result');

    const updatedHistory = [result, ...history];
    setHistory(updatedHistory);
    localStorage.setItem('english_master_history_g10', JSON.stringify(updatedHistory));
  };

  // Retake Quiz
  const handleRetakeQuiz = () => {
    if (activeQuestions.length > 0) {
      setQuizState('playing');
    } else {
      handleStartQuiz();
    }
  };

  // View past result
  const handleViewPastResult = (result: QuizResult) => {
    setCurrentResult(result);
    setActiveTab('quiz');
    setQuizState('result');
  };

  // Clear History
  const handleClearHistory = () => {
    if (window.confirm('Em có chắc chắn muốn xóa toàn bộ lịch sử phiếu điểm không?')) {
      setHistory([]);
      localStorage.removeItem('english_master_history_g10');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#160326] via-[#240842] to-[#0e021a] text-purple-100 font-sans selection:bg-yellow-400 selection:text-purple-950">
      {/* Top Header */}
      <Header
        student={student}
        teacher={teacher}
        onOpenTeacherPhoto={() => setIsTeacherPhotoModalOpen(true)}
        onOpenStudentInfo={() => setIsStudentInfoModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'quiz' && (
          <>
            {quizState === 'setup' && (
              <QuizSetup
                student={student}
                teacher={teacher}
                onOpenTeacherPhoto={() => setIsTeacherPhotoModalOpen(true)}
                onOpenStudentInfo={() => setIsStudentInfoModalOpen(true)}
                onUpdateStudent={handleSaveStudent}
                config={config}
                setConfig={setConfig}
                onStartQuiz={handleStartQuiz}
              />
            )}

            {quizState === 'playing' && (
              <QuizPlayer
                questions={activeQuestions}
                config={config}
                student={student}
                teacher={teacher}
                onFinish={handleFinishQuiz}
                onCancel={() => setQuizState('setup')}
              />
            )}

            {quizState === 'result' && currentResult && (
              <ScoreCard
                result={currentResult}
                onRetake={handleRetakeQuiz}
                onNewQuiz={() => setQuizState('setup')}
              />
            )}
          </>
        )}

        {activeTab === 'theory' && <TheorySection />}

        {activeTab === 'history' && (
          <HistorySection
            history={history}
            onViewResult={handleViewPastResult}
            onClearHistory={handleClearHistory}
            onNewQuiz={() => {
              setActiveTab('quiz');
              setQuizState('setup');
            }}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherGreeting
            teacher={teacher}
            onOpenTeacherPhoto={() => setIsTeacherPhotoModalOpen(true)}
          />
        )}
      </main>

      {/* Teacher Photo Upload Modal */}
      <TeacherPhotoUploadModal
        isOpen={isTeacherPhotoModalOpen}
        onClose={() => setIsTeacherPhotoModalOpen(false)}
        teacher={teacher}
        onSave={handleSaveTeacher}
      />

      {/* Student Name & Class Input Modal */}
      <StudentInfoModal
        isOpen={isStudentInfoModalOpen}
        onClose={() => setIsStudentInfoModalOpen(false)}
        student={student}
        onSave={handleSaveStudent}
      />

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-6 text-center text-xs text-purple-400 print:hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="font-semibold text-yellow-300">
            ENGLISH MASTER GRADE 10 • UNIT 9: PROTECTING THE ENVIRONMENT
          </div>
          <div>
            Biên soạn & Giảng dạy bởi Cô giáo: <strong className="text-yellow-300">{UNIT_9_INFO.teacherName}</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
