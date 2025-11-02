import { motion } from 'framer-motion';

interface BTreeKeyProps {
    value: number;
    isHighlighted?: boolean;
}

const BTreeKey: React.FC<BTreeKeyProps> = ({ value, isHighlighted = false }) => {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                borderColor: isHighlighted ? '#10b981' : '#4b5563',
                backgroundColor: isHighlighted ? '#047857' : '#374151'
            }}
            transition={{ duration: 0.3 }}
            className="px-3 py-2 border rounded shadow text-center text-white min-w-[40px]"
        >
            {value}
        </motion.div>
    );
};

export default BTreeKey;
