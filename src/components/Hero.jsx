import { useEffect, useRef } from "react";
import { HERO } from "../data/site.js";

const DURATION = 7.6;
const PLAYBACK_SECONDS = 4.8; // Finish decorative motion within five seconds.
const clamp = (n) => Math.max(0, Math.min(1, n));
const smooth = (n) => {
  const x = clamp(n);
  return x*x*x*(x*(x*6-15)+10);
};

function ParticleMark() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    // Keep the same particle animation for mouse, pen and touch devices.
    // The SVG is only a no-canvas/no-JS fallback.
    if (!canvas || !("Path2D" in window)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mask = document.createElement("canvas");
    mask.width = mask.height = 240;
    const m = mask.getContext("2d");
    if (!m) return;
    m.scale(2,2);
    m.fillStyle="#82D7D0"; m.fill(new Path2D("M8 24h25l25 39-15 25z"));
    m.fillStyle="#3E9C94"; m.fill(new Path2D("M47 95 88 24h25L72 95z M57 95h8l26-45 5 5 4-21-20 11 7 1z"),"evenodd");

    const data = m.getImageData(0,0,240,240).data;
    const groups = [[], []];
    for (let y=0; y<240; y+=2) {
      for (let x=0; x<240; x+=2) {
        const i=(y*240+x)*4;
        if (data[i+3]<=120) continue;
        const a=Math.random()*Math.PI*2, r=.4+Math.random()*.6;
        // Precompute the scatter vectors once instead of per particle per frame.
        groups[data[i]>100?0:1].push({x:x/240-.5,y:y/240-.5,sx:Math.cos(a)*r,sy:Math.sin(a)*r});
      }
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w=0,h=0,frame=0,visible=true,pointerPosition=null,elapsed=0,lastFrame=null;

    function resize() {
      const rect=canvas.getBoundingClientRect();
      const d=Math.min(window.devicePixelRatio||1,2);
      const width=Math.round(rect.width*d),height=Math.round(rect.height*d);
      if (w===rect.width && h===rect.height && canvas.width===width && canvas.height===height) return;
      w=rect.width; h=rect.height;
      canvas.width=width; canvas.height=height;
      if (w && h) ctx.setTransform(width/w,0,0,height/h,0,0);
      wake();
    }
    function pointer(e) {
      const rect=canvas.getBoundingClientRect();
      pointerPosition={x:e.clientX-rect.left,y:e.clientY-rect.top};
      wake();
    }
    function clear() {
      pointerPosition=null;
      wake();
    }
    function pause() {
      cancelAnimationFrame(frame);
      frame=0;
      lastFrame=null;
    }
    function wake() {
      if (!frame && visible && !document.hidden && w && h) frame=requestAnimationFrame(draw);
    }
    function draw(t) {
      frame=0;
      if (!visible || document.hidden || !w || !h) { lastFrame=null; return; }
      // Resume the sequence from where it paused instead of skipping frames
      // after a tab switch or a scroll off-screen.
      if (motion.matches) elapsed=DURATION;
      else if (lastFrame!==null) elapsed=Math.min(DURATION,elapsed+Math.min(100,Math.max(0,t-lastFrame))/1000 * DURATION / PLAYBACK_SECONDS);
      lastFrame=t;
      const seconds=elapsed;
      ctx.clearRect(0,0,w,h);

      // Preserve the original easing, timing, rotation and typography.
      const q=smooth((seconds-3.6)/1.5),r=smooth((seconds-6.1)/1.5);
      const angle=(q-r)*Math.PI/2, sin=Math.sin(angle),cos=Math.cos(angle);
      const s=Math.min(w,h)*.76*(1-.27*r),e=smooth(seconds/2.6),scatter=1-e;
      const textAlpha=smooth((seconds-4.0)/1.1);
      ctx.globalAlpha=textAlpha;
      ctx.fillStyle=document.documentElement.dataset.theme==="dark"?"#82D7D0":"#226E67";
      ctx.font="600 "+Math.min(w*(.15-.025*r),58)+"px system-ui";
      ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.save();
      ctx.translate(w/2,h/2+h*.23*r);
      ctx.scale(.92+.08*textAlpha,.92+.08*textAlpha);
      ctx.fillText("VEXLOR",0,0,w*.88);
      ctx.restore();

      const radius=Math.max(.65,s/240*.78);
      const centerX=w/2,centerY=h/2-h*.15*r,tilt=sin*.6;
      const pointer=motion.matches?null:pointerPosition;
      ctx.globalAlpha=(.55+.45*e)*cos;
      // Two canvas fills per frame; retain the original particle density.
      for (let group=0;group<groups.length;group++) {
        ctx.fillStyle=group===0?"#82D7D0":"#3E9C94";
        ctx.beginPath();
        for (const p of groups[group]) {
          const px=p.x*e+p.sx*scatter,py=p.y*e+p.sy*scatter;
          const perspective=1/(1+px*tilt);
          let x=centerX+s*px*cos*perspective,y=centerY+s*py*perspective;
          if (pointer) {
            const dx=x-pointer.x,dy=y-pointer.y,d2=dx*dx+dy*dy;
            if (d2>0 && d2<4225) {
              const d=Math.sqrt(d2),force=(65-d)*.42/d;
              x+=dx*force;y+=dy*force;
            }
          }
          ctx.moveTo(x+radius,y);
          ctx.arc(x,y,radius,0,Math.PI*2);
        }
        ctx.fill();
      }
      ctx.globalAlpha=1;
      if (!canvas.dataset.ready) canvas.dataset.ready="true";
      if (!motion.matches && elapsed<DURATION) wake();
      else lastFrame=null;
    }

    const ro="ResizeObserver" in window?new ResizeObserver(resize):null;
    if (ro) ro.observe(canvas);
    else window.addEventListener("resize",resize,{passive:true});
    const io="IntersectionObserver" in window?new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      if (visible) wake(); else {pointerPosition=null;pause();}
    }):null;
    io?.observe(canvas);
    const theme=new MutationObserver(wake);
    theme.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
    const onVisibility=()=>{
      if (document.hidden) {pointerPosition=null;pause();} else wake();
    };
    canvas.addEventListener("pointerdown",pointer,{passive:true});
    canvas.addEventListener("pointermove",pointer,{passive:true});
    for (const event of ["pointerleave","pointerup","pointercancel"]) canvas.addEventListener(event,clear);
    document.addEventListener("visibilitychange",onVisibility);
    motion.addEventListener("change",wake);
    resize();
    wake();
    return ()=>{
      delete canvas.dataset.ready;
      pause();ro?.disconnect();io?.disconnect();theme.disconnect();
      window.removeEventListener("resize",resize);
      canvas.removeEventListener("pointerdown",pointer);
      canvas.removeEventListener("pointermove",pointer);
      for (const event of ["pointerleave","pointerup","pointercancel"]) canvas.removeEventListener(event,clear);
      document.removeEventListener("visibilitychange",onVisibility);
      motion.removeEventListener("change",wake);
    };
  },[]);
  return <canvas ref={ref} className="vex-particles" />;
}

export default function Hero() {
  return <section id="home" className="hero">
    <div className="container vex-hero">
      <div className="vex-copy">
        <p className="vex-eyebrow">VEXLOR / PRECISION IN MOTION</p>
        <h1>{HERO.titleTop}<br/><span>{HERO.titleBrand}</span></h1>
        <p className="vex-description">{HERO.text}</p>
        <div className="hero__cta"><a className="btn btn--primary" href="#service">Explore services <span aria-hidden="true">↓</span></a><a className="btn btn--light" href="#prices">View pricing</a></div>
      </div>
      <div className="vex-art" aria-hidden="true" style={{background:"var(--bg)",borderColor:"var(--line)"}}><div className="vex-grid"/><ParticleMark/><div className="vex-fallback"><img src="/vexlor-mark.svg" width="120" height="120" alt="" /><strong>VEXLOR</strong></div><span>01 / DESIGNED FOR PROGRESS</span></div>
    </div>
  </section>;
}