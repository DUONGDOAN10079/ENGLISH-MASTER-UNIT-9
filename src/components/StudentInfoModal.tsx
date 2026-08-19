import React, { useState } from 'react';
import { X, Check, User, Sparkles } from 'lucide-react';
import { StudentInfo } from '../types';

interface StudentInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  student: StudentInfo;
  onSave: (info: StudentInfo) => void;
}

export const StudentInfoModal: React.FC<StudentInfoModalProps> = ({
  isOpen,
  onClose,
  student,
  onSave,
}) => {
  const [name, setName] = useState(student.name);
  const [studentClass, setStudentClass] = useState(student.studentClass);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Vui lòng nhập họ và tên học sinh.');
      return;
    }
    onSave({
      name: name.trim(),
      studentClass: studentClass.trim() || '10A1',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#240842] border-2 border-yellow-400/40 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/80 text-white">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-purple-900/50 hover:bg-purple-800 text-yellow-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-yellow-400/10 border border-yellow-400/30 rounded-2xl">
            <User className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
              Thông tin học sinh
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-yellow-300">
              Nhập Tên & Lớp Học
            </h2>
            <p className="text-xs text-purple-200">
              Thông tin được in trên Phiếu Kết Quả Học Tập chính thức
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Student Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-yellow-300 mb-1.5">
              Họ và tên học sinh <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nhập họ và tên học sinh (vd: Nguyễn Văn An)"
              required
              className="w-full px-4 py-3 bg-purple-950/80 border border-purple-500/40 rounded-xl text-yellow-100 placeholder-purple-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 text-sm font-medium"
            />
          </div>

          {/* Student Class */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-yellow-300 mb-1.5">
              Lớp học <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              placeholder="Nhập lớp học (vd: 10A1, 10A2, 10B3...)"
              required
              className="w-full px-4 py-3 bg-purple-950/80 border border-purple-500/40 rounded-xl text-yellow-100 placeholder-purple-400 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 text-sm font-medium"
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-purple-500/40 text-purple-200 hover:text-white hover:bg-purple-900/60 font-semibold text-sm transition-all"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-purple-950 font-bold text-sm shadow-lg shadow-yellow-500/30 transition-all hover:scale-105"
            >
              <Check className="w-4 h-4" />
              Lưu Thông Tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
