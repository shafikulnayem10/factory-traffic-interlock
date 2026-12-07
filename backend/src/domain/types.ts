export const DIRECTIONS = ['NORTH', 'SOUTH', 'EAST', 'WEST'] as const;
export type Direction = (typeof DIRECTIONS)[number];

export const AXES = ['NORTH_SOUTH', 'EAST_WEST'] as const;
export type Axis = (typeof AXES)[number];

export const AXIS_DIRECTIONS: Record<Axis, readonly Direction[]> = {
  NORTH_SOUTH: ['NORTH', 'SOUTH'],
  EAST_WEST: ['EAST', 'WEST'],
};

export const SIGNAL_COLORS = ['GREEN', 'YELLOW', 'RED'] as const;
export type SignalColor = (typeof SIGNAL_COLORS)[number];

export type Signals = Record<Direction, SignalColor>;

export const PHASES = ['GREEN', 'YELLOW', 'ALL_RED'] as const;
export type Phase = (typeof PHASES)[number];

export const MODES = ['AUTOMATIC', 'MANUAL', 'EMERGENCY', 'DEGRADED'] as const;
export type Mode = (typeof MODES)[number];

// Highest priority first
export const VEHICLE_TYPES = [
  'EMERGENCY',
  'TRUCK',
  'FORKLIFT',
  'EMPLOYEE_VEHICLE',
] as const;
export type VehicleType = (typeof VEHICLE_TYPES)[number];

export const CONTROLLER_STATUSES = ['ONLINE', 'OFFLINE'] as const;
export type ControllerStatus = (typeof CONTROLLER_STATUSES)[number];