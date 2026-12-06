import React, { useEffect, useRef, useState } from 'react';
import topImg from "@assets/top_l_1783187570414.png";
import designImg from "@assets/design_l_1773334642896.webp";
import baseImg from "@assets/base_l_1773334642896.webp";
import screedImg from "@assets/screed_l_1773334642896.webp";
import primerImg from "@assets/primer_l_1773334642897.webp";
import concreteImg from "@assets/concret_1773334642895.webp";
import { cn } from "@/lib/utils";

const LAYERS = ['primer','screed','base','design','top'];
const NAMES  = {top:'Top Coat',design:'Design Layer',base:'Base Coat',screed:'Screed',primer:'Primer'};
const THICK  = {primer:18,screed:18,base:18,design:18,top:18};
const IMAGES = {top: topImg, design: designImg, base: baseImg, screed: screedImg, primer: primerImg};

function buildStacked() {
  let z=0;const p: any={};
  LAYERS.forEach(l=>{p[l]={tx:-125,ty:-125,tz:z};z+=THICK[l as keyof typeof THICK];});
  return p;
}
function buildExploded() {
  let z=0;const p: any={};
  LAYERS.forEach(l=>{p[l]={tx:-125,ty:-125,tz:z};z+=90;});
  return p;
}

const S=buildStacked(),E=buildExploded();
const lerp=(a: number,b: number,t: number)=>a+(b-a)*t;
const ease=(t: number)=>t<.5?2*t*t:-1+(4-2*t)*t;
const clamp=(v: number,a: number,b: number)=>Math.min(b,Math.max(a,v));

