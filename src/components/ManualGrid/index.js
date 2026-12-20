import React from 'react';
import ManualCard from '../ManualCard';

export default function ManualGrid({
  manuals,
  total,
  onClear,
}) {
  return (
    <section className="manuals-section">
      <div className="portal-container">

        <div className="manuals-section__header">
          <h2>User Manuals</h2>

          <span aria-live="polite">
            {manuals.length} of {total}
          </span>
        </div>

        {manuals.length > 0 ? (
          <div className="manuals-grid">
            {manuals.map((manual) => (
              <ManualCard
                key={manual.id}
                {...manual}
              />
            ))}
          </div>
        ) : (
          <div className="manuals-empty">
            <h3>No results found</h3>

            <p>Try a different search term.</p>

            <button
              type="button"
              className="button button--primary"
              onClick={onClear}
            >
              Clear search
            </button>
          </div>
        )}

      </div>
    </section>
  );
}