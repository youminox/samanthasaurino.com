"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface AnimatedCharProps {
  char: string;
  range: [number, number];
  progress: MotionValue<number>;
}

function AnimatedChar({ char, range, progress }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-20 select-none" aria-hidden="true">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export default function AnimatedText({
  text,
  className = "",
  style,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.55"],
  });

  const words = text.split(" ");
  const totalChars = text.length;
  let runningIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style} aria-label={text}>
      {words.map((word, wIdx) => {
        const wordStart = runningIndex;
        runningIndex += word.length + 1;

        return (
          <span
            key={`${word}-${wIdx}`}
            className="inline-block whitespace-nowrap mr-[0.28em]"
          >
            {word.split("").map((char, cIdx) => {
              const globalIdx = wordStart + cIdx;
              const start = Math.max(0, globalIdx / totalChars - 0.1);
              const end = Math.min(1, globalIdx / totalChars + 0.05);

              return (
                <AnimatedChar
                  key={`${wIdx}-${cIdx}`}
                  char={char}
                  range={[start, end]}
                  progress={scrollYProgress}
                />
              );
            })}
          </span>
        );
      })}
    </p>
  );
}
