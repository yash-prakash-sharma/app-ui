import React from 'react';
import './Input.css';

export const Input = React.forwardRef(({
    label,
    error,
    className = '',
    id,
    ...props
}, ref) => {
    const inputId = id || React.useId();

    return (
        <div className={`input-wrapper ${className}`}>
            {label && (
                <label htmlFor={inputId} className="input-label">
                    {label}
                </label>
            )}
            <input
                id={inputId}
                ref={ref}
                className={`input-field ${error ? 'input-error' : ''}`}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
