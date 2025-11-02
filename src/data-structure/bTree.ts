import type { BTreeType } from '../types/btree';
import { BTreeNode } from './bTreeNode';

import { insert } from '../algorithms/insert'
import { search } from '../algorithms/search'
import { deleteKey } from '../algorithms/delete'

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

    insert(key: number) {
        return insert(this, key);
    }

    search(key: number): BTreeNode | null {
        return search(this.root, key);
    }

    delete(key: number): void {
        deleteKey(this, key);
    }
}