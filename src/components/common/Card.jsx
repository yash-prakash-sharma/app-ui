import React from 'react';
import './Card.css';

export const Card = ({ children, className = '', glass = false, ...props }) => {
    return (
        <div className={`card ${glass ? 'glass-panel' : ''} ${className}`} {...props}>
            {children}
        </div>
    );
};
