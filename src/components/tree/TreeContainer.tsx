import { useState } from "react";
import BTree from "./BTree";
import { BTree as BTreeClass } from "../../data-structure/bTree";
import { Toast } from "../ui/Toast";

import { NumberInputBar } from "../ui/NumberInputBar";

export function TreeContainer() {
    const [tree, setTree] = useState<BTreeClass | null>(new BTreeClass(3));
    const [toast, setToast] = useState<{ message: string; type?: any } | null>(null);

    // Force update to re-render when tree changes
    const [, setTick] = useState(0);
    const refresh = () => setTick((t) => t + 1);

    const showToast = (
        message: string,
        type: "success" | "error" | "warning" = "success"
    ) => {
        setToast({ message, type });
    };

    const handleInsert = (value: number) => {
        if (!tree) return;

        const existingNode = tree.search(value);
        if (existingNode) {
            showToast(`Value ${value} already exists`, "warning");
            return;
        }

        tree.insert(value);
        showToast(`Inserted ${value}`, "success");
        refresh();
    };

    const handleDelete = (value: number) => {
        if (!tree) return;

        const existingNode = tree.search(value);
        if (!existingNode) {
            showToast(`Value ${value} not found`, "error");
            return;
        }

        tree.delete(value);
        showToast(`Deleted ${value}`, "success");
        refresh();
    };

    const handleSearch = (value: number) => {
        if (!tree) return;

        const node = tree.search(value);
        if (node) {
            showToast(`Value ${value} found`, "success");
        } else {
            showToast(`Value ${value} not found`, "error");
        }
    };

    return (
        <div className="w-full max-w-5xl flex flex-col items-center gap-6 p-4 sm:p-6 md:p-8 bg-gray-900 rounded-xl shadow-xl select-none">
            {/* Tree */}
            <div className="w-full overflow-x-auto p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="min-w-max">
                    <BTree tree={tree} />
                </div>
            </div>

            {/* Bottom bar with Insert / Delete / Search */}
            <NumberInputBar
                onInsert={handleInsert}
                onDelete={handleDelete}
                onSearch={handleSearch}
            />

            {/* Toast */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}