import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <Search
        className="search-bar__icon"
        size={20}
        aria-hidden="true"
      />

      <input
        type="search"
        className="search-bar__input"
        placeholder="Search products"
        aria-label="Search products"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}