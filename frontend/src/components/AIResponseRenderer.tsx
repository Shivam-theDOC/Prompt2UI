import React, { useState, useEffect } from 'react';
import { UIBlock, StructuredUIResponse } from '../types';
import TextBlock from './TextBlock';
import TableBlock from './TableBlock';
import CardListBlock from './CardListBlock';
import FormBlock from './FormBlock';

const registry: Record<string, React.ComponentType<any>> = {
  TEXT: TextBlock,
  TABLE: TableBlock,
  CARD_LIST: CardListBlock,
  FORM: FormBlock,
};

interface AIResponseRendererProps {
  response: StructuredUIResponse;
}

const AIResponseRenderer: React.FC<AIResponseRendererProps> = ({ response }) => {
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
        return <Component key={block.blockId} data={block.data} />;
      })}
    </div>
  );
};

export default AIResponseRenderer;