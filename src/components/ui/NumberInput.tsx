import { useState } from "react";

interface NumberInputProps {
    placeholder?: string;
    onSubmit: (value: number) => void;
}

export function NumberInput({ placeholder = "Enter a number", onSubmit }: NumberInputProps) {
    const [value, setValue] = useState<string>("");

    const handleSubmit = () => {
        const num = parseInt(value);
        if (!isNaN(num)) {
            onSubmit(num);
            setValue(""); // clear input after submit
        }
    };

    return (
        <div className="fixed bottom-0 left-0 w-full bg-gray-900 border-t border-gray-700 p-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 z-50">
            <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={placeholder}
                className="flex-1 w-full sm:w-auto bg-gray-800 text-white border border-gray-600 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
            />
            <button
                onClick={handleSubmit}
                className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-colors duration-200"
            >
                Insert
            </button>
        </div>
    );
}
