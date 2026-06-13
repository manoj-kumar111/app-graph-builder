import type { App, AppsResponse, GraphResponse } from '@/types';

export const MOCK_APPS: App[] = [
  { id: 'supertokens-golang', name: 'supertokens-golang', color: '#7C3AED', icon: 'S' },
  { id: 'supertokens-java', name: 'supertokens-java', color: '#DB2777', icon: 'S' },
  { id: 'supertokens-python', name: 'supertokens-python', color: '#EA580C', icon: 'S' },
  { id: 'supertokens-ruby', name: 'supertokens-ruby', color: '#7C3AED', icon: 'S' },
  { id: 'supertokens-go', name: 'supertokens-go', color: '#0891B2', icon: 'S' },
];

export const MOCK_APPS_RESPONSE: AppsResponse = { apps: MOCK_APPS };

const makeGraph = (appId: string): GraphResponse => {
  const configs: Record<string, GraphResponse> = {
    'supertokens-golang': {
      appId,
      nodes: [
        {
          id: 'node-1',
          type: 'serviceNode',
          position: { x: 80, y: 80 },
          data: {
            label: 'API Gateway',
            description: 'Main entry point for all API requests',
            status: 'Healthy',
            nodeType: 'gateway',
            cpuValue: 22,
            memoryValue: 45,
            diskValue: 30,
            region: 'us-east-1',
            costPerHr: '$0.03',
          },
        },
        {
          id: 'node-2',
          type: 'serviceNode',
          position: { x: 460, y: 80 },
          data: {
            label: 'Postgres',
            description: 'Primary relational database',
            status: 'Healthy',
            nodeType: 'database',
            cpuValue: 55,
            memoryValue: 60,
            diskValue: 70,
            region: 'us-east-1',
            costPerHr: '$0.03',
          },
        },
        {
          id: 'node-3',
          type: 'serviceNode',
          position: { x: 80, y: 340 },
          data: {
            label: 'Redis',
            description: 'In-memory cache & session store',
            status: 'Down',
            nodeType: 'database',
            cpuValue: 10,
            memoryValue: 35,
            diskValue: 20,
            region: 'us-east-1',
            costPerHr: '$0.03',
          },
        },
        {
          id: 'node-4',
          type: 'serviceNode',
          position: { x: 460, y: 340 },
          data: {
            label: 'Mongodb',
            description: 'Document store for analytics data',
            status: 'Down',
            nodeType: 'database',
            cpuValue: 78,
            memoryValue: 50,
            diskValue: 55,
            region: 'us-east-1',
            costPerHr: '$0.03',
          },
        },
      ],
      edges: [
        { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
        { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
        { id: 'e1-4', source: 'node-1', target: 'node-4', animated: false, style: { stroke: '#52525b', strokeWidth: 2, strokeDasharray: '5 5' } },
        { id: 'e2-4', source: 'node-2', target: 'node-4', animated: false, style: { stroke: '#52525b', strokeWidth: 2 } },
      ],
    },
    'supertokens-java': {
      appId,
      nodes: [
        {
          id: 'node-1',
          type: 'serviceNode',
          position: { x: 100, y: 100 },
          data: { label: 'Auth Service', description: 'Handles authentication', status: 'Healthy', nodeType: 'service', cpuValue: 30, memoryValue: 40, diskValue: 25, region: 'eu-west-1', costPerHr: '$0.05' },
        },
        {
          id: 'node-2',
          type: 'serviceNode',
          position: { x: 460, y: 100 },
          data: { label: 'User DB', description: 'User data store', status: 'Degraded', nodeType: 'database', cpuValue: 80, memoryValue: 75, diskValue: 65, region: 'eu-west-1', costPerHr: '$0.04' },
        },
        {
          id: 'node-3',
          type: 'serviceNode',
          position: { x: 260, y: 340 },
          data: { label: 'Email Service', description: 'Transactional emails', status: 'Healthy', nodeType: 'service', cpuValue: 15, memoryValue: 20, diskValue: 10, region: 'eu-west-1', costPerHr: '$0.02' },
        },
      ],
      edges: [
        { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
        { id: 'e1-3', source: 'node-1', target: 'node-3', animated: false, style: { stroke: '#52525b', strokeWidth: 2 } },
      ],
    },
    'supertokens-python': {
      appId,
      nodes: [
        {
          id: 'node-1',
          type: 'serviceNode',
          position: { x: 120, y: 150 },
          data: { label: 'FastAPI Service', description: 'Python FastAPI backend', status: 'Degraded', nodeType: 'service', cpuValue: 65, memoryValue: 55, diskValue: 40, region: 'ap-south-1', costPerHr: '$0.06' },
        },
        {
          id: 'node-2',
          type: 'serviceNode',
          position: { x: 460, y: 80 },
          data: { label: 'PostgreSQL', description: 'Primary database', status: 'Healthy', nodeType: 'database', cpuValue: 45, memoryValue: 60, diskValue: 80, region: 'ap-south-1', costPerHr: '$0.04' },
        },
        {
          id: 'node-3',
          type: 'serviceNode',
          position: { x: 460, y: 320 },
          data: { label: 'Celery Worker', description: 'Background task queue', status: 'Healthy', nodeType: 'service', cpuValue: 20, memoryValue: 30, diskValue: 15, region: 'ap-south-1', costPerHr: '$0.02' },
        },
      ],
      edges: [
        { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
        { id: 'e1-3', source: 'node-1', target: 'node-3', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
      ],
    },
  };

  return configs[appId] ?? {
    appId,
    nodes: [
      {
        id: 'node-1', type: 'serviceNode', position: { x: 200, y: 200 },
        data: { label: 'Main Service', description: 'Core service', status: 'Healthy', nodeType: 'service', cpuValue: 50, memoryValue: 50, diskValue: 50, region: 'us-west-2', costPerHr: '$0.03' },
      },
      {
        id: 'node-2', type: 'serviceNode', position: { x: 500, y: 200 },
        data: { label: 'Database', description: 'Primary store', status: 'Healthy', nodeType: 'database', cpuValue: 30, memoryValue: 40, diskValue: 60, region: 'us-west-2', costPerHr: '$0.02' },
      },
      {
        id: 'node-3', type: 'serviceNode', position: { x: 350, y: 400 },
        data: { label: 'Cache Layer', description: 'Redis cache', status: 'Degraded', nodeType: 'service', cpuValue: 15, memoryValue: 25, diskValue: 10, region: 'us-west-2', costPerHr: '$0.01' },
      },
    ],
    edges: [
      { id: 'e1-2', source: 'node-1', target: 'node-2', animated: true, style: { stroke: '#6366f1', strokeWidth: 2 } },
      { id: 'e1-3', source: 'node-1', target: 'node-3', animated: false, style: { stroke: '#52525b', strokeWidth: 2 } },
    ],
  };
};

export const getMockGraph = makeGraph;
