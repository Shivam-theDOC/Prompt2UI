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
    // Clear existing blocks first to prevent duplication
    setVisibleBlocks([]);

    // Add new blocks with animation delay
    setVisibleBlocks([]);

    const timers: number[] = [];

    response.ui.forEach((block, index) => {
      setTimeout(() => {
        setVisibleBlocks(prev => {
          // Double-check to prevent any duplicates
          if (prev.some(existingBlock => existingBlock.blockId === block.blockId)) {
            return prev;
          }
          return [...prev, block];
        });
      }, index * 300); // Reduced delay for smoother experience
    const timer= setTimeout(() => {
        setVisibleBlocks(prev => [...prev, block]);
      }, index * 500);
      timers.push(timer);
    });

    return () => {timers.forEach(timer => clearTimeout(timer));
    }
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