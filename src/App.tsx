import { useState, useCallback } from 'react';
import type { Node } from '@xyflow/react';
import { TopBar } from '@/components/layout/TopBar';
import { LeftRail } from '@/components/layout/LeftRail';
import { RightPanel } from '@/components/layout/RightPanel';
import { FlowCanvas } from '@/components/canvas/FlowCanvas';
import { MobileDrawer } from '@/components/layout/MobileDrawer';
import type { ServiceNodeData } from '@/types';

export default function App() {
  // Lift canvas nodes up so inspector always reads live node data
  const [canvasNodes, setCanvasNodes] = useState<Node<ServiceNodeData>[]>([]);

  const handleNodesChange = useCallback((nodes: Node<ServiceNodeData>[]) => {
    setCanvasNodes(nodes);
  }, []);

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-surface-100">
      {/* Top bar */}
      <TopBar />

      {/* Main body */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left rail */}
        <LeftRail />

        {/* Canvas */}
        <main className="flex-1 min-w-0 overflow-hidden">
          <FlowCanvas onNodesChange={handleNodesChange} />
        </main>

        {/* Right panel — hidden on small screens */}
        <div className="hidden lg:flex">
          <RightPanel nodes={canvasNodes} />
        </div>
      </div>

      {/* Mobile drawer */}
      <MobileDrawer nodes={canvasNodes} />
    </div>
  );
}
