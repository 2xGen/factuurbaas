import React from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function toValidDate(value) {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

const FormDatePicker = ({ label, selected, onChange, minDate, dateFormat = "dd/MM/yyyy", className = "" }) => (
   <div>
    {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
    <DatePicker
      selected={toValidDate(selected)}
      onChange={onChange}
      className={`mt-1 block w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-2.5 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-300 transition-all duration-150 ease-in-out shadow-sm hover:border-gray-400 ${className}`}
      dateFormat={dateFormat}
      minDate={toValidDate(minDate) || undefined}
      popperPlacement="bottom-start"
    />
  </div>
);

export default FormDatePicker;