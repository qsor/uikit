import { memo } from 'react';

export const Form = memo(function Form({
  children,
  onSubmit,
  className = '',
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(event);
  };

  return (
    <form
      className={`form ${className}`.trim()}
      onSubmit={handleSubmit}
      noValidate
    >
      {children}
    </form>
  );
});