import type { BTreeType } from '../types/btree';
import { BTreeNode } from './bTreeNode';

export class BTree implements BTreeType {
    root: BTreeNode;
    degree: number;
    height: number;
    size: number;

    constructor(degree: number) {
        this.root = new BTreeNode(degree);
        this.degree = degree;
        this.height = 0;
        this.size = 0;
    }

    insert(key: number): void { }
    search(key: number): BTreeNode | null { return null; }
    delete(key: number): void { }
}