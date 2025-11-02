import { BTreeNode } from "../data-structure/bTreeNode";

export function search(node: BTreeNode | null, key: number): BTreeNode | null {
    if (!node) return null;

    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
        i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
        return node;
    }

    if (node.isLeaf) {
        return null;
    }

    return search(node.children[i], key);
}

// Get the path of nodes traversed during search
export function searchPath(node: BTreeNode | null, key: number, path: BTreeNode[] = []): BTreeNode[] {
    if (!node) return path;

    path.push(node);

    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) {
        i++;
    }

    if (i < node.keys.length && key === node.keys[i]) {
        return path;
    }

    if (node.isLeaf) {
        return path;
    }

    return searchPath(node.children[i], key, path);
}
