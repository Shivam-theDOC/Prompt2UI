import React from 'react';
import { CardListBlockData } from '../../types';

interface CardListBlockProps {
  data: CardListBlockData;
}

const CardListBlock: React.FC<CardListBlockProps> = ({ data }) => {
  return (
    <div className="ui-block">
      <div className="card-list">
        {data.items.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardListBlock;