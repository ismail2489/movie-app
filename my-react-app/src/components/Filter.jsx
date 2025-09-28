import React from 'react';

const Filter = ({ titleFilter, setTitleFilter, setRateFilter }) => {
  return (
    <div className="filter-container">
      <input
        type="text"
        placeholder="Search movies..."
        value={titleFilter}
        onChange={(e) => setTitleFilter(e.target.value)}
      />
      <input
        type="number"
        placeholder="Min rating"
        min="0"
        max="10"
        onChange={(e) => setRateFilter(Number(e.target.value))}
      />
    </div>
  );
};

export default Filter;

