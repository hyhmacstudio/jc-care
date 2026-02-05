import React from 'react';
import { X } from 'lucide-react';
import { ProcessStep } from '../../types';

interface ProcessDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  steps: ProcessStep[];
}

const ProcessDetailModal: React.FC<ProcessDetailModalProps> = ({ isOpen, onClose, title, steps }) => {
  if (!isOpen) return null;

  // Ensure we display in reverse chronological order (Latest at top) to match the card view
  // Assuming 'steps' are passed in Chronological order (Start -> End)
  const displaySteps = [...steps].reverse();

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 z-50 transition-opacity backdrop-blur-[2px]"
        onClick={onClose}
      ></div>

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[375px] mx-auto bg-white z-50 rounded-t-[24px] overflow-hidden flex flex-col max-h-[80vh] animate-[slideUp_0.3s_cubic-bezier(0.32,0.72,0,1)] shadow-[0_-10px_60px_rgba(0,0,0,0.15)]">
        
        {/* Header */}
        <div className="relative flex items-center justify-center pt-5 pb-3 shrink-0 bg-white z-10">
           <div className="w-10 h-1 rounded-full bg-gray-200 absolute top-2.5 left-1/2 -translate-x-1/2"></div>
           <h3 className="text-[17px] font-bold text-text-main mt-2">{title}</h3>
           <button 
             onClick={onClose} 
             className="absolute right-4 top-1/2 -translate-y-1/2 mt-2 p-2 bg-gray-50 rounded-full text-gray-400 active:bg-gray-100 transition-colors"
           >
             <X size={18} strokeWidth={2.5} />
           </button>
        </div>
        
        {/* Content */}
        <div className="px-6 py-4 overflow-y-auto overscroll-contain pb-[calc(20px+env(safe-area-inset-bottom))]">
          <div className="relative">
             {/* Vertical Line */}
             <div className="absolute left-[7px] top-2 bottom-4 w-0.5 bg-gray-100"></div>

             {displaySteps.map((step, index) => {
               const isLatest = index === 0;
               // const isFirst = index === displaySteps.length - 1;
               
               return (
                 <div key={index} className="relative pl-8 pb-8 last:pb-0 group">
                    {/* Dot */}
                    <div className={`absolute left-0 top-1.5 w-4 h-4 rounded-full border-[3px] z-10 box-border bg-white transition-colors
                      ${isLatest ? 'border-brand-green' : 'border-gray-200'}
                    `}>
                      {isLatest && <div className="absolute inset-0 m-auto w-1.5 h-1.5 bg-brand-green rounded-full"></div>}
                    </div>

                    <div className="flex flex-col">
                      <div className="flex justify-between items-baseline mb-1">
                        <span className={`text-sm font-bold ${isLatest ? 'text-text-main' : 'text-text-sub'}`}>
                          {step.title}
                        </span>
                        <span className="text-xs text-text-sub font-mono">{step.time}</span>
                      </div>
                      {step.description && (
                        <div className={`text-xs p-2 rounded text-justify leading-relaxed ${isLatest ? 'bg-brand-greenLight/50 text-text-main' : 'bg-gray-50 text-text-sub'}`}>
                          {step.description}
                        </div>
                      )}
                    </div>
                 </div>
               );
             })}
          </div>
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

export default ProcessDetailModal;