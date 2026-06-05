import React from 'react';

const TextaraForm = ({
  className,
  name,
  id,
  min,
  max,
  type,
  row,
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
    setFormData({ ...formData, [name]: e.target.value });
  };

  return (
    <div className="w-full">
      <label className="font-light text-[#666666] mb-2 text-sm" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        disabled={disabled}
        className={
          className
            ? className
            : 'lg:py-3 py-2 px-3 bg-[#f9f9f9] h-auto text-[#777] border-1 border-[#ebebeb] w-full text-xs md:text-sm focus:border-active outline-none'
        }
        type={type}
        min={min}
        rows={row ? row : 3}
        max={max}
        defaultValue={defaultValue}
        maxLength={maxLength ? maxLength : 199}
        {...(register &&
          register(name, {
            required: required ? 'Vui lòng nhập trường này' : false,
            pattern: pattern,
          }))}
        value={value || defaultValue || (formData ? formData[name] : type === 'number' ? 0 : '')}
        onChange={onChange ? onChange : handleChange}
        placeholder={placeholder}
      />
      {error && <span className="text-red-500 text-xs mt-1">{error}</span>}
    </div>
  );
};

export default TextaraForm;
