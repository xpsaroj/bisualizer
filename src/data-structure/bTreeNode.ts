import type { BTreeNodeType } from '../types/btree';

export class BTreeNode implements BTreeNodeType {
    keys: number[];
    children: BTreeNodeType[];
    isLeaf: boolean;
    degree: number;

    constructor(degree: number, isLeaf: boolean = true) {
        this.keys = [];
        this.children = [];
        this.isLeaf = isLeaf;
        this.degree = degree;
    }
}