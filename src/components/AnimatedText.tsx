import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  // Set up scroll tracking for the paragraph element
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");
  const totalChars = characters.length;

  return (
    <p
      ref={containerRef}
      className={`relative inline-flex flex-wrap justify-center ${className}`}
      style={style}
    >
      {characters.map((char, index) => {
        // Calculate the range for this specific character
        const startRange = index / totalChars;
        const endRange = (index + 1) / totalChars;

        // Map scroll progress to opacity for this character
        // Go from 0.2 to 1.0 opacity
        const opacity = useTransform(
          scrollYProgress,
          [startRange, endRange],
          [0.2, 1.0]
        );

        return (
          <span key={index} className="relative inline-block whitespace-pre">
            {/* Invisible placeholder for layout flow */}
            <span className="opacity-0">{char}</span>
            {/* Absolutely positioned animated span */}
            <motion.span
              style={{ opacity }}
              className="absolute top-0 left-0"
            >
              {char}
            </motion.span>
          </span>
        );
      })}
    </p>
  );
};

export default AnimatedText;
