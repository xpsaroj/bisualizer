import React from "react";
import BTreeNode from "./BTreeNode";
import type { BTreeType } from "../../types/btree";

interface BTreeProps {
    tree: BTreeType | null;
}

const BTree: React.FC<BTreeProps> = ({ tree }) => {
    if (!tree || !tree.root || tree.size === 0)
        return (
            <p className="text-gray-400 text-center mt-6 text-lg">
                The tree is empty.
            </p>
        );

    return (
        <div className="w-full overflow-x-auto py-4 flex justify-center items-start mt-4">
            <div className="flex flex-col items-center min-w-[300px]">
                <BTreeNode node={tree.root} />
            </div>
        </div>
    );
};

export default BTree;