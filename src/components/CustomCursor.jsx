import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
    const [cursorVariant, setCursorVariant] = useState("default");

    // Use Motion Values for performance (no re-renders on every move)
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smooth trailing effect
    const springConfig = { damping: 25, stiffness: 450, mass: 0.5 };
    const rootX = useSpring(cursorX, springConfig);
    const rootY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [cursorX, cursorY]);

    useEffect(() => {
        const handleMouseOver = (e) => {
            const isClickable = e.target.closest('a') ||
                e.target.closest('button') ||
                e.target.classList.contains('cursor-pointer');

            setCursorVariant(isClickable ? "hover" : "default");
        };

        window.addEventListener("mouseover", handleMouseOver);
        return () => window.removeEventListener("mouseover", handleMouseOver);
    }, []);

    const variants = {
        default: {
            width: 32,
            height: 32,
            backgroundColor: "rgba(129, 140, 248, 0.05)",
            border: "1px solid rgba(129, 140, 248, 0.3)",
        },
        hover: {
            width: 80,
            height: 80,
            backgroundColor: "rgba(129, 140, 248, 0.1)",
            border: "1px solid rgba(129, 140, 248, 0.6)",
        }
    };

    return (
        <motion.div
            className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] hidden md:flex items-center justify-center backdrop-blur-[2px]"
            style={{
                translateX: rootX,
                translateY: rootY,
                left: -16, // Center offset
                top: -16,
                transformOrigin: "center center"
            }}
            variants={variants}
            animate={cursorVariant}
            transition={{ duration: 0.3, ease: "easeOut" }}
        >
            <div className="w-1 h-1 bg-indigo-400 rounded-full opacity-50" />
        </motion.div>
    );
};

export default CustomCursor;
