import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Vehicle } from '../types';
import { CarIconSVG } from './Icons';

interface CarInfoCardProps {
  vehicle: Vehicle;
  onSwitch: () => void;
  vehicleCount: number;
}

const CarInfoCard: React.FC<CarInfoCardProps> = ({ vehicle, onSwitch, vehicleCount }) => {
  return (
    <div className="bg-white rounded-xl p-4 shadow-card mb-3">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm font-bold text-text-main">当前车辆</span>
        <button onClick={onSwitch} className="flex items-center text-xs text-text-sub">
          {vehicleCount} <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex gap-4">
        {/* Car Image Placeholder */}
        <div className="w-[100px] h-[70px] bg-[#F2F4F7] rounded-lg flex items-center justify-center p-2 relative overflow-hidden">
          <CarIconSVG color={vehicle.svgColor} />
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center gap-1">
          <div className="text-[18px] font-bold text-text-main tracking-wide">
            {vehicle.plate}
          </div>
          <div className="text-xs text-text-sub">
            {vehicle.model}
          </div>
          <div className="text-xs text-text-sub font-mono">
            VIN: ******{vehicle.vinLast6}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarInfoCard;