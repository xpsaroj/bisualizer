import { BTree } from "../data-structure/bTree";
import { BTreeNode } from "../data-structure/bTreeNode";

// clone helper to take snapshots
function cloneNode(node: BTreeNode): BTreeNode {
    const copy = new BTreeNode(node.degree, node.isLeaf);
    copy.keys = [...node.keys];
    copy.children = node.children.map(cloneNode);
    return copy;
}

function cloneTree(tree: BTree): BTree {
    const newTree = new BTree(tree.degree);
    newTree.root = cloneNode(tree.root);
    newTree.height = tree.height;
    newTree.size = tree.size;
    return newTree;
}

export function insert(tree: BTree, value: number): BTree[] {
    const snapshots: BTree[] = [];
    const t = tree.degree;

    function snapshot() {
        snapshots.push(cloneTree(tree));
    }

    let root = tree.root;

    // if root is full, grow the tree in height
    if (root.keys.length === 2 * t - 1) {
        const newRoot = new BTreeNode(t, false);
        newRoot.children.push(root);
        splitChild(newRoot, 0);
        tree.root = newRoot;
        tree.height++;
        insertNonFull(newRoot, value);
    } else {
        insertNonFull(root, value);
    }

    tree.size++;
    snapshot(); // final snapshot
    return snapshots;

    // --- helper functions ---
    function splitChild(parent: BTreeNode, i: number) {
        const y = parent.children[i];
        const z = new BTreeNode(y.degree, y.isLeaf);

        // move last t-1 keys of y to z
        z.keys = y.keys.splice(t);
        const mid = y.keys.pop()!; // middle key goes up

        // move children if not leaf
        if (!y.isLeaf) {
            z.children = y.children.splice(t);
        }

        // insert new child and promoted key
        parent.keys.splice(i, 0, mid);
        parent.children.splice(i + 1, 0, z);

        snapshot();
    }

    function insertNonFull(node: BTreeNode, k: number) {
        let i = node.keys.length - 1;

        if (node.isLeaf) {
            while (i >= 0 && k < node.keys[i]) {
                i--;
            }
            node.keys.splice(i + 1, 0, k);
            snapshot();
        } else {
            while (i >= 0 && k < node.keys[i]) {
                i--;
            }
            i++;
            if (node.children[i].keys.length === 2 * t - 1) {
                splitChild(node, i);
                if (k > node.keys[i]) {
                    i++;
                }
            }
            insertNonFull(node.children[i], k);
        }
    }
}
