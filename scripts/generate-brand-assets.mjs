// Deterministic export of the approved Vexlor ribbon design. Node 18+; no browser required.
import { writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
export function brandAssets() {
  // The approved ribbon silhouette, traced on a 1000-unit grid.
  const outline="M 290 0 H 710 C 886 0 1000 114 1000 290 V 710 C 1000 886 886 1000 710 1000 H 290 C 114 1000 0 886 0 710 V 290 C 0 114 114 0 290 0 Z";
  const blue="M 505 540 L 616 329 C 635 290 670 268 714 268 H 865 Q 875 268 869 277 L 649 674 C 611 683 572 646 505 540 Z";
  const white="M 143 268 H 295 C 342 268 372 285 398 330 L 539 580 C 580 652 609 688 649 674 L 605 751 C 588 776 562 790 527 790 H 477 C 438 790 408 776 389 741 L 142 277 Q 137 268 143 268 Z";
  const gradients=[
    [[0,"#32106E"],[.42,"#140B2D"],[1,"#070512"]],
    [[0,"#D34DFF"],[.48,"#8B2BEE"],[1,"#5B16C9"]],
    [[0,"#FFFFFF"],[.6,"#D8DCEC"],[1,"#F4F5FC"]]
  ];
  const vectors=[[0,0,1000,1000],[830,268,530,700],[160,268,610,790]];
  const paths=[outline,blue,white];
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><defs>${gradients.map((g,i)=>`<linearGradient id="g${i}" gradientUnits="userSpaceOnUse" x1="${vectors[i][0]}" y1="${vectors[i][1]}" x2="${vectors[i][2]}" y2="${vectors[i][3]}">${g.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`).join("")}</defs>${paths.map((p,i)=>`<path fill="url(#g${i})" d="${p}"/>`).join("")}</svg>\n`;
  function flatten(d) {
    const a=d.match(/[MLHVQCZ]|-?\d+(?:\.\d+)?/g);let i=0,x=0,y=0,polys=[],p=[];
    const n=()=>Number(a[i++]);const add=(a,b)=>{x=a;y=b;p.push([x,y]);};
    while(i<a.length){const cmd=a[i++];if(cmd==="M"){if(p.length)polys.push(p);p=[];add(n(),n());}else if(cmd==="L")add(n(),n());else if(cmd==="H")add(n(),y);else if(cmd==="V")add(x,n());else if(cmd==="Q"){const x0=x,y0=y,cx=n(),cy=n(),ex=n(),ey=n();for(let k=1;k<=24;k++){const t=k/24,u=1-t;add(u*u*x0+2*u*t*cx+t*t*ex,u*u*y0+2*u*t*cy+t*t*ey);}}else if(cmd==="C"){const x0=x,y0=y,cx=n(),cy=n(),dx=n(),dy=n(),ex=n(),ey=n();for(let k=1;k<=32;k++){const t=k/32,u=1-t;add(u*u*u*x0+3*u*u*t*cx+3*u*t*t*dx+t*t*t*ex,u*u*u*y0+3*u*u*t*cy+3*u*t*t*dy+t*t*t*ey);}}else if(cmd==="Z"){polys.push(p);p=[];}else throw Error(cmd);}
    if(p.length)polys.push(p);return polys;
  }
  const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
  const stops=gradients.map(g=>g.map(([t,c])=>[t,rgb(c)]));
  function color(i,x,y){const [x1,y1,x2,y2]=vectors[i],dx=x2-x1,dy=y2-y1;const t=Math.min(1,Math.max(0,((x-x1)*dx+(y-y1)*dy)/(dx*dx+dy*dy)));const g=stops[i];let k=1;while(k<g.length-1&&t>g[k][0])k++;const [a,c]=g[k-1],[b,d]=g[k],f=(t-a)/(b-a);return c.map((v,j)=>Math.round(v+(d[j]-v)*f));}
  const markPaths=paths.map(flatten);
  const word=[
    "M 0 0 H 27 L 65 102 L 103 0 H 130 L 79 134 H 51 Z",
    "M 216 100 H 146 C 151 117 165 122 177 122 C 191 122 201 116 209 109 L 220 125 C 209 135 193 140 176 140 C 146 140 122 120 122 88 C 122 56 145 35 173 35 C 202 35 219 56 219 88 L 216 100 Z M 146 80 H 196 C 193 64 185 56 172 56 C 158 56 149 65 146 80 Z",
    "M 225 38 H 252 L 272 69 L 293 38 H 320 L 286 86 L 322 137 H 294 L 272 104 L 250 137 H 223 L 259 86 Z",
    "M 329 0 H 354 V 137 H 329 Z",
    "M 421 35 C 451 35 474 57 474 87 C 474 118 451 140 421 140 C 391 140 368 118 368 87 C 368 57 391 35 421 35 Z M 421 58 C 404 58 393 71 393 87 C 393 104 404 117 421 117 C 438 117 449 104 449 87 C 449 71 438 58 421 58 Z",
    "M 487 38 H 511 V 52 C 518 40 531 35 544 35 H 551 V 61 H 540 C 522 61 512 72 512 91 V 137 H 487 Z"
  ].map(flatten);
  function paint(buf,w,h,poly,x0,y0,s,fill) {
    const edges=[];let min=Infinity,max=-Infinity;
    for(const loop of poly){for(let k=0;k<loop.length;k++){const a=loop[k],b=loop[(k+1)%loop.length],ax=x0+a[0]*s,ay=y0+a[1]*s,bx=x0+b[0]*s,by=y0+b[1]*s;if(ay!==by){edges.push([ax,ay,bx,by]);min=Math.min(min,ay,by);max=Math.max(max,ay,by);}}}
    for(let y=Math.max(0,Math.floor(min));y<Math.min(h,Math.ceil(max));y++){
      const cy=y+.5, xs=[];for(const [ax,ay,bx,by] of edges)if((ay<=cy&&by>cy)||(by<=cy&&ay>cy))xs.push(ax+(cy-ay)*(bx-ax)/(by-ay));xs.sort((a,b)=>a-b);
      for(let i=0;i+1<xs.length;i+=2)for(let x=Math.max(0,Math.ceil(xs[i]-.5));x<Math.min(w,Math.ceil(xs[i+1]-.5));x++){const c=fill((x+.5-x0)/s,(cy-y0)/s);let j=(y*w+x)*3;buf[j]=c[0];buf[j+1]=c[1];buf[j+2]=c[2];}
    }
  }
  function raster(w,h,social=false){
    const sw=w*2,sh=h*2,buf=new Uint8Array(sw*sh*3);
    if(social){for(let i=0;i<buf.length;i+=3){buf[i]=245;buf[i+1]=245;buf[i+2]=247;}const size=380*2,x=(sw-size)/2,y=55*2,s=size/1000;markPaths.forEach((p,i)=>paint(buf,sw,sh,p,x,y,s,(a,b)=>color(i,a,b)));const ws=0.65*2,wx=(sw-551*ws)/2,wy=475*2;for(const p of word)paint(buf,sw,sh,p,wx,wy,ws,()=>[20,22,26]);}
    else {const s=sw/1000;for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){const c=color(0,(x+.5)/s,(y+.5)/s),j=(y*sw+x)*3;buf[j]=c[0];buf[j+1]=c[1];buf[j+2]=c[2];}for(let i=1;i<3;i++)paint(buf,sw,sh,markPaths[i],0,0,s,(a,b)=>color(i,a,b));}
    const out=new Uint8Array(w*h*3);for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let c=0;c<3;c++){const j=(y*2*sw+x*2)*3+c;out[(y*w+x)*3+c]=Math.round((buf[j]+buf[j+3]+buf[j+sw*3]+buf[j+sw*3+3])/4);}return out;
  }
  // PNG with deterministic filters and fixed-Huffman DEFLATE; no native dependencies.
  function deflate(data){
    let a=1,b=0;for(const v of data){a=(a+v)%65521;b=(b+a)%65521;}
    const out=[0x78,0x01];let bits=0,count=0;
    const put=(v,n)=>{bits|=v<<count;count+=n;while(count>=8){out.push(bits&255);bits>>>=8;count-=8;}};
    const reverse=(v,n)=>{let r=0;while(n--){r=(r<<1)|(v&1);v>>>=1;}return r;};
    const code=v=>{if(v<144)put(reverse(48+v,8),8);else if(v<256)put(reverse(400+v-144,9),9);else if(v<280)put(reverse(v-256,7),7);else put(reverse(192+v-280,8),8);};
    const bases=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],extra=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
    put(1,1);put(1,2);
    for(let i=0;i<data.length;){let n=0;if(i&&data[i]===data[i-1])while(n<258&&i+n<data.length&&data[i+n]===data[i-1])n++;if(n>=3){let k=bases.length-1;while(bases[k]>n)k--;code(257+k);if(extra[k])put(n-bases[k],extra[k]);put(0,5);i+=n;}else code(data[i++]);}
    code(256);if(count)out.push(bits&255);out.push(b>>8,b&255,a>>8,a&255);return Uint8Array.from(out);
  }
  const be=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255];
  const crcTable=Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
  function chunk(name,data){const type=Array.from(name,x=>x.charCodeAt(0));let c=0xffffffff;for(const v of type)c=crcTable[(c^v)&255]^(c>>>8);for(const v of data)c=crcTable[(c^v)&255]^(c>>>8);const r=new Uint8Array(data.length+12);r.set(be(data.length));r.set(type,4);r.set(data,8);r.set(be((c^0xffffffff)>>>0),8+data.length);return r;}
  function png(w,h,pixels){const stride=w*3,raw=new Uint8Array(h*(stride+1));for(let y=0;y<h;y++){const p=y*stride,r=y*(stride+1);let sub=0,up=0;for(let x=0;x<stride;x++){const v=pixels[p+x],a=(v-(x>=3?pixels[p+x-3]:0))&255,b=(v-(y?pixels[p+x-stride]:0))&255;sub+=Math.min(a,256-a);up+=Math.min(b,256-b);}const useUp=up<=sub;raw[r]=useUp?2:1;for(let x=0;x<stride;x++)raw[r+1+x]=(pixels[p+x]-(useUp?(y?pixels[p+x-stride]:0):(x>=3?pixels[p+x-3]:0)))&255;}
    const pieces=[Uint8Array.from([137,80,78,71,13,10,26,10]),chunk("IHDR",Uint8Array.from([...be(w),...be(h),8,2,0,0,0])),chunk("IDAT",deflate(raw)),chunk("IEND",new Uint8Array())];const out=new Uint8Array(pieces.reduce((n,p)=>n+p.length,0));let pos=0;for(const p of pieces){out.set(p,pos);pos+=p.length;}return out;}
  const result={"vexlor-mark.svg":svg};for(const [name,w,h] of [["icon-192.png",192,192],["icon-512.png",512,512],["apple-touch-icon.png",180,180],["social-share.png",1200,630]])result[name]=png(w,h,raster(w,h,name==="social-share.png"));
  // Fresh preview URL; preserve legacy links with identical artwork.
  result["vexlor-ribbon-social.png"]=result["social-share.png"];return result;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const [name, data] of Object.entries(brandAssets())) {
    await writeFile(new URL("../public/" + name, import.meta.url), data);
    console.log("Updated public/" + name);
  }
}
