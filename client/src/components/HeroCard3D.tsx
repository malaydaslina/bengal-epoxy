import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ShieldCheck, MousePointerClick, Star } from 'lucide-react';
import hero3DImg from "@assets/3d_1773120849402.webp";

export default function HeroCard3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [5, -5]);
  const rotateY = useTransform(x, [-100, 100], [-5, 5]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      x.set(event.clientX - centerX);
      y.set(event.clientY - centerY);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  useEffect(() => {
    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      const beta = event.beta || 0;
      const gamma = event.gamma || 0;
      
      const gyroX = (gamma / 25) * 100;
      const gyroY = (beta / 30) * 100;
      
      x.set(gyroX);
      y.set(gyroY);
    };

    let cleanupTouch: (() => void) | null = null;

    if (typeof window !== 'undefined' && typeof window.DeviceOrientationEvent !== 'undefined') {
      const DeviceOrientationEventAny = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<string>;
      };

      if (typeof DeviceOrientationEventAny.requestPermission === 'function') {
        const onFirstTouch = () => {
          DeviceOrientationEventAny.requestPermission?.()
            .then((perm) => {
              if (perm === 'granted') {
                window.addEventListener('deviceorientation', handleDeviceOrientation);
              }
            })
            .catch(() => {});
        };
        window.addEventListener('touchstart', onFirstTouch, { once: true });
        cleanupTouch = () => window.removeEventListener('touchstart', onFirstTouch);
      } else {
        window.addEventListener('deviceorientation', handleDeviceOrientation);
      }
    }

    return () => {
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      if (cleanupTouch) cleanupTouch();
    };
  }, [x, y]);

  return (
    <motion.div 
      className="relative perspective-[2000px] z-10 w-full max-w-lg mx-auto"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
    >
      <motion.div 
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full aspect-[4/3] rounded-3xl border border-blue-500/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-visible"
      >
        <div className="absolute inset-0 rounded-3xl overflow-hidden bg-slate-900">
          <img 
            src={hero3DImg} 
            alt="Premium 3D Epoxy Floor" 
            className="w-full h-full object-cover"
            decoding="async"
            fetchPriority="high"
          />
          
          <motion.div 
            className="absolute inset-0 z-10 pointer-events-none"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ 
              x: ["100%", "-100%"],
              opacity: [0, 0.3, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut",
              repeatDelay: 2
            }}
            style={{
              background: "linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 via-transparent to-orange-500/10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-40 pointer-events-none" />
        </div>

        <motion.div 
          style={{ transform: "translateZ(50px)" }}
          className="absolute -top-6 -right-6 bg-[#0a0f1c] border border-blue-800 p-4 rounded-2xl shadow-2xl flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-blue-900/50 rounded-full flex items-center justify-center text-blue-400">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Guarantee</p>
            <p className="text-white font-bold">20 Years Bond </p>
            <div className="flex items-center gap-0.5 mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-yellow-400 text-yellow-400 drop-shadow-sm" />
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div 
          style={{ transform: "translateZ(80px)" }}
          className="absolute -bottom-8 -left-8 bg-gradient-to-br from-orange-500 to-orange-700 p-6 rounded-3xl shadow-[0_20px_40px_rgba(234,88,12,0.4)] max-w-[200px]"
        >
          <p className="text-white font-serif italic text-lg leading-tight mb-2">
            "মার্বেলের চেয়েও সুন্দর, পাথরের চেয়েও শক্ত।"
          </p>
          <p className="text-orange-200 text-xs font-bold uppercase tracking-wider">- Bengal Epoxy</p>
        </motion.div>
      </motion.div>
      
      <div className="mt-16 text-center flex justify-center items-center gap-2 text-blue-400 text-xs uppercase tracking-widest font-bold">
        <MousePointerClick size={16} className="animate-bounce" /> Hover image to interact
      </div>
    </motion.div>
  );
}

