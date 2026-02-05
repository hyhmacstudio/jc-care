import React from 'react';
import { Vehicle } from '../../types';
import { VEHICLES } from '../../constants';
import { CarIconSVG } from '../Icons';
import { Check } from 'lucide-react';

interface SwitchCarModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCarId: string;
  onSelect: (vehicle: Vehicle) => void;
}

const SwitchCarModal: React.FC<SwitchCarModalProps> = ({ isOpen, onClose, currentCarId, onSelect }) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 z-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[375px] mx-auto bg-white z-50 rounded-t-[20px] overflow-hidden pb-10 animate-[slideUp_0.3s_ease-out]">
        <div className="p-4 border-b border-gray-50 flex justify-center relative">
          <span className="font-bold text-text-main">切换车辆</span>
        </div>
        
        <div className="p-4 flex flex-col gap-3">
          {VEHICLES.map((vehicle) => {
            const isSelected = vehicle.id === currentCarId;
            return (
              <div 
                key={vehicle.id}
                onClick={() => onSelect(vehicle)}
                className={`p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  isSelected 
                    ? 'bg-brand-greenLight border-brand-green' 
                    : 'bg-white border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-12 bg-gray-100 rounded flex items-center justify-center p-1">
                     <CarIconSVG color={vehicle.svgColor} />
                  </div>
                  <div>
                    <div className="font-bold text-text-main">{vehicle.plate}</div>
                    <div className="text-xs text-text-sub">{vehicle.model}</div>
                  </div>
                </div>
                
                {isSelected && (
                  <div className="w-6 h-6 bg-brand-green rounded-full flex items-center justify-center text-white">
                    <Check size={14} strokeWidth={3} />
                  </div>
                )}
              </div>
            );
          })}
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

export default SwitchCarModal;
