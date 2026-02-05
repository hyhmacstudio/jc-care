import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CarInfoCard from './components/CarInfoCard';
import VideoMonitor from './components/VideoMonitor';
import StatusPanel from './components/StatusPanel';
import Timeline from './components/Timeline';
import SwitchCarModal from './components/modals/SwitchCarModal';
import ShareModal from './components/modals/ShareModal';
import { VEHICLES } from './constants';
import { Vehicle } from './types';

const App: React.FC = () => {
  // State
  const [currentCar, setCurrentCar] = useState<Vehicle>(VEHICLES[0]);
  const [isSwitchModalOpen, setSwitchModalOpen] = useState(false);
  const [isShareModalOpen, setShareModalOpen] = useState(false);

  // Derived state
  const isRepairMode = currentCar.mode === 'repair';

  // Handlers
  const handleCarSwitch = (vehicle: Vehicle) => {
    setCurrentCar(vehicle);
    setSwitchModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-app-body flex justify-center text-text-main">
      {/* Mobile Container Limit */}
      <div className="w-full max-w-[375px] bg-app-bg min-h-screen relative shadow-2xl">
        
        <Header onMenuClick={() => setShareModalOpen(true)} />

        <div className="px-4 py-3 pb-20 no-scrollbar overflow-y-auto" style={{ height: 'calc(100vh - 88px)' }}>
          {/* Module A: Car Info */}
          <CarInfoCard 
            vehicle={currentCar} 
            onSwitch={() => setSwitchModalOpen(true)} 
            vehicleCount={VEHICLES.length}
          />

          {/* Module B: Video Monitor (Conditional) */}
          {isRepairMode && <VideoMonitor />}

          {/* Module C: Status Dashboard */}
          <StatusPanel vehicle={currentCar} />

          {/* Module D: Timeline */}
          <Timeline />
        </div>

        {/* Modals */}
        <SwitchCarModal 
          isOpen={isSwitchModalOpen} 
          onClose={() => setSwitchModalOpen(false)}
          currentCarId={currentCar.id}
          onSelect={handleCarSwitch}
        />

        <ShareModal 
          isOpen={isShareModalOpen} 
          onClose={() => setShareModalOpen(false)}
        />

      </div>
    </div>
  );
};

export default App;