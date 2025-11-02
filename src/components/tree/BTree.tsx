import React from "react";
import BTreeNode from "./BTreeNode";
import type { BTreeType, BTreeNodeType } from "../../types/btree";

interface BTreeProps {
    tree: BTreeType | null;
    highlightedKeys?: Set<number>;
    highlightedNodes?: Set<BTreeNodeType>;
}

const BTree: React.FC<BTreeProps> = ({
    tree,
    highlightedKeys = new Set(),
    highlightedNodes = new Set()
}) => {
    if (!tree || !tree.root || tree.size === 0)
        return (
            <p className="text-gray-400 text-center my-11 text-lg">
                The tree is empty.
            </p>
        );

    return (
        <div className="w-full overflow-x-auto py-4 flex justify-center items-start mt-4">
            <div className="flex flex-col items-center min-w-[300px]">
                <BTreeNode
                    node={tree.root}
                    highlightedKeys={highlightedKeys}
                    highlightedNodes={highlightedNodes}
                />
            </div>
        </div>
    );
};

export default BTree;