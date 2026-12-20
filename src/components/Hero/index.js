import React from 'react';
import SearchBar from '../SearchBar';

export default function Hero({ searchQuery, onSearch }) {
  return (
    <header className="documentation-hero">
      <div className="portal-container">

        <h1 className="documentation-hero__title">
          Technical Documentation
        </h1>

        <p className="documentation-hero__description">
          Find product manuals, technical specifications,
          and step-by-step instructions.
        </p>

        <SearchBar
          value={searchQuery}
          onChange={onSearch}
        />

      </div>
    </header>
  );
}