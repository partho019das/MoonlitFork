import React, { useState } from 'react';

const SearchbrPage = ({ setSearchQuery, selectedCategory, setSelectedCategory }) => {
    const [inputText, setInputText] = useState('');

    const handleInputChange = (e) => {
        const value = e.target.value;
        setInputText(value);
        if (value === '') {
            setSearchQuery('');
        }
    };

    const handleSearchClick = () => {
        setSearchQuery(inputText);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            setSearchQuery(inputText);
        }
    };

    return (
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50 p-4 rounded-2xl shadow-sm border border-gray-100 w-full">
            {/* Search Input and Button */}
            <div className="flex items-center gap-2 w-full md:w-1/2">
                <input
                    type="text"
                    placeholder="Search foods..."
                    value={inputText}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm"
                />
                <button
                    onClick={handleSearchClick}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-5 py-3 rounded-xl transition-all flex-shrink-0 active:scale-95 shadow-sm cursor-pointer"
                >
                    Search
                </button>
            </div>

            {/* Category Dropdown (Dish, Burger, Biriyani) */}
            <div className="w-full md:w-auto">
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full md:w-48 px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-sm font-medium text-gray-700 cursor-pointer"
                >
                    <option value="All">All Categories</option>
                    <option value="dish">Dish</option>
                    <option value="burger">Burger</option>
                    <option value="biriyani">Biriyani</option>
                </select>
            </div>
        </div>
    );
};

export default SearchbrPage;