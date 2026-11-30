/* 3D scene: sunrise, a standing cross and living water (plain WebGL, no libraries) */
(()=>{
const $=s=>document.querySelector(s), still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const cv=$("#water"), gl=cv&&cv.getContext("webgl",{antialias:false});
if(!gl){return}
const vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const fs=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 res,look;uniform float t,cx,hz;uniform vec3 drop[8];
float box(vec3 o,vec3 d,vec3 c,vec3 s,out vec3 n){
 vec3 m=1./d,k=abs(m)*s,q=m*(o-c);vec3 a=-q-k,b=-q+k;
 float tn=max(max(a.x,a.y),a.z),tf=min(min(b.x,b.y),b.z);
 if(tn>tf||tf<0.)return 1e5;
 n=-sign(d)*step(a.yzx,a)*step(a.zxy,a);return tn;}
float cross3(vec3 o,vec3 d,out vec3 n){
 float an=.5+sin(t*.25)*.18,c=cos(an),s=sin(an);mat2 r=mat2(c,s,-s,c);
 vec3 p=vec3(cx,0.,9.),lo=o-p,ld=d;lo.xz=r*lo.xz;ld.xz=r*ld.xz;
 vec3 n1,n2;float a=box(lo,ld,vec3(0.,1.75,0.),vec3(.17,1.75,.17),n1),b=box(lo,ld,vec3(0.,2.45,0.),vec3(.95,.17,.17),n2);
 n=a<b?n1:n2;n.xz=n.xz*r;return min(a,b);}
vec3 sky(vec3 d){
 float h=max(d.y,0.);vec3 sun=normalize(vec3(cx/9.,.07,1.));float s=max(dot(d,sun),0.);
 vec3 c=mix(vec3(1.,.66,.28),vec3(.78,.30,.25),smoothstep(0.,.13,h));
 c=mix(c,vec3(.04,.17,.30),smoothstep(.08,.42,h));
 c+=vec3(1.,.72,.35)*(pow(s,900.)*1.6+pow(s,40.)*.45);
 float a=atan(d.x-sun.x*d.z,d.y+.02);
 c+=vec3(1.,.6,.25)*pow(s,10.)*.16*(.5+.5*sin(a*18.+t*.35))*(.6+.4*sin(a*7.-t*.2));
 return c;}
vec3 shade(vec3 o,vec3 d){
 vec3 n;float h=cross3(o,d,n);
 if(h<1e4){float rim=pow(1.-abs(dot(n,-d)),2.);float l=max(dot(n,normalize(vec3(-.6,.5,-.6))),0.);
  float y=o.y+d.y*h;vec3 gold=mix(vec3(.55,.24,.04),vec3(1.,.76,.30),l);
  return gold*(.75+.07*y)+vec3(1.,.8,.45)*rim*.6+pow(l,12.)*.45;}
 return sky(d);}
void main(){
 vec2 u=(gl_FragCoord.xy-.5*res)/res.y;
 vec3 o=vec3(look.x*.6,1.7+look.y*.25,0.);
 vec3 d=normalize(vec3(u.x-look.x*.03,u.y+hz,1.));
 vec3 col;
 if(d.y>-.002){col=shade(o,d);}
 else{
  float k=-o.y/d.y;vec3 p=o+d*k;vec2 g=vec2(0.);
  for(int i=0;i<5;i++){float f=float(i),an=f*2.4+.5;vec2 v=vec2(cos(an),sin(an));float fr=.9+f*.75;
   g+=v*cos(dot(p.xz,v)*fr+t*(.8+f*.23))*(.024/(1.+f*.35));}
  for(int i=0;i<8;i++){float age=t-drop[i].z;if(age>0.&&age<6.){vec2 q=p.xz-drop[i].xy;float l=length(q)+.001,x=l-age*1.7;
    g+=q/l*cos(x*9.)*exp(-x*x*2.5)*exp(-age*.7)*.22;}}
  g/=1.+k*k*.002;
  vec3 n=normalize(vec3(-g.x,1.,-g.y)),r=reflect(d,n);r.y=abs(r.y);
  float fr=.12+.88*pow(1.-max(dot(n,-d),0.),4.);
  vec3 deep=mix(vec3(.01,.13,.17),vec3(.04,.38,.40),max(n.x*2.+.3,0.));
  col=mix(deep,shade(p,r),clamp(fr+.12,0.,1.));
  col=mix(col,sky(normalize(vec3(d.x,.003,d.z))),smoothstep(25.,140.,k));
 }
 gl_FragColor=vec4(col,1.);}`;
const make=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s};
const pr=gl.createProgram();gl.attachShader(pr,make(gl.VERTEX_SHADER,vs));gl.attachShader(pr,make(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){cv.hidden=true;return}
gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n), res=U("res"),lk=U("look"),tm=U("t"),cxu=U("cx"),hzu=U("hz"),du=U("drop[0]");
const drops=new Float32Array(24).fill(-99);let di=0,last=0,visible=true,raf=0,lx=0,ly=0,tx=0,ty=0;
const start=performance.now(), now=()=>still?4:(performance.now()-start)/1000;
let crossX=3,horizon=.06;
function size(){const q=Math.min(devicePixelRatio||1,1.5)*(innerWidth<700?.8:1);
  cv.width=cv.clientWidth*q;cv.height=cv.clientHeight*q;gl.viewport(0,0,cv.width,cv.height);
  const a=cv.clientWidth/cv.clientHeight; crossX=a>1?a*9*.12:a*9*.2; horizon=a>1?.06:-.13; if(still)draw()}
function draw(){const t=now();lx+=(tx-lx)*.05;ly+=(ty-ly)*.05;
  gl.uniform2f(res,cv.width,cv.height);gl.uniform2f(lk,lx,ly);gl.uniform1f(tm,t);gl.uniform1f(cxu,crossX);gl.uniform1f(hzu,horizon);gl.uniform3fv(du,drops);
  gl.drawArrays(gl.TRIANGLES,0,3)}
function loop(){raf=0;if(!visible||document.hidden)return;draw();raf=requestAnimationFrame(loop)}
const wake=()=>{if(!still&&!raf)raf=requestAnimationFrame(loop)};
function ripple(e){if(still)return;const r=cv.getBoundingClientRect();
  const ux=(e.clientX-r.left-r.width/2)/r.height, uy=(r.height/2-(e.clientY-r.top))/r.height+horizon;
  tx=(e.clientX/innerWidth-.5);ty=uy;
  if(uy>-.02||(e.type==="pointermove"&&now()-last<.22))return;
  const k=-1.7/uy;drops.set([lx*.6+ux*k,k,now()],di*3);di=(di+1)%8;last=now()}
const hero=$(".hero");hero.addEventListener("pointermove",ripple);hero.addEventListener("pointerdown",ripple);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(cv);
document.addEventListener("visibilitychange",wake);
addEventListener("resize",size);size();
drops.set([crossX*.4,6,.3],0);di=1;

draw();wake();
})();
