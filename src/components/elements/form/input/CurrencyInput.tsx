import React from 'react';
import Input from './Input';
import { formatInputAsCurrency } from '@/utils/currency';

interface CurrencyInputProps {
  label?: string;
  placeholder?: string;
  error?: { message?: string };
  onChange?: (value: string) => void;
  value?: string;
  name?: string;
  [key: string]: any;
}

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ label, placeholder, error, onChange, value, name, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const formattedValue = formatInputAsCurrency(e.target.value, 'BRL');
      if (onChange) {
        onChange(formattedValue);
      }
    };

    return (
      <Input
        ref={ref}
        label={label}
        placeholder={placeholder}
        error={error?.message}
        onChange={handleChange}
        value={value}
        name={name}
        {...props}
      />
    );
  }
);

CurrencyInput.displayName = 'CurrencyInput';

export default CurrencyInput;
