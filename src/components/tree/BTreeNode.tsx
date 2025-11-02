import { motion } from 'framer-motion';
import { useRef, useLayoutEffect, useState } from 'react';
import type { BTreeNodeType } from "../../types/btree";
import BTreeKey from "./BTreeKey";

interface BTreeNodeProps {
    node: BTreeNodeType | null;
    highlightedKeys?: Set<number>;
    highlightedNodes?: Set<BTreeNodeType>;
}

interface LineCoords {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}

const BTreeNode: React.FC<BTreeNodeProps> = ({
    node,
    highlightedKeys = new Set(),
    highlightedNodes = new Set()
}) => {
    if (!node) return null;

    const isNodeHighlighted = highlightedNodes.has(node);
    const containerRef = useRef<HTMLDivElement>(null);
    const parentNodeRef = useRef<HTMLDivElement>(null);
    const childRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [lines, setLines] = useState<LineCoords[]>([]);

useLayoutEffect(() => {
        if (!containerRef.current || !parentNodeRef.current || node.children.length === 0) {
            return;
        }

        const calculateLines = () => {
            if (!containerRef.current || !parentNodeRef.current) return;

            const parentRect = parentNodeRef.current.getBoundingClientRect();
            const containerRect = containerRef.current.getBoundingClientRect();

            const parentCenterX = parentRect.left - containerRect.left + parentRect.width / 2;
            const parentBottom = parentRect.bottom - containerRect.top;

            const newLines: LineCoords[] = [];

            childRefs.current.forEach((childRef) => {
                if (childRef) {
                    // Find the first child node element (the motion.div with the gray box)
                    const childNodeEl = childRef.firstElementChild as HTMLElement;
                    if (childNodeEl) {
                        const childRect = childNodeEl.getBoundingClientRect();
                        const childCenterX = childRect.left - containerRect.left + childRect.width / 2;
                        const childTop = childRect.top - containerRect.top;

                        newLines.push({
                            x1: parentCenterX,
                            y1: parentBottom,
                            x2: childCenterX,
                            y2: childTop
                        });
                    }
                }
            });

            setLines(newLines);
        };

        // Initial calculation with a delay to ensure everything is rendered
        const timer = setTimeout(calculateLines, 100);

        // Recalculate on window resize
        window.addEventListener('resize', calculateLines);

        // Use ResizeObserver to detect layout changes
        const resizeObserver = new ResizeObserver(() => {
            setTimeout(calculateLines, 10);
        });
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => {
            window.removeEventListener('resize', calculateLines);
            clearTimeout(timer);
            resizeObserver.disconnect();
        };
    }, [node.children.length, node.keys]);

    return (
        <div ref={containerRef} className="flex flex-col items-center relative">
            {/* Keys */}
            <motion.div
                ref={parentNodeRef}
                initial={{ y: -10, opacity: 0 }}
                animate={{
                    y: 0,
                    opacity: 1,
                    borderColor: isNodeHighlighted ? '#facc15' : '#374151',
                    boxShadow: isNodeHighlighted ? '0 0 20px rgba(250, 204, 21, 0.5)' : 'none'
                }}
                transition={{ duration: 0.3 }}
                className="flex justify-center gap-2 p-3 border-2 rounded-lg bg-gray-800 relative z-10"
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
                <>
                    {/* SVG for connection lines */}
                    <svg
                        className="absolute pointer-events-none z-0"
                        style={{
                            width: '100%',
                            height: '100%',
                            top: 0,
                            left: 0,
                            overflow: 'visible'
                        }}
                    >
                        {lines.map((line, idx) => (
                            <motion.line
                                key={idx}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.4 }}
                                transition={{ duration: 0.3, delay: idx * 0.05 }}
                                x1={line.x1}
                                y1={line.y1}
                                x2={line.x2}
                                y2={line.y2}
                                stroke="#6b7280"
                                strokeWidth="2"
                            />
                        ))}
                    </svg>

                    {/* Children nodes container */}
                    <div className="flex justify-center gap-8 w-full mt-12 relative z-10">
                        {node.children.map((child, idx) => (
                            <div
                                key={idx}
                                ref={(el) => { childRefs.current[idx] = el; }}
                                className="flex-1 flex justify-center"
                            >
                                <BTreeNode
                                    node={child}
                                    highlightedKeys={highlightedKeys}
                                    highlightedNodes={highlightedNodes}
                                />
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default BTreeNode;