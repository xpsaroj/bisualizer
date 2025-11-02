import { BTree } from "../data-structure/bTree";
import { BTreeNode } from "../data-structure/bTreeNode";

export function deleteKey(tree: BTree, key: number): void {
    const t = tree.degree;

    function deleteFromNode(node: BTreeNode, k: number) {
        let idx = 0;
        while (idx < node.keys.length && node.keys[idx] < k) {
            idx++;
        }

        if (idx < node.keys.length && node.keys[idx] === k) {
            if (node.isLeaf) {
                removeFromLeaf(node, idx);
            } else {
                removeFromNonLeaf(node, idx);
            }
        } else {
            if (node.isLeaf) {
                return;
            }

            const isInLastChild = idx === node.keys.length;

            if (node.children[idx].keys.length < t) {
                fill(node, idx);
            }

            if (isInLastChild && idx > node.keys.length) {
                deleteFromNode(node.children[idx - 1], k);
            } else {
                deleteFromNode(node.children[idx], k);
            }
        }
    }

    function removeFromLeaf(node: BTreeNode, idx: number) {
        node.keys.splice(idx, 1);
    }

    function removeFromNonLeaf(node: BTreeNode, idx: number) {
        const k = node.keys[idx];

        if (node.children[idx].keys.length >= t) {
            const pred = getPredecessor(node, idx);
            node.keys[idx] = pred;
            deleteFromNode(node.children[idx], pred);
        } else if (node.children[idx + 1].keys.length >= t) {
            const succ = getSuccessor(node, idx);
            node.keys[idx] = succ;
            deleteFromNode(node.children[idx + 1], succ);
        } else {
            merge(node, idx);
            deleteFromNode(node.children[idx], k);
        }
    }

    function getPredecessor(node: BTreeNode, idx: number): number {
        let curr = node.children[idx];
        while (!curr.isLeaf) {
            curr = curr.children[curr.children.length - 1];
        }
        return curr.keys[curr.keys.length - 1];
    }

    function getSuccessor(node: BTreeNode, idx: number): number {
        let curr = node.children[idx + 1];
        while (!curr.isLeaf) {
            curr = curr.children[0];
        }
        return curr.keys[0];
    }

    function fill(node: BTreeNode, idx: number) {
        if (idx !== 0 && node.children[idx - 1].keys.length >= t) {
            borrowFromPrev(node, idx);
        } else if (idx !== node.keys.length && node.children[idx + 1].keys.length >= t) {
            borrowFromNext(node, idx);
        } else {
            if (idx !== node.keys.length) {
                merge(node, idx);
            } else {
                merge(node, idx - 1);
            }
        }
    }

    function borrowFromPrev(node: BTreeNode, childIdx: number) {
        const child = node.children[childIdx];
        const sibling = node.children[childIdx - 1];

        child.keys.unshift(node.keys[childIdx - 1]);

        if (!child.isLeaf) {
            child.children.unshift(sibling.children.pop()!);
        }

        node.keys[childIdx - 1] = sibling.keys.pop()!;
    }

    function borrowFromNext(node: BTreeNode, childIdx: number) {
        const child = node.children[childIdx];
        const sibling = node.children[childIdx + 1];

        child.keys.push(node.keys[childIdx]);

        if (!child.isLeaf) {
            child.children.push(sibling.children.shift()!);
        }

        node.keys[childIdx] = sibling.keys.shift()!;
    }

    function merge(node: BTreeNode, idx: number) {
        const child = node.children[idx];
        const sibling = node.children[idx + 1];

        child.keys.push(node.keys[idx]);
        child.keys.push(...sibling.keys);

        if (!child.isLeaf) {
            child.children.push(...sibling.children);
        }

        node.keys.splice(idx, 1);
        node.children.splice(idx + 1, 1);
    }

    deleteFromNode(tree.root, key);

    if (tree.root.keys.length === 0) {
        if (!tree.root.isLeaf && tree.root.children.length > 0) {
            tree.root = tree.root.children[0];
            tree.height--;
        }
    }

    tree.size--;
}
