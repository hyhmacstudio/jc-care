import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose }) => {
  // Default all options selected
  const [selected, setSelected] = useState<string[]>(['maintenance', 'repair', 'mobility']);
  
  if (!isOpen) return null;

  const options = [
    { id: 'maintenance', label: '保养档案' },
    { id: 'repair', label: '维修档案' },
    { id: 'mobility', label: '出行档案' },
  ];

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter(i => i !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 z-50 transition-opacity"
        onClick={onClose}
      ></div>

      <div className="fixed bottom-0 left-0 right-0 max-w-[375px] mx-auto bg-white z-50 rounded-t-[20px] overflow-hidden pb-[env(safe-area-inset-bottom)] animate-[slideUp_0.3s_ease-out]">
         <div className="p-5">
           <h3 className="text-lg font-bold text-text-main mb-6 text-center">保存养护档案</h3>
           
           <div className="flex flex-col gap-4 mb-8">
             {options.map(opt => {
               const isActive = selected.includes(opt.id);
               return (
                 <div 
                  key={opt.id} 
                  className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0"
                  onClick={() => toggle(opt.id)}
                 >
                   <span className="text-text-main font-medium">{opt.label}</span>
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors border ${
                     isActive ? 'bg-brand-blue border-brand-blue' : 'bg-transparent border-gray-300'
                   }`}>
                     {isActive && <Check size={14} className="text-white" strokeWidth={3} />}
                   </div>
                 </div>
               )
             })}
           </div>

           <div className="flex gap-3 pb-6">
             <button onClick={onClose} className="flex-1 h-12 rounded-full bg-gray-100 text-text-main font-bold">取消</button>
             <button onClick={onClose} className="flex-1 h-12 rounded-full bg-brand-blue text-white font-bold shadow-lg shadow-brand-blue/30">保存档案</button>
           </div>
         </div>
      </div>
    </>
  );
};

export default ShareModal;