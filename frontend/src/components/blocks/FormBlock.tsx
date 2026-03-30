import React, { useState } from 'react';
import { FormBlockData } from '../../types';

interface FormBlockProps {
  data: FormBlockData;
}

const FormBlock: React.FC<FormBlockProps> = ({ data }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      let endpoint = '';
      let payload = formData;

      // Generic endpoint mapping based on title
      const endpointMap: Record<string, string> = {
        'Raise Ticket': 'http://localhost:3000/api/tickets',
        'Change Password': 'http://localhost:3000/api/change-password',
        'leave': 'http://localhost:3000/api/leave-request',
        'Create Ticket': 'http://localhost:3000/api/tickets',
        'Apply Leave': 'http://localhost:3000/api/leave-request'
      };

      endpoint = endpointMap[data.title] || '';

      // Basic validation for password confirmation
      if (data.title === 'Change Password' && formData.newPassword !== formData.confirmPassword) {
        throw new Error('New password and confirm password do not match');
      }

      if (!endpoint) {
        throw new Error('Unknown form type');
      }

      // const response = await fetch(endpoint, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(payload),
      // });

      // if (!response.ok) {
      //   throw new Error('Form submission failed');
      // }

      // const result = await response.json();
      
      // setSubmitStatus({
      //   type: 'success',
      //   message: result.message || 'Submitted successfully!'
      // });

      console.log('Form submitted to:', endpoint);
      console.log('Payload:', payload);
      alert(`Form submitted to: ${endpoint}\nPayload: ${JSON.stringify(payload)}`);
      
      setFormData({});
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'An error occurred during submission'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ui-block">
      <form className="form" onSubmit={handleSubmit}>
        <h3>{data.title}</h3>
        {data.fields.map(field => (
          <div key={field.name} className="form-field">
            <label htmlFor={field.name}>{field.label}</label>
            {field.type === 'text' && (
              <input
                id={field.name}
                type="text"
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            )}
            {field.type === 'password' && (
              <input
                id={field.name}
                type="password"
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            )}
            {field.type === 'select' && (
              <select
                id={field.name}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required
              >
                <option value="">Select {field.label.toLowerCase()}</option>
                {field.options?.map(option => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            )}
            {field.type === 'textarea' && (
              <textarea
                id={field.name}
                name={field.name}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required
                placeholder={`Enter ${field.label.toLowerCase()}`}
                rows={4}
              />
            )}
          </div>
        ))}
        <button
          type="submit"
          className="form-submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <div className="loading-spinner" style={{
                width: '16px',
                height: '16px',
                border: '2px solid transparent',
                borderTop: '2px solid currentColor',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              Submitting...
            </>
          ) : (
            <>
              Submit
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13"/>
              </svg>
            </>
          )}
        </button>
      </form>
      {submitStatus && (
        <div className={`submit-status ${submitStatus.type}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: '8px' }}>
            {submitStatus.type === 'success' ? (
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            ) : (
              <circle cx="12" cy="12" r="10"/>
            )}
            {submitStatus.type === 'success' ? (
              <polyline points="22,4 12,14.01 9,11.01"/>
            ) : (
              <path d="M15 9l-6 6M9 9l6 6"/>
            )}
          </svg>
          {submitStatus.message}
        </div>
      )}
    </div>
  );
};

export default FormBlock;