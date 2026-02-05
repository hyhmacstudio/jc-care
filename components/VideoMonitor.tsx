import React from 'react';
import { VolumeX } from 'lucide-react';

const VideoMonitor: React.FC = () => {
  return (
    <div className="w-full aspect-video relative rounded-lg overflow-hidden shadow-card mb-3 bg-gradient-to-br from-[#34495e] to-[#000000]">
      {/* Live Content Simulation */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border border-dashed border-white/30 rounded px-4 py-2 text-white/70 text-sm">
          车间监控画面连线中...
        </div>
      </div>

      {/* Live Badge */}
      <div className="absolute top-3 left-3 bg-brand-red/90 text-white text-[10px] px-2 py-1 rounded flex items-center gap-1.5 shadow-sm">
        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse-dot"></div>
        直播中
      </div>

      {/* Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 bg-white h-9 flex items-center justify-between px-3">
        <span className="text-xs text-text-main font-medium">2号车间 - 03号工位</span>
        <VolumeX size={16} className="text-text-sub" />
      </div>
    </div>
  );
};

export default VideoMonitor;
