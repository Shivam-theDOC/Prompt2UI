import React from 'react';
import { TextBlockData } from '../../types';
import { ActionButtons } from '../common/ActionButtons';

interface TextBlockProps {
  data: TextBlockData;
  actions?: any[];
  onAction?: (action: any) => void;
}

const TextBlock: React.FC<TextBlockProps> = ({ data, actions, onAction }) => {
  return (
    <div className="ui-block">
      <p>{data.content}</p>
      <ActionButtons actions={actions} onAction={onAction} />
    </div>
  );
};

export default TextBlock;