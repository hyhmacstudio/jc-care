import React, { useState } from 'react';
import { TimelineEvent } from '../types';
import { TIMELINE_EVENTS } from '../constants';
import { ChevronRight, Check } from 'lucide-react';
import TagDetailModal from './modals/TagDetailModal';
import ProcessDetailModal from './modals/ProcessDetailModal';

const TABS = [
  { id: 'all', label: '全部' },
  { id: 'maintenance', label: '保养服务' },
  { id: 'repair', label: '维修服务' },
  { id: 'mobility', label: '出行服务' },
];

const Timeline: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isTagModalOpen, setTagModalOpen] = useState(false);
  
  // State for Process Modal
  const [selectedProcess, setSelectedProcess] = useState<{title: string, steps: any[]} | null>(null);

  const filteredEvents = activeTab === 'all' 
    ? TIMELINE_EVENTS 
    : TIMELINE_EVENTS.filter(e => e.type === activeTab);

  const handleTagsClick = (tags: string[]) => {
    if (tags.length === 0) return;
    setSelectedTags(tags);
    setTagModalOpen(true);
  };
  
  const handleProcessClick = (event: TimelineEvent) => {
    if (event.processSteps && event.processSteps.length > 0) {
      setSelectedProcess({
        title: event.title,
        steps: event.processSteps
      });
    }
  };

  const getTypeStyles = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'mobility': return { dot: 'border-brand-blue', tagBg: 'bg-brand-blue', text: 'text-white', label: '出行服务', themeColor: 'bg-brand-blue' };
      case 'repair': return { dot: 'border-brand-purple', tagBg: 'bg-brand-purple', text: 'text-white', label: '维修服务', themeColor: 'bg-brand-purple' };
      case 'maintenance': return { dot: 'border-gray-300', tagBg: 'bg-brand-green', text: 'text-white', label: '保养服务', themeColor: 'bg-brand-green' };
      default: return { dot: 'border-gray-300', tagBg: 'bg-gray-500', text: 'text-white', label: '服务', themeColor: 'bg-gray-500' };
    }
  };

  return (
    <div className="mb-8">
      {/* Title */}
      <h2 className="text-lg font-bold text-text-main px-1 mb-3">养护档案</h2>

      {/* Tabs */}
      <div className="flex items-center gap-6 px-1 mb-6 border-b border-gray-100 overflow-x-auto no-scrollbar">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 text-sm transition-colors relative whitespace-nowrap ${
              activeTab === tab.id ? 'font-bold text-text-main' : 'text-text-sub'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-text-main rounded-full"></div>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="relative pl-3">
        {/* Vertical Line */}
        <div className="absolute left-[5.5px] top-2 bottom-0 w-[1px] bg-[#E0E0E0]"></div>

        <div className="flex flex-col gap-6">
          {filteredEvents.map((event) => {
            const styles = getTypeStyles(event.type);
            
            // Consolidate Value Tags (Features + Tags)
            const valueTags = [];
            if (event.features) valueTags.push(...event.features);
            if (event.tags) valueTags.push(...event.tags);
            
            // Consolidate Secondary Tags for Modal description lookup
            const allInteractableTags = [...(event.secondaryTags || []), ...valueTags];

            return (
              <div key={event.id} className="relative pl-6">
                {/* Dot */}
                <div className={`absolute left-0 top-1.5 w-3 h-3 bg-app-bg border-2 rounded-full z-10 box-border ${styles.dot}`}></div>

                {/* Card */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  {/* Header Row */}
                  <div className="flex items-start mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                       {/* Level 1 Primary Tag */}
                       <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${styles.tagBg} ${styles.text}`}>
                         {styles.label}
                       </span>

                       {/* Level 2 Primary Tags (Secondary Tags - e.g. Free, Insurance) - Soft style */}
                       {event.secondaryTags?.map((tag, idx) => (
                         <span key={idx} className="text-[10px] px-1.5 py-0.5 rounded font-normal text-brand-orange bg-brand-orangeLight/70">
                           {tag}
                         </span>
                       ))}

                       {/* Title - Increased to 15px to establish hierarchy */}
                       <span className="font-bold text-text-main text-[15px] line-clamp-1">{event.title}</span>
                    </div>
                  </div>

                  {/* Date & Store */}
                  <div className={`text-xs text-text-sub flex items-center gap-2 ${valueTags.length > 0 ? 'mb-2' : 'mb-4'}`}>
                    <span>{event.date}</span>
                    <span className="w-px h-2 bg-gray-200"></span>
                    <span>{event.store}</span>
                  </div>

                  {/* Value Tags Row (Below Date) - JD Style (Gray bg, Dark text) */}
                  {valueTags.length > 0 && (
                    <div 
                      className="flex flex-wrap gap-2 mb-4 cursor-pointer active:opacity-70 transition-opacity"
                      onClick={() => handleTagsClick(allInteractableTags)}
                    >
                      {valueTags.map((tag, i) => (
                        <span key={i} className="text-[10px] text-[#333] bg-[#F2F4F7] px-2 py-0.5 rounded-[4px] flex items-center gap-0.5 font-medium leading-relaxed">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Mobility: Vertical Layout (Reverse Order: End then Start) */}
                  {event.type === 'mobility' && event.mobilityInfo && (
                    <div 
                      className="mb-4 -mx-1 px-2 py-2 rounded-lg cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors group"
                      onClick={() => handleProcessClick(event)}
                    >
                       <div className="relative pl-2">
                          {/* Vertical Connector Line (Dashed) - Aligned to center of 16px icon (8px + 8px padding - 0.5px) */}
                          <div className="absolute left-[15.5px] top-4 bottom-4 w-px border-l border-dashed border-gray-300"></div>
                          
                          {/* Top Node (End) */}
                          <div className="relative flex gap-3 mb-5">
                            {/* Icon - Reduced to w-4 (16px) */}
                            <div className={`w-4 h-4 rounded-full ${styles.themeColor} flex items-center justify-center shrink-0 z-10 shadow-sm ring-2 ring-white`}>
                                <Check size={10} className="text-white" strokeWidth={2.5} />
                            </div>
                            {/* Content */}
                            <div>
                                {/* Status Text - Reduced to 13px */}
                                <div className="text-[13px] font-bold text-text-main leading-none mb-1">已到达</div>
                                {/* Details - Reduced to 10px to match tags */}
                                <div className="text-[10px] text-text-sub mb-0.5">{event.mobilityInfo.endLocation}</div>
                                <div className="text-[10px] text-gray-400 font-mono tracking-wide">{event.mobilityInfo.endTime}</div>
                            </div>
                          </div>

                          {/* Bottom Node (Start) */}
                          <div className="relative flex gap-3">
                            {/* Icon - w-2 (8px), ml-1 (4px) to align center with w-4 (16px) */}
                            <div className={`ml-1 w-2 h-2 rounded-full ${styles.themeColor} shrink-0 z-10 ring-2 ring-white`}></div>
                            {/* Content */}
                            <div>
                                <div className="text-[13px] font-bold text-text-main leading-none mb-1">已出发</div>
                                <div className="text-[10px] text-text-sub mb-0.5">{event.mobilityInfo.startLocation}</div>
                                <div className="text-[10px] text-gray-400 font-mono tracking-wide">{event.mobilityInfo.startTime}</div>
                            </div>
                          </div>
                       </div>
                    </div>
                  )}
                  
                  {/* Repair Progress (Vertical) */}
                  {event.type === 'repair' && (
                    <div 
                      className="mb-4 -mx-1 px-2 py-2 rounded-lg cursor-pointer hover:bg-gray-50 active:bg-gray-100 transition-colors group"
                      onClick={() => handleProcessClick(event)}
                    >
                       <div className="relative pl-2">
                          {/* Vertical Connector Line (Dashed) */}
                          <div className="absolute left-[15.5px] top-4 bottom-4 w-px border-l border-dashed border-gray-300"></div>
                          
                          {/* Top Node (End) */}
                          <div className="relative flex gap-3 mb-5">
                            {/* Icon */}
                            <div className={`w-4 h-4 rounded-full ${styles.themeColor} flex items-center justify-center shrink-0 z-10 shadow-sm ring-2 ring-white`}>
                                <Check size={10} className="text-white" strokeWidth={2.5} />
                            </div>
                            {/* Content */}
                            <div>
                                <div className="text-[13px] font-bold text-text-main leading-none mb-1">已交车</div>
                                <div className="text-[10px] text-text-sub mb-0.5">维修项目已完成</div>
                                <div className="text-[10px] text-gray-400 font-mono tracking-wide">{event.repairInfo?.completedTime}</div>
                            </div>
                          </div>

                          {/* Bottom Node (Start) */}
                          <div className="relative flex gap-3">
                            {/* Icon */}
                            <div className={`ml-1 w-2 h-2 rounded-full ${styles.themeColor} shrink-0 z-10 ring-2 ring-white`}></div>
                            {/* Content */}
                            <div>
                                <div className="text-[13px] font-bold text-text-main leading-none mb-1">已进店</div>
                                <div className="text-[10px] text-text-sub mb-0.5">服务顾问已接待</div>
                                <div className="text-[10px] text-gray-400 font-mono tracking-wide">{event.repairInfo?.inShopTime}</div>
                            </div>
                          </div>
                       </div>
                    </div>
                  )}

                  {/* Action Button */}
                  <div className="flex justify-end">
                    <button className="flex items-center gap-1 text-xs text-text-main font-medium border border-gray-200 px-3 py-1.5 rounded-full hover:bg-gray-50 transition-colors shadow-sm">
                      {event.type === 'mobility' ? '查看行程' : '查看工单'} <ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TagDetailModal 
        isOpen={isTagModalOpen}
        onClose={() => setTagModalOpen(false)}
        tags={selectedTags}
      />
      
      {selectedProcess && (
        <ProcessDetailModal
          isOpen={!!selectedProcess}
          onClose={() => setSelectedProcess(null)}
          title={selectedProcess.title}
          steps={selectedProcess.steps}
        />
      )}
    </div>
  );
};

export default Timeline;