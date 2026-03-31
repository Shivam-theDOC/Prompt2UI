import React, { useState, useEffect } from 'react';
import { UIBlock, StructuredUIResponse } from '../types';
import { registry } from '../registry/blockRegistry';


interface AIResponseRendererProps {
  response: StructuredUIResponse;
  onAction: (action: any) => void;
}

const AIResponseRenderer: React.FC<AIResponseRendererProps> = ({ response, onAction }) => {
  const [visibleBlocks, setVisibleBlocks] = useState<UIBlock[]>([]);

  useEffect(() => {
  setVisibleBlocks([]);

  const timers = response.ui?.map((block, index) =>
    setTimeout(() => {
      setVisibleBlocks(prev => [...prev, block]);
    }, index * 300)
  );

  return () => timers.forEach(clearTimeout);
}, [response]);
  return (
    <div>
      {visibleBlocks.map(block => {
        const Component = registry[block.type];
        if (!Component) return null;
        return <Component key={block.blockId} data={block.data} actions={block.actions} onAction={onAction} />;
      })}
    </div>
  );
};

export default AIResponseRenderer;