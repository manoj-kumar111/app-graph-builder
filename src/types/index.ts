// ─── App / Graph Domain Types ──────────────────────────────────────────────

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down';
export type NodeType = 'service' | 'database' | 'gateway';
export type InspectorTab = 'config' | 'runtime';

export interface App {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface ServiceNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  status: NodeStatus;
  nodeType: NodeType;
  cpuValue: number;
  memoryValue: number;
  diskValue: number;
  region: string;
  costPerHr: string;
}

export interface GraphData {
  nodes: import('@xyflow/react').Node<ServiceNodeData>[];
  edges: import('@xyflow/react').Edge[];
}

export interface AppsResponse {
  apps: App[];
}

export interface GraphResponse {
  appId: string;
  nodes: import('@xyflow/react').Node<ServiceNodeData>[];
  edges: import('@xyflow/react').Edge[];
}
