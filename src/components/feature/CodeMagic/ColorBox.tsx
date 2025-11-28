import { motion } from "framer-motion";
import { useState } from "react";

// 클릭하면 색이 바뀌는 박스
export function ColorBox() {
    const colors = ["#8b5cf6", "#06b6d4", "#f59e0b", "#ec4899", "#10b981"];
    const [colorIndex, setColorIndex] = useState(0);

    return (
        <motion.div
            onClick={() => setColorIndex((i) => (i + 1) % colors.length)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-32 h-32 rounded-2xl cursor-pointer flex items-center justify-center"
            animate={{ backgroundColor: colors[colorIndex] }}
            transition={{ duration: 0.3 }}
            style={{ boxShadow: `0 0 40px ${colors[colorIndex]}50` }}
        >
            <span className="label-sm text-white">클릭해보세요!</span>
        </motion.div>
    );
}