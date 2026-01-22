import { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
}

const Card = ({ children, hover = false, className = '', ...props }: CardProps) => {
  const classes = `card ${hover ? 'card-hover' : ''} ${className}`.trim();
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
