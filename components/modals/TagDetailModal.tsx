import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface TagDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  tags: string[];
}

const TAG_DESCRIPTIONS: Record<string, string> = {
  '权益免单': '作为精诚服务的尊贵车主，本次出行服务享受全额免单权益。费用包含行程起步价、里程费、时长费及夜间服务费，让您用车全程无忧，尽享尊贵体验。',
  '原厂水性漆': '采用比亚迪原厂认证的环保水性油漆，VOC排放低，对环境友好。色差控制在极低范围，漆面光泽度高，色彩饱满，有效保护车身，且耐久性强，历久弥新。',
  '精诚钣喷': '由经过精诚认证的专业钣金喷漆技师亲自施工，严格遵循18道标准工艺流程。利用专业调色设备精准调色，确保漆面平整度与光泽度，修复细节完美，品质更有保障。',
  '质保三年': '本次维修喷漆项目享受三年原厂质保服务。在质保期内，若出现非人为因素导致的质量问题（如漆面起泡、剥落、严重变色等），我们将为您免费修复，售后全程无忧。',
  '精诚认证': '该服务由官方严格认证的精诚服务团队提供。团队成员经过系统化培训与考核，技术精湛，设备先进，执行统一的高标准服务流程，确保每一次服务都达到官方标准。',
  '3连保养': '连续3次按时回店保养，是对爱车最好的呵护。这不仅展现了您良好的用车习惯，更能让爱车核心部件时刻保持最佳状态，有助于提升车辆保值率，并解锁更多会员专属权益。',
  '保险中': '车辆当前处于保险有效期内，出行更安心。万一出险，可享一站式理赔服务及原厂配件维修，省去繁琐流程，由专业团队为您处理一切后顾之忧。'
};

const getDefaultDescription = (tag: string) => `精诚服务为您提供的${tag}专属权益，旨在为您提供更优质、更便捷的用车体验，全程保障您的出行安全与舒适。`;

const TagDetailModal: React.FC<TagDetailModalProps> = ({ isOpen, onClose, tags }) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity backdrop-blur-[2px]"
        onClick={onClose}
      ></div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[375px] mx-auto bg-white z-50 rounded-t-[24px] overflow-hidden flex flex-col max-h-[85vh] animate-[slideUp_0.4s_cubic-bezier(0.32,0.72,0,1)] shadow-[0_-10px_60px_rgba(0,0,0,0.15)]">
        
        {/* Header */}
        <div className="relative flex items-center justify-center pt-5 pb-3 shrink-0 bg-white">
           <div className="w-10 h-1 rounded-full bg-gray-200 absolute top-2.5 left-1/2 -translate-x-1/2"></div>
           <h3 className="text-[17px] font-bold text-text-main mt-2">权益详情</h3>
           <button 
             onClick={onClose} 
             className="absolute right-4 top-1/2 -translate-y-1/2 mt-2 p-2 bg-gray-50 rounded-full text-gray-400 active:bg-gray-100 transition-colors"
           >
             <X size={18} strokeWidth={2.5} />
           </button>
        </div>
        
        {/* Scrollable Content */}
        <div className="px-5 pb-[calc(20px+env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain">
           {tags.map((tag, index) => (
             <div key={index} className="py-5 border-b border-gray-50 last:border-0 flex gap-4 group">
               {/* Icon */}
               <div className="mt-1 shrink-0">
                  <div className="relative">
                    <ShieldCheck size={24} className="text-brand-gold fill-brand-goldLight" strokeWidth={1.5} />
                    <div className="absolute inset-0 bg-brand-gold/10 rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
               </div>
               
               {/* Text Info */}
               <div className="flex-1">
                 <div className="text-[16px] font-bold text-text-main mb-2 leading-tight">{tag}</div>
                 <div className="text-[13px] text-text-sub leading-6 text-justify tracking-normal opacity-90">
                   {TAG_DESCRIPTIONS[tag] || getDefaultDescription(tag)}
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </>
  );
};

export default TagDetailModal;