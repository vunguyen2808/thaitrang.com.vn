import React from 'react';

const InputForm = ({
  className,
  name,
  id,
  min,
  max,
  type,
  label,
  register,
  formData,
  setFormData,
  disabled,
  error,
  required,
  onChange,
  maxLength,
  pattern,
  defaultValue,
  placeholder,
  value,
}) => {
  const handleChange = (e) => {
    if (setFormData) {
      setFormData({ ...formData, [name]: e.target.value });
    }
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className="w-full h-auto">
      <label className="font-light text-[#666666] text-sm" htmlFor={id}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        required={required}
        disabled={disabled}
        className={`${
          className
            ? className
            : 'lg:py-3 py-2 px-3 bg-[#f9f9f9] h-10 text-[#777] border-1 border-[#ebebeb] w-full text-xs md:text-sm focus:border-active outline-none mt-1'
        } ${error ? 'border-red-500' : ''}`}
        type={type}
        min={min}
        max={max}
        defaultValue={defaultValue}
        maxLength={maxLength || 199}
        {...(register &&
          register(name, {
            required: required ? 'Vui lòng nhập trường này' : false,
            pattern: pattern,
          }))}
        value={value || defaultValue || (formData ? formData[name] : type === 'number' ? 0 : '')}
        onChange={handleChange}
        placeholder={placeholder}
      />
      {error && <span className="text-red-500 text-xs mt-1">{error}</span>}
    </div>
  );
};

export default InputForm;
