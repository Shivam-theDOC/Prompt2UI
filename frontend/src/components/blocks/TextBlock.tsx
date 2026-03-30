import React from 'react';
import { TextBlockData } from '../../types';

interface TextBlockProps {
  data: TextBlockData;
}

const TextBlock: React.FC<TextBlockProps> = ({ data }) => {
  return (
    <div className="ui-block">
      <p>{data.content}</p>
    </div>
  );
};

export default TextBlock;