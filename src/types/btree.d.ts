export interface BTreeNodeType {
    keys: number[];
    children: BTreeNodeType[];
    isLeaf: boolean;
    degree: number;
}

export interface BTreeType {
    root: BTreeNodeType;
    degree: number;
    height: number;
    size: number;

    insert: (value: number) => void;
    delete: (value: number) => void;
    search: (value: number) => BTreeNodeType | null;
}