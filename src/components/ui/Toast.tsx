import { useState, useEffect } from "react";

interface ToastProps {
    message: string;
    type?: "success" | "error" | "warning";
    duration?: number; // in ms
    onClose?: () => void;
}

export const Toast: React.FC<ToastProps> = ({
    message,
    type = "success",
    duration = 3000,
    onClose,
}) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            onClose?.();
        }, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    if (!visible) return null;

    const bgColor =
        type === "success"
            ? "bg-green-500"
            : type === "error"
                ? "bg-red-500"
                : "bg-yellow-500";

    return (
        <div
            className={`fixed top-6 right-6 max-w-xs w-auto sm:max-w-sm px-4 py-2 rounded shadow-lg text-white ${bgColor} z-50 break-words`}
        >
            {message}
        </div>
    );
};