import { motion } from 'framer-motion';

export default function FloatingShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Large central ellipse with brand gradient */}
      <motion.div
        className="absolute"
        style={{
          width: '600px',
          height: '300px',
          background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.15) 0%, rgba(224, 224, 224, 0.1) 50%, rgba(192, 192, 192, 0.05) 100%)',
          borderRadius: '50%',
          top: '30%',
          left: '15%',
          transform: 'rotate(-25deg)',
          border: '1px solid rgba(192, 192, 192, 0.2)',
          boxShadow: '0 0 40px rgba(192, 192, 192, 0.1), 0 0 60px rgba(224, 224, 224, 0.1)',
        }}
        animate={{
          y: [0, -20, 0],
          rotateZ: [-25, -20, -25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Medium ellipse top right */}
      <motion.div
        className="absolute"
        style={{
          width: '400px',
          height: '200px',
          background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.1) 0%, rgba(224, 224, 224, 0.08) 50%, rgba(192, 192, 192, 0.03) 100%)',
          borderRadius: '50%',
          top: '10%',
          right: '10%',
          transform: 'rotate(15deg)',
          border: '1px solid rgba(192, 192, 192, 0.15)',
          boxShadow: '0 0 30px rgba(192, 192, 192, 0.08), 0 0 40px rgba(224, 224, 224, 0.08)',
        }}
        animate={{
          y: [0, 15, 0],
          rotateZ: [15, 20, 15],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Small ellipse bottom */}
      <motion.div
        className="absolute"
        style={{
          width: '300px',
          height: '150px',
          background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.08) 0%, rgba(224, 224, 224, 0.06) 50%, rgba(192, 192, 192, 0.02) 100%)',
          borderRadius: '50%',
          bottom: '20%',
          left: '60%',
          transform: 'rotate(-45deg)',
          border: '1px solid rgba(192, 192, 192, 0.1)',
          boxShadow: '0 0 25px rgba(192, 192, 192, 0.06), 0 0 35px rgba(224, 224, 224, 0.06)',
        }}
        animate={{
          y: [0, -10, 0],
          rotateZ: [-45, -40, -45],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Extra small ellipse top left */}
      <motion.div
        className="absolute"
        style={{
          width: '200px',
          height: '100px',
          background: 'linear-gradient(135deg, rgba(192, 192, 192, 0.06) 0%, rgba(224, 224, 224, 0.04) 50%, rgba(192, 192, 192, 0.01) 100%)',
          borderRadius: '50%',
          top: '60%',
          left: '5%',
          transform: 'rotate(30deg)',
          border: '1px solid rgba(192, 192, 192, 0.08)',
          boxShadow: '0 0 20px rgba(192, 192, 192, 0.04), 0 0 30px rgba(224, 224, 224, 0.04)',
        }}
        animate={{
          y: [0, 12, 0],
          rotateZ: [30, 35, 30],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      {/* Subtle background gradient circles */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(192, 192, 192, 0.03) 0%, rgba(224, 224, 224, 0.02) 50%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}