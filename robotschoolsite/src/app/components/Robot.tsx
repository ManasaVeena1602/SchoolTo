import { motion } from 'framer-motion';
import { useState, useEffect,useRef } from 'react';

interface RobotProps {
  command: string | null;
}

export default function Robot({ command }: RobotProps) {
  const [animate, setAnimate] = useState({
    y: 0,
    rotate: 0,
    scale: 1
  });
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    if (!command) return;

    // Schedule animations asynchronously to avoid synchronous setState inside the effect
    const outer = window.setTimeout(() => {
      // Apply animation based on command
      switch (command) {
        case 'moveForward': {
          const id1 = window.setTimeout(() => setAnimate({ y: -20, rotate: 0, scale: 1 }), 0);
          const id2 = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1 }), 1000);
          timeoutsRef.current.push(id1, id2);
          break;
        }
        case 'turnLeft': {
          const id1 = window.setTimeout(() => setAnimate({ y: 0, rotate: -45, scale: 1 }), 0);
          const id2 = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1 }), 1000);
          timeoutsRef.current.push(id1, id2);
          break;
        }
        case 'turnRight': {
          const id1 = window.setTimeout(() => setAnimate({ y: 0, rotate: 45, scale: 1 }), 0);
          const id2 = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1 }), 1000);
          timeoutsRef.current.push(id1, id2);
          break;
        }
        case 'dance': {
          // Dance animation sequence using chained timeouts so we can clear them on unmount
          const idA = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1.2 }), 0);
          const idB = window.setTimeout(() => setAnimate({ y: -10, rotate: 15, scale: 1 }), 200);
          const idC = window.setTimeout(() => setAnimate({ y: -10, rotate: -15, scale: 1 }), 400);
          const idD = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1.2 }), 600);
          const idE = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1 }), 800);
          timeoutsRef.current.push(idA, idB, idC, idD, idE);
          break;
        }
        default: {
          const id = window.setTimeout(() => setAnimate({ y: 0, rotate: 0, scale: 1 }), 0);
          timeoutsRef.current.push(id);
        }
      }
    }, 0);

    // Track the outer timeout so it can be cleared
    timeoutsRef.current.push(outer);

    return () => {
      // Clear all scheduled timeouts when command changes or component unmounts
      timeoutsRef.current.forEach(id => clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, [command]);

  return (
    <div className="flex justify-center items-center h-64">
      <motion.div
        className="text-8xl"
        animate={animate}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        🤖
      </motion.div>
    </div>
  );
}