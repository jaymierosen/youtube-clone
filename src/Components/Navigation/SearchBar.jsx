import React from 'react';

const SearchBar = () => {
  return (
    <div className="navbar-item">
      <div className="control">
        <input className="input" type="text" placeholder="Search" />
      </div>
      <div className="control">
        <button className="button">
          <i className="fas fa-search"></i>
        </button>
      </div>
    </div>
  )
};

export default SearchBar;
