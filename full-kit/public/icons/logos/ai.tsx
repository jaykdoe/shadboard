import { ReactNode } from 'react';

interface AiProps {
  children: ReactNode;
}

export function Ai({ children }: AiProps) {
  return (
    <>
      <h1>Ai</h1>
      {children}
    </>
  );
}