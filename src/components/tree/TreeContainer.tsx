import { useState } from "react";
import BTree from "./BTree";
import { NumberInput } from "../ui/NumberInput";
import { BTree as BTreeClass } from "../../data-structure/bTree";

export function TreeContainer() {
    // Initialize the tree with degree 3 (change as needed)
    const [tree, setTree] = useState<BTreeClass | null>(new BTreeClass(3));

    // Force update to re-render when tree changes
    const [, setTick] = useState(0);
    const refresh = () => setTick((t) => t + 1);

    const handleInsert = (value: number) => {
        tree?.insert(value);
        refresh();
    };

    return (
        <div className="w-full max-w-5xl flex flex-col items-center gap-6 p-4 sm:p-6 md:p-8 bg-gray-900 rounded-xl shadow-xl">
            {/* Input */}
            <NumberInput
                placeholder="Enter number to insert"
                onSubmit={handleInsert}
            />

            {/* Tree */}
            <div className="w-full overflow-x-auto p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="min-w-max">
                    <BTree tree={tree} />
                </div>
            </div>
        </div>
    );
}
