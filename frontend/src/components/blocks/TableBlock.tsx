import React from 'react';
import { TableBlockData } from '../../types';

interface TableBlockProps {
  data: TableBlockData;
}

const TableBlock: React.FC<TableBlockProps> = ({ data }) => {
  return (
    <div className="ui-block">
      <table className="table">
        <thead>
          <tr>
            {data.columns.map(col => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, index) => (
            <tr key={index}>
              {data.columns.map(col => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableBlock;