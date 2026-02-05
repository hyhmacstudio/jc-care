import { TimelineEvent, Vehicle } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'v1',
    plate: '粤B·GU0390',
    model: '宋Pro DM-i',
    vinLast6: '839201',
    svgColor: '#E0E5EB', 
    mode: 'normal',
    maintenanceCount: 3,
  },
  {
    id: 'v2',
    plate: '粤B·EV8888',
    model: '汉EV 千山翠',
    vinLast6: '112233',
    svgColor: '#1C4E46', 
    mode: 'repair',
    maintenanceCount: 3,
  },
  {
    id: 'v3',
    plate: '粤B·NEW001',
    model: '海豹 700km',
    vinLast6: '990011',
    svgColor: '#3E8AFF', // Blue
    mode: 'normal',
    maintenanceCount: 0,
    isNewCar: true,
  },
  {
    id: 'v4',
    plate: '粤B·MISS04',
    model: '唐DM-p',
    vinLast6: '774422',
    svgColor: '#BFA067', // Goldish
    mode: 'normal',
    maintenanceCount: 4,
    isOverdue: true, // Changed to Overdue
  },
  {
    id: 'v5',
    plate: '粤B·FULL06',
    model: '秦PLUS EV',
    vinLast6: '666666',
    svgColor: '#F5222D', // Red
    mode: 'normal',
    maintenanceCount: 6,
    hasFullCourseBadge: true,
  },
  {
    id: 'v6',
    plate: '粤B·INS999',
    model: '汉DM-i 荣耀版',
    vinLast6: '888999',
    svgColor: '#999999', 
    mode: 'normal',
    maintenanceCount: 2,
    isInsuranceExpiring: true, // New status
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't1',
    type: 'mobility',
    title: '专车出行',
    date: '2023.10.24',
    store: '深圳南山精诚旗舰店',
    secondaryTags: ['权益免单'], // Level 2 Primary Tag
    features: ['五星司机', '高端车型'], // Value Tags
    mobilityInfo: {
      startLocation: '万科云城设计公社',
      startTime: '09:00',
      endLocation: '深圳南山精诚旗舰店',
      endTime: '09:45'
    },
    processSteps: [
      { time: '09:00', title: '行程开始', description: '司机已到达起点 万科云城设计公社，请系好安全带。' },
      { time: '09:02', title: '司机已接到乘客', description: '车辆行驶中，预计45分钟到达目的地。' },
      { time: '09:20', title: '行驶中', description: '当前位置：北环大道，路况良好。' },
      { time: '09:40', title: '即将到达', description: '距离目的地还有 2km。' },
      { time: '09:45', title: '到达目的地', description: '已安全到达 深圳南山精诚旗舰店，感谢您的乘车。' },
    ]
  },
  {
    id: 't2',
    type: 'repair',
    title: '左前保险杠喷漆维修',
    date: '2023.09.15',
    store: '深圳南山精诚旗舰店',
    secondaryTags: ['保险理赔'], // Level 2 Primary Tag
    features: ['原厂水性漆', '精诚钣喷', '质保三年'], // Value Tags
    repairInfo: {
      inShopTime: '09:30',
      completedTime: '18:00'
    },
    processSteps: [
      { time: '09:30', title: '车辆进店', description: '服务顾问已接待，开始外观环检。' },
      { time: '09:45', title: '开单完成', description: '维修工单已确认，等待派工。' },
      { time: '10:00', title: '车辆拆解定损', description: '左前保险杠拆解完成，定损拍照上传。' },
      { time: '11:30', title: '配件确认', description: '原厂配件调拨中，预计下午到位。' },
      { time: '14:00', title: '钣金修复', description: '正在进行精细化钣金整形。' },
      { time: '15:30', title: '喷漆作业', description: '进入无尘烤漆房，使用原厂水性漆喷涂。' },
      { time: '17:30', title: '质检通过', description: '漆面光泽度检测合格，色差检测合格。' },
      { time: '17:45', title: '精诚洗车', description: '车辆清洁完毕，等待交付。' },
      { time: '18:00', title: '完工交车', description: '车辆已整备完毕，请您前往门店取车。' },
    ]
  },
  {
    id: 't3',
    type: 'maintenance',
    title: '常规保养 (20,000km)',
    date: '2023.06.10',
    store: '深圳福田精诚服务中心',
  },
  {
    id: 't4',
    type: 'maintenance',
    title: '首保 (3,500km)',
    date: '2023.01.05',
    store: '深圳福田精诚服务中心',
    secondaryTags: ['免费首保'], // Level 2 Primary Tag
  },
];