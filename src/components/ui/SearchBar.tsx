'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  expandable?: boolean;
  className?: string;
}

export function SearchBar({ 
  placeholder = 'Search...', 
  value = '',
  onChange,
  onSearch,
  expandable = false,
  className = ''
}: SearchBarProps) {
  const [isExpanded, setIsExpanded] = useState(!expandable);
  const [inputValue, setInputValue] = useState(value);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange?.(newValue);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(inputValue);
  };

  const handleToggle = () => {
    if (expandable) {
      setIsExpanded(!isExpanded);
      if (isExpanded) {
        setInputValue('');
        onChange?.('');
      }
    }
  };

  if (expandable) {
    return (
      <div className={`relative flex items-center ${className}`}>
        <AnimatePresence>
          {isExpanded && (
            <motion.form
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 200, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleSubmit}
              className="overflow-hidden"
            >
              <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder={placeholder}
                className="input-base w-full text-sm py-2 px-3 ltr:pr-10 rtl:pl-10"
                autoFocus
              />
            </motion.form>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={handleToggle}
          className={`p-2 rounded-lg transition-colors hover:bg-emerald-500/10 ${isExpanded ? 'absolute ltr:right-1 rtl:left-1' : ''}`}
          aria-label={isExpanded ? 'Close search' : 'Open search'}
        >
          {isExpanded ? (
            <X className="w-5 h-5 text-emerald-400" />
          ) : (
            <Search className="w-5 h-5 text-emerald-400" />
          )}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <Search className="absolute ltr:left-3 rtl:right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400/60" />
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder={placeholder}
        className="input-base w-full ltr:pl-10 rtl:pr-10"
      />
    </form>
  );
}

