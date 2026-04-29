import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, Command } from 'lucide-react';

const SearchBar = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryFromUrl = searchParams.get("query") || "";

  const [searchTerm, setSearchTerm] = useState(queryFromUrl);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    setSearchTerm(queryFromUrl);
  }, [queryFromUrl]);

  const handleSearchAction = () => {
    const trimmed = searchTerm.trim();
    if (trimmed) {
      navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/search');
    }
  };

  return (
    <div className={`w-full max-w-lg transition-all duration-300 ${isFocused ? 'scale-[1.02]' : 'scale-100'}`}>
      <div className="relative group">
        
        {/* Search Icon / Button */}
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center z-10">
          <button 
            onClick={handleSearchAction}
            className="hover:text-blue-500 transition-colors duration-200 focus:outline-none"
          >
            <Search 
              className={`h-5 w-5 transition-colors ${
                isFocused ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
              }`} 
            />
          </button>
        </div>

        {/* Input Field */}
        <input
          type="text"
          className={`
            block w-full pl-12 pr-12 py-2.5 
            text-sm font-medium
            bg-white dark:bg-gray-900 
            border-2 transition-all duration-200
            rounded-2xl shadow-sm
            placeholder:text-gray-400 dark:placeholder:text-gray-600
            dark:text-white
            ${isFocused 
              ? 'border-blue-500 ring-4 ring-blue-500/10 shadow-blue-500/10' 
              : 'border-gray-100 dark:border-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
            }
          `}
          placeholder="Search leads, companies, or dates..."
          value={searchTerm}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearchAction()}
        />

      </div>
    </div>
  );
};

export default SearchBar;