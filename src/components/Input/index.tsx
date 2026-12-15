import React, { SyntheticEvent, FormEvent, RefObject } from "react";
import { Search, Loader } from "lucide-react";

type Props = {
  onSubmit?: (term: string) => void;
  isLoading: boolean;
  formRef: RefObject<HTMLFormElement | null>;
  term: string;
  onTermChange: (event: SyntheticEvent<HTMLInputElement>) => void;
};

const Input = ({ onSubmit, isLoading, formRef, term, onTermChange }: Props) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (term !== "" && onSubmit) {
      onSubmit(term);
    }
  };


  return (
    <form
      className="w-full relative"
      onSubmit={handleSubmit}
      ref={formRef}
    >
      <div aria-hidden="true" className={`absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant ${isLoading ? 'animate-spin' : ''}`}>
        {isLoading ? <Loader size={18} /> : <Search size={18} />}
      </div>
      <input
        type="search"
        aria-label="Search repositories"
        autoComplete="off"
        className="w-full h-11 bg-surface-container-lowest border border-outline-variant/25 focus:border-primary rounded-xl py-2 pl-10 pr-4 text-sm font-body outline-none focus:ring-2 focus:ring-primary/10"
        placeholder="Search repositories to add..."
        value={term}
        onChange={onTermChange}
      />
      <button className="hidden" type="submit">Submit</button>
    </form>
  );
};

export default Input;

