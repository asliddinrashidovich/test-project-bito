import React from 'react';

interface AlertProps {
  type: 'error' | 'success' | 'info';
  message: string;
}

const styles = {
  error: 'bg-red-50 border-red-300 text-red-700',
  success: 'bg-green-50 border-green-300 text-green-700',
  info: 'bg-blue-50 border-blue-300 text-blue-700',
};

export const Alert: React.FC<AlertProps> = ({ type, message }) => (
  <div className={`border rounded-md px-4 py-3 text-sm ${styles[type]}`}>{message}</div>
);
