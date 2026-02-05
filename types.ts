import React from 'react';

export type AppMode = 'normal' | 'repair';

export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  vinLast6: string;
  svgColor: string;
  mode: AppMode;
  image?: string;
  
  // New Status Fields
  maintenanceCount: number;
  isNewCar?: boolean;       // Status 1: No maintenance yet
  isStreakBroken?: boolean; // Status 2: Missed a visit
  isOverdue?: boolean;      // Status 2b: Overdue for maintenance (Red state)
  hasFullCourseBadge?: boolean; // Status 3: 6-year warranty completion
  isInsuranceExpiring?: boolean; // Status 4: Insurance about to expire
}

export type TimelineType = 'maintenance' | 'repair' | 'mobility';

export interface ProcessStep {
  title: string;
  time: string;
  description?: string;
}

export interface TimelineEvent {
  id: string;
  type: TimelineType;
  title: string;
  date: string;
  store: string;
  tags?: string[];
  secondaryTags?: string[]; // Level 2 Primary Tags (e.g., Free Benefit, Insurance Claim)
  features?: string[];      // Value Tags
  
  // Detailed Process Steps (Mock Data)
  processSteps?: ProcessStep[];

  mobilityInfo?: {
    startLocation: string;
    startTime: string;
    endLocation: string;
    endTime: string;
  };
  repairInfo?: {
    inShopTime: string;
    completedTime: string;
  };
}

export interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}