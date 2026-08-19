import React, { useState } from 'react';
import { 
  BookOpen, 
  Volume2, 
  Sparkles, 
  Search, 
  Globe, 
  Flame, 
  TreePine, 
  Wind, 
  ShieldAlert,
  GraduationCap
} from 'lucide-react';
import { UNIT_9_INFO, UNIT_9_VOCABULARY, UNIT_9_GRAMMAR_RULES } from '../data/unit9Data';
import { speakWord } from '../utils/audio';

export const TheorySection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubTab, setSelectedSubTab] = useState<'vocab' | 'grammar' | 'reading' | 'culture'>('vocab');

  const filteredVocab = UNIT_9_VOCABULARY.filter(
    (v) =>
      v.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.vietnamese.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.englishDef.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn pb-16">
      {/* Header card */}
      <div className="bg-gradient-to-r from-[#2a0b4d] via-[#3a106b] to-[#1e0738] border border-yellow-400/40 rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2.5 bg-yellow-400/20 border border-yellow-400/40 rounded-2xl">
            <BookOpen className="w-6 h-6 text-yellow-400" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-yellow-300">
              Kiến thức chuẩn SGK Global Success 10
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-200">
              Tổng Hợp Lý Thuyết Trọng Tâm Unit 9
            </h2>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-purple-200 mt-2 leading-relaxed">
          Toàn bộ từ vựng, ngữ pháp câu tường thuật (Reported Speech) và chủ đề môi trường của Unit 9 biên soạn độc quyền bởi Cô giáo <strong className="text-yellow-300 font-bold">{UNIT_9_INFO.teacherName}</strong>.
        </p>

        {/* Sub Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mt-6">
          <button
            onClick={() => setSelectedSubTab('vocab')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'vocab'
                ? 'bg-yellow-400 text-purple-950 shadow-md shadow-yellow-400/20'
                : 'bg-purple-950/60 text-purple-200 hover:text-white border border-purple-500/30'
            }`}
          >
            1. Từ Vựng & Phát Âm (Vocabulary)
          </button>
          <button
            onClick={() => setSelectedSubTab('grammar')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'grammar'
                ? 'bg-yellow-400 text-purple-950 shadow-md shadow-yellow-400/20'
                : 'bg-purple-950/60 text-purple-200 hover:text-white border border-purple-500/30'
            }`}
          >
            2. Ngữ Pháp: Câu Gián Tiếp (Reported Speech)
          </button>
          <button
            onClick={() => setSelectedSubTab('reading')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'reading'
                ? 'bg-yellow-400 text-purple-950 shadow-md shadow-yellow-400/20'
                : 'bg-purple-950/60 text-purple-200 hover:text-white border border-purple-500/30'
            }`}
          >
            3. Đọc Hiểu Môi Trường & Tổ Chức WWF
          </button>
          <button
            onClick={() => setSelectedSubTab('culture')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedSubTab === 'culture'
                ? 'bg-yellow-400 text-purple-950 shadow-md shadow-yellow-400/20'
                : 'bg-purple-950/60 text-purple-200 hover:text-white border border-purple-500/30'
            }`}
          >
            4. Giờ Trái Đất (Earth Hour) & Lời Xin Lỗi
          </button>
        </div>
      </div>

      {/* 1. VOCABULARY TAB */}
      {selectedSubTab === 'vocab' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-purple-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm từ vựng, phiên âm hoặc nghĩa tiếng Việt..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-purple-950/80 border border-purple-500/40 rounded-2xl text-yellow-200 placeholder-purple-400 focus:outline-none focus:border-yellow-400 text-sm font-medium"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVocab.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#240842] border border-purple-500/30 rounded-2xl p-5 shadow-lg hover:border-yellow-400/60 transition-all space-y-2 group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold text-yellow-300 group-hover:text-yellow-200">
                        {item.word}
                      </h3>
                      <span className="text-[11px] font-semibold text-purple-300 italic">
                        ({item.partOfSpeech})
                      </span>
                    </div>
                    <span className="text-xs font-mono text-amber-300">
                      {item.ipa}
                    </span>
                  </div>

                  <button
                    onClick={() => speakWord(item.word)}
                    className="p-2 bg-yellow-400/10 hover:bg-yellow-400/20 border border-yellow-400/30 rounded-xl text-yellow-300 transition-all"
                    title="Nghe phát âm từ vựng"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-xs font-bold text-emerald-300">
                  ➔ {item.vietnamese}
                </div>

                <p className="text-xs text-purple-200 leading-relaxed">
                  <strong className="text-purple-400">Định nghĩa SGK:</strong> {item.englishDef}
                </p>

                <div className="pt-2 border-t border-purple-500/20 text-[11px] text-purple-300 italic">
                  "{item.exampleSentence}"
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. GRAMMAR TAB: REPORTED SPEECH */}
      {selectedSubTab === 'grammar' && (
        <div className="bg-[#240842] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-purple-100">
          <div className="flex items-center gap-3">
            <GraduationCap className="w-6 h-6 text-yellow-400" />
            <h3 className="text-xl font-bold text-yellow-300">
              Quy Tắc Câu Tường Thuật (Reported Speech) - Unit 9
            </h3>
          </div>

          {/* Quy tắc chung */}
          <div className="p-4 rounded-2xl bg-purple-950/80 border border-yellow-400/30 space-y-2">
            <span className="text-xs font-black text-yellow-300 uppercase tracking-wider">
              1. Câu khẳng định / phủ định (Statements)
            </span>
            <p className="text-xs text-purple-200">
              Công thức: <code className="bg-purple-900 px-2 py-0.5 rounded text-yellow-300 font-bold">S + said (that) / told + O (that) + S + V (lùi thì)</code>
            </p>
            <p className="text-xs text-emerald-300">
              Ví dụ: "I will fly to Ho Chi Minh City tomorrow," Nam said. ➔ Nam said that he would fly to Ho Chi Minh City the following day.
            </p>
          </div>

          {/* Bảng lùi thì */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider block">
              2. Bảng lùi thì (Tense Shifts)
            </span>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border border-purple-500/30 rounded-xl overflow-hidden">
                <thead className="bg-purple-900 text-yellow-300 font-bold uppercase">
                  <tr>
                    <th className="p-3">Câu trực tiếp (Direct Speech)</th>
                    <th className="p-3">Câu gián tiếp (Reported Speech)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-500/20 bg-purple-950/50">
                  {UNIT_9_GRAMMAR_RULES.tenseShifts.map((row, idx) => (
                    <tr key={idx} className="hover:bg-purple-900/30">
                      <td className="p-3 font-semibold text-purple-200">{row.direct}</td>
                      <td className="p-3 font-bold text-yellow-300">{row.reported}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bảng chuyển đổi trạng từ thời gian */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider block">
              3. Chuyển đổi trạng từ chỉ thời gian & nơi chốn
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {UNIT_9_GRAMMAR_RULES.timeAdverbShifts.map((t, idx) => (
                <div key={idx} className="p-2.5 bg-purple-950 rounded-xl border border-purple-500/20 flex items-center justify-between text-xs">
                  <span className="text-purple-300 font-semibold">{t.direct}</span>
                  <span className="text-yellow-400 font-bold">➔ {t.reported}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Câu hỏi gián tiếp */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-yellow-300 uppercase tracking-wider block">
              4. Câu hỏi gián tiếp (Questions)
            </span>
            <div className="p-4 bg-purple-950 rounded-2xl border border-purple-500/30 space-y-2 text-xs">
              <strong className="text-yellow-300 block">• Câu hỏi Wh-questions:</strong>
              <p className="text-purple-200">
                <code className="text-yellow-400 font-bold">S + asked + (O) + Wh-word + S + V (lùi thì)</code> (Lưu ý: Không dùng trợ động từ do/does/did, không đảo ngữ).
              </p>
              <p className="text-emerald-300">
                Ví dụ: "Where do you live?" ➔ He asked me where I lived.
              </p>
            </div>

            <div className="p-4 bg-purple-950 rounded-2xl border border-purple-500/30 space-y-2 text-xs">
              <strong className="text-yellow-300 block">• Câu hỏi Yes / No:</strong>
              <p className="text-purple-200">
                <code className="text-yellow-400 font-bold">S + asked + (O) + if / whether + S + V (lùi thì)</code>
              </p>
              <p className="text-emerald-300">
                Ví dụ: "Do you like the book?" ➔ He asked me if I liked the book.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 3. READING & WILDLIFE ORGS */}
      {selectedSubTab === 'reading' && (
        <div className="space-y-4">
          <div className="bg-[#240842] border border-purple-500/30 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-yellow-300 font-bold text-lg">
              <Globe className="w-5 h-5 text-yellow-400" />
              4 Vấn Đề Môi Trường Trọng Tâm Unit 9 (SGK Trang 103)
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-950/70 border border-purple-500/30 rounded-2xl space-y-1.5">
                <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                  <Flame className="w-4 h-4" />
                  A. Global Warming
                </div>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Sự gia tăng nhiệt độ khí quyển trái đất, dẫn đến tan băng ở hai cực (polar ice melting), nước biển dâng (rising sea levels) và các hiện tượng thời tiết cực đoan như lũ lụt, sóng nhiệt (heatwaves).
                </p>
              </div>

              <div className="p-4 bg-purple-950/70 border border-purple-500/30 rounded-2xl space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <TreePine className="w-4 h-4" />
                  B. Deforestation
                </div>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Nạn chặt phá rừng tự nhiên làm phá hủy môi trường sống (habitats), đe dọa sinh vật hoang dã (wildlife in danger), xói mòn đất đai và thúc đẩy biến đổi khí hậu.
                </p>
              </div>

              <div className="p-4 bg-purple-950/70 border border-purple-500/30 rounded-2xl space-y-1.5">
                <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                  <Wind className="w-4 h-4" />
                  C. Air Pollution
                </div>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Khí thải độc hại từ xe cộ và nhà máy kết hợp với hơi nước tạo thành mưa/tuyết axit, gây biến đổi khí hậu, bệnh hô hấp (respiratory diseases) và ung thư phổi.
                </p>
              </div>

              <div className="p-4 bg-purple-950/70 border border-purple-500/30 rounded-2xl space-y-1.5">
                <div className="flex items-center gap-2 text-red-400 font-bold text-sm">
                  <ShieldAlert className="w-4 h-4" />
                  D. Endangered Species
                </div>
                <p className="text-xs text-purple-200 leading-relaxed">
                  Động vật nguy cấp bị suy giảm số lượng nghiêm trọng do ô nhiễm, săn bắt trái phép (illegal hunting) và đánh bắt quá mức làm mất cân bằng hệ sinh thái.
                </p>
              </div>
            </div>
          </div>

          {/* Organisations Table */}
          <div className="bg-[#240842] border border-purple-500/30 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-yellow-300">
              Các Tổ Chức Bảo Vệ Động Vật Hoang Dã trong Unit 9 (SGK Trang 106-107)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-purple-950 rounded-2xl border border-yellow-400/40 space-y-2">
                <span className="font-bold text-yellow-300 text-sm block">WWF (World Wide Fund for Nature)</span>
                <p className="text-purple-200"><strong>Năm thành lập:</strong> 1961 (ban đầu là World Wildlife Fund).</p>
                <p className="text-purple-200"><strong>Mục tiêu:</strong> Ngăn chặn sự tàn phá thiên nhiên, xây dựng tương lai con người tôn trọng tự nhiên.</p>
                <p className="text-purple-200"><strong>Động vật trọng tâm:</strong> Voi Ấn Độ, Khỉ đột (gorilla), Rùa khổng lồ (giant tortoise), Gấu trúc (giant panda).</p>
                <p className="text-purple-200"><strong>Quy mô:</strong> 5 triệu người ủng hộ tại &gt;100 quốc gia, ~1.300 dự án.</p>
              </div>

              <div className="p-4 bg-purple-950 rounded-2xl border border-yellow-400/40 space-y-2">
                <span className="font-bold text-yellow-300 text-sm block">STE (Save the Elephants)</span>
                <p className="text-purple-200"><strong>Năm thành lập:</strong> 1993 bởi Iain Douglas-Hamilton (tổ chức phi lợi nhuận).</p>
                <p className="text-purple-200"><strong>Mục tiêu:</strong> Đảm bảo loài voi không bị tuyệt chủng, bảo vệ môi trường sống của voi.</p>
                <p className="text-purple-200"><strong>3 Trụ cột hoạt động:</strong> Bảo vệ (ngăn săn trộm ở Phi & Á), Nghiên cứu hành vi voi, Nâng cao nhận thức qua phim ảnh/truyền thông.</p>
                <p className="text-purple-200"><strong>Quy mô:</strong> 335 dự án tại 40 quốc gia.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. CLIL & APOLOGIES */}
      {selectedSubTab === 'culture' && (
        <div className="bg-[#240842] border border-purple-500/30 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl text-xs sm:text-sm text-purple-200">
          <div className="p-4 bg-purple-950 rounded-2xl border border-yellow-400/40 space-y-2">
            <h3 className="text-base font-bold text-yellow-300">
              Giờ Trái Đất (Earth Hour) - CLIL Trang 108
            </h3>
            <ul className="space-y-1.5 list-disc list-inside text-xs">
              <li><strong>Tổ chức chủ trì:</strong> Quỹ Quốc tế Bảo vệ Thiên nhiên (WWF).</li>
              <li><strong>Thời gian tổ chức:</strong> 8:30 tối – 9:30 tối vào ngày thứ Bảy cuối cùng của tháng 3 hàng năm.</li>
              <li><strong>Khởi nguồn:</strong> Năm 2007 tại thành phố Sydney, nước Úc (sự kiện tắt đèn).</li>
              <li><strong>Quy mô toàn cầu:</strong> Hơn 7.000 thành phố và thị trấn trên 187 quốc gia và vùng lãnh thổ.</li>
              <li><strong>Việt Nam tham gia:</strong> Từ năm 2009 với nhiều hoạt động tắt đèn và nâng cao ý thức bảo vệ môi trường.</li>
            </ul>
          </div>

          <div className="p-4 bg-purple-950 rounded-2xl border border-purple-500/30 space-y-2">
            <h3 className="text-base font-bold text-yellow-300">
              Mẫu Câu Xin Lỗi & Đáp Lại Lời Xin Lỗi (Everyday English - Trang 107)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <strong className="text-yellow-400 block mb-1">Đưa ra lời xin lỗi (Making apologies):</strong>
                <p>• I'd like to apologise for (submitting my assignment late)...</p>
                <p>• I'm sorry to keep you waiting for so long.</p>
                <p>• I hope you'll excuse me for...</p>
                <p>• Please accept my apology for...</p>
              </div>
              <div>
                <strong className="text-emerald-400 block mb-1">Đáp lại lời xin lỗi (Responding):</strong>
                <p>• Never mind.</p>
                <p>• That's all right.</p>
                <p>• Don't mention it.</p>
                <p>• Don't worry about it.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
