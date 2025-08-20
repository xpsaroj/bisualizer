interface BTreeKeyProps {
    value: number;
}

const BTreeKey: React.FC<BTreeKeyProps> = ({ value }) => {
    return (
        <div className="px-3 py-2 bg-gray-700 border border-gray-600 rounded shadow text-center text-white min-w-[40px]">
            {value}
        </div>
    );
};

export default BTreeKey;
