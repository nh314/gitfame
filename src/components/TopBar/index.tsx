import React, { SyntheticEvent, RefObject } from 'react';
import Input from '../Input';

type Props = {
  term: string;
  isLoading: boolean;
  formRef: RefObject<HTMLFormElement | null>;
  onSubmit: (term: string) => void;
  onTermChange: (e: SyntheticEvent<HTMLInputElement>) => void;
};

const TopBar = ({ term, isLoading, formRef, onSubmit, onTermChange }: Props) => {
  return (
    <header className="w-full sticky top-0 z-40 bg-surface-container-low/90 backdrop-blur-md flex justify-between items-center px-4 sm:px-6 lg:px-8 h-16 border-b border-outline-variant/10 font-headline tracking-tight">
      <div className="flex items-center gap-4 sm:gap-8 flex-1">
        <span className="hidden sm:block text-xl font-bold text-on-surface">GitFame</span>
        <div className="relative w-full sm:max-w-xl">
          <Input
            term={term}
            isLoading={isLoading}
            formRef={formRef}
            onSubmit={onSubmit}
            onTermChange={onTermChange}
          />
        </div>
      </div>
    </header>
  );
};

export default TopBar;

