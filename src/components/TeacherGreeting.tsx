import React from 'react';
import { GraduationCap, Heart, Sparkles, Upload, Camera } from 'lucide-react';
import { TeacherInfo } from '../types';
import { UNIT_9_INFO } from '../data/unit9Data';

interface TeacherGreetingProps {
  teacher: TeacherInfo;
  onOpenTeacherPhoto: () => void;
}

export const TeacherGreeting: React.FC<TeacherGreetingProps> = ({ teacher, onOpenTeacherPhoto }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Teacher Banner Card */}
      <div className="bg-gradient-to-br from-[#2f0c54] via-[#431278] to-[#1c0636] border-2 border-yellow-400/50 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          <div className="relative group cursor-pointer" onClick={onOpenTeacherPhoto}>
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden border-2 border-yellow-400 p-0.5 shadow-xl shadow-yellow-500/30 flex items-center justify-center bg-[#20073B]">
              {teacher.photoUrl ? (
                <img
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  className="w-full h-full object-cover rounded-[20px]"
                />
              ) : (
                <GraduationCap className="w-14 h-14 text-yellow-400" />
              )}
            </div>
            <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-purple-950 font-black text-[10px] px-2 py-0.5 rounded-full border border-purple-900 shadow flex items-center gap-1">
              <Camera className="w-3 h-3" />
              CÔ GIÁO
            </div>
          </div>

          <div className="space-y-2 flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-yellow-400/20 text-yellow-300 border border-yellow-400/40 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              Tác giả & Cố vấn chuyên môn
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400">
              Cô DƯƠNG ĐOÀN
            </h2>
            <p className="text-sm font-semibold text-yellow-200">
              Giáo viên Tiếng Anh cấp THPT • Chuyên đề Ôn tập Unit 9: Protecting the Environment
            </p>
          </div>

          <button
            onClick={onOpenTeacherPhoto}
            className="flex items-center gap-1.5 px-4 py-2 bg-yellow-400/20 hover:bg-yellow-400/30 border border-yellow-400/50 text-yellow-300 text-xs font-bold rounded-xl transition-all"
          >
            <Upload className="w-3.5 h-3.5" />
            Tải ảnh Cô giáo
          </button>
        </div>

        {/* Teacher Letter / Message */}
        <div className="p-6 bg-purple-950/70 border border-purple-500/30 rounded-2xl space-y-4 text-purple-100 text-sm leading-relaxed">
          <div className="flex items-center gap-2 text-yellow-300 font-bold text-base">
            <Heart className="w-5 h-5 text-red-400 fill-red-400" />
            Lời Nhắn Nhủ Gửi Đến Toàn Thể Học Sinh Lớp 10:
          </div>

          <p>
            Chào các em học sinh thân yêu! Ứng dụng <strong className="text-yellow-300 font-bold">"ENGLISH MASTER GRADE 10"</strong> được cô xây dựng với mục tiêu giúp các em làm chủ 100% nội dung kiến thức trong <strong>Unit 9 (Protecting the Environment)</strong> của bộ sách giáo khoa Tiếng Anh 10 Global Success.
          </p>

          <p>
            Trong quá trình ôn tập, các em hãy lưu ý 3 trọng tâm chính:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 bg-purple-900/60 rounded-xl border border-yellow-400/30 space-y-1">
              <span className="text-yellow-300 font-bold text-xs block">1. Câu tường thuật (Reported Speech)</span>
              <p className="text-xs text-purple-200">
                Ghi nhớ quy tắc lùi thì, biến đổi đại từ nhân xưng, tính từ sở hữu và trạng từ chỉ thời gian (tomorrow ➔ the following day, next week ➔ the following week).
              </p>
            </div>

            <div className="p-3.5 bg-purple-900/60 rounded-xl border border-yellow-400/30 space-y-1">
              <span className="text-yellow-300 font-bold text-xs block">2. Từ vựng môi trường</span>
              <p className="text-xs text-purple-200">
                Nắm vững các thuật ngữ sinh thái: biodiversity, ecosystem, habitat, deforestation, global warming, respiratory diseases, endangered animals.
              </p>
            </div>

            <div className="p-3.5 bg-purple-900/60 rounded-xl border border-yellow-400/30 space-y-1">
              <span className="text-yellow-300 font-bold text-xs block">3. Đọc hiểu & Tổ chức bảo tồn</span>
              <p className="text-xs text-purple-200">
                Nắm chắc số liệu về WWF (thành lập 1961), Save the Elephants (Iain Douglas-Hamilton 1993) và sự kiện Giờ Trái Đất (Earth Hour - 2007 Sydney).
              </p>
            </div>
          </div>

          <div className="pt-2 text-xs text-yellow-300/90 font-medium">
            💡 <em>"Mỗi câu hỏi các em làm đúng đều có âm thanh chúc mừng hoành tráng và pháo hoa rực rỡ. Khi chưa chính xác, hãy lắng nghe âm thanh nhẹ nhàng để rút kinh nghiệm. Cô chúc các em đạt điểm 10 tuyệt đối!"</em>
          </div>
        </div>
      </div>
    </div>
  );
};
