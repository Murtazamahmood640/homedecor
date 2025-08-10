"use client"

function SearchBar({ searchTerm, onSearchChange, placeholder = "Search..." }) {
  return (
    <div className="search-bar position-relative">
      <div className="input-group">
        <span className="input-group-text bg-white border-end-0">
          <i className="fas fa-search text-muted"></i>
        </span>
        <input
          type="text"
          className="form-control border-start-0 ps-0"
          placeholder={placeholder}
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchTerm && (
          <button className="btn btn-outline-secondary" type="button" onClick={() => onSearchChange("")}>
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
