import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Shield, Zap, Wrench, Battery, Car, ChevronRight, Phone, AlertTriangle, Award, Medal, AlertCircle, FileText } from 'lucide-react';
import { Vehicle } from '../types';

interface StatusPanelProps {
  vehicle: Vehicle;
}

const StatusPanel: React.FC<StatusPanelProps> = ({ vehicle }) => {
  const [activePopover, setActivePopover] = useState<string | null>(null);
  const [arrowLeft, setArrowLeft] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Click outside listener for popover
  useEffect(() => {
    const handleClickOutside = () => setActivePopover(null);
    if (activePopover) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [activePopover]);

  const togglePopover = (e: React.MouseEvent, name: string) => {
    e.stopPropagation();
    if (activePopover === name) {
      setActivePopover(null);
      return;
    }

    // Calculate dynamic arrow position
    if (containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const targetRect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      // Calculate center of the target button relative to the container
      const centerPosition = targetRect.left + targetRect.width / 2 - containerRect.left;
      setArrowLeft(centerPosition);
    }

    setActivePopover(name);
  };

  const isNormal = vehicle.mode === 'normal';
  const { isNewCar, isStreakBroken, isOverdue, hasFullCourseBadge, maintenanceCount, isInsuranceExpiring } = vehicle;

  // Theme Logic
  const theme = {
    headerBg: isOverdue ? 'bg-[#FFF1F0]' : 'bg-[#F0FCF8]', // Light Red vs Light Green
    headerBorder: isOverdue ? 'border-[#FFCCC7]' : 'border-[#E3F8F2]',
    iconColor: isOverdue ? 'text-brand-red' : 'text-brand-green',
    mileageColor: isOverdue ? 'text-brand-red' : 'text-brand-green',
  };

  // Header text logic
  const getHeaderText = () => {
    if (!isNormal) return "爱车正在维修服务中";
    if (isOverdue) return "您的爱车保养已超期";
    if (isNewCar) return "待开始精诚服务之旅";
    return "爱车状态满分，建议定期保养";
  };

  // Main Title logic
  const getMainTitle = () => {
    if (isOverdue) return "建议立即回店保养";
    if (isNewCar) return "待开始精诚服务之旅";
    const baseTitle = `累计 ${maintenanceCount} 次精诚保养`;
    return isNormal ? baseTitle : `${baseTitle}，正在维修中`;
  };

  // Button Text Logic
  const getButtonText = () => {
    if (!isNormal) return "专车出行";
    if (isNewCar) return "预约进店";
    if (isOverdue) return "立即预约";
    return "预约保养";
  };

  return (
    <div className="bg-white rounded-xl shadow-card overflow-hidden mb-3">
      {/* Header */}
      <div className={`${theme.headerBg} p-3 flex items-center gap-2 border-b ${theme.headerBorder} transition-colors`}>
        {isOverdue ? (
          <AlertCircle size={18} className={theme.iconColor} />
        ) : (
          <CheckCircle2 size={18} className={theme.iconColor} />
        )}
        <span className="text-sm font-medium text-text-main">
          {getHeaderText()}
        </span>
      </div>

      {/* Body */}
      <div className="p-4 relative">
        {/* SHARED SECTION: Title & Badges are now visible in BOTH Normal and Repair modes */}
        <div>
          <div className={`text-xl font-bold text-text-main mb-3 ${isOverdue ? 'text-brand-red' : ''}`}>
            {getMainTitle()}
          </div>
          
          {/* Badges Container - Ref for positioning */}
          <div className="relative z-10 mb-4" ref={containerRef}>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Badge 0: Full Course Care (Extra Award) */}
              {hasFullCourseBadge && (
                <button
                  onClick={(e) => togglePopover(e, 'full_course')}
                  className="h-[22px] bg-brand-blue/10 text-brand-blue text-[10px] px-2 rounded flex items-center justify-center gap-1 font-bold border border-brand-blue/20 transition-colors active:bg-brand-blue/20"
                >
                  <Medal size={10} fill="currentColor" /> 全程养护
                </button>
              )}

              {/* Badge 1: Jingcheng Care (Orange) */}
              {!isNewCar && !isStreakBroken && !isOverdue && (
                <button
                  onClick={(e) => togglePopover(e, 'care')}
                  className="h-[22px] bg-brand-orangeLight text-brand-orange text-[10px] px-2 rounded flex items-center justify-center gap-1 font-medium transition-colors active:bg-orange-100"
                >
                  <Award size={10} fill="currentColor" /> 精诚养护
                </button>
              )}

              {/* Badge 2: Continuous Maintenance */}
              {!isNewCar && (
                <>
                  {isStreakBroken || isOverdue ? (
                    // Gray / Broken State (Clickable)
                      <button 
                      onClick={(e) => togglePopover(e, 'broken')}
                      className="h-[22px] bg-gray-100 text-text-sub text-[10px] px-2 rounded flex items-center justify-center gap-1 transition-colors active:bg-gray-200"
                    >
                      <Zap size={10} fill="currentColor" className="text-gray-400"/> 持续保养*{maintenanceCount}
                    </button>
                  ) : (
                    // Green / Normal State (Static)
                    <span className="h-[22px] bg-brand-greenLight text-brand-green text-[10px] px-2 rounded flex items-center justify-center gap-1">
                      <Zap size={10} fill="currentColor" /> 持续保养*{maintenanceCount}
                    </span>
                  )}
                </>
              )}
              
              {/* Badge 3: Insurance (Purple or Warning) - Always present */}
              <button 
                onClick={(e) => togglePopover(e, 'insurance')}
                className={`${
                  isInsuranceExpiring 
                    ? 'bg-brand-orangeLight text-brand-orange border border-brand-orange/20' 
                    : 'bg-brand-purpleLight text-brand-purple'
                } h-[22px] text-[10px] px-2 rounded flex items-center justify-center gap-1 transition-colors active:opacity-70 box-border`}
              >
                <Shield size={10} fill="currentColor" /> 
                {isInsuranceExpiring ? '保险将到期' : '保险中'}
              </button>
            </div>

            {/* Shared Full Width Popover */}
            {activePopover && (
              <div 
                className="absolute top-full left-0 right-0 mt-2 bg-white shadow-float rounded-lg p-3 z-50 animate-pop-in border border-gray-100 cursor-default" 
                onClick={(e) => e.stopPropagation()}
              >
                {/* Dynamic Arrow */}
                <div 
                  className="absolute -top-1.5 w-3 h-3 bg-white border-t border-l border-gray-100 transform rotate-45 transition-all duration-300 ease-out"
                  style={{ left: arrowLeft, transform: 'translateX(-50%) rotate(45deg)' }}
                ></div>
                
                {/* Content Switching based on Popover Type */}
                
                {/* Type 1: Main Text Only */}
                {activePopover === 'full_course' && (
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-main">质保期全程回店保养。</p>
                  </div>
                )}

                {/* Type 2: Main Text + Sub Text */}
                {activePopover === 'care' && (
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-main mb-1">持续回店保养，爱车保持最佳状态。</p>
                    <p className="text-[10px] text-text-sub">*未按期回店保养此徽标将消失。</p>
                  </div>
                )}

                {/* Type 1: Main Text Only */}
                {activePopover === 'broken' && (
                  <div className="text-left">
                    <p className="text-xs font-bold text-text-main">按时回店保养，以保持爱车最佳状态。</p>
                  </div>
                )}

                {/* Complex Types for Insurance */}
                {activePopover === 'insurance' && (
                  <div className="text-left">
                    {isInsuranceExpiring ? (
                      // Type 6: Sub Text + Main Button + 2 Sub Buttons
                      <>
                        <p className="text-xs text-text-sub mb-3 leading-relaxed">您的保险即将到期，建议尽快续保以保障出行安全。</p>
                        <div className="flex flex-col gap-2">
                            <button className="w-full bg-brand-orange text-white py-2 rounded text-xs font-bold flex items-center justify-center gap-1 active:opacity-90 shadow-sm shadow-brand-orange/20">
                              <FileText size={12} /> 了解续保
                            </button>
                            <div className="flex gap-2">
                              <button className="flex-1 bg-gray-50 text-text-main py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1 active:bg-gray-100">
                                <Phone size={12} /> 道路救援
                              </button>
                              <button className="flex-1 bg-gray-50 text-text-main py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1 active:bg-gray-100">
                                <AlertTriangle size={12} /> 事故服务
                              </button>
                            </div>
                        </div>
                      </>
                    ) : (
                      // Type 5: Sub Text + 2 Sub Buttons
                      <>
                        <p className="text-xs text-text-sub mb-3 leading-relaxed">已录入保单，出险可享受快速理赔及原厂维修服务。</p>
                        <div className="flex gap-2">
                          <button className="flex-1 bg-gray-50 text-text-main py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1 active:bg-gray-100">
                            <Phone size={12} /> 道路救援
                          </button>
                          <button className="flex-1 bg-gray-50 text-text-main py-1.5 rounded text-xs font-medium flex items-center justify-center gap-1 active:bg-gray-100">
                            <AlertTriangle size={12} /> 事故服务
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SWITCHING SECTION: Maintenance Progress vs Repair Progress */}
        {isNormal ? (
          // Normal Mode: Maintenance Progress
          <div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-text-sub">距下次保养</span>
              <span className={`font-bold ${theme.mileageColor}`}>
                {isOverdue ? '剩余 0 km' : '剩余 4,800 km'}
              </span>
            </div>
            
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-3">
              <div className={`h-full rounded-full transition-all duration-500 ${isOverdue ? 'bg-brand-red w-full' : 'bg-brand-green w-[10%]'}`}></div>
            </div>

            {/* Benefit Area - Hidden if streak broken or overdue */}
            {!isStreakBroken && !isOverdue && (
              <div className="bg-brand-goldLight rounded px-3 py-2 text-xs text-brand-gold flex items-center gap-1.5">
                <span>✦</span> 
                {isNewCar ? "可享受免费首保" : "享受出保前免费检测服务"}
              </div>
            )}
          </div>
        ) : (
          // Repair Mode: Repair Steps (Replacing Progress Bar)
          <div className="mt-2">
            <div className="relative flex items-center justify-between px-2 mb-2">
              {/* Progress Line Background */}
              <div className="absolute left-4 right-4 top-3 h-[2px] bg-gray-100 -z-10"></div>
              {/* Active Progress (Example: 50%) */}
              <div className="absolute left-4 w-1/3 top-3 h-[2px] bg-brand-green -z-10"></div>

              {/* Steps */}
              {[
                { label: '开单', status: 'done' },
                { label: '维修', status: 'active' },
                { label: '质检', status: 'wait' },
                { label: '交车', status: 'wait' }
              ].map((step, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className={`
                    w-6 h-6 rounded-full flex items-center justify-center text-[10px] transition-all
                    ${step.status === 'done' ? 'bg-brand-green text-white' : ''}
                    ${step.status === 'active' ? 'bg-brand-green text-white shadow-lg scale-110 ring-2 ring-brand-greenLight' : ''}
                    ${step.status === 'wait' ? 'bg-white border border-gray-200 text-gray-300' : ''}
                  `}>
                    {step.status === 'done' ? '✓' : idx + 1}
                  </div>
                  <span className={`text-[10px] ${step.status === 'active' ? 'text-text-main font-bold' : 'text-text-sub'}`}>
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="border-t border-gray-50 p-4">
        {isNormal && (
          <div className="flex justify-between items-center mb-4 px-2">
             <div className="flex flex-col items-center gap-1">
               <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-text-main">
                 <Wrench size={18} />
               </div>
               <span className="text-[10px] text-text-sub">全车检测</span>
             </div>
             <div className="flex flex-col items-center gap-1">
               <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-text-main">
                 <Battery size={18} />
               </div>
               <span className="text-[10px] text-text-sub">电池健康</span>
             </div>
             <div className="flex flex-col items-center gap-1">
               <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-text-main">
                 <Car size={18} />
               </div>
               <span className="text-[10px] text-text-sub">精诚洗车</span>
             </div>
          </div>
        )}

        <button className="w-full h-12 bg-white border border-gray-100 rounded-full shadow-sm text-text-main font-bold flex items-center justify-center gap-1 active:bg-gray-50 transition-colors">
          {getButtonText()} <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default StatusPanel;