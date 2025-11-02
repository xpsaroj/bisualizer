import { useState } from "react";

interface NumberInputBarProps {
    onInsert: (value: number) => void;
    onDelete: (value: number) => void;
    onSearch: (value: number) => void;
    onDegreeChange: (degree: number) => void;
}

export function NumberInputBar({ onInsert, onDelete, onSearch, onDegreeChange }: NumberInputBarProps) {
    const [insertValue, setInsertValue] = useState<string>("");
    const [deleteValue, setDeleteValue] = useState<string>("");
    const [searchValue, setSearchValue] = useState<string>("");
    const [degree, setDegree] = useState<string>("3");

    const handleInsert = () => {
        const num = parseInt(insertValue);
        if (!isNaN(num)) {
            onInsert(num);
            setInsertValue("");
        }
    };

    const handleDelete = () => {
        const num = parseInt(deleteValue);
        if (!isNaN(num)) {
            onDelete(num);
            setDeleteValue("");
        }
    };

    const handleSearch = () => {
        const num = parseInt(searchValue);
        if (!isNaN(num)) {
            onSearch(num);
            setSearchValue("");
        }
    };

    const handleDegreeChange = (newDegree: number) => {
        onDegreeChange(newDegree);
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, type: "degree" | "insert" | "delete" | "search") => {
        if (e.key === "Enter") {
            if (type === "insert") handleInsert();
            if (type === "delete") handleDelete();
            if (type === "search") handleSearch();
            if (type === "degree") handleDegreeChange(parseInt(degree));
        }
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-900 border-t border-gray-700 p-4 flex flex-col sm:flex-row justify-between gap-3 sm:gap-4 z-50">
            {/* Degree Control */}
            <div className="flex items-center max-w-min gap-2">
                <label className="text-gray-300 text-sm font-medium whitespace-nowrap">Degree:</label>
                <input
                    type="number"
                    min="2"
                    max="5"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "degree")}
                    className="w-12 bg-gray-800 text-white text-center border border-gray-600 rounded-lg px-2 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                />
                <button
                    onClick={() => onDegreeChange(parseInt(degree) || 2)}
                    title="Set degree"
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Set
                </button>
            </div>

            {/* Insert */}
            <div className="flex-1 max-w-min flex gap-2">
                <input
                    type="number"
                    value={insertValue}
                    onChange={(e) => setInsertValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "insert")}
                    placeholder="Insert"
                    className="flex-1 max-w-48 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                />
                <button
                    onClick={handleInsert}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Insert
                </button>
            </div>

            {/* Delete */}
            <div className="flex-1 max-w-min flex gap-2">
                <input
                    type="number"
                    value={deleteValue}
                    onChange={(e) => setDeleteValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "delete")}
                    placeholder="Delete"
                    className="flex-1 max-w-48 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                />
                <button
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Delete
                </button>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-min flex gap-2">
                <input
                    type="number"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "search")}
                    placeholder="Search"
                    className="flex-1 max-w-48 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none [-moz-appearance:textfield]"
                />
                <button
                    onClick={handleSearch}
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Search
                </button>
            </div>
        </div>
    );
}