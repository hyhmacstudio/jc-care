import React from 'react';
import { ChevronLeft, MoreHorizontal, Wifi, Signal, BatteryMedium } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <div className="sticky top-0 z-40 bg-white">
      {/* Status Bar */}
      <div className="h-[44px] flex items-center justify-between px-4 text-xs font-medium text-black">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <Signal size={14} className="fill-current" />
          <Wifi size={14} />
          <BatteryMedium size={16} className="rotate-0" />
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="h-[44px] flex items-center justify-between px-4 pb-2">
        <button className="p-1 -ml-2">
          <ChevronLeft size={24} color="#1F2329" />
        </button>
        <h1 className="text-[18px] font-bold text-text-main">精诚养护档案</h1>
        <button className="p-1 -mr-2" onClick={onMenuClick}>
          <MoreHorizontal size={24} color="#1F2329" />
        </button>
      </div>
    </div>
  );
};

export default Header;