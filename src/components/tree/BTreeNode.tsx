import type { BTreeNodeType } from "../../types/btree";
import BTreeKey from "./BTreeKey";

interface BTreeNodeProps {
    node: BTreeNodeType | null;
}

const BTreeNode: React.FC<BTreeNodeProps> = ({ node }) => {
    if (!node) return null;

    return (
        <div className="flex flex-col items-center">
            {/* Keys */}
            <div className="flex flex-wrap justify-center gap-2 p-3 border-2 border-gray-700 rounded-lg bg-gray-800">
                {node.keys.map((key, idx) => (
                    <BTreeKey key={idx} value={key} />
                ))}
            </div>

            {/* Children */}
            {node.children.length > 0 && (
                <div className="flex flex-wrap justify-center gap-6 mt-6 w-full">
                    {node.children.map((child, idx) => (
                        <BTreeNode key={idx} node={child} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default BTreeNode;