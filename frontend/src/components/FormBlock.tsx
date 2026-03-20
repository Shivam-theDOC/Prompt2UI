import React, { useState } from 'react';
import { FormBlockData } from '../types';

interface FormBlockProps {
  data: FormBlockData;
}

const FormBlock: React.FC<FormBlockProps> = ({ data }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Form submitted! Check console for data.');
  };

  return (
    <div className="ui-block">
      <form className="form" onSubmit={handleSubmit}>
        <h3>{data.title}</h3>
        {data.fields.map(field => (
          <div key={field.name}>
            <label>{field.label}</label>
            {field.type === 'text' && (
              <input
                type="text"
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
              />
            )}
            {field.type === 'select' && (
              <select
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                {field.options?.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            )}
            {field.type === 'textarea' && (
              <textarea
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
              />
            )}
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormBlock;