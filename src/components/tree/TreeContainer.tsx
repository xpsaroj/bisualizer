import { useState } from "react";
import BTree from "./BTree";
import { BTree as BTreeClass } from "../../data-structure/bTree";
import { BTreeNode as BTreeNodeClass } from "../../data-structure/bTreeNode";
import { Toast } from "../ui/Toast";
import { searchPath } from "../../algorithms/search";
import { NumberInputBar } from "../ui/NumberInputBar";

export function TreeContainer() {
    const [tree, setTree] = useState<BTreeClass | null>(new BTreeClass(3));
    const [toast, setToast] = useState<{ message: string; type?: any } | null>(null);
    const [highlightedKeys, setHighlightedKeys] = useState<Set<number>>(new Set());
    const [highlightedNodes, setHighlightedNodes] = useState<Set<BTreeNodeClass>>(new Set());

    // Force update to re-render when tree changes
    const [, setTick] = useState(0);
    const refresh = () => setTick((t) => t + 1);

    const showToast = (
        message: string,
        type: "success" | "error" | "warning" = "success"
    ) => {
        setToast({ message, type });
    };

    const animatePath = async (path: BTreeNodeClass[]) => {
        for (let i = 0; i < path.length; i++) {
            setHighlightedNodes(new Set(path.slice(0, i + 1)));
            await new Promise(resolve => setTimeout(resolve, 400));
        }
    };

    const handleInsert = async (value: number) => {
        if (!tree) return;

        const existingNode = tree.search(value);
        if (existingNode) {
            showToast(`Value ${value} already exists`, "warning");
            return;
        }

        // Animate the path where value will be inserted
        const path = searchPath(tree.root, value);
        await animatePath(path);

        tree.insert(value);
        setHighlightedKeys(new Set([value]));
        showToast(`Inserted ${value}`, "success");
        refresh();

        // Clear highlights
        setTimeout(() => {
            setHighlightedKeys(new Set());
            setHighlightedNodes(new Set());
        }, 1500);
    };

    const handleDelete = async (value: number) => {
        if (!tree) return;

        const existingNode = tree.search(value);
        if (!existingNode) {
            showToast(`Value ${value} not found`, "error");
            return;
        }

        // Animate the path to the value
        const path = searchPath(tree.root, value);
        await animatePath(path);
        setHighlightedKeys(new Set([value]));

        await new Promise(resolve => setTimeout(resolve, 500));

        tree.delete(value);
        showToast(`Deleted ${value}`, "success");
        setHighlightedKeys(new Set());
        setHighlightedNodes(new Set());
        refresh();
    };

    const handleSearch = async (value: number) => {
        if (!tree) return;

        const path = searchPath(tree.root, value);
        await animatePath(path);

        const node = tree.search(value);
        if (node) {
            setHighlightedKeys(new Set([value]));
            showToast(`Value ${value} found`, "success");

            // Clear highlights after 2 seconds
            setTimeout(() => {
                setHighlightedKeys(new Set());
                setHighlightedNodes(new Set());
            }, 2000);
        } else {
            setHighlightedKeys(new Set());
            setHighlightedNodes(new Set());
            showToast(`Value ${value} not found`, "error");
        }
    };

    const handleDegreeChange = (newDegree: number) => {
        // Limit degree between 2 and 5
        if (newDegree < 2 || newDegree > 5) {
            showToast("Degree must be between 2 and 5", "error");
            return;
        }
        setTree(new BTreeClass(newDegree));
        setHighlightedKeys(new Set());
        setHighlightedNodes(new Set());
        showToast(`Tree reset with degree ${newDegree}`, "success");
        refresh();
    };

    return (
        <div className="w-full flex flex-col items-center gap-6 p-4 sm:p-6 md:p-8 bg-gray-900 rounded-xl shadow-xl select-none">
            {/* Tree */}
            <div className="w-full overflow-x-auto p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="min-w-max">
                    <BTree
                        tree={tree}
                        highlightedKeys={highlightedKeys}
                        highlightedNodes={highlightedNodes}
                    />
                </div>
            </div>

            {/* Bottom bar with Insert / Delete / Search */}
            <NumberInputBar
                onInsert={handleInsert}
                onDelete={handleDelete}
                onSearch={handleSearch}
                onDegreeChange={handleDegreeChange}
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