export default function EpoxyLayers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const hoveredLayerRef = useRef<string | null>(null);
  hoveredLayerRef.current = hoveredLayer;

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      const inView = rect.top <= windowHeight && rect.bottom >= 0;
      setIsInView(inView);

      if (!inView) return;

      const totalScroll = rect.height - windowHeight;
      const currentScroll = -rect.top;
      
      const p = clamp(currentScroll / totalScroll, 0, 1);
      setProgress(p);
      
      const ep = ease(clamp(p * 1.18, 0, 1));
      
      const isoGroup = document.getElementById('isoGroup');
      if (isoGroup) {
        isoGroup.style.transform = `rotateX(${lerp(57,50,ep)}deg) rotateZ(${lerp(-45,-43,ep)}deg)`;
      }

      LAYERS.forEach(layer => {
        const s = S[layer];
        const e = E[layer];
        const el = document.getElementById(`lc-${layer}`);
        if (el) {
          el.style.transform = `translate3d(${lerp(s.tx,e.tx,ep)}px,${lerp(s.ty,e.ty,ep)}px,${lerp(s.tz,e.tz,ep)}px)`;
        }
      });
      
      const pFocal = p > 0.03 ? LAYERS[clamp(Math.round((1-ep)*(LAYERS.length-1)),0,LAYERS.length-1)] : null;
      if (!hoveredLayerRef.current) {
        setActiveLayer(pFocal);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll(); // Initial call
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (hoveredLayer) {
      setActiveLayer(hoveredLayer);
    }
  }, [hoveredLayer]);

  const focal = activeLayer;
  const isSticky = progress > 0 && progress < 0.99 && isInView;

  return (
    <section className="relative bg-background text-foreground font-sans" id="engineered-system">
      <div 
        className={cn(
          "fixed top-0 left-0 h-[3px] bg-gradient-to-r from-orange-500 to-orange-700 z-[999] transition-opacity duration-300",
          isSticky ? "opacity-100" : "opacity-0"
        )} 
        style={{ width: `${progress * 100}%` }} 
      />
      
      <div ref={containerRef} style={{ height: '400vh' }}>
        <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
          
          {/* LEFT: ISO 3D scene */}
          <div className="w-full md:w-[55%] h-[45vh] md:h-full flex items-center justify-center relative overflow-hidden bg-[radial-gradient(ellipse_70%_65%_at_50%_55%,hsl(var(--muted))_0%,hsl(var(--background))_100%)] z-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.06)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none opacity-50" />
            <div className="absolute bottom-[17%] left-1/2 -translate-x-[48%] w-[280px] h-[45px] bg-[radial-gradient(ellipse,rgba(0,0,0,0.1)_0%,transparent_70%)] blur-[20px] pointer-events-none" />
            
            {/* ORANGE BLUR HUE */}
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/30 blur-[60px] md:blur-[100px] pointer-events-none transition-all duration-100 ease-out"
              style={{
                width: `${200 + progress * 500}px`,
                height: `${200 + progress * 500}px`,
                opacity: 0.1 + progress * 0.5
              }}
            />
            
            <div className="perspective-[2000px] [perspective-origin:50%_36%] w-[280px] h-[280px] md:w-[400px] md:h-[400px] relative mt-12 md:mt-0">
              <div
                className="absolute inset-0"
                style={{ transformStyle: 'preserve-3d', transform: 'rotateX(57deg) rotateZ(-45deg)' }}
              >
                <div 
                  className="absolute w-[250px] h-[250px] left-1/2 top-1/2" 
                  style={{ transformStyle: 'preserve-3d', transform: 'translate3d(-125px,-125px,-100px)' }}
                >
                  <img 
                    src={concreteImg} 
                    alt="Concrete Base" 
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none drop-shadow-2xl scale-[1.8]"
                    style={{ 
                      transform: 'rotateZ(45deg) rotateX(-57deg)',
                      transformOrigin: 'center center',
                      maskImage: 'linear-gradient(to top, transparent 30%, black 60%)', WebkitMaskImage: 'linear-gradient(to top, transparent 5%, black 40%)'
                    }}
                  />
                </div>
              </div>

              <div id="isoGroup" className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(57deg) rotateZ(-45deg)' }}>
                
                {/* LAYER CARDS */}
                {LAYERS.map((l) => (
                  <div 
                    key={l}
                    id={`lc-${l}`}
                    className="absolute w-[250px] h-[250px] left-1/2 top-1/2 cursor-pointer transition-[filter,opacity] duration-300"
                    style={{ transformStyle: 'preserve-3d' }}
                    onClick={() => setActiveLayer(l)}
                    onMouseEnter={() => setHoveredLayer(l)}
                    onMouseLeave={() => setHoveredLayer(null)}
                  >
                    <img 
                      src={IMAGES[l as keyof typeof IMAGES]} 
                      alt={NAMES[l as keyof typeof NAMES]} 
                      className={cn(
                        "absolute inset-0 w-full h-full object-contain transition-all duration-300 pointer-events-none drop-shadow-xl",
                        focal === l ? "opacity-100 scale-[1.6]" : "opacity-90 scale-[1.05]"
                      )}
                      style={{ 
                        transform: 'rotateZ(45deg) rotateX(-57deg)',
                        transformOrigin: 'center center'
                      }}
                    />
                    
                    {/* GLASS ANIMATION FOR TOP COAT */}
                    {l === 'top' && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[20px]" style={{
                        maskImage: `url(${topImg})`,
                        maskSize: 'contain',
                        maskPosition: 'center',
                        maskRepeat: 'no-repeat',
                        WebkitMaskImage: `url(${topImg})`,
                        WebkitMaskSize: 'contain',
                        WebkitMaskPosition: 'center',
                        WebkitMaskRepeat: 'no-repeat',
                        transform: 'rotateZ(45deg) rotateX(-57deg) scale(1.1)',
                        transformOrigin: 'center center'
                      }}>
                        <div className="absolute top-0 -left-[100%] w-[150%] h-full bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-12 animate-glass-sweep" />
                      </div>
                    )}
                  </div>
                ))}

              </div>
            </div>
            <div 
              className={cn(
                "absolute bottom-[24px] md:bottom-[36px] left-1/2 -translate-x-1/2 bg-foreground text-background font-display text-[13px] font-semibold tracking-wider px-[20px] py-[7px] rounded-full transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-lg z-20",
                focal ? "opacity-100" : "opacity-0"
              )}
            >
              {focal && NAMES[focal as keyof typeof NAMES]}
            </div>
          </div>

          {/* RIGHT: Layer info panel */}
          <div className="w-full md:w-[45%] h-[55vh] md:h-full flex flex-col justify-center px-6 md:px-[52px] border-t md:border-t-0 md:border-l border-border/40 bg-background z-20">
            <div className="mb-[24px] md:mb-[36px]">
              <div className="text-[10px] tracking-[0.16em] uppercase font-semibold mb-[10px] text-[#ff8904]">
                প্রযুক্তিগত কাঠামো • Engineered System
              </div>
              <h2 className="font-display font-bold text-3xl md:text-[clamp(28px,3vw,42px)] leading-[1.08] text-foreground">
                Five layers.<br/><em className="italic font-light text-muted-foreground">One perfect</em><br/>floor.
              </h2>
              <p className="mt-[14px] text-[13px] text-muted-foreground leading-[1.6] max-w-[320px] hidden sm:block">
                Scroll to explore each structural layer of our premium epoxy system — from deep-penetrating bonding primer to the final scratch-resistant gloss coat.
              </p>
            </div>

            <div className="flex flex-col gap-[4px]">
              {/* Top Coat */}
              <div 
                className={cn(
                  "flex items-center gap-[14px] p-[10px_14px] md:p-[12px_14px] rounded-[16px] cursor-pointer transition-all duration-300 border",
                  focal === 'top' ? "bg-muted/50 border-border md:translate-x-[8px] shadow-sm" : "border-transparent hover:bg-muted/30 hover:border-border/50 hover:md:translate-x-[4px]"
                )}
                onClick={() => setActiveLayer('top')}
                onMouseEnter={() => setHoveredLayer('top')}
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-[10px] shrink-0 border border-border/50 overflow-hidden bg-slate-50 flex items-center justify-center p-1">
                  <img src={topImg} className="w-full h-full object-contain scale-[1.7] drop-shadow-sm" style={{ transform: 'rotateZ(45deg) rotateX(-57deg)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-[13px] md:text-[15px] text-foreground mb-[2px]">Top Coat</div>
                  <div className="text-[10px] md:text-[12px] text-muted-foreground leading-[1.4]">Crystal-clear gloss protection</div>
                </div>
                <span className={cn(
                  "font-display text-[18px] md:text-[22px] font-light italic shrink-0 transition-colors",
                  focal === 'top' ? "text-orange-500" : "text-muted/60"
                )}>01</span>
              </div>

              {/* Design Layer */}
              <div 
                className={cn(
                  "flex items-center gap-[14px] p-[10px_14px] md:p-[12px_14px] rounded-[16px] cursor-pointer transition-all duration-300 border",
                  focal === 'design' ? "bg-muted/50 border-border md:translate-x-[8px] shadow-sm" : "border-transparent hover:bg-muted/30 hover:border-border/50 hover:md:translate-x-[4px]"
                )}
                onClick={() => setActiveLayer('design')}
                onMouseEnter={() => setHoveredLayer('design')}
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-[10px] shrink-0 border border-border/50 overflow-hidden bg-slate-800 flex items-center justify-center p-1">
                   <img src={designImg} className="w-full h-full object-contain scale-[1.7] drop-shadow-sm" style={{ transform: 'rotateZ(45deg) rotateX(-57deg)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-[13px] md:text-[15px] text-foreground mb-[2px]">Design Layer</div>
                  <div className="text-[10px] md:text-[12px] text-muted-foreground leading-[1.4]">Artistic metallic or Alpona finish</div>
                </div>
                <span className={cn(
                  "font-display text-[18px] md:text-[22px] font-light italic shrink-0 transition-colors",
                  focal === 'design' ? "text-orange-500" : "text-muted/60"
                )}>02</span>
              </div>

              {/* Base */}
              <div 
                className={cn(
                  "flex items-center gap-[14px] p-[10px_14px] md:p-[12px_14px] rounded-[16px] cursor-pointer transition-all duration-300 border",
                  focal === 'base' ? "bg-muted/50 border-border md:translate-x-[8px] shadow-sm" : "border-transparent hover:bg-muted/30 hover:border-border/50 hover:md:translate-x-[4px]"
                )}
                onClick={() => setActiveLayer('base')}
                onMouseEnter={() => setHoveredLayer('base')}
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-[10px] shrink-0 border border-border/50 overflow-hidden bg-zinc-900 flex items-center justify-center p-1">
                   <img src={baseImg} className="w-full h-full object-contain scale-[1.7] drop-shadow-sm" style={{ transform: 'rotateZ(45deg) rotateX(-57deg)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-[13px] md:text-[15px] text-foreground mb-[2px]">Base Coat</div>
                  <div className="text-[10px] md:text-[12px] text-muted-foreground leading-[1.4]">High-build pigmented structural base</div>
                </div>
                <span className={cn(
                  "font-display text-[18px] md:text-[22px] font-light italic shrink-0 transition-colors",
                  focal === 'base' ? "text-orange-500" : "text-muted/60"
                )}>03</span>
              </div>

              {/* Screed */}
              <div 
                className={cn(
                  "flex items-center gap-[14px] p-[10px_14px] md:p-[12px_14px] rounded-[16px] cursor-pointer transition-all duration-300 border",
                  focal === 'screed' ? "bg-muted/50 border-border md:translate-x-[8px] shadow-sm" : "border-transparent hover:bg-muted/30 hover:border-border/50 hover:md:translate-x-[4px]"
                )}
                onClick={() => setActiveLayer('screed')}
                onMouseEnter={() => setHoveredLayer('screed')}
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-[10px] shrink-0 border border-border/50 overflow-hidden bg-stone-700 flex items-center justify-center p-1">
                   <img src={screedImg} className="w-full h-full object-contain scale-[1.7] drop-shadow-sm" style={{ transform: 'rotateZ(45deg) rotateX(-57deg)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-[13px] md:text-[15px] text-foreground mb-[2px]">Screed</div>
                  <div className="text-[10px] md:text-[12px] text-muted-foreground leading-[1.4]">Self-levelling compound — eliminates dips</div>
                </div>
                <span className={cn(
                  "font-display text-[18px] md:text-[22px] font-light italic shrink-0 transition-colors",
                  focal === 'screed' ? "text-orange-500" : "text-muted/60"
                )}>04</span>
              </div>

              {/* Primer */}
              <div 
                className={cn(
                  "flex items-center gap-[14px] p-[10px_14px] md:p-[12px_14px] rounded-[16px] cursor-pointer transition-all duration-300 border",
                  focal === 'primer' ? "bg-muted/50 border-border md:translate-x-[8px] shadow-sm" : "border-transparent hover:bg-muted/30 hover:border-border/50 hover:md:translate-x-[4px]"
                )}
                onClick={() => setActiveLayer('primer')}
                onMouseEnter={() => setHoveredLayer('primer')}
                onMouseLeave={() => setHoveredLayer(null)}
              >
                <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-[10px] shrink-0 border border-border/50 overflow-hidden bg-amber-800 flex items-center justify-center p-1">
                   <img src={primerImg} className="w-full h-full object-contain scale-[1.7] drop-shadow-sm" style={{ transform: 'rotateZ(45deg) rotateX(-57deg)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-[13px] md:text-[15px] text-foreground mb-[2px]">Primer</div>
                  <div className="text-[10px] md:text-[12px] text-muted-foreground leading-[1.4]">Deep-penetrating bonding grip</div>
                </div>
                <span className={cn(
                  "font-display text-[18px] md:text-[22px] font-light italic shrink-0 transition-colors",
                  focal === 'primer' ? "text-orange-500" : "text-muted/60"
                )}>05</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Side Track */}
      <div 
        className={cn(
          "fixed right-[12px] md:right-[24px] top-1/2 -translate-y-1/2 flex flex-col items-center gap-[8px] z-[100] transition-opacity duration-300 pointer-events-none md:pointer-events-auto",
          isSticky ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="w-[2px] h-[40px] md:h-[60px] bg-border rounded-[2px] overflow-hidden">
          <div className="w-full bg-foreground rounded-[2px] transition-[height] duration-100 ease-linear" style={{ height: `${progress * 100}%` }} />
        </div>
        <div className="flex flex-col gap-[6px] pointer-events-auto">
          {LAYERS.slice().reverse().map((l, i) => {
            const fi = focal ? LAYERS.length - 1 - LAYERS.indexOf(focal) : -1;
            return (
              <div 
                key={l}
                className={cn(
                  "w-[6px] h-[6px] md:w-[8px] md:h-[8px] rounded-full cursor-pointer transition-all duration-200 border-[1.5px] border-transparent",
                  fi === i ? "bg-orange-500 scale-[1.3] shadow-[0_0_8px_rgba(249,115,22,0.5)]" : "bg-muted-foreground/30 hover:bg-muted-foreground"
                )}
                onClick={() => {
                  if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect();
                    const top = window.scrollY + rect.top;
                    const max = rect.height - window.innerHeight;
                    window.scrollTo({ top: top + max * (i / (LAYERS.length - 1)) * 0.88, behavior: 'smooth' });
                  }
                }}
              />
            );
          })}
        </div>
        <div className="w-[2px] h-[40px] md:h-[60px] bg-border rounded-[2px]" />
      </div>

      {/* Scroll Hint */}
      <div 
        className={cn(
          "fixed bottom-[24px] md:bottom-[32px] left-1/2 md:left-[27.5%] -translate-x-1/2 flex items-center gap-[10px] transition-opacity duration-500 pointer-events-none z-50",
          (isSticky && progress < 0.04) ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="w-[30px] md:w-[40px] h-[1px] bg-muted-foreground" />
        <span className="text-[9px] md:text-[10px] tracking-[0.14em] uppercase text-muted-foreground font-semibold">Scroll to explore</span>
      </div>
    </section>
  );
}
