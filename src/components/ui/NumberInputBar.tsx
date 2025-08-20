import { useState } from "react";

interface NumberInputBarProps {
    onInsert: (value: number) => void;
    onDelete: (value: number) => void;
    onSearch: (value: number) => void;
}

export function NumberInputBar({ onInsert, onDelete, onSearch }: NumberInputBarProps) {
    const [insertValue, setInsertValue] = useState<string>("");
    const [deleteValue, setDeleteValue] = useState<string>("");
    const [searchValue, setSearchValue] = useState<string>("");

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

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, type: "insert" | "delete" | "search") => {
        if (e.key === "Enter") {
            if (type === "insert") handleInsert();
            if (type === "delete") handleDelete();
            if (type === "search") handleSearch();
        }
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-900 border-t border-gray-700 p-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 z-50">
            {/* Insert */}
            <div className="flex-1 flex gap-2">
                <input
                    type="number"
                    value={insertValue}
                    onChange={(e) => setInsertValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "insert")}
                    placeholder="Insert"
                    className="flex-1 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                />
                <button
                    onClick={handleInsert}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Insert
                </button>
            </div>

            {/* Delete */}
            <div className="flex-1 flex gap-2">
                <input
                    type="number"
                    value={deleteValue}
                    onChange={(e) => setDeleteValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "delete")}
                    placeholder="Delete"
                    className="flex-1 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
                />
                <button
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-colors duration-200"
                >
                    Delete
                </button>
            </div>

            {/* Search */}
            <div className="flex-1 flex gap-2">
                <input
                    type="number"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "search")}
                    placeholder="Search"
                    className="flex-1 bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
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