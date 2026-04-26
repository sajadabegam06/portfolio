import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface EncryptedTextProps {
  text: string;
  encryptedClassName?: string;
  revealedClassName?: string;
  revealDelayMs?: number;
  scrambleSpeedMs?: number;
  className?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*<>-_=+";

const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];

export const EncryptedText = ({
  text,
  encryptedClassName,
  revealedClassName,
  revealDelayMs = 80,
  scrambleSpeedMs = 40,
  className,
}: EncryptedTextProps) => {
  const [revealed, setRevealed] = useState<boolean[]>(() => text.split("").map(() => false));
  const [display, setDisplay] = useState<string[]>(() =>
    text.split("").map((c) => (c === " " ? " " : randomChar()))
  );
  const revealedRef = useRef(revealed);
  revealedRef.current = revealed;

  useEffect(() => {
    const scrambleId = window.setInterval(() => {
      setDisplay((prev) =>
        prev.map((c, i) => {
          if (revealedRef.current[i]) return text[i];
          if (text[i] === " ") return " ";
          return randomChar();
        })
      );
    }, scrambleSpeedMs);

    const timeouts: number[] = [];
    text.split("").forEach((_, i) => {
      const t = window.setTimeout(() => {
        setRevealed((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, revealDelayMs * (i + 1));
      timeouts.push(t);
    });

    const stopId = window.setTimeout(() => {
      window.clearInterval(scrambleId);
    }, revealDelayMs * (text.length + 2));

    return () => {
      window.clearInterval(scrambleId);
      window.clearTimeout(stopId);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [text, revealDelayMs, scrambleSpeedMs]);

  return (
    <span className={className} aria-label={text}>
      {display.map((char, i) => (
        <span
          key={i}
          className={cn(
            "transition-colors duration-300",
            revealed[i] ? revealedClassName : encryptedClassName
          )}
        >
          {char}
        </span>
      ))}
    </span>
  );
};

export default EncryptedText;