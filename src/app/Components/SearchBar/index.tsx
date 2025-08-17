import React, { forwardRef, KeyboardEvent } from 'react'

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSearch: (v: string) => void;
}

export const SearchBar = forwardRef<HTMLInputElement, Props>(function SearchBar({ value, onChange, onSearch }, ref) {
  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSearch(value)
  }

  return (
    <div className="container mb-6 p-3" >
      <div className="flex gap-3">
        <input
          ref={ref}
          aria-label="Search recipes"
          className="flex-1 px-8 py-3 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300 "
          placeholder="Search recipes..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKey}
        />
        <button
          type="button"
          aria-label="Search"
          className="px-5 py-3 rounded-lg bg-rose-500 text-white font-semibold hover:bg-rose-600 shadow"
          onClick={() => onSearch(value)}
        >
          Search
        </button>
      </div>
    </div>
  )
})

export default SearchBar

