import React, { useState, useRef } from 'react';
import { Upload, X, Check, Camera, Sparkles, GraduationCap } from 'lucide-react';
import { TeacherInfo } from '../types';

interface TeacherPhotoUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  teacher: TeacherInfo;
  onSave: (teacher: TeacherInfo) => void;
}

const PRESET_TEACHER_PHOTOS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1580894732484-9c0d1e57c6b9?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544717305-2782549b5136?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80'
];

export const TeacherPhotoUploadModal: React.FC<TeacherPhotoUploadModalProps> = ({
  isOpen,
  onClose,
  teacher,
  onSave,
}) => {
  const [photoUrl, setPhotoUrl] = useState(teacher.photoUrl);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Vui lòng chọn file hình ảnh (PNG, JPG, JPEG, WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setPhotoUrl(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...teacher,
      photoUrl,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#240842] border-2 border-yellow-400/50 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/80 text-white">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-purple-900/50 hover:bg-purple-800 text-yellow-300 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-yellow-400/10 border border-yellow-400/30 rounded-2xl">
            <GraduationCap className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
              Hồ sơ Giáo viên
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-yellow-300">
              Tải Ảnh Cô Giáo DƯƠNG ĐOÀN
            </h2>
            <p className="text-xs text-purple-200">
              Cập nhật ảnh đại diện của Cô giáo trên thanh tiêu đề và phiếu kết quả học tập
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Photo Upload Zone */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-yellow-300 mb-2">
              Ảnh đại diện Cô giáo (Tải ảnh từ máy hoặc chọn mẫu)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-5 flex flex-col sm:flex-row items-center gap-4 cursor-pointer transition-all ${
                dragOver
                  ? 'border-yellow-400 bg-yellow-400/10'
                  : 'border-purple-500/40 hover:border-yellow-400/70 bg-purple-950/50'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
                accept="image/*"
                className="hidden"
              />

              {/* Preview */}
              <div className="relative w-24 h-24 rounded-2xl bg-purple-900 border-2 border-yellow-400 overflow-hidden shrink-0 flex items-center justify-center shadow-lg shadow-yellow-400/20">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Cô giáo Dương Đoàn"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <GraduationCap className="w-12 h-12 text-yellow-400" />
                )}
                <div className="absolute inset-0 bg-black/25 hover:bg-black/10 flex items-center justify-center text-white text-[10px] font-bold">
                  <Camera className="w-5 h-5 text-yellow-300 drop-shadow" />
                </div>
              </div>

              {/* Upload instructions */}
              <div className="text-center sm:text-left flex-1">
                <div className="flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-yellow-300">
                  <Upload className="w-4 h-4" />
                  <span>Kéo & thả hoặc bấm để tải ảnh cô giáo lên</span>
                </div>
                <p className="text-xs text-purple-300 mt-1">
                  Hỗ trợ định dạng PNG, JPG, JPEG, WEBP (Dưới 5MB)
                </p>
                {photoUrl && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPhotoUrl('');
                    }}
                    className="text-xs text-red-400 hover:text-red-300 underline mt-1.5 block"
                  >
                    Đặt lại ảnh mặc định
                  </button>
                )}
              </div>
            </div>

            {/* Quick Preset Photos */}
            <div className="mt-4">
              <span className="text-[11px] text-purple-300 block mb-2 font-medium">
                Hoặc chọn ảnh chân dung mẫu của Cô giáo:
              </span>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {PRESET_TEACHER_PHOTOS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPhotoUrl(url)}
                    className={`w-11 h-11 rounded-2xl overflow-hidden shrink-0 border-2 transition-all ${
                      photoUrl === url
                        ? 'border-yellow-400 scale-110 shadow-lg shadow-yellow-400/30'
                        : 'border-purple-600/40 hover:border-yellow-400/60 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt={`Teacher Preset ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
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
              Lưu Ảnh Cô Giáo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
