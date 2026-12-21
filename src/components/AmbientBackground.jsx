import { motion, useScroll, useSpring } from 'framer-motion';

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#0D7A5F] via-[#C8F169] to-[#D95D39]"
      />
      <div className="fixed inset-0 -z-10 pointer-events-none bg-[#F6F4EE]">
        <div className="absolute inset-0 bg-editorial-lines opacity-70" />
        <div className="absolute -top-40 right-[5%] h-[520px] w-[520px] rounded-full bg-[#DCEBE3]/70 blur-[120px]" />
        <div className="absolute top-[38%] -left-32 h-[420px] w-[420px] rounded-full bg-[#F5E0D5]/60 blur-[110px]" />
      </div>
    </>
  );
}
