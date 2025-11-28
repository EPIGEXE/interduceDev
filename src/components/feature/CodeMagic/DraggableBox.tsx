import { motion } from "framer-motion";

// 드래그 가능한 박스
export function DraggableBox() {
    return (
        <motion.div
            drag
            dragConstraints={{ left: -80, right: 80, top: -40, bottom: 40 }}
            whileHover={{ scale: 1.1 }}
            whileDrag={{ scale: 1.15 }}
            animate={{
                y: [0, -15, 0],
            }}
            transition={{
                y: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="w-24 h-24 rounded-2xl cursor-grab active:cursor-grabbing flex items-center justify-center"
            style={{
                background: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
                boxShadow: "0 0 30px rgba(139,92,246,0.4)",
            }}
        >
            <span className="label-sm text-white text-center px-2">
                드래그 해보세요!
            </span>
        </motion.div>
    );
}