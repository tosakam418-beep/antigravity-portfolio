
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface BlobStyle {
  width: number;
  height: number;
  top: string;
  left: string;
}

export const FloatingBlobs: React.FC = () => {
  const [blobs, setBlobs] = useState<BlobStyle[]>([]);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      const generatedBlobs = [...Array(6)].map(() => ({
        width: Math.random() * 400 + 300,
        height: Math.random() * 400 + 300,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
      }));
      setBlobs(generatedBlobs);
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  if (blobs.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      {blobs.map((style, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-[100px] opacity-20"
          style={{
            width: style.width,
            height: style.height,
            backgroundColor: i % 3 === 0 ? '#FFE4E6' : i % 3 === 1 ? '#ECFDF5' : '#EFF6FF',
            top: style.top,
            left: style.left,
          }}
          animate={{
            y: [0, -60, 0],
            x: [0, 40, 0],
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 15 + i * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};
