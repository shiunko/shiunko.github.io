export interface Tool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  imageUrls: string[];
}

export enum ToolCategory {
  CALCULATOR = '计算器',
  SIMULATOR = '模拟器',
  GUIDE = '攻略',
  TIMER = '计时器',
  MARKET = '市场',
}

export interface Voxel {
  x: number;
  y: number;
  z: number;
  color: string;
}

export interface GeneratedVoxelModel {
  id: string;
  prompt: string;
  voxels: Voxel[];
}