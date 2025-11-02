import { motion } from 'framer-motion';
import type { BTreeNodeType } from "../../types/btree";
import BTreeKey from "./BTreeKey";

interface BTreeNodeProps {
    node: BTreeNodeType | null;
    highlightedKeys?: Set<number>;
    highlightedNodes?: Set<BTreeNodeType>;
}

const BTreeNode: React.FC<BTreeNodeProps> = ({
    node,
    highlightedKeys = new Set(),
    highlightedNodes = new Set()
}) => {
    if (!node) return null;

    const isNodeHighlighted = highlightedNodes.has(node);

    return (
        <div className="flex flex-col items-center relative">
            {/* Keys */}
            <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{
                    y: 0,
                    opacity: 1,
                    borderColor: isNodeHighlighted ? '#facc15' : '#374151',
                    boxShadow: isNodeHighlighted ? '0 0 20px rgba(250, 204, 21, 0.5)' : 'none'
                }}
                transition={{ duration: 0.3 }}
                className="flex justify-center gap-2 p-3 border-2 rounded-lg bg-gray-800"
            >
                {node.keys.map((key, idx) => (
                    <BTreeKey
                        key={idx}
                        value={key}
                        isHighlighted={highlightedKeys.has(key)}
                    />
                ))}
            </motion.div>

            {/* Children with connection lines */}
            {node.children.length > 0 && (
                <div className="flex flex-col items-center w-full mt-12">
                    {/* Children nodes container */}
                    <div className="flex justify-center gap-8 w-full relative">
                        {node.children.map((child, idx) => (
                            <div key={idx} className="relative flex-1 flex justify-center">
                                <BTreeNode
                                    node={child}
                                    highlightedKeys={highlightedKeys}
                                    highlightedNodes={highlightedNodes}
                                />
                            </div>
                        ))}
                    </div>

                    {/* SVG for connection lines - positioned absolutely */}
                    <svg
                        className="absolute pointer-events-none"
                        style={{
                            width: '100%',
                            height: '48px',
                            top: '70px',
                            left: '0'
                        }}
                    >
                        {node.children.map((_, idx) => {
                            const totalChildren = node.children.length;
                            // Calculate positions based on flex layout
                            const startX = 50; // Parent center
                            const childX = ((idx + 0.5) / totalChildren) * 100; // Child center

                            return (
                                <motion.line
                                    key={idx}
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.4 }}
                                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                                    x1={`${startX}%`}
                                    y1="0"
                                    x2={`${childX}%`}
                                    y2="48"
                                    stroke="#6b7280"
                                    strokeWidth="2"
                                />
                            );
                        })}
                    </svg>
                </div>
            )}
        </div>
    );
};

export default BTreeNode;