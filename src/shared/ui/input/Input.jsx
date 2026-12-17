import { forwardRef, memo, useId } from 'react';

export const Input = memo(
  forwardRef(function Input(
    {
      label,
      value,
      onChange,
      type = 'text',
      placeholder = '',
      error = '',
      icon = null,
      disabled = false,
    },
    ref
  ) {
    const id = useId();

    return (
      <div className="field">
        {label ? (
          <label htmlFor={id} className="label">
            {label}
          </label>
        ) : null}

        <div className={`control ${error ? 'invalid' : ''}`}>
          {icon ? <span className="control-icon">{icon}</span> : null}

          <input
            id={id}
            ref={ref}
            type={type}
            className="input"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
          />
        </div>

        {error ? <p className="error">{error}</p> : null}
      </div>
    );
  })
);