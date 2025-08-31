import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export default function Button({ children, onClick, className }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-black text-white px-4 py-2 rounded-md cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}