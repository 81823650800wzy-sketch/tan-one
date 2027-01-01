(()=>{var iv=Object.defineProperty;var rv=(r,e)=>{for(var t in e)iv(r,t,{get:e[t],enumerable:!0})};var Ko,Xd=[];function qd(){if(Ko)return Ko;let r=document.createElement("canvas");r.width=r.height=1024;let e=r.getContext("2d",{willReadFrequently:!0}),t=215811,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),i=(o,a)=>a%4===1?"500 "+o+"px Consolas,monospace":(a%3===2?"600 ":"500 ")+o+"px Arial,sans-serif";e.textAlign="center",e.textBaseline="middle",e.fillStyle="#fff";for(let o=0;o<51;o++){let a=Math.round(o<6?35+6*n():o<21?27+7*n():22+6*n()),l=(n()-.5)*(o%7===0?1.083:.408);e.font=i(a,o);let c=e.measureText("tan one").width*.52+9,h=.532*a+Math.abs(l)*c+9;for(let u=0;u<150;u++){let f=n()*1024,d=n()*1024;if(Xd.some(g=>{let x=Math.abs(f-g.x),p=Math.abs(d-g.y);return Math.min(x,1024-x)<c+g.w&&Math.min(p,1024-p)<h+g.h}))continue;let m=(o<6?.788:.621)+.133*n();Xd.push({x:f,y:d,w:c,h,size:a,roll:l,font:e.font,alpha:m});for(let g=-1;g<2;g++)for(let x=-1;x<2;x++){let p=f+g*1024,_=d+x*1024;p<-c||_<-h||p>1024+c||_>1024+h||(e.save(),e.translate(p,_),e.rotate(l),e.globalAlpha=m,e.fillText("tan one",0,0),e.restore())}break}}let s=e.getImageData(0,0,1024,1024).data;Ko=new Uint8Array(1024*1024);for(let o=0;o<Ko.length;o++)Ko[o]=s[4*o+3];return r.width=r.height=1,Ko}function j0(r,e){let t=r.createTexture(),n=r.TEXTURE_2D;r.activeTexture(r.TEXTURE4),r.bindTexture(n,t),r.texImage2D(n,0,r.R8,1024,1024,0,r.RED,r.UNSIGNED_BYTE,qd()),r.texParameteri(n,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(n,r.TEXTURE_MAG_FILTER,r.LINEAR),r.generateMipmap(n),r.activeTexture(r.TEXTURE0),r.useProgram(e),r.uniform1i(r.getUniformLocation(e,"signatures39"),4);let i=r.getUniformLocation(e,"drift39");return(s,o)=>r.uniform4f(i,s,Math.min(innerWidth,innerHeight),o.yaw,o.pitch)}function K0(r){let e=new r.DataTexture(qd(),1024,1024,r.RedFormat,r.UnsignedByteType);return e.generateMipmaps=!0,e.flipY=!1,e.wrapT=e.wrapS=r.RepeatWrapping,e.minFilter=r.LinearMipmapLinearFilter,e.magFilter=r.LinearFilter,e.needsUpdate=!0,{signatures39:{value:e},drift39:{value:new r.Vector4}}}var Jh=`
#define TAN_INSIDE_GLASS
uniform sampler2D signatures39;
uniform vec4 drift39;
`,Q0=`
vec3 signature39(vec3 base,vec2 uv,vec2 q,vec2 axis,vec2 span,vec2 res,float local,float lab,float opacity){
 float m=min(res.x,res.y);
 float sheet=clamp(.71*drift39.y,433.,945.)/drift39.y;
 float tm=drift39.x;
 vec2 eye=beam.zw-.5+vec2(.34,-.36)*drift39.zw;
 vec2 at=(uv-.5)*res/m*vec2(1.,-1.);
 vec2 s=(at+.051*eye+vec2(.021*sin(.126*tm),.034*cos(.236*tm)))/sheet+vec2(.41,.733);
 vec2 t=(at-.076*eye+vec2(.051*cos(.212*tm),.026*sin(.167*tm)))/(sheet*.592)+vec2(.241,.136);
 float mip=max(.0,log2(1024./(m*sheet))-.75);
 // Use the same air / glass refraction as the scene, with a shorter
 // path from the near sheet to the exit face to preserve small counters.
 const float tilt=.692;
 vec2 indices=refractiveIndices(.55);
 float theta=tilt-asin(sin(tilt)*indices.x/indices.y);
 float leave=atan(indices.y*sin(theta),indices.y*cos(theta)-1.);
 vec3 ray=normalize(vec3(q*.096,-1.));
 vec3 seam=vec3(axis*sin(tilt),cos(tilt)),exitN=vec3(axis*sin(leave),cos(leave));
 vec2 v=slope37(ray,seam,exitN,.55);
 vec2 r=(slope37(ray,seam,exitN,.634)-v)*span*res/m*vec2(.216,-.216)/sheet;
 vec2 b=(slope37(ray,seam,exitN,.463)-v)*span*res/m*vec2(.216,-.216)/sheet;
 vec3 nearWords=vec3(textureLod(signatures39,s+r,mip).r,textureLod(signatures39,s,mip).r,textureLod(signatures39,s+b,mip).r);
 float faint=textureLod(signatures39,t,mip+1.16).r;
 float solid=smoothstep(.016,.564,opacity);
 float weight=mix(.757,mix(.45,.209,lab),solid);
 float negative=smoothstep(.235,.635,dot(base,vec3(.263,.641,.096)));
 vec3 carbon=mix(vec3(.987,.991,1.),vec3(.007,.012,.021),negative);
 vec3 coverage=max(nearWords,.274*faint);
 #ifdef INK39
 vec2 blood=textureLod(pigment39,uv,.0).rg;
 weight*=1.-.86*smoothstep(.02,.34,blood.r+blood.g);
 #endif
 return mix(base,carbon,coverage*weight);
}
`;function $0(r,e,t,n,i,s,o,a){qd();let l=Math.min(e,t),c=Math.max(.71*l,433*e/innerWidth),h=n.t;r.save(),r.fillStyle=i?"#fafafa":"#101217",r.textAlign="center",r.textBaseline="middle";for(let u of[1,.592]){let f=c*u,d=f/1024,m=f*(u===1?.41:.241)+l*.021*Math.sin(h*.126),g=f*(u===1?.733:.136)+l*.034*Math.cos(h*.236);for(let x of Xd){let p=e*.5+x.x*d-m,_=t*.5+x.y*d-g,y=p+f*Math.round((s-p)/f),v=_+f*Math.round((o-_)/f);Math.abs(s-y)>2.16*a+.12*f||Math.abs(o-v)>2.16*a+.04*f||(r.save(),r.translate(y,v),r.scale(d,d),r.rotate(x.roll),r.globalAlpha*=x.alpha*(u===1?.699:.26),r.font=x.font,r.fillText("tan one",0,0),r.restore())}}r.restore()}var vl=r=>Math.min(1,Math.max(0,r));function sv(){let r=new Float32Array([.5,.5,.5,.5]),e=new Float32Array([0,1,1,0]),t=matchMedia("(prefers-reduced-motion:reduce)"),n=.5,i=.5,s=n,o=i,a=n,l=i,c=0,h=0,u=0,f=!1,d=!0,m=null,g=-999,x=-999,p,_,y=0,v=0,b=0,S=0,A=0,C=1,w=0,M=0,R=0,U=D=>D.target?.closest?.("#face,#targets,#spot")||!D.target?.closest?.("button,input,label,a,select,video"),W=D=>{if(D.isPrimary===!1)return;if(!U(D)){f=!1;return}let le=vl(D.clientX/innerWidth),j=1-vl(D.clientY/innerHeight);(d||u<.015)&&(a=s=le,l=o=j,d=!1,c=h=0),f=!0,n=le,i=j,m&&!m.lock&&Math.hypot(D.clientX-m.x,D.clientY-m.y)>10&&(m.moved=!0)},P=()=>{m=null,f=!1,y=0,d=!0,g=-999},z=()=>{v=0,m=null,g=x=-999,S=w=0,M=R=0};function Q(D){D-x<190||(v=1-v,x=D,g=-999,M=1,S+=v?13:-13,w+=4.2)}let ee=(D,le)=>window.addEventListener(D,le,{passive:!0,capture:!0});for(let D of["pointermove","pointerover"])ee(D,W);return ee("pointerdown",D=>{D.button!==0||D.isPrimary===!1||!U(D)||(W(D),D.target?.id!=="scene36"&&(m={x:D.clientX,y:D.clientY,when:performance.now(),id:D.pointerId,moved:!1},w-=3.9,S-=2.15,M=.25))}),ee("pointerup",D=>{if(!m||D.pointerId!==m.id)return;let le=m,j=performance.now();W(D),m=null,!le.moved&&j-le.when<300&&f?j-g<381&&Math.hypot(D.clientX-p,D.clientY-_)<27?Q(j):(g=j,p=D.clientX,_=D.clientY,M=.93,w+=6.8,S+=6.5):le.moved||(S-=4,w-=2.5,M=.52),D.pointerType!=="mouse"&&(f=!1,y=j+640)}),ee("dblclick",D=>{U(D)&&performance.now()-g<360&&performance.now()-x>380&&Q(performance.now())}),ee("pointerout",D=>{!D.relatedTarget&&D.pointerType==="mouse"&&P()}),ee("pointercancel",P),window.addEventListener("blur",P),ee("pagehide",P),{state:r,motion:e,reset:z,cancel:P,get amount(){return u},get held(){return!!m?.lock},get doubled(){return performance.now()-x<95},tick(D){D=Math.max(.002,Math.min(.07,D));let le=performance.now(),j=Math.min(innerHeight,innerWidth)||1,te=f||le<y,de=m&&!m.moved?vl((le-m.when-236)/630):0;de>.24&&(m.lock=!0);let $=de*de*(3-2*de),Me=X=>1-Math.exp(-D*X),G=(n-a)*innerWidth/j,F=(i-l)*innerHeight/j;a=n,l=i;let H=(G/D-c)*Me(16),ne=(F/D-h)*Me(16);c+=H,h+=ne;let Se=vl(Math.hypot(c,h)*.34),ae=vl(Math.hypot(H,ne)/D*.017);A+=(ae-A)*Me(ae>A?31:8),R+=(Se*.62+A*.57-R)*Me(11),M*=Math.exp(-D*6.1);let ke=.365*Math.tanh(.6*c-.35*h)+.174*Math.tanh((H-ne)*.89)+$*(.67+.068*Math.sin(m?(le-m.when)*.004:0)),Ie=1+.73*$+.087*Se-.126*A+(m&&!m.moved?-.107*(1-$):0),L=Math.ceil(D*130),ie=D/L;for(let X=0;X<L;X++)S+=((ke-b)*218-S*16)*ie,b+=S*ie,w+=((Ie-C)*259-w*17)*ie,C+=w*ie;let Ae=t.matches?.16:1;e[0]=Math.tanh(b)*Ae,e[1]=Math.max(.72,Math.min(1.82,t.matches?1+$*.52:C)),e[2]=Math.min(4.2,1+Ae*(R*1.69+M*3.22)+$*1.15),e[3]+=(v-e[3])*Me(16),s+=(n-s)*Me(10),o+=(i-o)*Me(10),u+=(+te-u)*Me(te?31:7.1),r[0]=n,r[1]=i,r[2]=s,r[3]=o}}}var Pt=sv(),Qo=`
uniform vec4 beam;
uniform float energy;
uniform vec4 impulse;
mat2 lensTurn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 boxSpace(vec3 p,vec3 rot){
 p.xy=lensTurn(rot.z)*p.xy;p.yz=lensTurn(rot.x)*p.yz;p.xz=lensTurn(rot.y)*p.xz;
 return p;
}
float gapToEdge(vec3 p){
 vec3 d=abs(abs(p)-1.);
 return max(min(d.x,d.y),min(max(d.x,d.y),d.z));
}
// Cauchy dispersion for crown and dense flint, with wavelength in micrometres.
// A direct-vision pair keeps the 550 nm chief ray on axis. Trace each ray
// through air / crown / flint / air rather than offsetting the RGB planes.
vec2 refractiveIndices(float um){
  return vec2(1.5046,1.728)+vec2(.00420,.0198)/(um*um);
}
vec2 slope37(vec3 ray,vec3 joint,vec3 back,float lambda){
  vec2 n=refractiveIndices(lambda);
  vec3 p=refract(ray,vec3(0.,0.,1.),1./n.x);
  p=refract(p,joint,n.x/n.y);
  p=refract(p,back,n.y);
  return p.xy/max(.24,-p.z);
}
#ifdef TAN_INSIDE_GLASS
${Q0}
#endif
vec3 transmitted37(sampler2D src,vec2 uv,float color){
  vec3 raw=textureLod(src,uv,0.).rgb;
  vec3 rgb=mix(raw.rrr,raw,color);
  #ifdef INK39
  rgb=expose39(rgb,textureLod(pigment39,uv,0.).rg,0.);
  #endif
  return rgb*rgb;
}
vec3 spectro37(sampler2D src,vec2 uv,vec2 q,vec2 axis,vec2 span,float color){
  const float tilt=.692;
  vec2 base=refractiveIndices(.55);
  float theta=tilt-asin(sin(tilt)*base.x/base.y);
  float leave=atan(base.y*sin(theta),base.y*cos(theta)-1.);
  vec3 ray=normalize(vec3(q*.096,-1.));
  vec3 joint=vec3(axis*sin(tilt),cos(tilt)),back=vec3(axis*sin(leave),cos(leave));
  vec2 primary=slope37(ray,joint,back,.550);
  vec2 root=uv-primary*span;
  vec3 C=vec3(0.);
  C+=vec3(.130,.000,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.682),color);
  C+=vec3(.361,.015,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.634),color);
  C+=vec3(.348,.102,.000)*transmitted37(src,root+span*slope37(ray,joint,back,.601),color);
  C+=vec3(.142,.250,.006)*transmitted37(src,root+span*slope37(ray,joint,back,.574),color);
  C+=vec3(.018,.320,.024)*transmitted37(src,uv,color);
  C+=vec3(.001,.219,.102)*transmitted37(src,root+span*slope37(ray,joint,back,.521),color);
  C+=vec3(.000,.078,.254)*transmitted37(src,root+span*slope37(ray,joint,back,.492),color);
  C+=vec3(.000,.015,.405)*transmitted37(src,root+span*slope37(ray,joint,back,.463),color);
  C+=vec3(.000,.001,.209)*transmitted37(src,root+span*slope37(ray,joint,back,.435),color);
  return sqrt(max(C,vec3(0.)));
}
vec3 optical37(sampler2D src,vec2 uv,vec2 res,vec3 milk,float inv,float lab,float color,float release){
 if(energy<.004)return milk;
 float size=min(res.x,res.y)*mix(.165,.184,lab)*(.85+.15*energy)*impulse.y;
 vec2 center=mix(beam.xy,beam.zw,.114);
 vec2 margin=.46*size/res;
 vec2 q=(uv-clamp(center,margin,1.-margin))*res/size;
 if(max(abs(q.x),abs(q.y))>2.18)return milk;
 vec2 drift=clamp((beam.xy-beam.zw)*res/size,vec2(-1.),vec2(1.));
 vec3 rot=vec3(.419+(center.y-.5)*.37+.12*drift.y,-.572+(center.x-.5)*.47-.178*drift.x,.175+.187*(center.x-.5)+.061*drift.x);
 rot+=impulse.x*vec3(.51,-.87,1.23);
 vec3 ro=boxSpace(vec3(0.,0.,5.36),rot),rd=boxSpace(vec3(q,-5.36),rot);
 vec3 ri=sign(rd)/max(abs(rd),vec3(.00001));
 vec3 nearT=(-ro-sign(rd))*ri,farT=(-ro+sign(rd))*ri;
 float t0=max(max(nearT.x,nearT.y),nearT.z),t1=min(min(farT.x,farT.y),farT.z);
 float thick=5.36*(t1-t0),aa=1./size;
 if(thick < -aa*9.)return milk;
 float alpha=smoothstep(-aa*4.,aa*4.+1.42*release,thick)*energy;
 vec3 facePos=ro+t0*rd,backPos=ro+t1*rd;
 float nearD=gapToEdge(facePos),farD=gapToEdge(backPos);
 vec3 normal=step(vec3(t0-.00001),nearT);
 float width=max(1.13,min(res.x,res.y)*.00161);
 float rim=1.-smoothstep(.21,1.461,nearD*size/width);
 rim=max(rim,1.-smoothstep(1.09,6.691,thick*size/width));
 float rear=1.-smoothstep(.12,1.22,farD*size/width);
 float film=1.-smoothstep(.005,.047,nearD);
 vec2 v=vec2(.34,-.27)*normal.z+vec2(-.85,.1)*normal.x+vec2(.17,.83)*normal.y;
 vec2 axis=normalize(mix(vec2(.99,-.232)+.24*v+vec2(0.,impulse.x*.24),vec2(1.,.033),color));
 float fadeFace=1.-smoothstep(.08,.73,release);
 vec2 p=uv+(-q*.078+v*.061*fadeFace)*(size/res);
 float depth=max(.04,thick)*.65+1.06;
 float distanceToImage=depth*(.59+.54*impulse.z)*(1.+1.11*film*fadeFace);
 vec2 span=size/res*distanceToImage;
 vec3 values=spectro37(src,p,q,axis,span,color);
 vec3 shade=mix(clamp((values-.75)*mix(1.32,1.12,lab)+.765,0.,1.),values,color);
 float local=mix(inv,1.-inv,impulse.w);
 shade=mix(shade,1.-shade.bgr,local);
 #ifndef INK39
 vec4 clearSample=textureLod(src,p,0.);
 vec3 red=mix(vec3(.62,.012,.01),vec3(1.,.16,.094),local);
 shade=mix(shade,red*(.78+.41*clearSample.r),lab*clearSample.b*.11);
 #endif
 float top=normal.y,side=normal.x;
 shade+=fadeFace*(vec3(.006,.011,.018)+top*.048-side*.071+.027*q.y);
 shade+=fadeFace*(.068*film+.049*exp(-abs(q.x+.64*q.y+.72)*14.));
 #ifdef TAN_INSIDE_GLASS
 shade=signature39(shade,p,q,axis,span,res,local,lab,textureLod(src,p,1.7).a);
 #endif
 vec3 edge=mix(vec3(.015,.017,.023),vec3(.865,.915,.984),local);
 shade=mix(shade,edge,.427*rear*fadeFace);
 shade=mix(shade,edge,rim*.91*fadeFace);
 float vertex=length(abs(facePos)-1.)*size;
 shade=mix(shade,edge,(1.-smoothstep(2.1*width,3.1*width,vertex))*fadeFace);
 return mix(milk,shade,alpha);
}
vec3 openGlass(sampler2D src,vec2 uv,vec2 res,vec3 milk,float inv,float lab){
 return optical37(src,uv,res,milk,inv,lab,0.,0.);
}
`;var Yd;function $o(){if(Yd)return Yd;let r=32,e=new Uint8Array(r*r*r),t=512333;for(let n=0;n<e.length;n++)t=Math.imul(1664525,t)+1013904223>>>0,e[n]=t>>>24;return Yd=e}var Zd=`
float facingWeight(vec3 normalDir,vec3 viewDir,float blend){
 float mu=abs(dot(normalize(normalDir),normalize(viewDir)));
 return pow(clamp(1.-mu,0.,1.),blend);
}
`,ea=`
precision highp sampler3D;
uniform sampler3D cloud23;
uniform float clock23;
${Zd}
// RGB is integrated in-scattered light, A is the surviving direct beam.
// A common direction for the key light keeps shadows still as the eye moves.
vec4 air23(vec2 p,float farZ,float fogK,float jitter){
 vec3 direction=vec3(p*.52,1.);
 float stepD=(.074+farZ*2.87)/7.;
 float Tr=1.;
 vec3 scatter=vec3(0.);
 vec3 flow=vec3(.0064,-.0023,.0037)*clock23;
 vec3 origin=vec3(p*.77,.0);
 for(int j=0;j<7;j++){
    float d=(float(j)+.51+.44*jitter)*stepD;
    vec3 pt=origin+direction*d;
    float n=texture(cloud23,pt*.067+flow).r;
    float m=texture(cloud23,pt*.139-flow*.68).r;
    float rho=.217+.274*n+.176*m+.157*smoothstep(.28,1.6,d);
    float dt=exp(-rho*fogK*stepD);
    float path=pt.x-.42*pt.y+.189*pt.z+.156*(n-.5);
    float window=exp(-path*path*1.16);
    float key=.805+.12*window+.076*m+.036*pt.y;
    vec3 light=vec3(key,key+.001,key+.014);
    scatter+=Tr*(1.-dt)*light;
    Tr*=dt;
 }
 return vec4(scatter,Tr);
}
`;var hi={};rv(hi,{ACESFilmicToneMapping:()=>vm,AddEquation:()=>Xr,AddOperation:()=>pm,AdditiveAnimationBlendMode:()=>td,AdditiveBlending:()=>ja,AgXToneMapping:()=>_m,AlphaFormat:()=>Qf,AlwaysCompare:()=>Lm,AlwaysDepth:()=>Dc,AlwaysStencilFunc:()=>zu,AmbientLight:()=>_c,AnimationAction:()=>Pc,AnimationClip:()=>Ds,AnimationLoader:()=>rf,AnimationMixer:()=>gf,AnimationObjectGroup:()=>mf,AnimationUtils:()=>nf,ArcCurve:()=>Ql,ArrayCamera:()=>Ec,ArrowHelper:()=>zf,AttachedBindMode:()=>ku,Audio:()=>Rc,AudioAnalyser:()=>pf,AudioContext:()=>Ja,AudioListener:()=>ff,AudioLoader:()=>hf,AxesHelper:()=>Of,BackSide:()=>zn,BasicDepthPacking:()=>Tm,BasicShadowMap:()=>hg,BatchedMesh:()=>Jl,Bone:()=>La,BooleanKeyframeTrack:()=>vr,Box2:()=>Af,Box3:()=>Rn,Box3Helper:()=>Bf,BoxGeometry:()=>tn,BoxHelper:()=>Nf,BufferAttribute:()=>kt,BufferGeometry:()=>dt,BufferGeometryLoader:()=>Ac,ByteType:()=>Zf,Cache:()=>Xi,Camera:()=>go,CameraHelper:()=>Ff,CanvasTexture:()=>kn,CapsuleGeometry:()=>Kl,CatmullRomCurve3:()=>mr,CineonToneMapping:()=>xm,CircleGeometry:()=>_o,ClampToEdgeWrapping:()=>Mi,Clock:()=>Cc,Color:()=>nt,ColorKeyframeTrack:()=>qa,ColorManagement:()=>Vt,CompressedArrayTexture:()=>$u,CompressedCubeTexture:()=>ef,CompressedTexture:()=>yo,CompressedTextureLoader:()=>sf,ConeGeometry:()=>Es,ConstantAlphaFactor:()=>um,ConstantColorFactor:()=>cm,Controls:()=>Gf,CubeCamera:()=>Vl,CubeReflectionMapping:()=>Ar,CubeRefractionMapping:()=>is,CubeTexture:()=>Ts,CubeTextureLoader:()=>of,CubeUVReflectionMapping:()=>tr,CubicBezierCurve:()=>Ba,CubicBezierCurve3:()=>So,CubicInterpolant:()=>mc,CullFaceBack:()=>Wf,CullFaceFront:()=>Yp,CullFaceFrontBack:()=>cg,CullFaceNone:()=>qp,Curve:()=>xi,CurvePath:()=>ec,CustomBlending:()=>Jp,CustomToneMapping:()=>ym,CylinderGeometry:()=>Yn,Cylindrical:()=>wf,Data3DTexture:()=>qi,DataArrayTexture:()=>po,DataTexture:()=>Vn,DataTextureLoader:()=>af,DataUtils:()=>Gu,DecrementStencilOp:()=>wg,DecrementWrapStencilOp:()=>Ag,DefaultLoadingManager:()=>Gm,DepthFormat:()=>ho,DepthStencilFormat:()=>Ro,DepthTexture:()=>Fa,DetachedBindMode:()=>bm,DirectionalLight:()=>Mr,DirectionalLightHelper:()=>Lf,DiscreteInterpolant:()=>gc,DodecahedronGeometry:()=>Kr,DoubleSide:()=>qt,DstAlphaFactor:()=>rm,DstColorFactor:()=>om,DynamicCopyUsage:()=>Og,DynamicDrawUsage:()=>id,DynamicReadUsage:()=>Bg,EdgesGeometry:()=>bo,EllipseCurve:()=>Mo,EqualCompare:()=>Im,EqualDepth:()=>Fc,EqualStencilFunc:()=>Ig,EquirectangularReflectionMapping:()=>Ns,EquirectangularRefractionMapping:()=>Qa,Euler:()=>gi,EventDispatcher:()=>wi,ExternalTexture:()=>Na,ExtrudeGeometry:()=>ji,FileLoader:()=>Pi,Float16BufferAttribute:()=>Zu,Float32BufferAttribute:()=>rt,FloatType:()=>Hn,Fog:()=>Hl,FogExp2:()=>vo,FramebufferTexture:()=>Qu,FrontSide:()=>ur,Frustum:()=>Zr,FrustumArray:()=>Zl,GLBufferAttribute:()=>bf,GLSL1:()=>Gg,GLSL3:()=>rd,GreaterCompare:()=>Pm,GreaterDepth:()=>Bc,GreaterEqualCompare:()=>Dm,GreaterEqualDepth:()=>Nc,GreaterEqualStencilFunc:()=>Lg,GreaterStencilFunc:()=>Ug,GridHelper:()=>Uf,Group:()=>Cn,HalfFloatType:()=>nr,HemisphereLight:()=>ns,HemisphereLightHelper:()=>Pf,IcosahedronGeometry:()=>gr,ImageBitmapLoader:()=>cf,ImageLoader:()=>Ls,ImageUtils:()=>Ol,IncrementStencilOp:()=>Sg,IncrementWrapStencilOp:()=>Tg,InstancedBufferAttribute:()=>Yi,InstancedBufferGeometry:()=>Tc,InstancedInterleavedBuffer:()=>_f,InstancedMesh:()=>Xn,Int16BufferAttribute:()=>qu,Int32BufferAttribute:()=>Yu,Int8BufferAttribute:()=>Hu,IntType:()=>Vc,InterleavedBuffer:()=>Yr,InterleavedBufferAttribute:()=>pr,Interpolant:()=>Rs,InterpolateDiscrete:()=>wa,InterpolateLinear:()=>zl,InterpolateSmooth:()=>Dl,InterpolationSamplingMode:()=>Xg,InterpolationSamplingType:()=>Wg,InvertStencilOp:()=>Eg,KeepStencilOp:()=>_s,KeyframeTrack:()=>ai,LOD:()=>Xl,LatheGeometry:()=>$r,Layers:()=>mo,LessCompare:()=>Rm,LessDepth:()=>Lc,LessEqualCompare:()=>nd,LessEqualDepth:()=>ws,LessEqualStencilFunc:()=>Pg,LessStencilFunc:()=>Rg,Light:()=>Qi,LightProbe:()=>Sc,Line:()=>Zi,Line3:()=>Ef,LineBasicMaterial:()=>xn,LineCurve:()=>ka,LineCurve3:()=>$l,LineDashedMaterial:()=>pc,LineLoop:()=>jl,LineSegments:()=>qn,LinearFilter:()=>Xt,LinearInterpolant:()=>Xa,LinearMipMapLinearFilter:()=>pg,LinearMipMapNearestFilter:()=>dg,LinearMipmapLinearFilter:()=>li,LinearMipmapNearestFilter:()=>$a,LinearSRGBColorSpace:()=>dr,LinearToneMapping:()=>mm,LinearTransfer:()=>Aa,Loader:()=>Zn,LoaderUtils:()=>Za,LoadingManager:()=>Ya,LoopOnce:()=>Mm,LoopPingPong:()=>wm,LoopRepeat:()=>Sm,MOUSE:()=>ag,Material:()=>In,MaterialLoader:()=>wc,MathUtils:()=>qg,Matrix2:()=>Tf,Matrix3:()=>Et,Matrix4:()=>mt,MaxEquation:()=>$p,Mesh:()=>bt,MeshBasicMaterial:()=>en,MeshDepthMaterial:()=>Ha,MeshDistanceMaterial:()=>Wa,MeshLambertMaterial:()=>To,MeshMatcapMaterial:()=>dc,MeshNormalMaterial:()=>fc,MeshPhongMaterial:()=>hc,MeshPhysicalMaterial:()=>cc,MeshStandardMaterial:()=>Ai,MeshToonMaterial:()=>uc,MinEquation:()=>Qp,MirroredRepeatWrapping:()=>Sa,MixOperation:()=>dm,MultiplyBlending:()=>qf,MultiplyOperation:()=>Ka,NearestFilter:()=>Bn,NearestMipMapLinearFilter:()=>fg,NearestMipMapNearestFilter:()=>ug,NearestMipmapLinearFilter:()=>Ao,NearestMipmapNearestFilter:()=>Yf,NeutralToneMapping:()=>zc,NeverCompare:()=>Cm,NeverDepth:()=>Uc,NeverStencilFunc:()=>Cg,NoBlending:()=>wr,NoColorSpace:()=>Cr,NoToneMapping:()=>Tr,NormalAnimationBlendMode:()=>_h,NormalBlending:()=>Ss,NotEqualCompare:()=>Um,NotEqualDepth:()=>kc,NotEqualStencilFunc:()=>Dg,NumberKeyframeTrack:()=>Is,Object3D:()=>zt,ObjectLoader:()=>lf,ObjectSpaceNormalMap:()=>Em,OctahedronGeometry:()=>Cs,OneFactor:()=>tm,OneMinusConstantAlphaFactor:()=>fm,OneMinusConstantColorFactor:()=>hm,OneMinusDstAlphaFactor:()=>sm,OneMinusDstColorFactor:()=>am,OneMinusSrcAlphaFactor:()=>kl,OneMinusSrcColorFactor:()=>im,OrthographicCamera:()=>$i,PCFShadowMap:()=>Fs,PCFSoftShadowMap:()=>Zp,PMREMGenerator:()=>Mh,Path:()=>Qr,PerspectiveCamera:()=>Wt,Plane:()=>Gi,PlaneGeometry:()=>Jt,PlaneHelper:()=>kf,PointLight:()=>br,PointLightHelper:()=>If,Points:()=>Ji,PointsMaterial:()=>As,PolarGridHelper:()=>Df,PolyhedronGeometry:()=>jr,PositionalAudio:()=>df,PropertyBinding:()=>Yt,PropertyMixer:()=>Ic,QuadraticBezierCurve:()=>za,QuadraticBezierCurve3:()=>Oa,Quaternion:()=>On,QuaternionKeyframeTrack:()=>Ps,QuaternionLinearInterpolant:()=>xc,RED_GREEN_RGTC2_Format:()=>vh,RED_RGTC1_Format:()=>gh,REVISION:()=>Xp,RGBADepthPacking:()=>Am,RGBAFormat:()=>wn,RGBAIntegerFormat:()=>Xc,RGBA_ASTC_10x10_Format:()=>hh,RGBA_ASTC_10x5_Format:()=>ah,RGBA_ASTC_10x6_Format:()=>lh,RGBA_ASTC_10x8_Format:()=>ch,RGBA_ASTC_12x10_Format:()=>uh,RGBA_ASTC_12x12_Format:()=>fh,RGBA_ASTC_4x4_Format:()=>$c,RGBA_ASTC_5x4_Format:()=>eh,RGBA_ASTC_5x5_Format:()=>th,RGBA_ASTC_6x5_Format:()=>nh,RGBA_ASTC_6x6_Format:()=>ih,RGBA_ASTC_8x5_Format:()=>rh,RGBA_ASTC_8x6_Format:()=>sh,RGBA_ASTC_8x8_Format:()=>oh,RGBA_BPTC_Format:()=>dh,RGBA_ETC2_EAC_Format:()=>Qc,RGBA_PVRTC_2BPPV1_Format:()=>Jc,RGBA_PVRTC_4BPPV1_Format:()=>Zc,RGBA_S3TC_DXT1_Format:()=>nl,RGBA_S3TC_DXT3_Format:()=>il,RGBA_S3TC_DXT5_Format:()=>rl,RGBDepthPacking:()=>yg,RGBFormat:()=>$f,RGBIntegerFormat:()=>mg,RGB_BPTC_SIGNED_Format:()=>ph,RGB_BPTC_UNSIGNED_Format:()=>mh,RGB_ETC1_Format:()=>jc,RGB_ETC2_Format:()=>Kc,RGB_PVRTC_2BPPV1_Format:()=>Yc,RGB_PVRTC_4BPPV1_Format:()=>qc,RGB_S3TC_DXT1_Format:()=>tl,RGDepthPacking:()=>_g,RGFormat:()=>ed,RGIntegerFormat:()=>Wc,RawShaderMaterial:()=>lc,Ray:()=>qr,Raycaster:()=>Sr,RectAreaLight:()=>bc,RedFormat:()=>rs,RedIntegerFormat:()=>el,ReinhardToneMapping:()=>gm,RenderTarget:()=>Ia,RenderTarget3D:()=>xf,RepeatWrapping:()=>fr,ReplaceStencilOp:()=>Mg,ReverseSubtractEquation:()=>Kp,RingGeometry:()=>es,SIGNED_RED_GREEN_RGTC2_Format:()=>yh,SIGNED_RED_RGTC1_Format:()=>xh,SRGBColorSpace:()=>jt,SRGBTransfer:()=>Zt,Scene:()=>gn,ShaderChunk:()=>Nt,ShaderLib:()=>ir,ShaderMaterial:()=>Ct,ShadowMaterial:()=>ac,Shape:()=>Gn,ShapeGeometry:()=>rc,ShapePath:()=>Vf,ShapeUtils:()=>Ii,ShortType:()=>Jf,Skeleton:()=>Yl,SkeletonHelper:()=>Rf,SkinnedMesh:()=>ql,Source:()=>Wi,Sphere:()=>Sn,SphereGeometry:()=>Ti,Spherical:()=>Sf,SphericalHarmonics3:()=>Mc,SplineCurve:()=>Va,SpotLight:()=>yc,SpotLightHelper:()=>Cf,Sprite:()=>Wl,SpriteMaterial:()=>Da,SrcAlphaFactor:()=>Bl,SrcAlphaSaturateFactor:()=>lm,SrcColorFactor:()=>nm,StaticCopyUsage:()=>zg,StaticDrawUsage:()=>Ea,StaticReadUsage:()=>Ng,StereoCamera:()=>uf,StreamCopyUsage:()=>Vg,StreamDrawUsage:()=>Fg,StreamReadUsage:()=>kg,StringKeyframeTrack:()=>yr,SubtractEquation:()=>jp,SubtractiveBlending:()=>Xf,TOUCH:()=>lg,TangentSpaceNormalMap:()=>ss,TetrahedronGeometry:()=>sc,Texture:()=>fn,TextureLoader:()=>_r,TextureUtils:()=>Hf,Timer:()=>Mf,TimestampQuery:()=>Hg,TorusGeometry:()=>Ki,TorusKnotGeometry:()=>ts,Triangle:()=>Hi,TriangleFanDrawMode:()=>vg,TriangleStripDrawMode:()=>xg,TrianglesDrawMode:()=>gg,TubeGeometry:()=>xr,UVMapping:()=>Oc,Uint16BufferAttribute:()=>Pa,Uint32BufferAttribute:()=>Ua,Uint8BufferAttribute:()=>Wu,Uint8ClampedBufferAttribute:()=>Xu,Uniform:()=>vf,UniformsGroup:()=>yf,UniformsLib:()=>ot,UniformsUtils:()=>zm,UnsignedByteType:()=>ti,UnsignedInt101111Type:()=>Kf,UnsignedInt248Type:()=>Co,UnsignedInt5999Type:()=>jf,UnsignedIntType:()=>Er,UnsignedShort4444Type:()=>Gc,UnsignedShort5551Type:()=>Hc,UnsignedShortType:()=>Eo,VSMShadowMap:()=>er,Vector2:()=>Ge,Vector3:()=>k,Vector4:()=>Ft,VectorKeyframeTrack:()=>Us,VideoFrameTexture:()=>Ku,VideoTexture:()=>Jr,WebGL3DRenderTarget:()=>Vu,WebGLArrayRenderTarget:()=>Ou,WebGLCoordinateSystem:()=>mi,WebGLCubeRenderTarget:()=>Gl,WebGLRenderTarget:()=>Wn,WebGLRenderer:()=>ci,WebGLUtils:()=>P2,WebGPUCoordinateSystem:()=>uo,WebXRController:()=>xo,WireframeGeometry:()=>oc,WrapAroundEnding:()=>Ta,ZeroCurvatureEnding:()=>bs,ZeroFactor:()=>em,ZeroSlopeEnding:()=>Ms,ZeroStencilOp:()=>bg,createCanvasElement:()=>Bm});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Xp="180",ag={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},lg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qp=0,Wf=1,Yp=2,cg=3,hg=0,Fs=1,Zp=2,er=3,ur=0,zn=1,qt=2,wr=0,Ss=1,ja=2,Xf=3,qf=4,Jp=5,Xr=100,jp=101,Kp=102,Qp=103,$p=104,em=200,tm=201,nm=202,im=203,Bl=204,kl=205,rm=206,sm=207,om=208,am=209,lm=210,cm=211,hm=212,um=213,fm=214,Uc=0,Dc=1,Lc=2,ws=3,Fc=4,Nc=5,Bc=6,kc=7,Ka=0,dm=1,pm=2,Tr=0,mm=1,gm=2,xm=3,vm=4,ym=5,_m=6,zc=7,ku="attached",bm="detached",Oc=300,Ar=301,is=302,Ns=303,Qa=304,tr=306,fr=1e3,Mi=1001,Sa=1002,Bn=1003,Yf=1004,ug=1004,Ao=1005,fg=1005,Xt=1006,$a=1007,dg=1007,li=1008,pg=1008,ti=1009,Zf=1010,Jf=1011,Eo=1012,Vc=1013,Er=1014,Hn=1015,nr=1016,Gc=1017,Hc=1018,Co=1020,jf=35902,Kf=35899,Qf=1021,$f=1022,wn=1023,ho=1026,Ro=1027,rs=1028,el=1029,ed=1030,Wc=1031,mg=1032,Xc=1033,tl=33776,nl=33777,il=33778,rl=33779,qc=35840,Yc=35841,Zc=35842,Jc=35843,jc=36196,Kc=37492,Qc=37496,$c=37808,eh=37809,th=37810,nh=37811,ih=37812,rh=37813,sh=37814,oh=37815,ah=37816,lh=37817,ch=37818,hh=37819,uh=37820,fh=37821,dh=36492,ph=36494,mh=36495,gh=36283,xh=36284,vh=36285,yh=36286,Mm=2200,Sm=2201,wm=2202,wa=2300,zl=2301,Dl=2302,bs=2400,Ms=2401,Ta=2402,_h=2500,td=2501,gg=0,xg=1,vg=2,Tm=3200,Am=3201,yg=3202,_g=3203,ss=0,Em=1,Cr="",jt="srgb",dr="srgb-linear",Aa="linear",Zt="srgb",bg=0,_s=7680,Mg=7681,Sg=7682,wg=7683,Tg=34055,Ag=34056,Eg=5386,Cg=512,Rg=513,Ig=514,Pg=515,Ug=516,Dg=517,Lg=518,zu=519,Cm=512,Rm=513,Im=514,nd=515,Pm=516,Um=517,Dm=518,Lm=519,Ea=35044,id=35048,Fg=35040,Ng=35045,Bg=35049,kg=35041,zg=35046,Og=35050,Vg=35042,Gg="100",rd="300 es",mi=2e3,uo=2001,Hg={COMPUTE:"compute",RENDER:"render"},Wg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Xg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],e1=1234567,co=Math.PI/180,fo=180/Math.PI;function Si(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qn[r&255]+Qn[r>>8&255]+Qn[r>>16&255]+Qn[r>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[t&63|128]+Qn[t>>8&255]+"-"+Qn[t>>16&255]+Qn[t>>24&255]+Qn[n&255]+Qn[n>>8&255]+Qn[n>>16&255]+Qn[n>>24&255]).toLowerCase()}function At(r,e,t){return Math.max(e,Math.min(t,r))}function Fm(r,e){return(r%e+e)%e}function ov(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function av(r,e,t){return r!==e?(t-r)/(e-r):0}function Ll(r,e,t){return(1-t)*r+t*e}function lv(r,e,t,n){return Ll(r,e,1-Math.exp(-t*n))}function cv(r,e=1){return e-Math.abs(Fm(r,e*2)-e)}function hv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function uv(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function fv(r,e){return r+Math.floor(Math.random()*(e-r+1))}function dv(r,e){return r+Math.random()*(e-r)}function pv(r){return r*(.5-Math.random())}function mv(r){r!==void 0&&(e1=r);let e=e1+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gv(r){return r*co}function xv(r){return r*fo}function vv(r){return(r&r-1)===0&&r!==0}function yv(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function _v(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function bv(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*h,l*u,l*f,a*c);break;case"YZY":r.set(l*f,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*f,a*h,a*c);break;case"XZX":r.set(a*h,l*m,l*d,a*c);break;case"YXY":r.set(l*d,a*h,l*m,a*c);break;case"ZYZ":r.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Dt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var qg={DEG2RAD:co,RAD2DEG:fo,generateUUID:Si,clamp:At,euclideanModulo:Fm,mapLinear:ov,inverseLerp:av,lerp:Ll,damp:lv,pingpong:cv,smoothstep:hv,smootherstep:uv,randInt:fv,randFloat:dv,randFloatSpread:pv,seededRandom:mv,degToRad:gv,radToDeg:xv,isPowerOfTwo:vv,ceilPowerOfTwo:yv,floorPowerOfTwo:_v,setQuaternionFromProperEuler:bv,normalize:Dt,denormalize:oi},Ge=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],m=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,p*_);x=Math.sin(x*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*x+f*v,c=c*x+d*v,h=h*x+m*v,u=u*x+g*v,x===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),f=l(n/2),d=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(t1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(t1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jd.copy(this).projectOnVector(e),this.sub(Jd)}reflect(e){return this.sub(Jd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jd=new k,t1=new On,Et=class r{constructor(e,t,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=i[0],x=i[3],p=i[6],_=i[1],y=i[4],v=i[7],b=i[2],S=i[5],A=i[8];return s[0]=o*g+a*_+l*b,s[3]=o*x+a*y+l*S,s[6]=o*p+a*v+l*A,s[1]=c*g+h*_+u*b,s[4]=c*x+h*y+u*S,s[7]=c*p+h*v+u*A,s[2]=f*g+d*_+m*b,s[5]=f*x+d*y+m*S,s[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*s,d=c*s-o*l,m=t*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(jd.makeScale(e,t)),this}rotate(e){return this.premultiply(jd.makeRotation(-e)),this}translate(e,t){return this.premultiply(jd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jd=new Et;function Nm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var Mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ba(r,e){return new Mv[r](e)}function Ca(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Bm(){let r=Ca("canvas");return r.style.display="block",r}var n1={};function Ra(r){r in n1||(n1[r]=!0,console.warn(r))}function Yg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var i1=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r1=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sv(){let r={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Zt&&(i.r=Wr(i.r),i.g=Wr(i.g),i.b=Wr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(i.r=Ma(i.r),i.g=Ma(i.g),i.b=Ma(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cr?Aa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[dr]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:i1,fromXYZ:r1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:i1,fromXYZ:r1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),r}var Vt=Sv();function Wr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ma(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ta,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=Ca("canvas")),ta.width=e.width,ta.height=e.height;let i=ta.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Wr(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wr(t[n]/255)*255):t[n]=Wr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wv=0,Wi=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wv++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Kd(i[o].image)):s.push(Kd(i[o]))}else s=Kd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Kd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ol.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tv=0,Qd=new k,fn=class r extends wi{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Mi,i=Mi,s=Xt,o=li,a=wn,l=ti,c=r.DEFAULT_ANISOTROPY,h=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tv++}),this.uuid=Si(),this.name="",this.source=new Wi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qd).x}get height(){return this.source.getSize(Qd).y}get depth(){return this.source.getSize(Qd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Oc;fn.DEFAULT_ANISOTROPY=1;var Ft=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(d+1)/2,b=(p+1)/2,S=(h+f)/4,A=(u+g)/4,C=(m+x)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=A/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=C/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=A/s,i=C/s),this.set(n,i,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new fn(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wi(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ou=class extends Wn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new po(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},qi=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=class extends Wn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new qi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Rn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jh.copy(n.boundingBox)),jh.applyMatrix4(e.matrixWorld),this.union(jh)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),Kh.subVectors(this.max,yl),na.subVectors(e.a,yl),ia.subVectors(e.b,yl),ra.subVectors(e.c,yl),ds.subVectors(ia,na),ps.subVectors(ra,ia),js.subVectors(na,ra);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-js.z,js.y,ds.z,0,-ds.x,ps.z,0,-ps.x,js.z,0,-js.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-js.y,js.x,0];return!$d(t,na,ia,ra,Kh)||(t=[1,0,0,0,1,0,0,0,1],!$d(t,na,ia,ra,Kh))?!1:(Qh.crossVectors(ds,ps),t=[Qh.x,Qh.y,Qh.z],$d(t,na,ia,ra,Kh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,jh=new Rn,na=new k,ia=new k,ra=new k,ds=new k,ps=new k,js=new k,yl=new k,Kh=new k,Qh=new k,Ks=new k;function $d(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ks.fromArray(r,s);let a=i.x*Math.abs(Ks.x)+i.y*Math.abs(Ks.y)+i.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Av=new Rn,_l=new k,ep=new k,Sn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Av.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_l.subVectors(e,this.center);let t=_l.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(_l,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ep.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_l.copy(e.center).add(ep)),this.expandByPoint(_l.copy(e.center).sub(ep))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kr=new k,tp=new k,$h=new k,ms=new k,np=new k,eu=new k,ip=new k,qr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kr.copy(this.origin).addScaledVector(this.direction,t),kr.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){tp.copy(e).add(t).multiplyScalar(.5),$h.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(tp);let s=e.distanceTo(t)*.5,o=-this.direction.dot($h),a=ms.dot(this.direction),l=-ms.dot($h),c=ms.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=s*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(tp).addScaledVector($h,f),d}intersectSphere(e,t){kr.subVectors(e.center,this.origin);let n=kr.dot(this.direction),i=kr.dot(kr)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kr)!==null}intersectTriangle(e,t,n,i,s){np.subVectors(t,e),eu.subVectors(n,e),ip.crossVectors(np,eu);let o=this.direction.dot(ip),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,e);let l=a*this.direction.dot(eu.crossVectors(ms,eu));if(l<0)return null;let c=a*this.direction.dot(np.cross(ms));if(c<0||l+c>o)return null;let h=-a*ms.dot(ip);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class r{constructor(e,t,n,i,s,o,a,l,c,h,u,f,d,m,g,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,h,u,f,d,m,g,x)}set(e,t,n,i,s,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/sa.setFromMatrixColumn(e,0).length(),s=1/sa.setFromMatrixColumn(e,1).length(),o=1/sa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;t[0]=f-g*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+g,t[1]=l*u,t[5]=g*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;t[0]=l*h,t[4]=g-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-g*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+g,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=g*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ev,e,Cv)}lookAt(e,t,n){let i=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),gs.crossVectors(n,_i),gs.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),gs.crossVectors(n,_i)),gs.normalize(),tu.crossVectors(_i,gs),i[0]=gs.x,i[4]=tu.x,i[8]=_i.x,i[1]=gs.y,i[5]=tu.y,i[9]=_i.y,i[2]=gs.z,i[6]=tu.z,i[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=i[0],A=i[4],C=i[8],w=i[12],M=i[1],R=i[5],U=i[9],W=i[13],P=i[2],z=i[6],Q=i[10],ee=i[14],D=i[3],le=i[7],j=i[11],te=i[15];return s[0]=o*S+a*M+l*P+c*D,s[4]=o*A+a*R+l*z+c*le,s[8]=o*C+a*U+l*Q+c*j,s[12]=o*w+a*W+l*ee+c*te,s[1]=h*S+u*M+f*P+d*D,s[5]=h*A+u*R+f*z+d*le,s[9]=h*C+u*U+f*Q+d*j,s[13]=h*w+u*W+f*ee+d*te,s[2]=m*S+g*M+x*P+p*D,s[6]=m*A+g*R+x*z+p*le,s[10]=m*C+g*U+x*Q+p*j,s[14]=m*w+g*W+x*ee+p*te,s[3]=_*S+y*M+v*P+b*D,s[7]=_*A+y*R+v*z+b*le,s[11]=_*C+y*U+v*Q+b*j,s[15]=_*w+y*W+v*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+s*l*u-i*c*u-s*a*f+n*c*f+i*a*d-n*l*d)+g*(+t*l*d-t*c*f+s*o*f-i*o*d+i*c*h-s*l*h)+x*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],_=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,y=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,v=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,b=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,S=t*_+n*y+i*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=_*A,e[1]=(g*f*s-u*x*s-g*i*d+n*x*d+u*i*p-n*f*p)*A,e[2]=(a*x*s-g*l*s+g*i*c-n*x*c-a*i*p+n*l*p)*A,e[3]=(u*l*s-a*f*s-u*i*c+n*f*c+a*i*d-n*l*d)*A,e[4]=y*A,e[5]=(h*x*s-m*f*s+m*i*d-t*x*d-h*i*p+t*f*p)*A,e[6]=(m*l*s-o*x*s-m*i*c+t*x*c+o*i*p-t*l*p)*A,e[7]=(o*f*s-h*l*s+h*i*c-t*f*c-o*i*d+t*l*d)*A,e[8]=v*A,e[9]=(m*u*s-h*g*s-m*n*d+t*g*d+h*n*p-t*u*p)*A,e[10]=(o*g*s-m*a*s+m*n*c-t*g*c-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*A,e[12]=b*A,e[13]=(h*g*i-m*u*i+m*n*f-t*g*f-h*n*x+t*u*x)*A,e[14]=(m*a*i-o*g*i-m*n*l+t*g*l+o*n*x-t*a*x)*A,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,f=s*c,d=s*h,m=s*u,g=o*h,x=o*u,p=a*u,_=l*c,y=l*h,v=l*u,b=n.x,S=n.y,A=n.z;return i[0]=(1-(g+p))*b,i[1]=(d+v)*b,i[2]=(m-y)*b,i[3]=0,i[4]=(d-v)*S,i[5]=(1-(f+p))*S,i[6]=(x+_)*S,i[7]=0,i[8]=(m+y)*A,i[9]=(x-_)*A,i[10]=(1-(f+g))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=sa.set(i[0],i[1],i[2]).length(),o=sa.set(i[4],i[5],i[6]).length(),a=sa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],Oi.copy(this);let c=1/s,h=1/o,u=1/a;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,t.setFromRotationMatrix(Oi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=mi,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),m,g;if(l)m=s/(o-s),g=o*s/(o-s);else if(a===mi)m=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===uo)m=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=mi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),m,g;if(l)m=1/(o-s),g=o/(o-s);else if(a===mi)m=-2/(o-s),g=-(o+s)/(o-s);else if(a===uo)m=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sa=new k,Oi=new mt,Ev=new k(0,0,0),Cv=new k(1,1,1),gs=new k,tu=new k,_i=new k,s1=new mt,o1=new On,gi=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return s1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s1,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return o1.setFromEuler(this),this.setFromQuaternion(o1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rv=0,a1=new k,oa=new On,zr=new mt,nu=new k,bl=new k,Iv=new k,Pv=new On,l1=new k(1,0,0),c1=new k(0,1,0),h1=new k(0,0,1),u1={type:"added"},Uv={type:"removed"},aa={type:"childadded",child:null},rp={type:"childremoved",child:null},zt=class r extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new gi,n=new On,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new Et}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.multiply(oa),this}rotateOnWorldAxis(e,t){return oa.setFromAxisAngle(e,t),this.quaternion.premultiply(oa),this}rotateX(e){return this.rotateOnAxis(l1,e)}rotateY(e){return this.rotateOnAxis(c1,e)}rotateZ(e){return this.rotateOnAxis(h1,e)}translateOnAxis(e,t){return a1.copy(e).applyQuaternion(this.quaternion),this.position.add(a1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(l1,e)}translateY(e){return this.translateOnAxis(c1,e)}translateZ(e){return this.translateOnAxis(h1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nu.copy(e):nu.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zr.lookAt(bl,nu,this.up):zr.lookAt(nu,bl,this.up),this.quaternion.setFromRotationMatrix(zr),i&&(zr.extractRotation(i.matrixWorld),oa.setFromRotationMatrix(zr),this.quaternion.premultiply(oa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(u1),aa.child=e,this.dispatchEvent(aa),aa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Uv),rp.child=e,this.dispatchEvent(rp),rp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zr.multiply(e.parent.matrixWorld)),e.applyMatrix4(zr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(u1),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,e,Iv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bl,Pv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};zt.DEFAULT_UP=new k(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new k,Or=new k,sp=new k,Vr=new k,la=new k,ca=new k,f1=new k,op=new k,ap=new k,lp=new k,cp=new Ft,hp=new Ft,up=new Ft,Hi=class r{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vi.subVectors(e,t),i.cross(Vi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Vi.subVectors(i,t),Or.subVectors(n,t),sp.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(Or),l=Vi.dot(sp),c=Or.dot(Or),h=Or.dot(sp),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vr)===null?!1:Vr.x>=0&&Vr.y>=0&&Vr.x+Vr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Vr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vr.x),l.addScaledVector(o,Vr.y),l.addScaledVector(a,Vr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return cp.setScalar(0),hp.setScalar(0),up.setScalar(0),cp.fromBufferAttribute(e,t),hp.fromBufferAttribute(e,n),up.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(cp,s.x),o.addScaledVector(hp,s.y),o.addScaledVector(up,s.z),o}static isFrontFacing(e,t,n,i){return Vi.subVectors(n,t),Or.subVectors(e,t),Vi.cross(Or).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),Vi.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;la.subVectors(i,n),ca.subVectors(s,n),op.subVectors(e,n);let l=la.dot(op),c=ca.dot(op);if(l<=0&&c<=0)return t.copy(n);ap.subVectors(e,i);let h=la.dot(ap),u=ca.dot(ap);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(la,o);lp.subVectors(e,s);let d=la.dot(lp),m=ca.dot(lp);if(m>=0&&d<=m)return t.copy(s);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ca,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return f1.subVectors(s,i),a=(u-h)/(u-h+(d-m)),t.copy(i).addScaledVector(f1,a);let p=1/(x+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(la,o).addScaledVector(ca,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},iu={h:0,s:0,l:0};function fp(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Vt.workingColorSpace){if(e=Fm(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=fp(o,s,e+1/3),this.g=fp(o,s,e),this.b=fp(o,s,e-1/3)}return Vt.colorSpaceToWorking(this,i),this}setStyle(e,t=jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Zg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Vt.workingToColorSpace($n.copy(this),e),Math.round(At($n.r*255,0,255))*65536+Math.round(At($n.g*255,0,255))*256+Math.round(At($n.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace($n.copy(this),t);let n=$n.r,i=$n.g,s=$n.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=jt){Vt.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,i=$n.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(iu);let n=Ll(xs.h,iu.h,t),i=Ll(xs.s,iu.s,t),s=Ll(xs.l,iu.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new nt;nt.NAMES=Zg;var Dv=0,In=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Ss,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bl,this.blendDst=kl,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==ur&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bl&&(n.blendSrc=this.blendSrc),this.blendDst!==kl&&(n.blendDst=this.blendDst),this.blendEquation!==Xr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},en=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hr=Lv();function Lv(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function pi(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=At(r,-65504,65504),Hr.floatView[0]=r;let e=Hr.uint32View[0],t=e>>23&511;return Hr.baseTable[t]+((e&8388607)>>Hr.shiftTable[t])}function Pl(r){let e=r>>10;return Hr.uint32View[0]=Hr.mantissaTable[Hr.offsetTable[e]+(r&1023)]+Hr.exponentTable[e],Hr.floatView[0]}var Gu=class{static toHalfFloat(e){return pi(e)}static fromHalfFloat(e){return Pl(e)}},Mn=new k,ru=new Ge,Fv=0,kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ea,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ru.fromBufferAttribute(this,t),ru.applyMatrix3(e),this.setXY(t,ru.x,ru.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ea&&(e.usage=this.usage),e}},Hu=class extends kt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Wu=class extends kt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Xu=class extends kt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},qu=class extends kt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Pa=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Yu=class extends kt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ua=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zu=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Pl(this.array[e*this.itemSize]);return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=pi(t),this}getY(e){let t=Pl(this.array[e*this.itemSize+1]);return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=pi(t),this}getZ(e){let t=Pl(this.array[e*this.itemSize+2]);return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=pi(t),this}getW(e){let t=Pl(this.array[e*this.itemSize+3]);return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=pi(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this.array[e+2]=pi(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.array[e+0]=pi(t),this.array[e+1]=pi(n),this.array[e+2]=pi(i),this.array[e+3]=pi(s),this}},rt=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nv=0,Ri=new mt,dp=new zt,ha=new k,bi=new Rn,Ml=new Rn,Nn=new k,dt=class r extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nv++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nm(e)?Ua:Pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return dp.lookAt(e),dp.updateMatrix(),this.applyMatrix4(dp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ml.setFromBufferAttribute(a),this.morphTargetsRelative?(Nn.addVectors(bi.min,Ml.min),bi.expandByPoint(Nn),Nn.addVectors(bi.max,Ml.max),bi.expandByPoint(Nn)):(bi.expandByPoint(Ml.min),bi.expandByPoint(Ml.max))}bi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Nn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Nn.fromBufferAttribute(a,c),l&&(ha.fromBufferAttribute(e,c),Nn.add(ha)),i=Math.max(i,n.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,f=new Ge,d=new Ge,m=new Ge,g=new k,x=new k;function p(C,w,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,w),m.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[C].add(g),a[w].add(g),a[M].add(g),l[C].add(x),l[w].add(x),l[M].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,w=_.length;C<w;++C){let M=_[C],R=M.start,U=M.count;for(let W=R,P=R+U;W<P;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let y=new k,v=new k,b=new k,S=new k;function A(C){b.fromBufferAttribute(i,C),S.copy(b);let w=a[C];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(S,w);let R=v.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,w=_.length;C<w;++C){let M=_[C],R=M.start,U=M.count;for(let W=R,P=R+U;W<P;W+=3)A(e.getX(W+0)),A(e.getX(W+1)),A(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nn.fromBufferAttribute(e,t),Nn.normalize(),e.setXYZ(t,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},d1=new mt,Qs=new qr,su=new Sn,p1=new k,ou=new k,au=new k,lu=new k,pp=new k,cu=new k,m1=new k,hu=new k,bt=class extends zt{constructor(e=new dt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){cu.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(pp.fromBufferAttribute(u,e),o?cu.addScaledVector(pp,h):cu.addScaledVector(pp.sub(t),h))}t.add(cu)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(s),Qs.copy(e.ray).recast(e.near),!(su.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(su,p1)===null||Qs.origin.distanceToSquared(p1)>(e.far-e.near)**2))&&(d1.copy(s).invert(),Qs.copy(e.ray).applyMatrix4(d1),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);i=uu(this,p,e,n,c,h,u,S,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=a.getX(x),y=a.getX(x+1),v=a.getX(x+2);i=uu(this,o,e,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,b=y;v<b;v+=3){let S=v,A=v+1,C=v+2;i=uu(this,p,e,n,c,h,u,S,A,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let _=x,y=x+1,v=x+2;i=uu(this,o,e,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function Bv(r,e,t,n,i,s,o,a){let l;if(e.side===zn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===ur,a),l===null)return null;hu.copy(a),hu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(hu);return c<t.near||c>t.far?null:{distance:c,point:hu.clone(),object:r}}function uu(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,ou),r.getVertexPosition(l,au),r.getVertexPosition(c,lu);let h=Bv(r,e,t,n,ou,au,lu,m1);if(h){let u=new k;Hi.getBarycoord(m1,ou,au,lu,u),i&&(h.uv=Hi.getInterpolatedAttribute(i,a,l,c,u,new Ge)),s&&(h.uv1=Hi.getInterpolatedAttribute(s,a,l,c,u,new Ge)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Hi.getNormal(ou,au,lu,f.normal),h.face=f,h.barycoord=u}return h}var tn=class r extends dt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(g,x,p,_,y,v,b,S,A,C,w){let M=v/A,R=b/C,U=v/2,W=b/2,P=S/2,z=A+1,Q=C+1,ee=0,D=0,le=new k;for(let j=0;j<Q;j++){let te=j*R-W;for(let de=0;de<z;de++){let $=de*M-U;le[g]=$*_,le[x]=te*y,le[p]=P,c.push(le.x,le.y,le.z),le[g]=0,le[x]=0,le[p]=S>0?1:-1,h.push(le.x,le.y,le.z),u.push(de/A),u.push(1-j/C),ee+=1}}for(let j=0;j<C;j++)for(let te=0;te<A;te++){let de=f+te+z*j,$=f+te+z*(j+1),Me=f+(te+1)+z*(j+1),G=f+(te+1)+z*j;l.push(de,$,G),l.push($,Me,G),D+=6}a.addGroup(d,D,w),d+=D,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Io(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ni(r){let e={};for(let t=0;t<r.length;t++){let n=Io(r[t]);for(let i in n)e[i]=n[i]}return e}function kv(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function km(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}var zm={clone:Io,merge:ni},zv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zv,this.fragmentShader=Ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Io(e.uniforms),this.uniformsGroups=kv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},go=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vs=new k,g1=new Ge,x1=new Ge,Wt=class extends go{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vs.x,vs.y).multiplyScalar(-e/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-e/vs.z)}getViewSize(e,t){return this.getViewBounds(e,g1,x1),t.subVectors(x1,g1)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ua=-90,fa=1,Vl=class extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Wt(ua,fa,e,t);i.layers=this.layers,this.add(i);let s=new Wt(ua,fa,e,t);s.layers=this.layers,this.add(s);let o=new Wt(ua,fa,e,t);o.layers=this.layers,this.add(o);let a=new Wt(ua,fa,e,t);a.layers=this.layers,this.add(a);let l=new Wt(ua,fa,e,t);l.layers=this.layers,this.add(l);let c=new Wt(ua,fa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ts=class extends fn{constructor(e=[],t=Ar,n,i,s,o,a,l,c,h){super(e,t,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gl=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ts(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new tn(5,5,5),s=new Ct({name:"CubemapFromEquirect",uniforms:Io(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:wr});s.uniforms.tEquirect.value=t;let o=new bt(i,s),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Xt),new Vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Cn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vv={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Vv)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vo=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Hl=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},gn=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},si=new k,pr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),i=Dt(i,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Da=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},da,Sl=new k,pa=new k,ma=new k,ga=new Ge,wl=new Ge,Jg=new mt,fu=new k,Tl=new k,du=new k,v1=new Ge,mp=new Ge,y1=new Ge,Wl=class extends zt{constructor(e=new Da){if(super(),this.isSprite=!0,this.type="Sprite",da===void 0){da=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);da.setIndex([0,1,2,0,2,3]),da.setAttribute("position",new pr(n,3,0,!1)),da.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=da,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),pa.setFromMatrixScale(this.matrixWorld),Jg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&pa.multiplyScalar(-ma.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let o=this.center;pu(fu.set(-.5,-.5,0),ma,o,pa,i,s),pu(Tl.set(.5,-.5,0),ma,o,pa,i,s),pu(du.set(.5,.5,0),ma,o,pa,i,s),v1.set(0,0),mp.set(1,0),y1.set(1,1);let a=e.ray.intersectTriangle(fu,Tl,du,!1,Sl);if(a===null&&(pu(Tl.set(-.5,.5,0),ma,o,pa,i,s),mp.set(0,1),a=e.ray.intersectTriangle(fu,du,Tl,!1,Sl),a===null))return;let l=e.ray.origin.distanceTo(Sl);l<e.near||l>e.far||t.push({distance:l,point:Sl.clone(),uv:Hi.getInterpolation(Sl,fu,Tl,du,v1,mp,y1,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pu(r,e,t,n,i,s){ga.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(wl.x=s*ga.x-i*ga.y,wl.y=i*ga.x+s*ga.y):wl.copy(ga),r.copy(e),r.x+=wl.x,r.y+=wl.y,r.applyMatrix4(Jg)}var mu=new k,_1=new k,Xl=class extends zt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){mu.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(mu);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){mu.setFromMatrixPosition(e.matrixWorld),_1.setFromMatrixPosition(this.matrixWorld);let n=mu.distanceTo(_1)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},b1=new k,M1=new Ft,S1=new Ft,Gv=new k,w1=new mt,gu=new k,gp=new Sn,T1=new mt,xp=new qr,ql=class extends bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ku,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gu),this.boundingBox.expandByPoint(gu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gu),this.boundingSphere.expandByPoint(gu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gp.copy(this.boundingSphere),gp.applyMatrix4(i),e.ray.intersectsSphere(gp)!==!1&&(T1.copy(i).invert(),xp.copy(e.ray).applyMatrix4(T1),!(this.boundingBox!==null&&xp.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xp)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ku?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;M1.fromBufferAttribute(i.attributes.skinIndex,e),S1.fromBufferAttribute(i.attributes.skinWeight,e),b1.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=S1.getComponent(s);if(o!==0){let a=M1.getComponent(s);w1.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Gv.copy(b1).applyMatrix4(w1),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},La=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends fn{constructor(e=null,t=1,n=1,i,s,o,a,l,c=Bn,h=Bn,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},A1=new mt,Hv=new mt,Yl=class r{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Hv;A1.multiplyMatrices(a,t[s]),A1.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vn(t,e,e,wn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new La),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Yi=class extends kt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xa=new mt,E1=new mt,xu=[],C1=new Rn,Wv=new mt,Al=new bt,El=new Sn,Xn=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),C1.copy(e.boundingBox).applyMatrix4(xa),this.boundingBox.union(C1)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xa),El.copy(e.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(El)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Al.geometry=this.geometry,Al.material=this.material,Al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(n),e.ray.intersectsSphere(El)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,xa),E1.multiplyMatrices(n,xa),Al.matrixWorld=E1,Al.raycast(e,xu);for(let o=0,a=xu.length;o<a;o++){let l=xu[o];l.instanceId=s,l.object=this,t.push(l)}xu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(i*this.count),i,this.count,rs,Hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vp=new k,Xv=new k,qv=new Et,Gi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=vp.subVectors(n,t).cross(Xv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vp),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qv.getNormalMatrix(e),i=this.coplanarPoint(vp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$s=new Sn,Yv=new Ge(.5,.5),vu=new k,Zr=class{constructor(e=new Gi,t=new Gi,n=new Gi,i=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(i[0].setComponents(c-o,d-h,p-m,b-_).normalize(),i[1].setComponents(c+o,d+h,p+m,b+_).normalize(),i[2].setComponents(c+a,d+u,p+g,b+y).normalize(),i[3].setComponents(c-a,d-u,p-g,b-y).normalize(),n)i[4].setComponents(l,f,x,v).normalize(),i[5].setComponents(c-l,d-f,p-x,b-v).normalize();else if(i[4].setComponents(c-l,d-f,p-x,b-v).normalize(),t===mi)i[5].setComponents(c+l,d+f,p+x,b+v).normalize();else if(t===uo)i[5].setComponents(l,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(e){$s.center.set(0,0,0);let t=Yv.distanceTo(e.center);return $s.radius=.7071067811865476+t,$s.applyMatrix4(e.matrixWorld),this.intersectsSphere($s)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vu.x=i.normal.x>0?e.max.x:e.min.x,vu.y=i.normal.y>0?e.max.y:e.min.y,vu.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cr=new mt,hr=new Zr,Zl=class r{constructor(){this.coordinateSystem=mi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(cr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),hr.setFromProjectionMatrix(cr,i.coordinateSystem,i.reversedDepth),hr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(cr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),hr.setFromProjectionMatrix(cr,i.coordinateSystem,i.reversedDepth),hr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(cr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),hr.setFromProjectionMatrix(cr,i.coordinateSystem,i.reversedDepth),hr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(cr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),hr.setFromProjectionMatrix(cr,i.coordinateSystem,i.reversedDepth),hr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(cr.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),hr.setFromProjectionMatrix(cr,i.coordinateSystem,i.reversedDepth),hr.containsPoint(e))return!0}return!1}clone(){return new r}};function yp(r,e){return r-e}function Zv(r,e){return r.z-e.z}function Jv(r,e){return e.z-r.z}var Dp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},di=new mt,jv=new nt(1,1,1),R1=new Zr,Kv=new Zl,yu=new Rn,eo=new Sn,Cl=new k,I1=new k,Qv=new k,_p=new Dp,ei=new bt,_u=[];function $v(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let o=0;o<n;o++)e.setComponent(s+t,o,r.getComponent(s,o))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function to(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Jl=class extends bt{constructor(e,t,n=t*2,i){super(new dt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Vn(t,e,e,wn,Hn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Vn(t,e,e,el,Er);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Vn(t,e,e,wn,Hn);n.colorSpace=Vt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),u=new kt(h,l,c);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new kt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingBoxAt(s,yu).applyMatrix4(di),e.union(yu)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,di),this.getBoundingSphereAt(s,eo).applyMatrix4(di),e.union(eo)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(yp),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;di.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(jv.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(yp),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);$v(u,f,l);let d=u.itemSize;for(let m=u.count,g=c;m<g;m++){let x=l+m;for(let p=0;p<d;p++)f.setComponent(x,p,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)s.setX(h+f,l+o.getX(f));for(let f=o.count,d=u;f<d;f++)s.setX(h+f,l);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=s.index,m=d.array,g=e-u;for(let x=h;x<h+f;x++)m[x]=m[x]+g;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=s.attributes;for(let d in f){let m=f[d],{array:g,itemSize:x}=m;g.copyWithin(e*x,h*x,(h+u)*x),m.addUpdateRange(e*x,u*x)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Rn,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),s.expandByPoint(Cl.fromBufferAttribute(a,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Sn;this.getBoundingBoxAt(e,yu),yu.getCenter(s.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;o&&(u=o.getX(u)),Cl.fromBufferAttribute(a,u),l=Math.max(l,s.center.distanceToSquared(Cl))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(yp);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);to(this._multiDrawCounts,i),to(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),to(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),to(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),to(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new dt,this._initializeGeometry(s));let o=this.geometry;s.index&&to(s.index.array,o.index.array);for(let a in s.attributes)to(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,o=this.geometry;ei.material=this.material,ei.geometry.index=o.index,ei.geometry.attributes=o.attributes,ei.geometry.boundingBox===null&&(ei.geometry.boundingBox=new Rn),ei.geometry.boundingSphere===null&&(ei.geometry.boundingSphere=new Sn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];ei.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,ei.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,ei.geometry.boundingBox),this.getBoundingSphereAt(c,ei.geometry.boundingSphere),ei.raycast(e,_u);for(let u=0,f=_u.length;u<f;u++){let d=_u[u];d.object=this,d.batchId=a,t.push(d)}_u.length=0}ei.material=null,ei.geometry.index=null,ei.geometry.attributes={},ei.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data,g=n.isArrayCamera?Kv:R1;f&&!n.isArrayCamera&&(di.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),R1.setFromProjectionMatrix(di,n.coordinateSystem,n.reversedDepth));let x=0;if(this.sortObjects){di.copy(this.matrixWorld).invert(),Cl.setFromMatrixPosition(n.matrixWorld).applyMatrix4(di),I1.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(di);for(let y=0,v=l.length;y<v;y++)if(l[y].visible&&l[y].active){let b=l[y].geometryIndex;this.getMatrixAt(y,di),this.getBoundingSphereAt(b,eo).applyMatrix4(di);let S=!1;if(f&&(S=!g.intersectsSphere(eo,n)),!S){let A=u[b],C=Qv.subVectors(eo.center,Cl).dot(I1);_p.push(A.start,A.count,C,y)}}let p=_p.list,_=this.customSort;_===null?p.sort(s.transparent?Jv:Zv):_.call(this,p,n);for(let y=0,v=p.length;y<v;y++){let b=p[y];c[x]=b.start*a,h[x]=b.count,m[x]=b.index,x++}_p.reset()}else for(let p=0,_=l.length;p<_;p++)if(l[p].visible&&l[p].active){let y=l[p].geometryIndex,v=!1;if(f&&(this.getMatrixAt(p,di),this.getBoundingSphereAt(y,eo).applyMatrix4(di),v=!g.intersectsSphere(eo,n)),!v){let b=u[y];c[x]=b.start*a,h[x]=b.count,m[x]=p,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,o){this.onBeforeRender(e,null,i,s,o)}},xn=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ju=new k,ju=new k,P1=new mt,Rl=new qr,bu=new Sn,bp=new k,U1=new k,Zi=class extends zt{constructor(e=new dt,t=new xn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ju.fromBufferAttribute(t,i-1),ju.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ju.distanceTo(ju);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bu.copy(n.boundingSphere),bu.applyMatrix4(i),bu.radius+=s,e.ray.intersectsSphere(bu)===!1)return;P1.copy(i).invert(),Rl.copy(e.ray).applyMatrix4(P1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),_=h.getX(g+1),y=Mu(this,e,Rl,l,p,_,g);y&&t.push(y)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=Mu(this,e,Rl,l,g,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=Mu(this,e,Rl,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Mu(this,e,Rl,l,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mu(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Ju.fromBufferAttribute(a,i),ju.fromBufferAttribute(a,s),t.distanceSqToSegment(Ju,ju,bp,U1)>n)return;bp.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(bp);if(!(c<e.near||c>e.far))return{distance:c,point:U1.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var D1=new k,L1=new k,qn=class extends Zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)D1.fromBufferAttribute(t,i),L1.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+D1.distanceTo(L1);e.setAttribute("lineDistance",new rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jl=class extends Zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},As=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},F1=new mt,Lp=new qr,Su=new Sn,wu=new k,Ji=class extends zt{constructor(e=new dt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Su.copy(n.boundingSphere),Su.applyMatrix4(i),Su.radius+=s,e.ray.intersectsSphere(Su)===!1)return;F1.copy(i).invert(),Lp.copy(e.ray).applyMatrix4(F1);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);wu.fromBufferAttribute(u,x),N1(wu,x,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)wu.fromBufferAttribute(u,m),N1(wu,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function N1(r,e,t,n,i,s,o){let a=Lp.distanceSqToPoint(r);if(a<t){let l=new k;Lp.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jr=class extends fn{constructor(e,t,n,i,s=Xt,o=Xt,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},Ku=class extends Jr{constructor(e,t,n,i,s,o,a,l){super({},e,t,n,i,s,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Qu=class extends fn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Bn,this.minFilter=Bn,this.generateMipmaps=!1,this.needsUpdate=!0}},yo=class extends fn{constructor(e,t,n,i,s,o,a,l,c,h,u,f){super(null,o,a,l,c,h,i,s,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},$u=class extends yo{constructor(e,t,n,i,s,o){super(e,t,n,s,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Mi,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ef=class extends yo{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ar),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},kn=class extends fn{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fa=class extends fn{constructor(e,t,n=Er,i,s,o,a=Bn,l=Bn,c,h=ho,u=1){if(h!==ho&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Na=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kl=class r extends dt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+s,g=i+1,x=new k,p=new k;for(let _=0;_<=m;_++){let y=0,v=0,b=0,S=0;if(_<=n){let w=_/n,M=w*Math.PI/2;v=-h-e*Math.cos(M),b=e*Math.sin(M),S=-e*Math.cos(M),y=w*u}else if(_<=n+s){let w=(_-n)/s;v=-h+w*t,b=e,S=0,y=u+w*f}else{let w=(_-n-s)/n,M=w*Math.PI/2;v=h+e*Math.sin(M),b=e*Math.cos(M),S=e*Math.sin(M),y=u+f+w*u}let A=Math.max(0,Math.min(1,y/d)),C=0;_===0?C=.5/i:_===m&&(C=-.5/i);for(let w=0;w<=i;w++){let M=w/i,R=M*Math.PI*2,U=Math.sin(R),W=Math.cos(R);p.x=-b*W,p.y=v,p.z=b*U,a.push(p.x,p.y,p.z),x.set(-b*W,S,b*U),x.normalize(),l.push(x.x,x.y,x.z),c.push(M+C,A)}if(_>0){let w=(_-1)*g;for(let M=0;M<i;M++){let R=w+M,U=w+M+1,W=_*g+M,P=_*g+M+1;o.push(R,U,W),o.push(U,P,W)}}}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_o=class r extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,h=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yn=class r extends dt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function _(){let v=new k,b=new k,S=0,A=(t-e)/n;for(let C=0;C<=s;C++){let w=[],M=C/s,R=M*(t-e)+e;for(let U=0;U<=i;U++){let W=U/i,P=W*l+a,z=Math.sin(P),Q=Math.cos(P);b.x=R*z,b.y=-M*n+x,b.z=R*Q,u.push(b.x,b.y,b.z),v.set(z,A,Q).normalize(),f.push(v.x,v.y,v.z),d.push(W,1-M),w.push(m++)}g.push(w)}for(let C=0;C<i;C++)for(let w=0;w<s;w++){let M=g[w][C],R=g[w+1][C],U=g[w+1][C+1],W=g[w][C+1];(e>0||w!==0)&&(h.push(M,R,W),S+=3),(t>0||w!==s-1)&&(h.push(R,U,W),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let b=m,S=new Ge,A=new k,C=0,w=v===!0?e:t,M=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),m++;let R=m;for(let U=0;U<=i;U++){let P=U/i*l+a,z=Math.cos(P),Q=Math.sin(P);A.x=w*Q,A.y=x*M,A.z=w*z,u.push(A.x,A.y,A.z),f.push(0,M,0),S.x=z*.5+.5,S.y=Q*.5*M+.5,d.push(S.x,S.y),m++}for(let U=0;U<i;U++){let W=b+U,P=R+U;v===!0?h.push(P,P+1,W):h.push(P+1,P,W),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Es=class r extends Yn{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class r extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new k,v=new k,b=new k;for(let S=0;S<t.length;S+=3)d(t[S+0],y),d(t[S+1],v),d(t[S+2],b),l(y,v,b,_)}function l(_,y,v,b){let S=b+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let w=_.clone().lerp(v,C/S),M=y.clone().lerp(v,C/S),R=S-C;for(let U=0;U<=R;U++)U===0&&C===S?A[C][U]=w:A[C][U]=w.clone().lerp(M,U/R)}for(let C=0;C<S;C++)for(let w=0;w<2*(S-C)-1;w++){let M=Math.floor(w/2);w%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function c(_){let y=new k;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=x(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),A=Math.min(y,v,b);S>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function m(){let _=new k,y=new k,v=new k,b=new k,S=new Ge,A=new Ge,C=new Ge;for(let w=0,M=0;w<s.length;w+=9,M+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),b.copy(_).add(y).add(v).divideScalar(3);let R=x(b);g(S,M+0,_,R),g(A,M+2,y,R),g(C,M+4,v,R)}}function g(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Kr=class r extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Tu=new k,Au=new k,Mp=new k,Eu=new Hi,bo=class extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(co*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:x,c:p}=Eu;if(g.fromBufferAttribute(a,c[0]),x.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Eu.getNormal(Mp),u[0]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[1]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=u[_],b=u[y],S=Eu[h[_]],A=Eu[h[y]],C=`${v}_${b}`,w=`${b}_${v}`;w in f&&f[w]?(Mp.dot(f[w].normal)<=s&&(d.push(S.x,S.y,S.z),d.push(A.x,A.y,A.z)),f[w]=null):C in f||(f[C]={index0:c[_],index1:c[y],normal:Mp.clone()})}}for(let m in f)if(f[m]){let{index0:g,index1:x}=f[m];Tu.fromBufferAttribute(a,g),Au.fromBufferAttribute(a,x),d.push(Tu.x,Tu.y,Tu.z),d.push(Au.x,Au.y,Au.z)}this.setAttribute("position",new rt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=t||(o.isVector2?new Ge:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,i=[],s=[],o=[],a=new k,l=new mt;for(let d=0;d<=e;d++){let m=d/e;i[d]=this.getTangentAt(m,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(At(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(At(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mo=class extends xi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ge){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ql=class extends Mo{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Om(){let r=0,e=0,t=0,n=0;function i(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+n*a}}}var Cu=new k,Sp=new Om,wp=new Om,Tp=new Om,mr=class extends xi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new k){let n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(Cu.subVectors(i[0],i[1]).add(i[0]),c=Cu);let u=i[a%s],f=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(Cu.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Sp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),wp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Tp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Sp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),wp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Tp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Sp.calc(l),wp.calc(l),Tp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new k().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function B1(r,e,t,n,i){let s=(n-e)*.5,o=(i-t)*.5,a=r*r,l=r*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*r+t}function ey(r,e){let t=1-r;return t*t*e}function ty(r,e){return 2*(1-r)*r*e}function ny(r,e){return r*r*e}function Fl(r,e,t,n){return ey(r,e)+ty(r,t)+ny(r,n)}function iy(r,e){let t=1-r;return t*t*t*e}function ry(r,e){let t=1-r;return 3*t*t*r*e}function sy(r,e){return 3*(1-r)*r*r*e}function oy(r,e){return r*r*r*e}function Nl(r,e,t,n,i){return iy(r,e)+ry(r,t)+sy(r,n)+oy(r,i)}var Ba=class extends xi{constructor(e=new Ge,t=new Ge,n=new Ge,i=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ge){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Nl(e,i.x,s.x,o.x,a.x),Nl(e,i.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},So=class extends xi{constructor(e=new k,t=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new k){let n=t,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Nl(e,i.x,s.x,o.x,a.x),Nl(e,i.y,s.y,o.y,a.y),Nl(e,i.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends xi{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends xi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends xi{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Fl(e,i.x,s.x,o.x),Fl(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends xi{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Fl(e,i.x,s.x,o.x),Fl(e,i.y,s.y,o.y),Fl(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(B1(a,l.x,c.x,h.x,u.x),B1(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ge().fromArray(i))}return this}},tf=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:mr,CubicBezierCurve:Ba,CubicBezierCurve3:So,EllipseCurve:Mo,LineCurve:ka,LineCurve3:$l,QuadraticBezierCurve:za,QuadraticBezierCurve3:Oa,SplineCurve:Va}),ec=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new tf[i.type]().fromJSON(i))}return this}},Qr=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ka(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new za(this.currentPoint.clone(),new Ge(e,t),new Ge(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){let a=new Ba(this.currentPoint.clone(),new Ge(e,t),new Ge(n,i),new Ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,o,a,l),this}absellipse(e,t,n,i,s,o,a,l){let c=new Mo(e,t,n,i,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends Qr{constructor(e){super(e),this.uuid=Si(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Qr().fromJSON(i))}return this}};function ay(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=jg(r,0,i,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=fy(r,e,s,t)),r.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<i;f+=t){let d=r[f],m=r[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return tc(s,o,t,a,l,c,0),o}function jg(r,e,t,n,i){let s;if(i===Sy(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=k1(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=k1(o/n|0,r[o],r[o+1],s);return s&&Ga(s,s.next)&&(ic(s),s=s.next),s}function wo(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Ga(t,t.next)||an(t.prev,t,t.next)===0)){if(ic(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function tc(r,e,t,n,i,s,o){if(!r)return;!o&&s&&xy(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?cy(r,n,i,s):ly(r)){e.push(l.i,r.i,c.i),ic(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=hy(wo(r),e),tc(r,e,t,n,i,s,2)):o===2&&uy(r,e,t,n,i,s):tc(wo(r),e,t,n,i,s,1);break}}}function ly(r){let e=r.prev,t=r,n=r.next;if(an(e,t,n)>=0)return!1;let i=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,s,o),u=Math.min(a,l,c),f=Math.max(i,s,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ul(i,a,s,l,o,c,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cy(r,e,t,n){let i=r.prev,s=r,o=r.next;if(an(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,h=i.y,u=s.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),g=Math.max(a,l,c),x=Math.max(h,u,f),p=Fp(d,m,e,t,n),_=Fp(g,x,e,t,n),y=r.prevZ,v=r.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==i&&y!==o&&Ul(a,h,l,u,c,f,y.x,y.y)&&an(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==i&&v!==o&&Ul(a,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==i&&y!==o&&Ul(a,h,l,u,c,f,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=g&&v.y>=m&&v.y<=x&&v!==i&&v!==o&&Ul(a,h,l,u,c,f,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function hy(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Ga(n,i)&&Qg(n,t,t.next,i)&&nc(n,i)&&nc(i,n)&&(e.push(n.i,t.i,i.i),ic(t),ic(t.next),t=r=i),t=t.next}while(t!==r);return wo(t)}function uy(r,e,t,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_y(o,a)){let l=$g(o,a);o=wo(o,o.next),l=wo(l,l.next),tc(o,e,t,n,i,s,0),tc(l,e,t,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function fy(r,e,t,n){let i=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:r.length,c=jg(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(yy(c))}i.sort(dy);for(let s=0;s<i.length;s++)t=py(i[s],t);return t}function dy(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function py(r,e){let t=my(r,e);if(!t)return e;let n=$g(t,r);return wo(n,n.next),wo(t,t.next)}function my(r,e){let t=e,n=r.x,i=r.y,s=-1/0,o;if(Ga(r,t))return t;do{if(Ga(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Kg(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);nc(t,r)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&gy(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function gy(r,e){return an(r.prev,r,e.prev)<0&&an(e.next,r,r.next)<0}function xy(r,e,t,n){let i=r;do i.z===0&&(i.z=Fp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,vy(i)}function vy(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function Fp(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function yy(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Kg(r,e,t,n,i,s,o,a){return(i-o)*(e-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(i-o)*(n-a)}function Ul(r,e,t,n,i,s,o,a){return!(r===o&&e===a)&&Kg(r,e,t,n,i,s,o,a)}function _y(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!by(r,e)&&(nc(r,e)&&nc(e,r)&&My(r,e)&&(an(r.prev,r,e.prev)||an(r,e.prev,e))||Ga(r,e)&&an(r.prev,r,r.next)>0&&an(e.prev,e,e.next)>0)}function an(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Ga(r,e){return r.x===e.x&&r.y===e.y}function Qg(r,e,t,n){let i=Iu(an(r,e,t)),s=Iu(an(r,e,n)),o=Iu(an(t,n,r)),a=Iu(an(t,n,e));return!!(i!==s&&o!==a||i===0&&Ru(r,t,e)||s===0&&Ru(r,n,e)||o===0&&Ru(t,r,n)||a===0&&Ru(t,e,n))}function Ru(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function Iu(r){return r>0?1:r<0?-1:0}function by(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Qg(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function nc(r,e){return an(r.prev,r,r.next)<0?an(r,e,r.next)>=0&&an(r,r.prev,e)>=0:an(r,e,r.prev)<0||an(r,r.next,e)<0}function My(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function $g(r,e){let t=Np(r.i,r.x,r.y),n=Np(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function k1(r,e,t,n){let i=Np(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ic(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Np(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sy(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Bp=class{static triangulate(e,t,n=2){return ay(e,t,n)}},Ii=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];z1(e),O1(n,e);let o=e.length;t.forEach(z1);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,O1(n,t[l]);let a=Bp.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function z1(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function O1(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var ji=class r extends dt{constructor(e=new Gn([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new rt(i,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:wy,y,v=!1,b,S,A,C;p&&(y=p.getSpacedPoints(h),v=!0,f=!1,b=p.computeFrenetFrames(h,!1),S=new k,A=new k,C=new k),f||(x=0,d=0,m=0,g=0);let w=a.extractPoints(c),M=w.shape,R=w.holes;if(!Ii.isClockWise(M)){M=M.reverse();for(let ie=0,Ae=R.length;ie<Ae;ie++){let X=R[ie];Ii.isClockWise(X)&&(R[ie]=X.reverse())}}function W(ie){let X=10000000000000001e-36,ue=ie[0];for(let we=1;we<=ie.length;we++){let Ue=we%ie.length,Le=ie[Ue],Je=Le.x-ue.x,Oe=Le.y-ue.y,I=Je*Je+Oe*Oe,E=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(ue.x),Math.abs(ue.y)),he=X*E*E;if(I<=he){ie.splice(Ue,1),we--;continue}ue=Le}}W(M),R.forEach(W);let P=R.length,z=M;for(let ie=0;ie<P;ie++){let Ae=R[ie];M=M.concat(Ae)}function Q(ie,Ae,X){return Ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(Ae,X)}let ee=M.length;function D(ie,Ae,X){let ue,we,Ue,Le=ie.x-Ae.x,Je=ie.y-Ae.y,Oe=X.x-ie.x,I=X.y-ie.y,E=Le*Le+Je*Je,he=Le*I-Je*Oe;if(Math.abs(he)>Number.EPSILON){let ve=Math.sqrt(E),Be=Math.sqrt(Oe*Oe+I*I),Ee=Ae.x-Je/ve,Ye=Ae.y+Le/ve,Fe=X.x-I/Be,V=X.y+Oe/Be,me=((Fe-Ee)*I-(V-Ye)*Oe)/(Le*I-Je*Oe);ue=Ee+Le*me-ie.x,we=Ye+Je*me-ie.y;let fe=ue*ue+we*we;if(fe<=2)return new Ge(ue,we);Ue=Math.sqrt(fe/2)}else{let ve=!1;Le>Number.EPSILON?Oe>Number.EPSILON&&(ve=!0):Le<-Number.EPSILON?Oe<-Number.EPSILON&&(ve=!0):Math.sign(Je)===Math.sign(I)&&(ve=!0),ve?(ue=-Je,we=Le,Ue=Math.sqrt(E)):(ue=Le,we=Je,Ue=Math.sqrt(E/2))}return new Ge(ue/Ue,we/Ue)}let le=[];for(let ie=0,Ae=z.length,X=Ae-1,ue=ie+1;ie<Ae;ie++,X++,ue++)X===Ae&&(X=0),ue===Ae&&(ue=0),le[ie]=D(z[ie],z[X],z[ue]);let j=[],te,de=le.concat();for(let ie=0,Ae=P;ie<Ae;ie++){let X=R[ie];te=[];for(let ue=0,we=X.length,Ue=we-1,Le=ue+1;ue<we;ue++,Ue++,Le++)Ue===we&&(Ue=0),Le===we&&(Le=0),te[ue]=D(X[ue],X[Ue],X[Le]);j.push(te),de=de.concat(te)}let $;if(x===0)$=Ii.triangulateShape(z,R);else{let ie=[],Ae=[];for(let X=0;X<x;X++){let ue=X/x,we=d*Math.cos(ue*Math.PI/2),Ue=m*Math.sin(ue*Math.PI/2)+g;for(let Le=0,Je=z.length;Le<Je;Le++){let Oe=Q(z[Le],le[Le],Ue);Se(Oe.x,Oe.y,-we),ue===0&&ie.push(Oe)}for(let Le=0,Je=P;Le<Je;Le++){let Oe=R[Le];te=j[Le];let I=[];for(let E=0,he=Oe.length;E<he;E++){let ve=Q(Oe[E],te[E],Ue);Se(ve.x,ve.y,-we),ue===0&&I.push(ve)}ue===0&&Ae.push(I)}}$=Ii.triangulateShape(ie,Ae)}let Me=$.length,G=m+g;for(let ie=0;ie<ee;ie++){let Ae=f?Q(M[ie],de[ie],G):M[ie];v?(A.copy(b.normals[0]).multiplyScalar(Ae.x),S.copy(b.binormals[0]).multiplyScalar(Ae.y),C.copy(y[0]).add(A).add(S),Se(C.x,C.y,C.z)):Se(Ae.x,Ae.y,0)}for(let ie=1;ie<=h;ie++)for(let Ae=0;Ae<ee;Ae++){let X=f?Q(M[Ae],de[Ae],G):M[Ae];v?(A.copy(b.normals[ie]).multiplyScalar(X.x),S.copy(b.binormals[ie]).multiplyScalar(X.y),C.copy(y[ie]).add(A).add(S),Se(C.x,C.y,C.z)):Se(X.x,X.y,u/h*ie)}for(let ie=x-1;ie>=0;ie--){let Ae=ie/x,X=d*Math.cos(Ae*Math.PI/2),ue=m*Math.sin(Ae*Math.PI/2)+g;for(let we=0,Ue=z.length;we<Ue;we++){let Le=Q(z[we],le[we],ue);Se(Le.x,Le.y,u+X)}for(let we=0,Ue=R.length;we<Ue;we++){let Le=R[we];te=j[we];for(let Je=0,Oe=Le.length;Je<Oe;Je++){let I=Q(Le[Je],te[Je],ue);v?Se(I.x,I.y+y[h-1].y,y[h-1].x+X):Se(I.x,I.y,u+X)}}}F(),H();function F(){let ie=i.length/3;if(f){let Ae=0,X=ee*Ae;for(let ue=0;ue<Me;ue++){let we=$[ue];ae(we[2]+X,we[1]+X,we[0]+X)}Ae=h+x*2,X=ee*Ae;for(let ue=0;ue<Me;ue++){let we=$[ue];ae(we[0]+X,we[1]+X,we[2]+X)}}else{for(let Ae=0;Ae<Me;Ae++){let X=$[Ae];ae(X[2],X[1],X[0])}for(let Ae=0;Ae<Me;Ae++){let X=$[Ae];ae(X[0]+ee*h,X[1]+ee*h,X[2]+ee*h)}}n.addGroup(ie,i.length/3-ie,0)}function H(){let ie=i.length/3,Ae=0;ne(z,Ae),Ae+=z.length;for(let X=0,ue=R.length;X<ue;X++){let we=R[X];ne(we,Ae),Ae+=we.length}n.addGroup(ie,i.length/3-ie,1)}function ne(ie,Ae){let X=ie.length;for(;--X>=0;){let ue=X,we=X-1;we<0&&(we=ie.length-1);for(let Ue=0,Le=h+x*2;Ue<Le;Ue++){let Je=ee*Ue,Oe=ee*(Ue+1),I=Ae+ue+Je,E=Ae+we+Je,he=Ae+we+Oe,ve=Ae+ue+Oe;ke(I,E,he,ve)}}}function Se(ie,Ae,X){l.push(ie),l.push(Ae),l.push(X)}function ae(ie,Ae,X){Ie(ie),Ie(Ae),Ie(X);let ue=i.length/3,we=_.generateTopUV(n,i,ue-3,ue-2,ue-1);L(we[0]),L(we[1]),L(we[2])}function ke(ie,Ae,X,ue){Ie(ie),Ie(Ae),Ie(ue),Ie(Ae),Ie(X),Ie(ue);let we=i.length/3,Ue=_.generateSideWallUV(n,i,we-6,we-3,we-2,we-1);L(Ue[0]),L(Ue[1]),L(Ue[3]),L(Ue[1]),L(Ue[2]),L(Ue[3])}function Ie(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function L(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ty(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new tf[i.type]().fromJSON(i)),new r(n,e.options)}},wy={generateTopUV:function(r,e,t,n,i){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ge(s,o),new Ge(a,l),new Ge(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],m=e[i*3+2],g=e[s*3],x=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ge(o,1-l),new Ge(c,1-u),new Ge(f,1-m),new Ge(g,1-p)]:[new Ge(a,1-l),new Ge(h,1-u),new Ge(d,1-m),new Ge(x,1-p)]}};function Ty(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gr=class r extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$r=class r extends dt{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new k,f=new Ge,d=new k,m=new k,g=new k,x=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(m)}for(let _=0;_<=t;_++){let y=n+_*h*i,v=Math.sin(y),b=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*v,u.y=e[S].y,u.z=e[S].x*b,o.push(u.x,u.y,u.z),f.x=_/t,f.y=S/(e.length-1),a.push(f.x,f.y);let A=l[3*S+0]*v,C=l[3*S+1],w=l[3*S+0]*b;c.push(A,C,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,S=v+e.length,A=v+e.length+1,C=v+1;s.push(b,S,C),s.push(A,C,S)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},Cs=class r extends jr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Jt=class r extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<c;y++){let v=y*u-s;m.push(v,-_,0),g.push(0,0,1),x.push(y/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),S=_+1+c*p;d.push(y,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},es=class r extends dt{constructor(e=.5,t=1,n=32,i=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new k,m=new Ge;for(let g=0;g<=i;g++){for(let x=0;x<=n;x++){let p=s+x/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let g=0;g<i;g++){let x=g*(n+1);for(let p=0;p<n;p++){let _=p+x,y=_,v=_+n+1,b=_+n+2,S=_+1;a.push(y,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},rc=class r extends dt{constructor(e=new Gn([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new rt(i,3)),this.setAttribute("normal",new rt(s,3)),this.setAttribute("uv",new rt(o,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){let _=m[x];Ii.isClockWise(_)===!0&&(m[x]=_.reverse())}let g=Ii.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){let _=m[x];d=d.concat(_)}for(let x=0,p=d.length;x<p;x++){let _=d[x];i.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let x=0,p=g.length;x<p;x++){let _=g[x],y=_[0]+u,v=_[1]+u,b=_[2]+u;n.push(y,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ay(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let o=t[e.shapes[i]];n.push(o)}return new r(n,e.curveSegments)}};function Ay(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var Ti=class r extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,f=new k,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let S=b/t;u.x=-e*Math.cos(i+S*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(i+S*s)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(S+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],v=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&d.push(y,v,S),(p!==n-1||l<Math.PI)&&d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(g,3)),this.setAttribute("uv",new rt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},sc=class r extends jr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ki=class r extends dt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){let g=m/i*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){let g=(i+1)*d+m-1,x=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,_=(i+1)*d+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ts=class r extends dt{constructor(e=1,t=.4,n=64,i=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new k,f=new k,d=new k,m=new k,g=new k,x=new k,p=new k;for(let y=0;y<=n;++y){let v=y/n*s*Math.PI*2;_(v,s,o,e,d),_(v+.01,s,o,e,m),x.subVectors(m,d),p.addVectors(m,d),g.crossVectors(x,p),p.crossVectors(g,x),g.normalize(),p.normalize();for(let b=0;b<=i;++b){let S=b/i*Math.PI*2,A=-t*Math.cos(S),C=t*Math.sin(S);u.x=d.x+(A*p.x+C*g.x),u.y=d.y+(A*p.y+C*g.y),u.z=d.z+(A*p.z+C*g.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(b/i)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let b=(i+1)*(y-1)+(v-1),S=(i+1)*y+(v-1),A=(i+1)*y+v,C=(i+1)*(y-1)+v;a.push(b,S,C),a.push(S,A,C)}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function _(y,v,b,S,A){let C=Math.cos(y),w=Math.sin(y),M=b/v*y,R=Math.cos(M);A.x=S*(2+R)*.5*C,A.y=S*(2+R)*w*.5,A.z=S*Math.sin(M)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xr=class r extends dt{constructor(e=new Oa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ge,h=new k,u=[],f=[],d=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(d,2));function g(){for(let y=0;y<t;y++)x(y);x(s===!1?t:0),_(),p()}function x(y){h=e.getPointAt(y/t,h);let v=o.normals[y],b=o.binormals[y];for(let S=0;S<=i;S++){let A=S/i*Math.PI*2,C=Math.sin(A),w=-Math.cos(A);l.x=w*v.x+C*b.x,l.y=w*v.y+C*b.y,l.z=w*v.z+C*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let b=(i+1)*(y-1)+(v-1),S=(i+1)*y+(v-1),A=(i+1)*y+v,C=(i+1)*(y-1)+v;m.push(b,S,C),m.push(S,A,C)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)c.x=y/t,c.y=v/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new tf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},oc=class extends dt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new k,s=new k;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let m=f,g=f+d;m<g;m+=3)for(let x=0;x<3;x++){let p=a.getX(m+x),_=a.getX(m+(x+1)%3);i.fromBufferAttribute(o,p),s.fromBufferAttribute(o,_),V1(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),V1(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new rt(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function V1(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var G1=Object.freeze({__proto__:null,BoxGeometry:tn,CapsuleGeometry:Kl,CircleGeometry:_o,ConeGeometry:Es,CylinderGeometry:Yn,DodecahedronGeometry:Kr,EdgesGeometry:bo,ExtrudeGeometry:ji,IcosahedronGeometry:gr,LatheGeometry:$r,OctahedronGeometry:Cs,PlaneGeometry:Jt,PolyhedronGeometry:jr,RingGeometry:es,ShapeGeometry:rc,SphereGeometry:Ti,TetrahedronGeometry:sc,TorusGeometry:Ki,TorusKnotGeometry:ts,TubeGeometry:xr,WireframeGeometry:oc}),ac=class extends In{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},lc=class extends Ct{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ai=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cc=class extends Ai{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},hc=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends In{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fc=class extends In{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},To=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dc=class extends In{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new nt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ss,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},pc=class extends xn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function lo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function e2(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function t2(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function kp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)i[o++]=r[a+l]}return i}function Vm(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}function Ey(r,e,t,n,i=30){let s=r.clone();s.name=e;let o=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let m=c.times[d]*i;if(!(m<t||m>=n)){u.push(c.times[d]);for(let g=0;g<h;++g)f.push(c.values[d*h+g])}}u.length!==0&&(c.times=lo(u,c.times.constructor),c.values=lo(f,c.values.constructor),o.push(c))}s.tracks=o;let a=1/0;for(let l=0;l<s.tracks.length;++l)a>s.tracks[l].times[0]&&(a=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*a);return s.resetDuration(),s}function Cy(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,u=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let m=a.times.length-1,g;if(s<=a.times[0]){let p=h,_=u-h;g=a.values.slice(p,_)}else if(s>=a.times[m]){let p=m*u+h,_=p+u-h;g=a.values.slice(p,_)}else{let p=a.createInterpolant(),_=h,y=u-h;p.evaluate(s),g=p.resultBuffer.slice(_,y)}l==="quaternion"&&new On().fromArray(g).normalize().conjugate().toArray(g);let x=c.times.length;for(let p=0;p<x;++p){let _=p*d+f;if(l==="quaternion")On.multiplyQuaternionsFlat(c.values,_,g,0,c.values,_);else{let y=d-f*2;for(let v=0;v<y;++v)c.values[_+v]-=g[v]}}}return r.blendMode=td,r}var nf=class{static convertArray(e,t){return lo(e,t)}static isTypedArray(e){return e2(e)}static getKeyframeOrder(e){return t2(e)}static sortedArray(e,t,n){return kp(e,t,n)}static flattenJSON(e,t,n,i){Vm(e,t,n,i)}static subclip(e,t,n,i,s=30){return Ey(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return Cy(e,t,n,i)}},Rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bs,endingEnd:bs}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ms:s=e,a=2*t-n;break;case Ta:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ms:o=e,l=2*n-t;break;case Ta:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,v=d*x-d*g;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[c+b]+y*o[l+b]+v*o[u+b];return s}},Xa=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*u+o[l+f]*h;return s}},gc=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},ai=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case zl:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&e2(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Dl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[f+m]||g!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=zl;var vr=class extends ai{constructor(e,t,n){super(e,t,n)}};vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=wa;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};qa.prototype.ValueTypeName="color";var Is=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};Is.prototype.ValueTypeName="number";var xc=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)On.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ps=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends ai{constructor(e,t,n){super(e,t,n)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=wa;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ai{constructor(e,t,n,i){super(e,t,n,i)}};Us.prototype.ValueTypeName="vector";var Ds=class{constructor(e="",t=-1,n=[],i=_h){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Iy(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(ai.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=t2(l);l=kp(l,1,h),c=kp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Is(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,g){if(d.length!==0){let x=[],p=[];Vm(d,x,p,m),x.length!==0&&g.push(new u(f,x,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let x=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let y=f[m];x.push(y.time),p.push(y.morphTarget===g?1:0)}i.push(new Is(".morphTargetInfluence["+g+"]",x,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Us,d+".position",f,"pos",i),n(Ps,d+".quaternion",f,"rot",i),n(Us,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ry(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Is;case"vector":case"vector2":case"vector3":case"vector4":return Us;case"color":return qa;case"quaternion":return Ps;case"bool":case"boolean":return vr;case"string":return yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Iy(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ry(r.type);if(r.times===void 0){let t=[],n=[];Vm(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var Xi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ya=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gm=new Ya,Zn=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr={},zp=class extends Error{constructor(e,t){super(e),this.response=t}},Pi=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Xi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Gr[e]!==void 0){Gr[e].push({onLoad:t,onProgress:n,onError:i});return}Gr[e]=[],Gr[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Gr[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,g=0,x=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{g+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let S=0,A=h.length;S<A;S++){let C=h[S];C.onProgress&&C.onProgress(b)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(x)}else throw new zp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Xi.add(`file:${e}`,c);let h=Gr[e];delete Gr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Gr[e];if(h===void 0)throw this.manager.itemError(e),c;delete Gr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},rf=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Pi(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Ds.parse(e[n]);t.push(i)}return t}},sf=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=[],a=new yo,l=new Pi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=s.parse(f,!0);o[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Xt),a.image=o,a.format=d.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=s.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){o[m]={mipmaps:[]};for(let g=0;g<f.mipmapCount;g++)o[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+g]),o[m].format=f.format,o[m].width=f.width,o[m].height=f.height}a.image=o}else a.image.width=f.width,a.image.height=f.height,a.mipmaps=f.mipmaps;f.mipmapCount===1&&(a.minFilter=Xt),a.format=f.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},va=new WeakMap,Ls=class extends Zn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Xi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=va.get(o);u===void 0&&(u=[],va.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Ca("img");function l(){h(),t&&t(this);let u=va.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}va.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),Xi.remove(`image:${e}`);let f=va.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}va.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xi.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}},of=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=new Ts;s.colorSpace=jt;let o=new Ls(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){s.images[c]=h,a++,a===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}},af=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Vn,a=new Pi(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Mi,o.wrapT=c.wrapT!==void 0?c.wrapT:Mi,o.magFilter=c.magFilter!==void 0?c.magFilter:Xt,o.minFilter=c.minFilter!==void 0?c.minFilter:Xt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=li),c.mipmapCount===1&&(o.minFilter=Xt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},_r=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=new fn,o=new Ls(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Qi=class extends zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ns=class extends Qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ap=new mt,H1=new k,W1=new k,vc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;H1.setFromMatrixPosition(e.matrixWorld),t.position.copy(H1),W1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(W1),t.updateMatrixWorld(),Ap.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ap,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Op=class extends vc{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fo*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},yc=class extends Qi{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},X1=new mt,Il=new k,Ep=new k,Vp=class extends vc{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Il.setFromMatrixPosition(e.matrixWorld),n.position.copy(Il),Ep.copy(n.position),Ep.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ep),n.updateMatrixWorld(),i.makeTranslation(-Il.x,-Il.y,-Il.z),X1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(X1,n.coordinateSystem,n.reversedDepth)}},br=class extends Qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$i=class extends go{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gp=class extends vc{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends Qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Gp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_c=class extends Qi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},bc=class extends Qi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Mc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new k)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*s),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*s)),t.addScaledVector(o[6],.315392*(3*s*s-1)),t.addScaledVector(o[7],1.092548*(n*s)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*s),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*s),t.addScaledVector(o[6],.743125*s*s-.247708),t.addScaledVector(o[7],2*.429043*n*s),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Sc=class extends Qi{constructor(e=new Mc,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},wc=class r extends Zn{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,o=new Pi(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let o=e.uniforms[s];switch(i.uniforms[s]={},o.type){case"t":i.uniforms[s].value=n(o.value);break;case"c":i.uniforms[s].value=new nt().setHex(o.value);break;case"v2":i.uniforms[s].value=new Ge().fromArray(o.value);break;case"v3":i.uniforms[s].value=new k().fromArray(o.value);break;case"v4":i.uniforms[s].value=new Ft().fromArray(o.value);break;case"m3":i.uniforms[s].value=new Et().fromArray(o.value);break;case"m4":i.uniforms[s].value=new mt().fromArray(o.value);break;default:i.uniforms[s].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new Ge().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:ac,SpriteMaterial:Da,RawShaderMaterial:lc,ShaderMaterial:Ct,PointsMaterial:As,MeshPhysicalMaterial:cc,MeshStandardMaterial:Ai,MeshPhongMaterial:hc,MeshToonMaterial:uc,MeshNormalMaterial:fc,MeshLambertMaterial:To,MeshDepthMaterial:Ha,MeshDistanceMaterial:Wa,MeshBasicMaterial:en,MeshMatcapMaterial:dc,LineDashedMaterial:pc,LineBasicMaterial:xn,Material:In};return new t[e]}},Za=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Tc=class extends dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ac=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Pi(s.manager);o.setPath(s.path),o.setRequestHeader(s.requestHeader),o.setWithCredentials(s.withCredentials),o.load(e,function(a){try{t(s.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,m){if(t[m]!==void 0)return t[m];let x=d.interleavedBuffers[m],p=s(d,x.buffer),_=ba(x.type,p),y=new Yr(_,x.stride);return y.uuid=x.uuid,t[m]=y,y}function s(d,m){if(n[m]!==void 0)return n[m];let x=d.arrayBuffers[m],p=new Uint32Array(x).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new Tc:new dt,a=e.data.index;if(a!==void 0){let d=ba(a.type,a.array);o.setIndex(new kt(d,1))}let l=e.data.attributes;for(let d in l){let m=l[d],g;if(m.isInterleavedBufferAttribute){let x=i(e.data,m.data);g=new pr(x,m.itemSize,m.offset,m.normalized)}else{let x=ba(m.type,m.array),p=m.isInstancedBufferAttribute?Yi:kt;g=new p(x,m.itemSize,m.normalized)}m.name!==void 0&&(g.name=m.name),m.usage!==void 0&&g.setUsage(m.usage),o.setAttribute(d,g)}let c=e.data.morphAttributes;if(c)for(let d in c){let m=c[d],g=[];for(let x=0,p=m.length;x<p;x++){let _=m[x],y;if(_.isInterleavedBufferAttribute){let v=i(e.data,_.data);y=new pr(v,_.itemSize,_.offset,_.normalized)}else{let v=ba(_.type,_.array);y=new kt(v,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),g.push(y)}o.morphAttributes[d]=g}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){let g=u[d];o.addGroup(g.start,g.count,g.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(o.boundingSphere=new Sn().fromJSON(f)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},lf=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=this.path===""?Za.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new Pi(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Za.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new Pi(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let o=await s.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,s,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in o)if(o[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,s),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Gn().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=new Yl().fromJSON(e[s],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ac;for(let s=0,o=e.length;s<o;s++){let a,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in G1?a=G1[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new wc;s.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=Ds.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function o(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:ba(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Ya(t);s=new Ls(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m],p=a(x);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new Vn(p.data,p.width,p.height)))}i[u.uuid]=new Wi(d)}else{let d=a(u.url);i[u.uuid]=new Wi(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:ba(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Ls(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=await s(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new Vn(m.data,m.width,m.height)))}n[l.uuid]=new Wi(h)}else{let h=await s(l.url);n[l.uuid]=new Wi(h)}}}return n}parseTextures(e,t){function n(s,o){return typeof s=="number"?s:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",s),o[s])}let i={};if(e!==void 0)for(let s=0,o=e.length;s<o;s++){let a=e[s];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new Ts,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Vn:h=new fn,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,Py)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],q1),h.wrapT=n(a.wrap[1],q1)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Y1)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Y1)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,s){let o;function a(f){return t[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let m=0,g=f.length;m<g;m++){let x=f[m];n[x]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",x),d.push(n[x])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":o=new gn,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new nt(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Hl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new vo(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Wt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new $i(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new _c(e.color,e.intensity);break;case"DirectionalLight":o=new Mr(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new br(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new bc(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new yc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new ns(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Sc().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),u=l(e.material),o=new ql(h,u),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),u=l(e.material),o=new bt(h,u);break;case"InstancedMesh":h=a(e.geometry),u=l(e.material);let f=e.count,d=e.instanceMatrix,m=e.instanceColor;o=new Xn(h,u,f),o.instanceMatrix=new Yi(new Float32Array(d.array),16),m!==void 0&&(o.instanceColor=new Yi(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),u=l(e.material),o=new Jl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(g=>{let x=null,p=null;return g.boundingBox!==void 0&&(x=new Rn().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(p=new Sn().fromJSON(g.boundingSphere)),{...g,boundingBox:x,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new Sn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new Rn().fromJSON(e.boundingBox));break;case"LOD":o=new Xl;break;case"Line":o=new Zi(a(e.geometry),l(e.material));break;case"LineLoop":o=new jl(a(e.geometry),l(e.material));break;case"LineSegments":o=new qn(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Ji(a(e.geometry),l(e.material));break;case"Sprite":o=new Wl(l(e.material));break;case"Group":o=new Cn;break;case"Bone":o=new La;break;default:o=new zt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)o.add(this.parseObject(f[d],t,n,i,s))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let m=f[d];o.animations.push(s[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let m=f[d],g=o.getObjectByProperty("uuid",m.object);g!==void 0&&o.addLevel(g,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new zt}})}},Py={UVMapping:Oc,CubeReflectionMapping:Ar,CubeRefractionMapping:is,EquirectangularReflectionMapping:Ns,EquirectangularRefractionMapping:Qa,CubeUVReflectionMapping:tr},q1={RepeatWrapping:fr,ClampToEdgeWrapping:Mi,MirroredRepeatWrapping:Sa},Y1={NearestFilter:Bn,NearestMipmapNearestFilter:Yf,NearestMipmapLinearFilter:Ao,LinearFilter:Xt,LinearMipmapNearestFilter:$a,LinearMipmapLinearFilter:li},Cp=new WeakMap,cf=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Xi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(Cp.has(o)===!0)i&&i(Cp.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Xi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Cp.set(l,c),Xi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Pu,Ja=class{static getContext(){return Pu===void 0&&(Pu=new(window.AudioContext||window.webkitAudioContext)),Pu}static setContext(e){Pu=e}},hf=class extends Zn{constructor(e){super(e)}load(e,t,n,i){let s=this,o=new Pi(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);Ja.getContext().decodeAudioData(c,function(u){t(u)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),s.manager.itemError(e)}}},Z1=new mt,J1=new mt,no=new mt,uf=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Wt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Wt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,no.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,o=t.near*Math.tan(co*t.fov*.5)/t.zoom,a,l;J1.elements[12]=-i,Z1.elements[12]=i,a=-o*t.aspect+s,l=o*t.aspect+s,no.elements[0]=2*t.near/(l-a),no.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(no),a=-o*t.aspect-s,l=o*t.aspect-s,no.elements[0]=2*t.near/(l-a),no.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(no)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(J1),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Z1)}},Ec=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Cc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},io=new k,Rp=new On,Uy=new k,ro=new k,so=new k,ff=class extends zt{constructor(){super(),this.type="AudioListener",this.context=Ja.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Cc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(io,Rp,Uy),ro.set(0,0,-1).applyQuaternion(Rp),so.set(0,1,0).applyQuaternion(Rp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(io.x,n),t.positionY.linearRampToValueAtTime(io.y,n),t.positionZ.linearRampToValueAtTime(io.z,n),t.forwardX.linearRampToValueAtTime(ro.x,n),t.forwardY.linearRampToValueAtTime(ro.y,n),t.forwardZ.linearRampToValueAtTime(ro.z,n),t.upX.linearRampToValueAtTime(so.x,n),t.upY.linearRampToValueAtTime(so.y,n),t.upZ.linearRampToValueAtTime(so.z,n)}else t.setPosition(io.x,io.y,io.z),t.setOrientation(ro.x,ro.y,ro.z,so.x,so.y,so.z)}},Rc=class extends zt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},oo=new k,j1=new On,Dy=new k,ao=new k,df=class extends Rc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(oo,j1,Dy),ao.set(0,0,1).applyQuaternion(j1);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(oo.x,n),t.positionY.linearRampToValueAtTime(oo.y,n),t.positionZ.linearRampToValueAtTime(oo.z,n),t.orientationX.linearRampToValueAtTime(ao.x,n),t.orientationY.linearRampToValueAtTime(ao.y,n),t.orientationZ.linearRampToValueAtTime(ao.z,n)}else t.setPosition(oo.x,oo.y,oo.z),t.setOrientation(ao.x,ao.y,ao.z)}},pf=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ic=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){On.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;On.multiplyQuaternionsFlat(e,o,e,t,e,n),On.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Hm="\\[\\]\\.:\\/",Ly=new RegExp("["+Hm+"]","g"),Wm="[^"+Hm+"]",Fy="[^"+Hm.replace("\\.","")+"]",Ny=/((?:WC+[\/:])*)/.source.replace("WC",Wm),By=/(WCOD+)?/.source.replace("WCOD",Fy),ky=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wm),zy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wm),Oy=new RegExp("^"+Ny+By+ky+zy+"$"),Vy=["material","materials","bones","map"],Hp=class{constructor(e,t,n){let i=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ly,"")}static parseTrackName(e){let t=Oy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Vy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Hp;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mf=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=Si(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,o=s.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,m=t[d];if(m===void 0){m=l++,t[d]=m,e.push(f);for(let g=0,x=o;g!==x;++g)s[g].push(new Yt(f,n[g],i[g]))}else if(m<c){a=e[m];let g=--c,x=e[g];t[x.uuid]=m,e[m]=x,t[d]=g,e[g]=f;for(let p=0,_=o;p!==_;++p){let y=s[p],v=y[g],b=y[m];y[m]=v,b===void 0&&(b=new Yt(f,n[p],i[p])),y[g]=b}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let u=s++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,m=i;d!==m;++d){let g=n[d],x=g[u],p=g[h];g[h]=x,g[u]=p}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<s){let f=--s,d=e[f],m=--o,g=e[m];t[d.uuid]=u,e[u]=d,t[g.uuid]=f,e[f]=g,e.pop();for(let x=0,p=i;x!==p;++x){let _=n[x],y=_[f],v=_[m];_[u]=y,_[f]=v,_.pop()}}else{let f=--o,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let m=0,g=i;m!==g;++m){let x=n[m];x[u]=x[f],x.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=s.length,n[e]=i,o.push(e),a.push(t),s.push(u);for(let f=h,d=l.length;f!==d;++f){let m=l[f];u[f]=new Yt(m,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),s[n]=s[a],s.pop(),i[n]=i[a],i.pop()}}},Pc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:bs,endingEnd:bs};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Sm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case td:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case _h:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===wm;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Mm){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ms,i.endingEnd=Ms):(e?i.endingStart=this.zeroSlopeAtStart?Ms:bs:i.endingStart=Ta,t?i.endingEnd=this.zeroSlopeAtEnd?Ms:bs:i.endingEnd=Ta)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Gy=new Float32Array(1),gf=class extends wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;m=new Ic(Yt.create(n,d,g),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Xa(new Float32Array(2),new Float32Array(2),1,Gy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?Ds.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=_h),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Pc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Ds.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},xf=class extends Ia{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new qi(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},vf=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},Hy=0,yf=class extends wi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Hy++}),this.name="",this.usage=Ea,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<s.length;o++)this.uniforms.push(s[o].clone())}return this}clone(){return new this.constructor().copy(this)}},_f=class extends Yr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},bf=class{constructor(e,t,n,i,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},K1=new mt,Sr=class{constructor(e,t,n=0,i=1/0){this.ray=new qr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return K1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K1),this}intersectObject(e,t=!0,n=[]){return Wp(e,this,n,t),n.sort(Q1),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Wp(e[i],this,n,t);return n.sort(Q1),n}};function Q1(r,e){return r.distance-e.distance}function Wp(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Wp(s[o],e,t,!0)}}var Mf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Wy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Wy(){this._document.hidden===!1&&this.reset()}var Sf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=At(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(At(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},wf=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Tf=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},$1=new Ge,Af=class{constructor(e=new Ge(1/0,1/0),t=new Ge(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$1).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},eg=new k,Uu=new k,ya=new k,_a=new k,Ip=new k,Xy=new k,qy=new k,Ef=class{constructor(e=new k,t=new k){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){eg.subVectors(e,this.start),Uu.subVectors(this.end,this.start);let n=Uu.dot(Uu),s=Uu.dot(eg)/n;return t&&(s=At(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Xy,n=qy){let i=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,h=e.end;ya.subVectors(c,a),_a.subVectors(h,l),Ip.subVectors(a,l);let u=ya.dot(ya),f=_a.dot(_a),d=_a.dot(Ip);if(u<=i&&f<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(u<=i)s=0,o=d/f,o=At(o,0,1);else{let m=ya.dot(Ip);if(f<=i)o=0,s=At(-m/u,0,1);else{let g=ya.dot(_a),x=u*f-g*g;x!==0?s=At((g*d-m*f)/x,0,1):s=0,o=(g*s+d)/f,o<0?(o=0,s=At(-m/u,0,1)):o>1&&(o=1,s=At((g-m)/u,0,1))}}return t.copy(a).add(ya.multiplyScalar(s)),n.copy(l).add(_a.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},tg=new k,Cf=class extends zt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new dt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new rt(i,3));let s=new xn({fog:!1,toneMapped:!1});this.cone=new qn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),tg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(tg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ys=new k,Du=new mt,Pp=new mt,Rf=class extends qn{constructor(e){let t=n2(e),n=new dt,i=[],s=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new rt(i,3)),n.setAttribute("color",new rt(s,3));let o=new xn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new nt(255),l=new nt(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Pp.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(Du.multiplyMatrices(Pp,a.matrixWorld),ys.setFromMatrixPosition(Du),i.setXYZ(o,ys.x,ys.y,ys.z),Du.multiplyMatrices(Pp,a.parent.matrixWorld),ys.setFromMatrixPosition(Du),i.setXYZ(o+1,ys.x,ys.y,ys.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function n2(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...n2(r.children[t]));return e}var If=class extends bt{constructor(e,t,n){let i=new Ti(t,4,2),s=new en({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Yy=new k,ng=new nt,ig=new nt,Pf=class extends zt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Cs(t);i.rotateY(Math.PI*.5),this.material=new en({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),o=new Float32Array(s.count*3);i.setAttribute("color",new kt(o,3)),this.add(new bt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");ng.copy(this.light.color),ig.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?ng:ig;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Yy.setFromMatrixPosition(this.light.matrixWorld).negate())}},Uf=class extends qn{constructor(e=10,t=10,n=4473924,i=8947848){n=new nt(n),i=new nt(i);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let g=f===s?n:i;g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3,g.toArray(c,d),d+=3}let h=new dt;h.setAttribute("position",new rt(l,3)),h.setAttribute("color",new rt(c,3));let u=new xn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Df=class extends qn{constructor(e=10,t=16,n=8,i=64,s=4473924,o=8947848){s=new nt(s),o=new nt(o);let a=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,m=Math.cos(f)*e;a.push(0,0,0),a.push(d,0,m);let g=u&1?s:o;l.push(g.r,g.g,g.b),l.push(g.r,g.g,g.b)}for(let u=0;u<n;u++){let f=u&1?s:o,d=e-e/n*u;for(let m=0;m<i;m++){let g=m/i*(Math.PI*2),x=Math.sin(g)*d,p=Math.cos(g)*d;a.push(x,0,p),l.push(f.r,f.g,f.b),g=(m+1)/i*(Math.PI*2),x=Math.sin(g)*d,p=Math.cos(g)*d,a.push(x,0,p),l.push(f.r,f.g,f.b)}}let c=new dt;c.setAttribute("position",new rt(a,3)),c.setAttribute("color",new rt(l,3));let h=new xn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},rg=new k,Lu=new k,sg=new k,Lf=class extends zt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new dt;i.setAttribute("position",new rt([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new xn({fog:!1,toneMapped:!1});this.lightPlane=new Zi(i,s),this.add(this.lightPlane),i=new dt,i.setAttribute("position",new rt([0,0,0,0,0,1],3)),this.targetLine=new Zi(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),rg.setFromMatrixPosition(this.light.matrixWorld),Lu.setFromMatrixPosition(this.light.target.matrixWorld),sg.subVectors(Lu,rg),this.lightPlane.lookAt(Lu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Lu),this.targetLine.scale.z=sg.length()}},Fu=new k,un=new go,Ff=class extends qn{constructor(e){let t=new dt,n=new xn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,g){l(m),l(g)}function l(m){i.push(0,0,0),s.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new rt(i,3)),t.setAttribute("color",new rt(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new nt(16755200),h=new nt(16711680),u=new nt(43775),f=new nt(16777215),d=new nt(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,s){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,s.r,s.g,s.b),a.setXYZ(41,s.r,s.g,s.b),a.setXYZ(42,s.r,s.g,s.b),a.setXYZ(43,s.r,s.g,s.b),a.setXYZ(44,s.r,s.g,s.b),a.setXYZ(45,s.r,s.g,s.b),a.setXYZ(46,s.r,s.g,s.b),a.setXYZ(47,s.r,s.g,s.b),a.setXYZ(48,s.r,s.g,s.b),a.setXYZ(49,s.r,s.g,s.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,o;if(un.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,o=0;else if(this.camera.coordinateSystem===mi)s=-1,o=1;else if(this.camera.coordinateSystem===uo)s=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);mn("c",t,e,un,0,0,s),mn("t",t,e,un,0,0,o),mn("n1",t,e,un,-n,-i,s),mn("n2",t,e,un,n,-i,s),mn("n3",t,e,un,-n,i,s),mn("n4",t,e,un,n,i,s),mn("f1",t,e,un,-n,-i,o),mn("f2",t,e,un,n,-i,o),mn("f3",t,e,un,-n,i,o),mn("f4",t,e,un,n,i,o),mn("u1",t,e,un,n*.7,i*1.1,s),mn("u2",t,e,un,-n*.7,i*1.1,s),mn("u3",t,e,un,0,i*2,s),mn("cf1",t,e,un,-n,0,o),mn("cf2",t,e,un,n,0,o),mn("cf3",t,e,un,0,-i,o),mn("cf4",t,e,un,0,i,o),mn("cn1",t,e,un,-n,0,s),mn("cn2",t,e,un,n,0,s),mn("cn3",t,e,un,0,-i,s),mn("cn4",t,e,un,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function mn(r,e,t,n,i,s,o){Fu.set(i,s,o).unproject(n);let a=e[r];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],Fu.x,Fu.y,Fu.z)}}var Nu=new Rn,Nf=class extends qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new dt;s.setIndex(new kt(n,1)),s.setAttribute("position",new kt(i,3)),super(s,new xn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Nu.setFromObject(this.object),Nu.isEmpty())return;let e=Nu.min,t=Nu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Bf=class extends qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new dt;s.setIndex(new kt(n,1)),s.setAttribute("position",new rt(i,3)),super(s,new xn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},kf=class extends Zi{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new dt;o.setAttribute("position",new rt(s,3)),o.computeBoundingSphere(),super(o,new xn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new dt;l.setAttribute("position",new rt(a,3)),l.computeBoundingSphere(),this.add(new bt(l,new en({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},og=new k,Bu,Up,zf=class extends zt{constructor(e=new k(0,0,1),t=new k(0,0,0),n=1,i=16776960,s=n*.2,o=s*.2){super(),this.type="ArrowHelper",Bu===void 0&&(Bu=new dt,Bu.setAttribute("position",new rt([0,0,0,0,1,0],3)),Up=new Es(.5,1,5,1),Up.translate(0,-.5,0)),this.position.copy(t),this.line=new Zi(Bu,new xn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new bt(Up,new en({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{og.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(og,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Of=class extends qn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new dt;i.setAttribute("position",new rt(t,3)),i.setAttribute("color",new rt(n,3));let s=new xn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new nt,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Vf=class{constructor(){this.type="ShapePath",this.color=new nt,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Qr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let _=[];for(let y=0,v=p.length;y<v;y++){let b=p[y],S=new Gn;S.curves=b.curves,_.push(S)}return _}function n(p,_){let y=_.length,v=!1;for(let b=y-1,S=0;S<y;b=S++){let A=_[b],C=_[S],w=C.x-A.x,M=C.y-A.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(A=_[S],w=-w,C=_[b],M=-M),p.y<A.y||p.y>C.y)continue;if(p.y===A.y){if(p.x===A.x)return!0}else{let R=M*(p.x-A.x)-w*(p.y-A.y);if(R===0)return!0;if(R<0)continue;v=!v}}else{if(p.y!==A.y)continue;if(C.x<=p.x&&p.x<=A.x||A.x<=p.x&&p.x<=C.x)return!0}}return v}let i=Ii.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,a,l,c=[];if(s.length===1)return a=s[0],l=new Gn,l.curves=a.curves,c.push(l),c;let h=!i(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],m=0,g;f[m]=void 0,d[m]=[];for(let p=0,_=s.length;p<_;p++)a=s[p],g=a.getPoints(),o=i(g),o=e?!o:o,o?(!h&&f[m]&&m++,f[m]={s:new Gn,p:g},f[m].s.curves=a.curves,h&&m++,d[m]=[]):d[m].push({h:a,p:g[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,_=0;for(let y=0,v=f.length;y<v;y++)u[y]=[];for(let y=0,v=f.length;y<v;y++){let b=d[y];for(let S=0;S<b.length;S++){let A=b[S],C=!0;for(let w=0;w<f.length;w++)n(A.p,f[w].p)&&(y!==w&&_++,C?(C=!1,u[w].push(A)):p=!0);C&&u[y].push(A)}}_>0&&p===!1&&(d=u)}let x;for(let p=0,_=f.length;p<_;p++){l=f[p].s,c.push(l),x=d[p];for(let y=0,v=x.length;y<v;y++)l.holes.push(x[y].h)}return c}},Gf=class extends wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Zy(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function Jy(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function jy(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function sd(r,e,t,n){let i=Ky(n);switch(t){case Qf:return r*e;case rs:return r*e/i.components*i.byteLength;case el:return r*e/i.components*i.byteLength;case ed:return r*e*2/i.components*i.byteLength;case Wc:return r*e*2/i.components*i.byteLength;case $f:return r*e*3/i.components*i.byteLength;case wn:return r*e*4/i.components*i.byteLength;case Xc:return r*e*4/i.components*i.byteLength;case tl:case nl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case il:case rl:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Yc:case Jc:return Math.max(r,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(r,8)*Math.max(e,8)/2;case jc:case Kc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case rh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case sh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case oh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case ah:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case dh:case ph:case mh:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gh:case xh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vh:case yh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ky(r){switch(r){case ti:case Zf:return{byteLength:1,components:1};case Eo:case Jf:case nr:return{byteLength:2,components:1};case Gc:case Hc:return{byteLength:2,components:4};case Er:case Vc:case Hn:return{byteLength:4,components:1};case jf:case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var Hf=class{static contain(e,t){return Zy(e,t)}static cover(e,t){return Jy(e,t)}static fill(e){return jy(e)}static getByteLength(e,t,n,i){return sd(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function A2(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Qy(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var $y=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,o3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,l3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,f3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b3=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,M3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S3=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,w3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,T3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R3="gl_FragColor = linearToOutputTexel( gl_FragColor );",I3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,X3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,q3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K3=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Q3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,__=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,M_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,B_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ob=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ab=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,db=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_b=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ib=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nt={alphahash_fragment:$y,alphahash_pars_fragment:e3,alphamap_fragment:t3,alphamap_pars_fragment:n3,alphatest_fragment:i3,alphatest_pars_fragment:r3,aomap_fragment:s3,aomap_pars_fragment:o3,batching_pars_vertex:a3,batching_vertex:l3,begin_vertex:c3,beginnormal_vertex:h3,bsdfs:u3,iridescence_fragment:f3,bumpmap_pars_fragment:d3,clipping_planes_fragment:p3,clipping_planes_pars_fragment:m3,clipping_planes_pars_vertex:g3,clipping_planes_vertex:x3,color_fragment:v3,color_pars_fragment:y3,color_pars_vertex:_3,color_vertex:b3,common:M3,cube_uv_reflection_fragment:S3,defaultnormal_vertex:w3,displacementmap_pars_vertex:T3,displacementmap_vertex:A3,emissivemap_fragment:E3,emissivemap_pars_fragment:C3,colorspace_fragment:R3,colorspace_pars_fragment:I3,envmap_fragment:P3,envmap_common_pars_fragment:U3,envmap_pars_fragment:D3,envmap_pars_vertex:L3,envmap_physical_pars_fragment:X3,envmap_vertex:F3,fog_vertex:N3,fog_pars_vertex:B3,fog_fragment:k3,fog_pars_fragment:z3,gradientmap_pars_fragment:O3,lightmap_pars_fragment:V3,lights_lambert_fragment:G3,lights_lambert_pars_fragment:H3,lights_pars_begin:W3,lights_toon_fragment:q3,lights_toon_pars_fragment:Y3,lights_phong_fragment:Z3,lights_phong_pars_fragment:J3,lights_physical_fragment:j3,lights_physical_pars_fragment:K3,lights_fragment_begin:Q3,lights_fragment_maps:$3,lights_fragment_end:e_,logdepthbuf_fragment:t_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:r_,map_fragment:s_,map_pars_fragment:o_,map_particle_fragment:a_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:f_,morphnormal_vertex:d_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:x_,normal_pars_fragment:v_,normal_pars_vertex:y_,normal_vertex:__,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:M_,clearcoat_normal_fragment_maps:S_,clearcoat_pars_fragment:w_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:E_,premultiplied_alpha_fragment:C_,project_vertex:R_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:F_,shadowmap_vertex:N_,shadowmask_pars_fragment:B_,skinbase_vertex:k_,skinning_pars_vertex:z_,skinning_vertex:O_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:H_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:J_,uv_vertex:j_,worldpos_vertex:K_,background_vert:Q_,background_frag:$_,backgroundCube_vert:eb,backgroundCube_frag:tb,cube_vert:nb,cube_frag:ib,depth_vert:rb,depth_frag:sb,distanceRGBA_vert:ob,distanceRGBA_frag:ab,equirect_vert:lb,equirect_frag:cb,linedashed_vert:hb,linedashed_frag:ub,meshbasic_vert:fb,meshbasic_frag:db,meshlambert_vert:pb,meshlambert_frag:mb,meshmatcap_vert:gb,meshmatcap_frag:xb,meshnormal_vert:vb,meshnormal_frag:yb,meshphong_vert:_b,meshphong_frag:bb,meshphysical_vert:Mb,meshphysical_frag:Sb,meshtoon_vert:wb,meshtoon_frag:Tb,points_vert:Ab,points_frag:Eb,shadow_vert:Cb,shadow_frag:Rb,sprite_vert:Ib,sprite_frag:Pb},ot={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ir={basic:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new nt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:ni([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:ni([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:ni([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new nt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:ni([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:ni([ot.points,ot.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:ni([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:ni([ot.common,ot.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:ni([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:ni([ot.sprite,ot.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:ni([ot.common,ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:ni([ot.lights,ot.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};ir.physical={uniforms:ni([ir.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var od={r:0,b:0,g:0},Po=new gi,Ub=new mt;function Db(r,e,t,n,i,s,o){let a=new nt(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function g(y){let v=!1,b=m(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(y,v){let b=m(v);b&&(b.isCubeTexture||b.mapping===tr)?(h===void 0&&(h=new bt(new tn(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:Io(ir.backgroundCube.uniforms),vertexShader:ir.backgroundCube.vertexShader,fragmentShader:ir.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Po.copy(v.backgroundRotation),Po.x*=-1,Po.y*=-1,Po.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Po.y*=-1,Po.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(Po)),h.material.toneMapped=Vt.getTransfer(b.colorSpace)!==Zt,(u!==b||f!==b.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new bt(new Jt(2,2),new Ct({name:"BackgroundMaterial",uniforms:Io(ir.background.uniforms),vertexShader:ir.background.vertexShader,fragmentShader:ir.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(b.colorSpace)!==Zt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(od,km(r)),n.buffers.color.setClear(od.r,od.g,od.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:x,dispose:_}}function Lb(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(M,R,U,W,P){let z=!1,Q=u(W,U,R);s!==Q&&(s=Q,c(s.object)),z=d(M,W,U,P),z&&m(M,W,U,P),P!==null&&e.update(P,r.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(M,R,U,W),P!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,R,U){let W=U.wireframe===!0,P=n[M.id];P===void 0&&(P={},n[M.id]=P);let z=P[R.id];z===void 0&&(z={},P[R.id]=z);let Q=z[W];return Q===void 0&&(Q=f(l()),z[W]=Q),Q}function f(M){let R=[],U=[],W=[];for(let P=0;P<t;P++)R[P]=0,U[P]=0,W[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:W,object:M,attributes:{},index:null}}function d(M,R,U,W){let P=s.attributes,z=R.attributes,Q=0,ee=U.getAttributes();for(let D in ee)if(ee[D].location>=0){let j=P[D],te=z[D];if(te===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),j===void 0||j.attribute!==te||te&&j.data!==te.data)return!0;Q++}return s.attributesNum!==Q||s.index!==W}function m(M,R,U,W){let P={},z=R.attributes,Q=0,ee=U.getAttributes();for(let D in ee)if(ee[D].location>=0){let j=z[D];j===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let te={};te.attribute=j,j&&j.data&&(te.data=j.data),P[D]=te,Q++}s.attributes=P,s.attributesNum=Q,s.index=W}function g(){let M=s.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function x(M){p(M,0)}function p(M,R){let U=s.newAttributes,W=s.enabledAttributes,P=s.attributeDivisors;U[M]=1,W[M]===0&&(r.enableVertexAttribArray(M),W[M]=1),P[M]!==R&&(r.vertexAttribDivisor(M,R),P[M]=R)}function _(){let M=s.newAttributes,R=s.enabledAttributes;for(let U=0,W=R.length;U<W;U++)R[U]!==M[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function y(M,R,U,W,P,z,Q){Q===!0?r.vertexAttribIPointer(M,R,U,P,z):r.vertexAttribPointer(M,R,U,W,P,z)}function v(M,R,U,W){g();let P=W.attributes,z=U.getAttributes(),Q=R.defaultAttributeValues;for(let ee in z){let D=z[ee];if(D.location>=0){let le=P[ee];if(le===void 0&&(ee==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),ee==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let j=le.normalized,te=le.itemSize,de=e.get(le);if(de===void 0)continue;let $=de.buffer,Me=de.type,G=de.bytesPerElement,F=Me===r.INT||Me===r.UNSIGNED_INT||le.gpuType===Vc;if(le.isInterleavedBufferAttribute){let H=le.data,ne=H.stride,Se=le.offset;if(H.isInstancedInterleavedBuffer){for(let ae=0;ae<D.locationSize;ae++)p(D.location+ae,H.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ae=0;ae<D.locationSize;ae++)x(D.location+ae);r.bindBuffer(r.ARRAY_BUFFER,$);for(let ae=0;ae<D.locationSize;ae++)y(D.location+ae,te/D.locationSize,Me,j,ne*G,(Se+te/D.locationSize*ae)*G,F)}else{if(le.isInstancedBufferAttribute){for(let H=0;H<D.locationSize;H++)p(D.location+H,le.meshPerAttribute);M.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let H=0;H<D.locationSize;H++)x(D.location+H);r.bindBuffer(r.ARRAY_BUFFER,$);for(let H=0;H<D.locationSize;H++)y(D.location+H,te/D.locationSize,Me,j,te*G,te/D.locationSize*H*G,F)}}else if(Q!==void 0){let j=Q[ee];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(D.location,j);break;case 3:r.vertexAttrib3fv(D.location,j);break;case 4:r.vertexAttrib4fv(D.location,j);break;default:r.vertexAttrib1fv(D.location,j)}}}}_()}function b(){C();for(let M in n){let R=n[M];for(let U in R){let W=R[U];for(let P in W)h(W[P].object),delete W[P];delete R[U]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let U in R){let W=R[U];for(let P in W)h(W[P].object),delete W[P];delete R[U]}delete n[M.id]}function A(M){for(let R in n){let U=n[R];if(U[M.id]===void 0)continue;let W=U[M.id];for(let P in W)h(W[P].object),delete W[P];delete U[M.id]}}function C(){w(),o=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function Fb(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nb(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==wn&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ti&&n.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Hn&&!C)}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function Bb(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Gi,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=r.get(u);if(!i||m===null||m.length===0||s&&!x)s?h(null):c();else{let _=s?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,f,y,d);for(let b=0;b!==y;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,v=d;y!==g;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(x,v),x[v+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function kb(r){let e=new WeakMap;function t(o,a){return a===Ns?o.mapping=Ar:a===Qa&&(o.mapping=is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ns||a===Qa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Gl(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ol=4,i2=[.125,.215,.35,.446,.526,.582],Lo=20,Xm=new $i,r2=new nt,qm=null,Ym=0,Zm=0,Jm=!1,Do=(1+Math.sqrt(5))/2,sl=1/Do,s2=[new k(-Do,sl,0),new k(Do,sl,0),new k(-sl,0,Do),new k(sl,0,Do),new k(0,Do,-sl),new k(0,Do,sl),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],zb=new k,Mh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=zb}=s;qm=this._renderer.getRenderTarget(),Ym=this._renderer.getActiveCubeFace(),Zm=this._renderer.getActiveMipmapLevel(),Jm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qm,Ym,Zm),this._renderer.xr.enabled=Jm,e.scissorTest=!1,ad(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ar||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qm=this._renderer.getRenderTarget(),Ym=this._renderer.getActiveCubeFace(),Zm=this._renderer.getActiveMipmapLevel(),Jm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:nr,format:wn,colorSpace:dr,depthBuffer:!1},i=o2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o2(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(s)),this._blurMaterial=Vb(s,e,t)}return i}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,Xm)}_sceneToCubeUV(e,t,n,i,s){let l=new Wt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(r2),u.toneMapping=Tr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let g=new en({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),x=new bt(new tn,g),p=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,p=!0):(g.color.copy(r2),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;ad(i,v*b,y>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ar||e.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=l2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=a2());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new bt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ad(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Xm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=s2[(i-s-1)%s2.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new bt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Lo-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):Lo;x>Lo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Lo}`);let p=[],_=0;for(let A=0;A<Lo;++A){let C=A/g,w=Math.exp(-C*C/2);p.push(w),A===0?_+=w:A<x&&(_+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let v=this._sizeLods[i],b=3*v*(i>y-ol?i-y+ol:0),S=4*(this._cubeSize-v);ad(t,b,S,3*v,2*v),l.setRenderTarget(t),l.render(u,Xm)}};function Ob(r){let e=[],t=[],n=[],i=r,s=r-ol+1+i2.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>r-ol?l=i2[o-r+ol-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*d),y=new Float32Array(x*m*d),v=new Float32Array(p*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,C=S>2?0:-1,w=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(w,g*m*S),y.set(f,x*m*S);let M=[S,S,S,S,S,S];v.set(M,p*m*S)}let b=new dt;b.setAttribute("position",new kt(_,g)),b.setAttribute("uv",new kt(y,x)),b.setAttribute("faceIndex",new kt(v,p)),e.push(b),i>ol&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function o2(r,e,t){let n=new Wn(r,e,t);return n.texture.mapping=tr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ad(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Vb(r,e,t){let n=new Float32Array(Lo),i=new k(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:Lo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:s0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function a2(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:s0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function l2(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:s0(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function s0(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gb(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ns||l===Qa,h=l===Ar||l===is;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Mh(r)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Mh(r)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hb(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ra("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wb(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],A=_[y+2];f.push(b,S,S,A,A,b)}}else if(m!==void 0){let _=m.array;g=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,A=y+2;f.push(b,S,S,A,A,b)}}else return;let x=new(Nm(f)?Ua:Pa)(f,1);x.version=g;let p=s.get(u);p&&e.remove(p),s.set(u,x)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xb(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(r.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*g[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qb(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Yb(r,e,t){let n=new WeakMap,i=new Ft;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let w=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*u),A=new po(S,v,b,u);A.type=Hn,A.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let R=x[M],U=p[M],W=_[M],P=v*b*4*M;for(let z=0;z<R.count;z++){let Q=z*C;d===!0&&(i.fromBufferAttribute(R,z),S[P+Q+0]=i.x,S[P+Q+1]=i.y,S[P+Q+2]=i.z,S[P+Q+3]=0),m===!0&&(i.fromBufferAttribute(U,z),S[P+Q+4]=i.x,S[P+Q+5]=i.y,S[P+Q+6]=i.z,S[P+Q+7]=0),g===!0&&(i.fromBufferAttribute(W,z),S[P+Q+8]=i.x,S[P+Q+9]=i.y,S[P+Q+10]=i.z,S[P+Q+11]=W.itemSize===4?i.w:1)}}f={count:u,texture:A,size:new Ge(v,b)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Zb(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var E2=new fn,c2=new Fa(1,1),C2=new po,R2=new qi,I2=new Ts,h2=[],u2=[],f2=new Float32Array(16),d2=new Float32Array(9),p2=new Float32Array(4);function ll(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=h2[i];if(s===void 0&&(s=new Float32Array(i),h2[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Pn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Un(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function cd(r,e){let t=u2[e];t===void 0&&(t=new Int32Array(e),u2[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Jb(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function jb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;r.uniform2fv(this.addr,e),Un(t,e)}}function Kb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;r.uniform3fv(this.addr,e),Un(t,e)}}function Qb(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;r.uniform4fv(this.addr,e),Un(t,e)}}function $b(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Pn(t,n))return;p2.set(n),r.uniformMatrix2fv(this.addr,!1,p2),Un(t,n)}}function eM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Pn(t,n))return;d2.set(n),r.uniformMatrix3fv(this.addr,!1,d2),Un(t,n)}}function tM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Pn(t,n))return;f2.set(n),r.uniformMatrix4fv(this.addr,!1,f2),Un(t,n)}}function nM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function iM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;r.uniform2iv(this.addr,e),Un(t,e)}}function rM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;r.uniform3iv(this.addr,e),Un(t,e)}}function sM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;r.uniform4iv(this.addr,e),Un(t,e)}}function oM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function aM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;r.uniform2uiv(this.addr,e),Un(t,e)}}function lM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;r.uniform3uiv(this.addr,e),Un(t,e)}}function cM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;r.uniform4uiv(this.addr,e),Un(t,e)}}function hM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(c2.compareFunction=nd,s=c2):s=E2,t.setTexture2D(e||s,i)}function uM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||R2,i)}function fM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||I2,i)}function dM(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||C2,i)}function pM(r){switch(r){case 5126:return Jb;case 35664:return jb;case 35665:return Kb;case 35666:return Qb;case 35674:return $b;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return nM;case 35667:case 35671:return iM;case 35668:case 35672:return rM;case 35669:case 35673:return sM;case 5125:return oM;case 36294:return aM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return fM;case 36289:case 36303:case 36311:case 36292:return dM}}function mM(r,e){r.uniform1fv(this.addr,e)}function gM(r,e){let t=ll(e,this.size,2);r.uniform2fv(this.addr,t)}function xM(r,e){let t=ll(e,this.size,3);r.uniform3fv(this.addr,t)}function vM(r,e){let t=ll(e,this.size,4);r.uniform4fv(this.addr,t)}function yM(r,e){let t=ll(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _M(r,e){let t=ll(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function bM(r,e){let t=ll(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function MM(r,e){r.uniform1iv(this.addr,e)}function SM(r,e){r.uniform2iv(this.addr,e)}function wM(r,e){r.uniform3iv(this.addr,e)}function TM(r,e){r.uniform4iv(this.addr,e)}function AM(r,e){r.uniform1uiv(this.addr,e)}function EM(r,e){r.uniform2uiv(this.addr,e)}function CM(r,e){r.uniform3uiv(this.addr,e)}function RM(r,e){r.uniform4uiv(this.addr,e)}function IM(r,e,t){let n=this.cache,i=e.length,s=cd(t,i);Pn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||E2,s[o])}function PM(r,e,t){let n=this.cache,i=e.length,s=cd(t,i);Pn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||R2,s[o])}function UM(r,e,t){let n=this.cache,i=e.length,s=cd(t,i);Pn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||I2,s[o])}function DM(r,e,t){let n=this.cache,i=e.length,s=cd(t,i);Pn(n,s)||(r.uniform1iv(this.addr,s),Un(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||C2,s[o])}function LM(r){switch(r){case 5126:return mM;case 35664:return gM;case 35665:return xM;case 35666:return vM;case 35674:return yM;case 35675:return _M;case 35676:return bM;case 5124:case 35670:return MM;case 35667:case 35671:return SM;case 35668:case 35672:return wM;case 35669:case 35673:return TM;case 5125:return AM;case 36294:return EM;case 36295:return CM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return IM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return UM;case 36289:case 36303:case 36311:case 36292:return DM}}var Km=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pM(t.type)}},Qm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=LM(t.type)}},$m=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},jm=/(\w+)(\])?(\[|\.)?/g;function m2(r,e){r.seq.push(e),r.map[e.id]=e}function FM(r,e,t){let n=r.name,i=n.length;for(jm.lastIndex=0;;){let s=jm.exec(n),o=jm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){m2(t,c===void 0?new Km(a,r,e):new Qm(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new $m(a),m2(t,u)),t=u}}}var al=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);FM(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function g2(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var NM=37297,BM=0;function kM(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var x2=new Et;function zM(r){Vt._getMatrix(x2,Vt.workingColorSpace,r);let e=`mat3( ${x2.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(r)){case Aa:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function v2(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+kM(r.getShaderSource(e),a)}else return s}function OM(r,e){let t=zM(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function VM(r,e){let t;switch(e){case mm:t="Linear";break;case gm:t="Reinhard";break;case xm:t="Cineon";break;case vm:t="ACESFilmic";break;case _m:t="AgX";break;case zc:t="Neutral";break;case ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ld=new k;function GM(){Vt.getLuminanceCoefficients(ld);let r=ld.x.toFixed(4),e=ld.y.toFixed(4),t=ld.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bh).join(`
`)}function WM(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XM(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function bh(r){return r!==""}function y2(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _2(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function e0(r){return r.replace(qM,ZM)}var YM=new Map;function ZM(r,e){let t=Nt[e];if(t===void 0){let n=YM.get(e);if(n!==void 0)t=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return e0(t)}var JM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b2(r){return r.replace(JM,jM)}function jM(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function M2(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function KM(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Fs?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Zp?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function QM(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ar:case is:e="ENVMAP_TYPE_CUBE";break;case tr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $M(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function eS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Ka:e="ENVMAP_BLENDING_MULTIPLY";break;case dm:e="ENVMAP_BLENDING_MIX";break;case pm:e="ENVMAP_BLENDING_ADD";break}return e}function tS(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nS(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=KM(t),c=QM(t),h=$M(t),u=eS(t),f=tS(t),d=HM(t),m=WM(s),g=i.createProgram(),x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bh).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bh).join(`
`),p.length>0&&(p+=`
`)):(x=[M2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bh).join(`
`),p=[M2(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?Nt.tonemapping_pars_fragment:"",t.toneMapping!==Tr?VM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,OM("linearToOutputTexel",t.outputColorSpace),GM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bh).join(`
`)),o=e0(o),o=y2(o,t),o=_2(o,t),a=e0(a),a=y2(a,t),a=_2(a,t),o=b2(o),a=b2(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+x+o,v=_+p+a,b=g2(i,i.VERTEX_SHADER,y),S=g2(i,i.FRAGMENT_SHADER,v);i.attachShader(g,b),i.attachShader(g,S),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function A(R){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",W=i.getShaderInfoLog(b)||"",P=i.getShaderInfoLog(S)||"",z=U.trim(),Q=W.trim(),ee=P.trim(),D=!0,le=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(D=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,b,S);else{let j=v2(i,b,"vertex"),te=v2(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+j+`
`+te)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(Q===""||ee==="")&&(le=!1);le&&(R.diagnostics={runnable:D,programLog:z,vertexShader:{log:Q,prefix:x},fragmentShader:{log:ee,prefix:p}})}i.deleteShader(b),i.deleteShader(S),C=new al(i,g),w=XM(i,g)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,NM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=S,this}var iS=0,t0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n0(e),t.set(e,n)),n}},n0=class{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}};function rS(r,e,t,n,i,s,o){let a=new mo,l=new t0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,M,R,U,W){let P=U.fog,z=W.geometry,Q=w.isMeshStandardMaterial?U.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||Q),D=ee&&ee.mapping===tr?ee.image.height:null,le=m[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let j=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,te=j!==void 0?j.length:0,de=0;z.morphAttributes.position!==void 0&&(de=1),z.morphAttributes.normal!==void 0&&(de=2),z.morphAttributes.color!==void 0&&(de=3);let $,Me,G,F;if(le){let oe=ir[le];$=oe.vertexShader,Me=oe.fragmentShader}else $=w.vertexShader,Me=w.fragmentShader,l.update(w),G=l.getVertexShaderID(w),F=l.getFragmentShaderID(w);let H=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),Se=W.isInstancedMesh===!0,ae=W.isBatchedMesh===!0,ke=!!w.map,Ie=!!w.matcap,L=!!ee,ie=!!w.aoMap,Ae=!!w.lightMap,X=!!w.bumpMap,ue=!!w.normalMap,we=!!w.displacementMap,Ue=!!w.emissiveMap,Le=!!w.metalnessMap,Je=!!w.roughnessMap,Oe=w.anisotropy>0,I=w.clearcoat>0,E=w.dispersion>0,he=w.iridescence>0,ve=w.sheen>0,Be=w.transmission>0,Ee=Oe&&!!w.anisotropyMap,Ye=I&&!!w.clearcoatMap,Fe=I&&!!w.clearcoatNormalMap,V=I&&!!w.clearcoatRoughnessMap,me=he&&!!w.iridescenceMap,fe=he&&!!w.iridescenceThicknessMap,N=ve&&!!w.sheenColorMap,_e=ve&&!!w.sheenRoughnessMap,Re=!!w.specularMap,J=!!w.specularColorMap,Te=!!w.specularIntensityMap,B=Be&&!!w.transmissionMap,K=Be&&!!w.thicknessMap,ye=!!w.gradientMap,Y=!!w.alphaMap,ce=w.alphaTest>0,se=!!w.alphaHash,Pe=!!w.extensions,be=Tr;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(be=r.toneMapping);let pe={shaderID:le,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:Me,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:ae,batchingColor:ae&&W._colorsTexture!==null,instancing:Se,instancingColor:Se&&W.instanceColor!==null,instancingMorph:Se&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:H===null?r.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:dr,alphaToCoverage:!!w.alphaToCoverage,map:ke,matcap:Ie,envMap:L,envMapMode:L&&ee.mapping,envMapCubeUVHeight:D,aoMap:ie,lightMap:Ae,bumpMap:X,normalMap:ue,displacementMap:f&&we,emissiveMap:Ue,normalMapObjectSpace:ue&&w.normalMapType===Em,normalMapTangentSpace:ue&&w.normalMapType===ss,metalnessMap:Le,roughnessMap:Je,anisotropy:Oe,anisotropyMap:Ee,clearcoat:I,clearcoatMap:Ye,clearcoatNormalMap:Fe,clearcoatRoughnessMap:V,dispersion:E,iridescence:he,iridescenceMap:me,iridescenceThicknessMap:fe,sheen:ve,sheenColorMap:N,sheenRoughnessMap:_e,specularMap:Re,specularColorMap:J,specularIntensityMap:Te,transmission:Be,transmissionMap:B,thicknessMap:K,gradientMap:ye,opaque:w.transparent===!1&&w.blending===Ss&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:ce,alphaHash:se,combine:w.combine,mapUv:ke&&g(w.map.channel),aoMapUv:ie&&g(w.aoMap.channel),lightMapUv:Ae&&g(w.lightMap.channel),bumpMapUv:X&&g(w.bumpMap.channel),normalMapUv:ue&&g(w.normalMap.channel),displacementMapUv:we&&g(w.displacementMap.channel),emissiveMapUv:Ue&&g(w.emissiveMap.channel),metalnessMapUv:Le&&g(w.metalnessMap.channel),roughnessMapUv:Je&&g(w.roughnessMap.channel),anisotropyMapUv:Ee&&g(w.anisotropyMap.channel),clearcoatMapUv:Ye&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:N&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(w.sheenRoughnessMap.channel),specularMapUv:Re&&g(w.specularMap.channel),specularColorMapUv:J&&g(w.specularColorMap.channel),specularIntensityMapUv:Te&&g(w.specularIntensityMap.channel),transmissionMapUv:B&&g(w.transmissionMap.channel),thicknessMapUv:K&&g(w.thicknessMap.channel),alphaMapUv:Y&&g(w.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ue||Oe),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!z.attributes.uv&&(ke||Y),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:W.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:de,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:be,decodeVideoTexture:ke&&w.map.isVideoTexture===!0&&Vt.getTransfer(w.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ue&&w.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(w.emissiveMap.colorSpace)===Zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===qt,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&w.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)M.push(R),M.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(r.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=m[w.type],R;if(M){let U=ir[M];R=zm.clone(U.uniforms)}else R=w.uniforms;return R}function b(w,M){let R;for(let U=0,W=h.length;U<W;U++){let P=h[U];if(P.cacheKey===M){R=P,++R.usedTimes;break}}return R===void 0&&(R=new nS(r,M,w,s),h.push(R)),R}function S(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function C(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:C}}function sS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function oS(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function S2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function w2(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,m,g,x){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||oS),n.length>1&&n.sort(f||S2),i.length>1&&i.sort(f||S2)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function aS(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new w2,r.set(n,[o])):i>=s.length?(o=new w2,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function lS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new nt};break;case"SpotLight":t={position:new k,direction:new k,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new k,halfWidth:new k,halfHeight:new k};break}return r[e.id]=t,t}}}function cS(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var hS=0;function uS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function fS(r){let e=new lS,t=cS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let i=new k,s=new mt,o=new mt;function a(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,_=0,y=0,v=0,b=0,S=0,A=0;c.sort(uS);for(let w=0,M=c.length;w<M;w++){let R=c[w],U=R.color,W=R.intensity,P=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*W,u+=U.g*W,f+=U.b*W;else if(R.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(R.sh.coefficients[Q],W);A++}else if(R.isDirectionalLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,D=t.get(R);D.shadowIntensity=ee.intensity,D.shadowBias=ee.bias,D.shadowNormalBias=ee.normalBias,D.shadowRadius=ee.radius,D.shadowMapSize=ee.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=Q,d++}else if(R.isSpotLight){let Q=e.get(R);Q.position.setFromMatrixPosition(R.matrixWorld),Q.color.copy(U).multiplyScalar(W),Q.distance=P,Q.coneCos=Math.cos(R.angle),Q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Q.decay=R.decay,n.spot[g]=Q;let ee=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,ee.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[g]=ee.matrix,R.castShadow){let D=t.get(R);D.shadowIntensity=ee.intensity,D.shadowBias=ee.bias,D.shadowNormalBias=ee.normalBias,D.shadowRadius=ee.radius,D.shadowMapSize=ee.mapSize,n.spotShadow[g]=D,n.spotShadowMap[g]=z,v++}g++}else if(R.isRectAreaLight){let Q=e.get(R);Q.color.copy(U).multiplyScalar(W),Q.halfWidth.set(R.width*.5,0,0),Q.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=Q,x++}else if(R.isPointLight){let Q=e.get(R);if(Q.color.copy(R.color).multiplyScalar(R.intensity),Q.distance=R.distance,Q.decay=R.decay,R.castShadow){let ee=R.shadow,D=t.get(R);D.shadowIntensity=ee.intensity,D.shadowBias=ee.bias,D.shadowNormalBias=ee.normalBias,D.shadowRadius=ee.radius,D.shadowMapSize=ee.mapSize,D.shadowCameraNear=ee.camera.near,D.shadowCameraFar=ee.camera.far,n.pointShadow[m]=D,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=Q,m++}else if(R.isHemisphereLight){let Q=e.get(R);Q.skyColor.copy(R.color).multiplyScalar(W),Q.groundColor.copy(R.groundColor).multiplyScalar(W),n.hemi[p]=Q,p++}}x>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=A,n.version=hS++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(x),u++}else if(y.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),o.identity(),s.copy(y.matrixWorld),s.premultiply(x),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function T2(r){let e=new fS(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function dS(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new T2(r),e.set(i,[a])):s>=o.length?(a=new T2(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gS(r,e,t){let n=new Zr,i=new Ge,s=new Ge,o=new Ft,a=new Ha({depthPacking:Am}),l=new Wa,c={},h=t.maxTextureSize,u={[ur]:zn,[zn]:ur,[qt]:qt},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new dt;m.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new bt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(S,A,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;let w=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(wr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let W=p!==er&&this.type===er,P=p===er&&this.type!==er;for(let z=0,Q=S.length;z<Q;z++){let ee=S[z],D=ee.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let le=D.getFrameExtents();if(i.multiply(le),s.copy(D.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/le.x),i.x=s.x*le.x,D.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/le.y),i.y=s.y*le.y,D.mapSize.y=s.y)),D.map===null||W===!0||P===!0){let te=this.type!==er?{minFilter:Bn,magFilter:Bn}:{};D.map!==null&&D.map.dispose(),D.map=new Wn(i.x,i.y,te),D.map.texture.name=ee.name+".shadowMap",D.camera.updateProjectionMatrix()}r.setRenderTarget(D.map),r.clear();let j=D.getViewportCount();for(let te=0;te<j;te++){let de=D.getViewport(te);o.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),U.viewport(o),D.updateMatrices(ee,te),n=D.getFrustum(),v(A,C,D.camera,ee,this.type)}D.isPointLightShadow!==!0&&this.type===er&&_(D,C),D.needsUpdate=!1}p=this.type,x.needsUpdate=!1,r.setRenderTarget(w,M,R)};function _(S,A){let C=e.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Wn(i.x,i.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(A,null,C,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(A,null,C,d,g,null)}function y(S,A,C,w){let M=null,R=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=M.uuid,W=A.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let z=P[W];z===void 0&&(z=M.clone(),P[W]=z,A.addEventListener("dispose",b)),M=z}if(M.visible=A.visible,M.wireframe=A.wireframe,w===er?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=r.properties.get(M);U.light=C}return M}function v(S,A,C,w,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===er)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let W=e.update(S),P=S.material;if(Array.isArray(P)){let z=W.groups;for(let Q=0,ee=z.length;Q<ee;Q++){let D=z[Q],le=P[D.materialIndex];if(le&&le.visible){let j=y(S,le,w,M);S.onBeforeShadow(r,S,A,C,W,j,D),r.renderBufferDirect(C,null,W,j,S,D),S.onAfterShadow(r,S,A,C,W,j,D)}}}else if(P.visible){let z=y(S,P,w,M);S.onBeforeShadow(r,S,A,C,W,z,null),r.renderBufferDirect(C,null,W,z,S,null),S.onAfterShadow(r,S,A,C,W,z,null)}}let U=S.children;for(let W=0,P=U.length;W<P;W++)v(U[W],A,C,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let C in c){let w=c[C],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var xS={[Uc]:Dc,[Lc]:Bc,[Fc]:kc,[ws]:Nc,[Dc]:Uc,[Bc]:Lc,[kc]:Fc,[Nc]:ws};function vS(r,e){function t(){let B=!1,K=new Ft,ye=null,Y=new Ft(0,0,0,0);return{setMask:function(ce){ye!==ce&&!B&&(r.colorMask(ce,ce,ce,ce),ye=ce)},setLocked:function(ce){B=ce},setClear:function(ce,se,Pe,be,pe){pe===!0&&(ce*=be,se*=be,Pe*=be),K.set(ce,se,Pe,be),Y.equals(K)===!1&&(r.clearColor(ce,se,Pe,be),Y.copy(K))},reset:function(){B=!1,ye=null,Y.set(-1,0,0,0)}}}function n(){let B=!1,K=!1,ye=null,Y=null,ce=null;return{setReversed:function(se){if(K!==se){let Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),K=se;let be=ce;ce=null,this.setClear(be)}},getReversed:function(){return K},setTest:function(se){se?H(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(se){ye!==se&&!B&&(r.depthMask(se),ye=se)},setFunc:function(se){if(K&&(se=xS[se]),Y!==se){switch(se){case Uc:r.depthFunc(r.NEVER);break;case Dc:r.depthFunc(r.ALWAYS);break;case Lc:r.depthFunc(r.LESS);break;case ws:r.depthFunc(r.LEQUAL);break;case Fc:r.depthFunc(r.EQUAL);break;case Nc:r.depthFunc(r.GEQUAL);break;case Bc:r.depthFunc(r.GREATER);break;case kc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Y=se}},setLocked:function(se){B=se},setClear:function(se){ce!==se&&(K&&(se=1-se),r.clearDepth(se),ce=se)},reset:function(){B=!1,ye=null,Y=null,ce=null,K=!1}}}function i(){let B=!1,K=null,ye=null,Y=null,ce=null,se=null,Pe=null,be=null,pe=null;return{setTest:function(oe){B||(oe?H(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(oe){K!==oe&&!B&&(r.stencilMask(oe),K=oe)},setFunc:function(oe,ge,xe){(ye!==oe||Y!==ge||ce!==xe)&&(r.stencilFunc(oe,ge,xe),ye=oe,Y=ge,ce=xe)},setOp:function(oe,ge,xe){(se!==oe||Pe!==ge||be!==xe)&&(r.stencilOp(oe,ge,xe),se=oe,Pe=ge,be=xe)},setLocked:function(oe){B=oe},setClear:function(oe){pe!==oe&&(r.clearStencil(oe),pe=oe)},reset:function(){B=!1,K=null,ye=null,Y=null,ce=null,se=null,Pe=null,be=null,pe=null}}}let s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,v=null,b=null,S=null,A=new nt(0,0,0),C=0,w=!1,M=null,R=null,U=null,W=null,P=null,z=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ee=0,D=r.getParameter(r.VERSION);D.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(D)[1]),Q=ee>=1):D.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),Q=ee>=2);let le=null,j={},te=r.getParameter(r.SCISSOR_BOX),de=r.getParameter(r.VIEWPORT),$=new Ft().fromArray(te),Me=new Ft().fromArray(de);function G(B,K,ye,Y){let ce=new Uint8Array(4),se=r.createTexture();r.bindTexture(B,se),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Pe=0;Pe<ye;Pe++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(K,0,r.RGBA,1,1,Y,0,r.RGBA,r.UNSIGNED_BYTE,ce):r.texImage2D(K+Pe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ce);return se}let F={};F[r.TEXTURE_2D]=G(r.TEXTURE_2D,r.TEXTURE_2D,1),F[r.TEXTURE_CUBE_MAP]=G(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[r.TEXTURE_2D_ARRAY]=G(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),F[r.TEXTURE_3D]=G(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(r.DEPTH_TEST),o.setFunc(ws),X(!1),ue(Wf),H(r.CULL_FACE),ie(wr);function H(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function ne(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function Se(B,K){return u[B]!==K?(r.bindFramebuffer(B,K),u[B]=K,B===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=K),B===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=K),!0):!1}function ae(B,K){let ye=d,Y=!1;if(B){ye=f.get(K),ye===void 0&&(ye=[],f.set(K,ye));let ce=B.textures;if(ye.length!==ce.length||ye[0]!==r.COLOR_ATTACHMENT0){for(let se=0,Pe=ce.length;se<Pe;se++)ye[se]=r.COLOR_ATTACHMENT0+se;ye.length=ce.length,Y=!0}}else ye[0]!==r.BACK&&(ye[0]=r.BACK,Y=!0);Y&&r.drawBuffers(ye)}function ke(B){return m!==B?(r.useProgram(B),m=B,!0):!1}let Ie={[Xr]:r.FUNC_ADD,[jp]:r.FUNC_SUBTRACT,[Kp]:r.FUNC_REVERSE_SUBTRACT};Ie[Qp]=r.MIN,Ie[$p]=r.MAX;let L={[em]:r.ZERO,[tm]:r.ONE,[nm]:r.SRC_COLOR,[Bl]:r.SRC_ALPHA,[lm]:r.SRC_ALPHA_SATURATE,[om]:r.DST_COLOR,[rm]:r.DST_ALPHA,[im]:r.ONE_MINUS_SRC_COLOR,[kl]:r.ONE_MINUS_SRC_ALPHA,[am]:r.ONE_MINUS_DST_COLOR,[sm]:r.ONE_MINUS_DST_ALPHA,[cm]:r.CONSTANT_COLOR,[hm]:r.ONE_MINUS_CONSTANT_COLOR,[um]:r.CONSTANT_ALPHA,[fm]:r.ONE_MINUS_CONSTANT_ALPHA};function ie(B,K,ye,Y,ce,se,Pe,be,pe,oe){if(B===wr){g===!0&&(ne(r.BLEND),g=!1);return}if(g===!1&&(H(r.BLEND),g=!0),B!==Jp){if(B!==x||oe!==w){if((p!==Xr||v!==Xr)&&(r.blendEquation(r.FUNC_ADD),p=Xr,v=Xr),oe)switch(B){case Ss:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ja:r.blendFunc(r.ONE,r.ONE);break;case Xf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case qf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ss:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ja:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Xf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}_=null,y=null,b=null,S=null,A.set(0,0,0),C=0,x=B,w=oe}return}ce=ce||K,se=se||ye,Pe=Pe||Y,(K!==p||ce!==v)&&(r.blendEquationSeparate(Ie[K],Ie[ce]),p=K,v=ce),(ye!==_||Y!==y||se!==b||Pe!==S)&&(r.blendFuncSeparate(L[ye],L[Y],L[se],L[Pe]),_=ye,y=Y,b=se,S=Pe),(be.equals(A)===!1||pe!==C)&&(r.blendColor(be.r,be.g,be.b,pe),A.copy(be),C=pe),x=B,w=!1}function Ae(B,K){B.side===qt?ne(r.CULL_FACE):H(r.CULL_FACE);let ye=B.side===zn;K&&(ye=!ye),X(ye),B.blending===Ss&&B.transparent===!1?ie(wr):ie(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let Y=B.stencilWrite;a.setTest(Y),Y&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ue(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?H(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function X(B){M!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),M=B)}function ue(B){B!==qp?(H(r.CULL_FACE),B!==R&&(B===Wf?r.cullFace(r.BACK):B===Yp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),R=B}function we(B){B!==U&&(Q&&r.lineWidth(B),U=B)}function Ue(B,K,ye){B?(H(r.POLYGON_OFFSET_FILL),(W!==K||P!==ye)&&(r.polygonOffset(K,ye),W=K,P=ye)):ne(r.POLYGON_OFFSET_FILL)}function Le(B){B?H(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)}function Je(B){B===void 0&&(B=r.TEXTURE0+z-1),le!==B&&(r.activeTexture(B),le=B)}function Oe(B,K,ye){ye===void 0&&(le===null?ye=r.TEXTURE0+z-1:ye=le);let Y=j[ye];Y===void 0&&(Y={type:void 0,texture:void 0},j[ye]=Y),(Y.type!==B||Y.texture!==K)&&(le!==ye&&(r.activeTexture(ye),le=ye),r.bindTexture(B,K||F[B]),Y.type=B,Y.texture=K)}function I(){let B=j[le];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{r.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{r.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(){try{r.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Be(){try{r.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ee(){try{r.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ye(){try{r.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Fe(){try{r.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function V(){try{r.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{r.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{r.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function N(B){$.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),$.copy(B))}function _e(B){Me.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),Me.copy(B))}function Re(B,K){let ye=c.get(K);ye===void 0&&(ye=new WeakMap,c.set(K,ye));let Y=ye.get(B);Y===void 0&&(Y=r.getUniformBlockIndex(K,B.name),ye.set(B,Y))}function J(B,K){let Y=c.get(K).get(B);l.get(K)!==Y&&(r.uniformBlockBinding(K,Y,B.__bindingPointIndex),l.set(K,Y))}function Te(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},le=null,j={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,_=null,y=null,v=null,b=null,S=null,A=new nt(0,0,0),C=0,w=!1,M=null,R=null,U=null,W=null,P=null,$.set(0,0,r.canvas.width,r.canvas.height),Me.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:ne,bindFramebuffer:Se,drawBuffers:ae,useProgram:ke,setBlending:ie,setMaterial:Ae,setFlipSided:X,setCullFace:ue,setLineWidth:we,setPolygonOffset:Ue,setScissorTest:Le,activeTexture:Je,bindTexture:Oe,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:he,texImage2D:me,texImage3D:fe,updateUBOMapping:Re,uniformBlockBinding:J,texStorage2D:Fe,texStorage3D:V,texSubImage2D:ve,texSubImage3D:Be,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Ye,scissor:N,viewport:_e,reset:Te}}function yS(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return d?new OffscreenCanvas(I,E):Ca("canvas")}function g(I,E,he){let ve=1,Be=Oe(I);if((Be.width>he||Be.height>he)&&(ve=he/Math.max(Be.width,Be.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ee=Math.floor(ve*Be.width),Ye=Math.floor(ve*Be.height);u===void 0&&(u=m(Ee,Ye));let Fe=E?m(Ee,Ye):u;return Fe.width=Ee,Fe.height=Ye,Fe.getContext("2d").drawImage(I,0,0,Ee,Ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Be.width+"x"+Be.height+") to ("+Ee+"x"+Ye+")."),Fe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Be.width+"x"+Be.height+")."),I;return I}function x(I){return I.generateMipmaps}function p(I){r.generateMipmap(I)}function _(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(I,E,he,ve,Be=!1){if(I!==null){if(r[I]!==void 0)return r[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee=E;if(E===r.RED&&(he===r.FLOAT&&(Ee=r.R32F),he===r.HALF_FLOAT&&(Ee=r.R16F),he===r.UNSIGNED_BYTE&&(Ee=r.R8)),E===r.RED_INTEGER&&(he===r.UNSIGNED_BYTE&&(Ee=r.R8UI),he===r.UNSIGNED_SHORT&&(Ee=r.R16UI),he===r.UNSIGNED_INT&&(Ee=r.R32UI),he===r.BYTE&&(Ee=r.R8I),he===r.SHORT&&(Ee=r.R16I),he===r.INT&&(Ee=r.R32I)),E===r.RG&&(he===r.FLOAT&&(Ee=r.RG32F),he===r.HALF_FLOAT&&(Ee=r.RG16F),he===r.UNSIGNED_BYTE&&(Ee=r.RG8)),E===r.RG_INTEGER&&(he===r.UNSIGNED_BYTE&&(Ee=r.RG8UI),he===r.UNSIGNED_SHORT&&(Ee=r.RG16UI),he===r.UNSIGNED_INT&&(Ee=r.RG32UI),he===r.BYTE&&(Ee=r.RG8I),he===r.SHORT&&(Ee=r.RG16I),he===r.INT&&(Ee=r.RG32I)),E===r.RGB_INTEGER&&(he===r.UNSIGNED_BYTE&&(Ee=r.RGB8UI),he===r.UNSIGNED_SHORT&&(Ee=r.RGB16UI),he===r.UNSIGNED_INT&&(Ee=r.RGB32UI),he===r.BYTE&&(Ee=r.RGB8I),he===r.SHORT&&(Ee=r.RGB16I),he===r.INT&&(Ee=r.RGB32I)),E===r.RGBA_INTEGER&&(he===r.UNSIGNED_BYTE&&(Ee=r.RGBA8UI),he===r.UNSIGNED_SHORT&&(Ee=r.RGBA16UI),he===r.UNSIGNED_INT&&(Ee=r.RGBA32UI),he===r.BYTE&&(Ee=r.RGBA8I),he===r.SHORT&&(Ee=r.RGBA16I),he===r.INT&&(Ee=r.RGBA32I)),E===r.RGB&&(he===r.UNSIGNED_INT_5_9_9_9_REV&&(Ee=r.RGB9_E5),he===r.UNSIGNED_INT_10F_11F_11F_REV&&(Ee=r.R11F_G11F_B10F)),E===r.RGBA){let Ye=Be?Aa:Vt.getTransfer(ve);he===r.FLOAT&&(Ee=r.RGBA32F),he===r.HALF_FLOAT&&(Ee=r.RGBA16F),he===r.UNSIGNED_BYTE&&(Ee=Ye===Zt?r.SRGB8_ALPHA8:r.RGBA8),he===r.UNSIGNED_SHORT_4_4_4_4&&(Ee=r.RGBA4),he===r.UNSIGNED_SHORT_5_5_5_1&&(Ee=r.RGB5_A1)}return(Ee===r.R16F||Ee===r.R32F||Ee===r.RG16F||Ee===r.RG32F||Ee===r.RGBA16F||Ee===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function v(I,E){let he;return I?E===null||E===Er||E===Co?he=r.DEPTH24_STENCIL8:E===Hn?he=r.DEPTH32F_STENCIL8:E===Eo&&(he=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Er||E===Co?he=r.DEPTH_COMPONENT24:E===Hn?he=r.DEPTH_COMPONENT32F:E===Eo&&(he=r.DEPTH_COMPONENT16),he}function b(I,E){return x(I)===!0||I.isFramebufferTexture&&I.minFilter!==Bn&&I.minFilter!==Xt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function A(I){let E=I.target;E.removeEventListener("dispose",A),M(E)}function C(I){let E=n.get(I);if(E.__webglInit===void 0)return;let he=I.source,ve=f.get(he);if(ve){let Be=ve[E.__cacheKey];Be.usedTimes--,Be.usedTimes===0&&w(I),Object.keys(ve).length===0&&f.delete(he)}n.remove(I)}function w(I){let E=n.get(I);r.deleteTexture(E.__webglTexture);let he=I.source,ve=f.get(he);delete ve[E.__cacheKey],o.memory.textures--}function M(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(E.__webglFramebuffer[ve]))for(let Be=0;Be<E.__webglFramebuffer[ve].length;Be++)r.deleteFramebuffer(E.__webglFramebuffer[ve][Be]);else r.deleteFramebuffer(E.__webglFramebuffer[ve]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ve])}else{if(Array.isArray(E.__webglFramebuffer))for(let ve=0;ve<E.__webglFramebuffer.length;ve++)r.deleteFramebuffer(E.__webglFramebuffer[ve]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ve=0;ve<E.__webglColorRenderbuffer.length;ve++)E.__webglColorRenderbuffer[ve]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ve]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let he=I.textures;for(let ve=0,Be=he.length;ve<Be;ve++){let Ee=n.get(he[ve]);Ee.__webglTexture&&(r.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(he[ve])}n.remove(I)}let R=0;function U(){R=0}function W(){let I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function P(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function z(I,E){let he=n.get(I);if(I.isVideoTexture&&Le(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&he.__version!==I.version){let ve=I.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(he,I,E);return}}else I.isExternalTexture&&(he.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,he.__webglTexture,r.TEXTURE0+E)}function Q(I,E){let he=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&he.__version!==I.version){F(he,I,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,he.__webglTexture,r.TEXTURE0+E)}function ee(I,E){let he=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&he.__version!==I.version){F(he,I,E);return}t.bindTexture(r.TEXTURE_3D,he.__webglTexture,r.TEXTURE0+E)}function D(I,E){let he=n.get(I);if(I.version>0&&he.__version!==I.version){H(he,I,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,he.__webglTexture,r.TEXTURE0+E)}let le={[fr]:r.REPEAT,[Mi]:r.CLAMP_TO_EDGE,[Sa]:r.MIRRORED_REPEAT},j={[Bn]:r.NEAREST,[Yf]:r.NEAREST_MIPMAP_NEAREST,[Ao]:r.NEAREST_MIPMAP_LINEAR,[Xt]:r.LINEAR,[$a]:r.LINEAR_MIPMAP_NEAREST,[li]:r.LINEAR_MIPMAP_LINEAR},te={[Cm]:r.NEVER,[Lm]:r.ALWAYS,[Rm]:r.LESS,[nd]:r.LEQUAL,[Im]:r.EQUAL,[Dm]:r.GEQUAL,[Pm]:r.GREATER,[Um]:r.NOTEQUAL};function de(I,E){if(E.type===Hn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Xt||E.magFilter===$a||E.magFilter===Ao||E.magFilter===li||E.minFilter===Xt||E.minFilter===$a||E.minFilter===Ao||E.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,le[E.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,le[E.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,le[E.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,j[E.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,j[E.minFilter]),E.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,te[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==Ao&&E.minFilter!==li||E.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let he=e.get("EXT_texture_filter_anisotropic");r.texParameterf(I,he.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function $(I,E){let he=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let ve=E.source,Be=f.get(ve);Be===void 0&&(Be={},f.set(ve,Be));let Ee=P(E);if(Ee!==I.__cacheKey){Be[Ee]===void 0&&(Be[Ee]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,he=!0),Be[Ee].usedTimes++;let Ye=Be[I.__cacheKey];Ye!==void 0&&(Be[I.__cacheKey].usedTimes--,Ye.usedTimes===0&&w(E)),I.__cacheKey=Ee,I.__webglTexture=Be[Ee].texture}return he}function Me(I,E,he){return Math.floor(Math.floor(I/he)/E)}function G(I,E,he,ve){let Ee=I.updateRanges;if(Ee.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,he,ve,E.data);else{Ee.sort((fe,N)=>fe.start-N.start);let Ye=0;for(let fe=1;fe<Ee.length;fe++){let N=Ee[Ye],_e=Ee[fe],Re=N.start+N.count,J=Me(_e.start,E.width,4),Te=Me(N.start,E.width,4);_e.start<=Re+1&&J===Te&&Me(_e.start+_e.count-1,E.width,4)===J?N.count=Math.max(N.count,_e.start+_e.count-N.start):(++Ye,Ee[Ye]=_e)}Ee.length=Ye+1;let Fe=r.getParameter(r.UNPACK_ROW_LENGTH),V=r.getParameter(r.UNPACK_SKIP_PIXELS),me=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let fe=0,N=Ee.length;fe<N;fe++){let _e=Ee[fe],Re=Math.floor(_e.start/4),J=Math.ceil(_e.count/4),Te=Re%E.width,B=Math.floor(Re/E.width),K=J,ye=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Te),r.pixelStorei(r.UNPACK_SKIP_ROWS,B),t.texSubImage2D(r.TEXTURE_2D,0,Te,B,K,ye,he,ve,E.data)}I.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Fe),r.pixelStorei(r.UNPACK_SKIP_PIXELS,V),r.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function F(I,E,he){let ve=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=r.TEXTURE_3D);let Be=$(I,E),Ee=E.source;t.bindTexture(ve,I.__webglTexture,r.TEXTURE0+he);let Ye=n.get(Ee);if(Ee.version!==Ye.__version||Be===!0){t.activeTexture(r.TEXTURE0+he);let Fe=Vt.getPrimaries(Vt.workingColorSpace),V=E.colorSpace===Cr?null:Vt.getPrimaries(E.colorSpace),me=E.colorSpace===Cr||Fe===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let fe=g(E.image,!1,i.maxTextureSize);fe=Je(E,fe);let N=s.convert(E.format,E.colorSpace),_e=s.convert(E.type),Re=y(E.internalFormat,N,_e,E.colorSpace,E.isVideoTexture);de(ve,E);let J,Te=E.mipmaps,B=E.isVideoTexture!==!0,K=Ye.__version===void 0||Be===!0,ye=Ee.dataReady,Y=b(E,fe);if(E.isDepthTexture)Re=v(E.format===Ro,E.type),K&&(B?t.texStorage2D(r.TEXTURE_2D,1,Re,fe.width,fe.height):t.texImage2D(r.TEXTURE_2D,0,Re,fe.width,fe.height,0,N,_e,null));else if(E.isDataTexture)if(Te.length>0){B&&K&&t.texStorage2D(r.TEXTURE_2D,Y,Re,Te[0].width,Te[0].height);for(let ce=0,se=Te.length;ce<se;ce++)J=Te[ce],B?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,J.width,J.height,N,_e,J.data):t.texImage2D(r.TEXTURE_2D,ce,Re,J.width,J.height,0,N,_e,J.data);E.generateMipmaps=!1}else B?(K&&t.texStorage2D(r.TEXTURE_2D,Y,Re,fe.width,fe.height),ye&&G(E,fe,N,_e)):t.texImage2D(r.TEXTURE_2D,0,Re,fe.width,fe.height,0,N,_e,fe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&K&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Y,Re,Te[0].width,Te[0].height,fe.depth);for(let ce=0,se=Te.length;ce<se;ce++)if(J=Te[ce],E.format!==wn)if(N!==null)if(B){if(ye)if(E.layerUpdates.size>0){let Pe=sd(J.width,J.height,E.format,E.type);for(let be of E.layerUpdates){let pe=J.data.subarray(be*Pe/J.data.BYTES_PER_ELEMENT,(be+1)*Pe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,be,J.width,J.height,1,N,pe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,fe.depth,N,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,Re,J.width,J.height,fe.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,J.width,J.height,fe.depth,N,_e,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,Re,J.width,J.height,fe.depth,0,N,_e,J.data)}else{B&&K&&t.texStorage2D(r.TEXTURE_2D,Y,Re,Te[0].width,Te[0].height);for(let ce=0,se=Te.length;ce<se;ce++)J=Te[ce],E.format!==wn?N!==null?B?ye&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,J.width,J.height,N,J.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,Re,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,J.width,J.height,N,_e,J.data):t.texImage2D(r.TEXTURE_2D,ce,Re,J.width,J.height,0,N,_e,J.data)}else if(E.isDataArrayTexture)if(B){if(K&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Y,Re,fe.width,fe.height,fe.depth),ye)if(E.layerUpdates.size>0){let ce=sd(fe.width,fe.height,E.format,E.type);for(let se of E.layerUpdates){let Pe=fe.data.subarray(se*ce/fe.data.BYTES_PER_ELEMENT,(se+1)*ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,se,fe.width,fe.height,1,N,_e,Pe)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,N,_e,fe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Re,fe.width,fe.height,fe.depth,0,N,_e,fe.data);else if(E.isData3DTexture)B?(K&&t.texStorage3D(r.TEXTURE_3D,Y,Re,fe.width,fe.height,fe.depth),ye&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,N,_e,fe.data)):t.texImage3D(r.TEXTURE_3D,0,Re,fe.width,fe.height,fe.depth,0,N,_e,fe.data);else if(E.isFramebufferTexture){if(K)if(B)t.texStorage2D(r.TEXTURE_2D,Y,Re,fe.width,fe.height);else{let ce=fe.width,se=fe.height;for(let Pe=0;Pe<Y;Pe++)t.texImage2D(r.TEXTURE_2D,Pe,Re,ce,se,0,N,_e,null),ce>>=1,se>>=1}}else if(Te.length>0){if(B&&K){let ce=Oe(Te[0]);t.texStorage2D(r.TEXTURE_2D,Y,Re,ce.width,ce.height)}for(let ce=0,se=Te.length;ce<se;ce++)J=Te[ce],B?ye&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,N,_e,J):t.texImage2D(r.TEXTURE_2D,ce,Re,N,_e,J);E.generateMipmaps=!1}else if(B){if(K){let ce=Oe(fe);t.texStorage2D(r.TEXTURE_2D,Y,Re,ce.width,ce.height)}ye&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,N,_e,fe)}else t.texImage2D(r.TEXTURE_2D,0,Re,N,_e,fe);x(E)&&p(ve),Ye.__version=Ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function H(I,E,he){if(E.image.length!==6)return;let ve=$(I,E),Be=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+he);let Ee=n.get(Be);if(Be.version!==Ee.__version||ve===!0){t.activeTexture(r.TEXTURE0+he);let Ye=Vt.getPrimaries(Vt.workingColorSpace),Fe=E.colorSpace===Cr?null:Vt.getPrimaries(E.colorSpace),V=E.colorSpace===Cr||Ye===Fe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let me=E.isCompressedTexture||E.image[0].isCompressedTexture,fe=E.image[0]&&E.image[0].isDataTexture,N=[];for(let se=0;se<6;se++)!me&&!fe?N[se]=g(E.image[se],!0,i.maxCubemapSize):N[se]=fe?E.image[se].image:E.image[se],N[se]=Je(E,N[se]);let _e=N[0],Re=s.convert(E.format,E.colorSpace),J=s.convert(E.type),Te=y(E.internalFormat,Re,J,E.colorSpace),B=E.isVideoTexture!==!0,K=Ee.__version===void 0||ve===!0,ye=Be.dataReady,Y=b(E,_e);de(r.TEXTURE_CUBE_MAP,E);let ce;if(me){B&&K&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Y,Te,_e.width,_e.height);for(let se=0;se<6;se++){ce=N[se].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let be=ce[Pe];E.format!==wn?Re!==null?B?ye&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,be.width,be.height,Re,be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Te,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,be.width,be.height,Re,J,be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Te,be.width,be.height,0,Re,J,be.data)}}}else{if(ce=E.mipmaps,B&&K){ce.length>0&&Y++;let se=Oe(N[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Y,Te,se.width,se.height)}for(let se=0;se<6;se++)if(fe){B?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,N[se].width,N[se].height,Re,J,N[se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Te,N[se].width,N[se].height,0,Re,J,N[se].data);for(let Pe=0;Pe<ce.length;Pe++){let pe=ce[Pe].image[se].image;B?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,pe.width,pe.height,Re,J,pe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Te,pe.width,pe.height,0,Re,J,pe.data)}}else{B?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Re,J,N[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Te,Re,J,N[se]);for(let Pe=0;Pe<ce.length;Pe++){let be=ce[Pe];B?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,Re,J,be.image[se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Te,Re,J,be.image[se])}}}x(E)&&p(r.TEXTURE_CUBE_MAP),Ee.__version=Be.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ne(I,E,he,ve,Be,Ee){let Ye=s.convert(he.format,he.colorSpace),Fe=s.convert(he.type),V=y(he.internalFormat,Ye,Fe,he.colorSpace),me=n.get(E),fe=n.get(he);if(fe.__renderTarget=E,!me.__hasExternalTextures){let N=Math.max(1,E.width>>Ee),_e=Math.max(1,E.height>>Ee);Be===r.TEXTURE_3D||Be===r.TEXTURE_2D_ARRAY?t.texImage3D(Be,Ee,V,N,_e,E.depth,0,Ye,Fe,null):t.texImage2D(Be,Ee,V,N,_e,0,Ye,Fe,null)}t.bindFramebuffer(r.FRAMEBUFFER,I),Ue(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,Be,fe.__webglTexture,0,we(E)):(Be===r.TEXTURE_2D||Be>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Be<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ve,Be,fe.__webglTexture,Ee),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Se(I,E,he){if(r.bindRenderbuffer(r.RENDERBUFFER,I),E.depthBuffer){let ve=E.depthTexture,Be=ve&&ve.isDepthTexture?ve.type:null,Ee=v(E.stencilBuffer,Be),Ye=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Fe=we(E);Ue(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Fe,Ee,E.width,E.height):he?r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,Ee,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,Ee,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ye,r.RENDERBUFFER,I)}else{let ve=E.textures;for(let Be=0;Be<ve.length;Be++){let Ee=ve[Be],Ye=s.convert(Ee.format,Ee.colorSpace),Fe=s.convert(Ee.type),V=y(Ee.internalFormat,Ye,Fe,Ee.colorSpace),me=we(E);he&&Ue(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,me,V,E.width,E.height):Ue(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,me,V,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,V,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ae(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ve=n.get(E.depthTexture);ve.__renderTarget=E,(!ve.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let Be=ve.__webglTexture,Ee=we(E);if(E.depthTexture.format===ho)Ue(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Be,0,Ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Be,0);else if(E.depthTexture.format===Ro)Ue(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Be,0,Ee):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Be,0);else throw new Error("Unknown depthTexture format")}function ke(I){let E=n.get(I),he=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let ve=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){let Be=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",Be)};ve.addEventListener("dispose",Be),E.__depthDisposeCallback=Be}E.__boundDepthTexture=ve}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(he)throw new Error("target.depthTexture not supported in Cube render targets");let ve=I.texture.mipmaps;ve&&ve.length>0?ae(E.__webglFramebuffer[0],I):ae(E.__webglFramebuffer,I)}else if(he){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=r.createRenderbuffer(),Se(E.__webglDepthbuffer[ve],I,!1);else{let Be=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer[ve];r.bindRenderbuffer(r.RENDERBUFFER,Ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,Be,r.RENDERBUFFER,Ee)}}else{let ve=I.texture.mipmaps;if(ve&&ve.length>0?t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),Se(E.__webglDepthbuffer,I,!1);else{let Be=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,Be,r.RENDERBUFFER,Ee)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ie(I,E,he){let ve=n.get(I);E!==void 0&&ne(ve.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),he!==void 0&&ke(I)}function L(I){let E=I.texture,he=n.get(I),ve=n.get(E);I.addEventListener("dispose",A);let Be=I.textures,Ee=I.isWebGLCubeRenderTarget===!0,Ye=Be.length>1;if(Ye||(ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture()),ve.__version=E.version,o.memory.textures++),Ee){he.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(E.mipmaps&&E.mipmaps.length>0){he.__webglFramebuffer[Fe]=[];for(let V=0;V<E.mipmaps.length;V++)he.__webglFramebuffer[Fe][V]=r.createFramebuffer()}else he.__webglFramebuffer[Fe]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){he.__webglFramebuffer=[];for(let Fe=0;Fe<E.mipmaps.length;Fe++)he.__webglFramebuffer[Fe]=r.createFramebuffer()}else he.__webglFramebuffer=r.createFramebuffer();if(Ye)for(let Fe=0,V=Be.length;Fe<V;Fe++){let me=n.get(Be[Fe]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&Ue(I)===!1){he.__webglMultisampledFramebuffer=r.createFramebuffer(),he.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer);for(let Fe=0;Fe<Be.length;Fe++){let V=Be[Fe];he.__webglColorRenderbuffer[Fe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,he.__webglColorRenderbuffer[Fe]);let me=s.convert(V.format,V.colorSpace),fe=s.convert(V.type),N=y(V.internalFormat,me,fe,V.colorSpace,I.isXRRenderTarget===!0),_e=we(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,_e,N,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Fe,r.RENDERBUFFER,he.__webglColorRenderbuffer[Fe])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(he.__webglDepthRenderbuffer=r.createRenderbuffer(),Se(he.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(r.TEXTURE_CUBE_MAP,ve.__webglTexture),de(r.TEXTURE_CUBE_MAP,E);for(let Fe=0;Fe<6;Fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)ne(he.__webglFramebuffer[Fe][V],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,V);else ne(he.__webglFramebuffer[Fe],I,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);x(E)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ye){for(let Fe=0,V=Be.length;Fe<V;Fe++){let me=Be[Fe],fe=n.get(me),N=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(N,fe.__webglTexture),de(N,me),ne(he.__webglFramebuffer,I,me,r.COLOR_ATTACHMENT0+Fe,N,0),x(me)&&p(N)}t.unbindTexture()}else{let Fe=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Fe=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Fe,ve.__webglTexture),de(Fe,E),E.mipmaps&&E.mipmaps.length>0)for(let V=0;V<E.mipmaps.length;V++)ne(he.__webglFramebuffer[V],I,E,r.COLOR_ATTACHMENT0,Fe,V);else ne(he.__webglFramebuffer,I,E,r.COLOR_ATTACHMENT0,Fe,0);x(E)&&p(Fe),t.unbindTexture()}I.depthBuffer&&ke(I)}function ie(I){let E=I.textures;for(let he=0,ve=E.length;he<ve;he++){let Be=E[he];if(x(Be)){let Ee=_(I),Ye=n.get(Be).__webglTexture;t.bindTexture(Ee,Ye),p(Ee),t.unbindTexture()}}}let Ae=[],X=[];function ue(I){if(I.samples>0){if(Ue(I)===!1){let E=I.textures,he=I.width,ve=I.height,Be=r.COLOR_BUFFER_BIT,Ee=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ye=n.get(I),Fe=E.length>1;if(Fe)for(let me=0;me<E.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);let V=I.texture.mipmaps;V&&V.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let me=0;me<E.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Be|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Be|=r.STENCIL_BUFFER_BIT)),Fe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[me]);let fe=n.get(E[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,fe,0)}r.blitFramebuffer(0,0,he,ve,0,0,he,ve,Be,r.NEAREST),l===!0&&(Ae.length=0,X.length=0,Ae.push(r.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ae.push(Ee),X.push(Ee),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,X)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Fe)for(let me=0;me<E.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,Ye.__webglColorRenderbuffer[me]);let fe=n.get(E[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ye.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,fe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function we(I){return Math.min(i.maxSamples,I.samples)}function Ue(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Le(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Je(I,E){let he=I.colorSpace,ve=I.format,Be=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||he!==dr&&he!==Cr&&(Vt.getTransfer(he)===Zt?(ve!==wn||Be!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",he)),E}function Oe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=Q,this.setTexture3D=ee,this.setTextureCube=D,this.rebindTextures=Ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Ue}function P2(r,e){function t(n,i=Cr){let s,o=Vt.getTransfer(i);if(n===ti)return r.UNSIGNED_BYTE;if(n===Gc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===jf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zf)return r.BYTE;if(n===Jf)return r.SHORT;if(n===Eo)return r.UNSIGNED_SHORT;if(n===Vc)return r.INT;if(n===Er)return r.UNSIGNED_INT;if(n===Hn)return r.FLOAT;if(n===nr)return r.HALF_FLOAT;if(n===Qf)return r.ALPHA;if(n===$f)return r.RGB;if(n===wn)return r.RGBA;if(n===ho)return r.DEPTH_COMPONENT;if(n===Ro)return r.DEPTH_STENCIL;if(n===rs)return r.RED;if(n===el)return r.RED_INTEGER;if(n===ed)return r.RG;if(n===Wc)return r.RG_INTEGER;if(n===Xc)return r.RGBA_INTEGER;if(n===tl||n===nl||n===il||n===rl)if(o===Zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===rl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===il)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===rl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qc||n===Yc||n===Zc||n===Jc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Yc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Kc||n===Qc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===jc||n===Kc)return o===Zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===eh||n===th||n===nh||n===ih||n===rh||n===sh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ih)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ch)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fh)return o===Zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dh||n===ph||n===mh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dh)return o===Zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ph)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gh||n===xh||n===vh||n===yh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var _S=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,i0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:_S,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r0=class extends wi{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new i0,p={},_=t.getContextAttributes(),y=null,v=null,b=[],S=[],A=new Ge,C=null,w=new Wt;w.viewport=new Ft;let M=new Wt;M.viewport=new Ft;let R=[w,M],U=new Ec,W=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getTargetRaySpace()},this.getControllerGrip=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getGripSpace()},this.getHand=function(F){let H=b[F];return H===void 0&&(H=new xo,b[F]=H),H.getHandSpace()};function z(F){let H=S.indexOf(F.inputSource);if(H===-1)return;let ne=b[H];ne!==void 0&&(ne.update(F.inputSource,F.frame,c||o),ne.dispatchEvent({type:F.type,data:F.inputSource}))}function Q(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",ee);for(let F=0;F<b.length;F++){let H=S[F];H!==null&&(S[F]=null,b[F].disconnect(H))}W=null,P=null,x.reset();for(let F in p)delete p[F];e.setRenderTarget(y),d=null,f=null,u=null,i=null,v=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Se=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=_.stencil?Ro:ho,Se=_.stencil?Co:Er);let ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Wn(f.textureWidth,f.textureHeight,{format:wn,type:ti,depthTexture:new Fa(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Wn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),G.setContext(i),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(F){for(let H=0;H<F.removed.length;H++){let ne=F.removed[H],Se=S.indexOf(ne);Se>=0&&(S[Se]=null,b[Se].disconnect(ne))}for(let H=0;H<F.added.length;H++){let ne=F.added[H],Se=S.indexOf(ne);if(Se===-1){for(let ke=0;ke<b.length;ke++)if(ke>=S.length){S.push(ne),Se=ke;break}else if(S[ke]===null){S[ke]=ne,Se=ke;break}if(Se===-1)break}let ae=b[Se];ae&&ae.connect(ne)}}let D=new k,le=new k;function j(F,H,ne){D.setFromMatrixPosition(H.matrixWorld),le.setFromMatrixPosition(ne.matrixWorld);let Se=D.distanceTo(le),ae=H.projectionMatrix.elements,ke=ne.projectionMatrix.elements,Ie=ae[14]/(ae[10]-1),L=ae[14]/(ae[10]+1),ie=(ae[9]+1)/ae[5],Ae=(ae[9]-1)/ae[5],X=(ae[8]-1)/ae[0],ue=(ke[8]+1)/ke[0],we=Ie*X,Ue=Ie*ue,Le=Se/(-X+ue),Je=Le*-X;if(H.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Je),F.translateZ(Le),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),ae[10]===-1)F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Oe=Ie+Le,I=L+Le,E=we-Je,he=Ue+(Se-Je),ve=ie*L/I*Oe,Be=Ae*L/I*Oe;F.projectionMatrix.makePerspective(E,he,ve,Be,Oe,I),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function te(F,H){H===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(H.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let H=F.near,ne=F.far;x.texture!==null&&(x.depthNear>0&&(H=x.depthNear),x.depthFar>0&&(ne=x.depthFar)),U.near=M.near=w.near=H,U.far=M.far=w.far=ne,(W!==U.near||P!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,P=U.far),U.layers.mask=F.layers.mask|6,w.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;let Se=F.parent,ae=U.cameras;te(U,Se);for(let ke=0;ke<ae.length;ke++)te(ae[ke],Se);ae.length===2?j(U,w,M):U.projectionMatrix.copy(w.projectionMatrix),de(F,U,Se)};function de(F,H,ne){ne===null?F.matrix.copy(H.matrixWorld):(F.matrix.copy(ne.matrixWorld),F.matrix.invert(),F.matrix.multiply(H.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(H.projectionMatrix),F.projectionMatrixInverse.copy(H.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(U)},this.getCameraTexture=function(F){return p[F]};let $=null;function Me(F,H){if(h=H.getViewerPose(c||o),m=H,h!==null){let ne=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Se=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,Se=!0);for(let L=0;L<ne.length;L++){let ie=ne[L],Ae=null;if(d!==null)Ae=d.getViewport(ie);else{let ue=u.getViewSubImage(f,ie);Ae=ue.viewport,L===0&&(e.setRenderTargetTextures(v,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(v))}let X=R[L];X===void 0&&(X=new Wt,X.layers.enable(L),X.viewport=new Ft,R[L]=X),X.matrix.fromArray(ie.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ie.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),L===0&&(U.matrix.copy(X.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Se===!0&&U.cameras.push(X)}let ae=i.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let L=u.getDepthInformation(ne[0]);L&&L.isValid&&L.texture&&x.init(L,i.renderState)}if(ae&&ae.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ne.length;L++){let ie=ne[L].camera;if(ie){let Ae=p[ie];Ae||(Ae=new Na,p[ie]=Ae);let X=u.getCameraImage(ie);Ae.sourceTexture=X}}}}for(let ne=0;ne<b.length;ne++){let Se=S[ne],ae=b[ne];Se!==null&&ae!==void 0&&ae.update(Se,H,c||o)}$&&$(F,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let G=new A2;G.setAnimationLoop(Me),this.setAnimationLoop=function(F){$=F},this.dispose=function(){}}},Uo=new gi,MS=new mt;function SS(r,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,km(r)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),u(x,p)):p.isMeshPhongMaterial?(s(x,p),h(x,p)):p.isMeshStandardMaterial?(s(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,v)):p.isMeshMatcapMaterial?(s(x,p),m(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),g(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,_,y):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===zn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===zn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(x.envMap.value=y,Uo.copy(v),Uo.x*=-1,Uo.y*=-1,Uo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Uo.y*=-1,Uo.z*=-1),x.envMapRotation.value.setFromMatrix4(MS.makeRotationFromEuler(Uo)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,_,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=y*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wS(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(m(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",x));let b=y.program;n.updateUBOMapping(_,b);let S=e.render.frame;s[_.id]!==S&&(f(_),s[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=r.createBuffer(),b=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,b,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],v=_.uniforms,b=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,A=v.length;S<A;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,M=C.length;w<M;w++){let R=C[w];if(d(R,S,w,b)===!0){let U=R.__offset,W=Array.isArray(R.value)?R.value:[R.value],P=0;for(let z=0;z<W.length;z++){let Q=W[z],ee=g(Q);typeof Q=="number"||typeof Q=="boolean"?(R.__data[0]=Q,r.bufferSubData(r.UNIFORM_BUFFER,U+P,R.__data)):Q.isMatrix3?(R.__data[0]=Q.elements[0],R.__data[1]=Q.elements[1],R.__data[2]=Q.elements[2],R.__data[3]=0,R.__data[4]=Q.elements[3],R.__data[5]=Q.elements[4],R.__data[6]=Q.elements[5],R.__data[7]=0,R.__data[8]=Q.elements[6],R.__data[9]=Q.elements[7],R.__data[10]=Q.elements[8],R.__data[11]=0):(Q.toArray(R.__data,P),P+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,v,b){let S=_.value,A=y+"_"+v;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{let C=b[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,b=16;for(let A=0,C=y.length;A<C;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,R=w.length;M<R;M++){let U=w[M],W=Array.isArray(U.value)?U.value:[U.value];for(let P=0,z=W.length;P<z;P++){let Q=W[P],ee=g(Q),D=v%b,le=D%ee.boundary,j=D+le;v+=le,j!==0&&b-j<ee.storage&&(v+=b-j),U.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=ee.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function g(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var ci=class{constructor(e={}){let{canvas:t=Bm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=jt;let S=0,A=0,C=null,w=-1,M=null,R=new Ft,U=new Ft,W=null,P=new nt(0),z=0,Q=t.width,ee=t.height,D=1,le=null,j=null,te=new Ft(0,0,Q,ee),de=new Ft(0,0,Q,ee),$=!1,Me=new Zr,G=!1,F=!1,H=new mt,ne=new k,Se=new Ft,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function Ie(){return C===null?D:1}let L=n;function ie(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",ce,!1),L===null){let O="webgl2";if(L=ie(O,T),L===null)throw ie(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ae,X,ue,we,Ue,Le,Je,Oe,I,E,he,ve,Be,Ee,Ye,Fe,V,me,fe,N,_e,Re,J,Te;function B(){Ae=new Hb(L),Ae.init(),Re=new P2(L,Ae),X=new Nb(L,Ae,e,Re),ue=new vS(L,Ae),X.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),we=new qb(L),Ue=new sS,Le=new yS(L,Ae,ue,Ue,X,Re,we),Je=new kb(v),Oe=new Gb(v),I=new Qy(L),J=new Lb(L,I),E=new Wb(L,I,we,J),he=new Zb(L,E,I,we),fe=new Yb(L,X,Le),Fe=new Bb(Ue),ve=new rS(v,Je,Oe,Ae,X,J,Fe),Be=new SS(v,Ue),Ee=new aS,Ye=new dS(Ae),me=new Db(v,Je,Oe,ue,he,d,l),V=new gS(v,he,X),Te=new wS(L,we,X,ue),N=new Fb(L,Ae,we),_e=new Xb(L,Ae,we),we.programs=ve.programs,v.capabilities=X,v.extensions=Ae,v.properties=Ue,v.renderLists=Ee,v.shadowMap=V,v.state=ue,v.info=we}B();let K=new r0(v,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Ae.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ae.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(T){T!==void 0&&(D=T,this.setSize(Q,ee,!1))},this.getSize=function(T){return T.set(Q,ee)},this.setSize=function(T,O,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=T,ee=O,t.width=Math.floor(T*D),t.height=Math.floor(O*D),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Q*D,ee*D).floor()},this.setDrawingBufferSize=function(T,O,Z){Q=T,ee=O,D=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,O,Z,re){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,O,Z,re),ue.viewport(R.copy(te).multiplyScalar(D).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,O,Z,re){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,O,Z,re),ue.scissor(U.copy(de).multiplyScalar(D).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){ue.setScissorTest($=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){j=T},this.getClearColor=function(T){return T.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let re=0;if(T){let q=!1;if(C!==null){let De=C.texture.format;q=De===Xc||De===Wc||De===el}if(q){let De=C.texture.type,Xe=De===ti||De===Er||De===Eo||De===Co||De===Gc||De===Hc,qe=me.getClearColor(),Ve=me.getClearAlpha(),Ke=qe.r,st=qe.g,He=qe.b;Xe?(m[0]=Ke,m[1]=st,m[2]=He,m[3]=Ve,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=Ke,g[1]=st,g[2]=He,g[3]=Ve,L.clearBufferiv(L.COLOR,0,g))}else re|=L.COLOR_BUFFER_BIT}O&&(re|=L.DEPTH_BUFFER_BIT),Z&&(re|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),me.dispose(),Ee.dispose(),Ye.dispose(),Ue.dispose(),Je.dispose(),Oe.dispose(),he.dispose(),J.dispose(),Te.dispose(),ve.dispose(),K.dispose(),K.removeEventListener("sessionstart",xe),K.removeEventListener("sessionend",ze),Ne.stop()};function ye(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Y(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=we.autoReset,O=V.enabled,Z=V.autoUpdate,re=V.needsUpdate,q=V.type;B(),we.autoReset=T,V.enabled=O,V.autoUpdate=Z,V.needsUpdate=re,V.type=q}function ce(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let O=T.target;O.removeEventListener("dispose",se),Pe(O)}function Pe(T){be(T),Ue.remove(T)}function be(T){let O=Ue.get(T).programs;O!==void 0&&(O.forEach(function(Z){ve.releaseProgram(Z)}),T.isShaderMaterial&&ve.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,re,q,De){O===null&&(O=ae);let Xe=q.isMesh&&q.matrixWorld.determinant()<0,qe=Mt(T,O,Z,re,q);ue.setMaterial(re,Xe);let Ve=Z.index,Ke=1;if(re.wireframe===!0){if(Ve=E.getWireframeAttribute(Z),Ve===void 0)return;Ke=2}let st=Z.drawRange,He=Z.attributes.position,je=st.start*Ke,ct=(st.start+st.count)*Ke;De!==null&&(je=Math.max(je,De.start*Ke),ct=Math.min(ct,(De.start+De.count)*Ke)),Ve!==null?(je=Math.max(je,0),ct=Math.min(ct,Ve.count)):He!=null&&(je=Math.max(je,0),ct=Math.min(ct,He.count));let wt=ct-je;if(wt<0||wt===1/0)return;J.setup(q,re,qe,Z,Ve);let ut,Tt=N;if(Ve!==null&&(ut=I.get(Ve),Tt=_e,Tt.setIndex(ut)),q.isMesh)re.wireframe===!0?(ue.setLineWidth(re.wireframeLinewidth*Ie()),Tt.setMode(L.LINES)):Tt.setMode(L.TRIANGLES);else if(q.isLine){let it=re.linewidth;it===void 0&&(it=1),ue.setLineWidth(it*Ie()),q.isLineSegments?Tt.setMode(L.LINES):q.isLineLoop?Tt.setMode(L.LINE_LOOP):Tt.setMode(L.LINE_STRIP)}else q.isPoints?Tt.setMode(L.POINTS):q.isSprite&&Tt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))Tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let it=q._multiDrawStarts,yt=q._multiDrawCounts,pt=q._multiDrawCount,Ot=Ve?I.get(Ve).bytesPerElement:1,hn=Ue.get(re).currentProgram.getUniforms();for(let $t=0;$t<pt;$t++)hn.setValue(L,"_gl_DrawID",$t),Tt.render(it[$t]/Ot,yt[$t])}else if(q.isInstancedMesh)Tt.renderInstances(je,wt,q.count);else if(Z.isInstancedBufferGeometry){let it=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,yt=Math.min(Z.instanceCount,it);Tt.renderInstances(je,wt,yt)}else Tt.render(je,wt)};function pe(T,O,Z){T.transparent===!0&&T.side===qt&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,at(T,O,Z),T.side=ur,T.needsUpdate=!0,at(T,O,Z),T.side=qt):at(T,O,Z)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),p=Ye.get(Z),p.init(O),y.push(p),Z.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),T!==Z&&T.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let re=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let De=q.material;if(De)if(Array.isArray(De))for(let Xe=0;Xe<De.length;Xe++){let qe=De[Xe];pe(qe,Z,q),re.add(qe)}else pe(De,Z,q),re.add(De)}),p=y.pop(),re},this.compileAsync=function(T,O,Z=null){let re=this.compile(T,O,Z);return new Promise(q=>{function De(){if(re.forEach(function(Xe){Ue.get(Xe).currentProgram.isReady()&&re.delete(Xe)}),re.size===0){q(T);return}setTimeout(De,10)}Ae.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let oe=null;function ge(T){oe&&oe(T)}function xe(){Ne.stop()}function ze(){Ne.start()}let Ne=new A2;Ne.setAnimationLoop(ge),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(T){oe=T,K.setAnimationLoop(T),T===null?Ne.stop():Ne.start()},K.addEventListener("sessionstart",xe),K.addEventListener("sessionend",ze),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,O,C),p=Ye.get(T,y.length),p.init(O),y.push(p),H.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Me.setFromProjectionMatrix(H,mi,O.reversedDepth),F=this.localClippingEnabled,G=Fe.init(this.clippingPlanes,F),x=Ee.get(T,_.length),x.init(),_.push(x),K.enabled===!0&&K.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&We(De,O,-1/0,v.sortObjects)}We(T,O,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(le,j),ke=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ke&&me.addToRenderList(x,T),this.info.render.frame++,G===!0&&Fe.beginShadows();let Z=p.state.shadowsArray;V.render(Z,T,O),G===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=x.opaque,q=x.transmissive;if(p.setupLights(),O.isArrayCamera){let De=O.cameras;if(q.length>0)for(let Xe=0,qe=De.length;Xe<qe;Xe++){let Ve=De[Xe];$e(re,q,T,Ve)}ke&&me.render(T);for(let Xe=0,qe=De.length;Xe<qe;Xe++){let Ve=De[Xe];Ze(x,T,Ve,Ve.viewport)}}else q.length>0&&$e(re,q,T,O),ke&&me.render(T),Ze(x,T,O);C!==null&&A===0&&(Le.updateMultisampleRenderTarget(C),Le.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(v,T,O),J.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],G===!0&&Fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function We(T,O,Z,re){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Me.intersectsSprite(T)){re&&Se.setFromMatrixPosition(T.matrixWorld).applyMatrix4(H);let Xe=he.update(T),qe=T.material;qe.visible&&x.push(T,Xe,qe,Z,Se.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Me.intersectsObject(T))){let Xe=he.update(T),qe=T.material;if(re&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Se.copy(T.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Se.copy(Xe.boundingSphere.center)),Se.applyMatrix4(T.matrixWorld).applyMatrix4(H)),Array.isArray(qe)){let Ve=Xe.groups;for(let Ke=0,st=Ve.length;Ke<st;Ke++){let He=Ve[Ke],je=qe[He.materialIndex];je&&je.visible&&x.push(T,Xe,je,Z,Se.z,He)}}else qe.visible&&x.push(T,Xe,qe,Z,Se.z,null)}}let De=T.children;for(let Xe=0,qe=De.length;Xe<qe;Xe++)We(De[Xe],O,Z,re)}function Ze(T,O,Z,re){let q=T.opaque,De=T.transmissive,Xe=T.transparent;p.setupLightsView(Z),G===!0&&Fe.setGlobalState(v.clippingPlanes,Z),re&&ue.viewport(R.copy(re)),q.length>0&&et(q,O,Z),De.length>0&&et(De,O,Z),Xe.length>0&&et(Xe,O,Z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function $e(T,O,Z,re){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Wn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?nr:ti,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));let De=p.state.transmissionRenderTarget[re.id],Xe=re.viewport||R;De.setSize(Xe.z*v.transmissionResolutionScale,Xe.w*v.transmissionResolutionScale);let qe=v.getRenderTarget(),Ve=v.getActiveCubeFace(),Ke=v.getActiveMipmapLevel();v.setRenderTarget(De),v.getClearColor(P),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),ke&&me.render(Z);let st=v.toneMapping;v.toneMapping=Tr;let He=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),G===!0&&Fe.setGlobalState(v.clippingPlanes,re),et(T,Z,re),Le.updateMultisampleRenderTarget(De),Le.updateRenderTargetMipmap(De),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ct=0,wt=O.length;ct<wt;ct++){let ut=O[ct],Tt=ut.object,it=ut.geometry,yt=ut.material,pt=ut.group;if(yt.side===qt&&Tt.layers.test(re.layers)){let Ot=yt.side;yt.side=zn,yt.needsUpdate=!0,tt(Tt,Z,re,it,yt,pt),yt.side=Ot,yt.needsUpdate=!0,je=!0}}je===!0&&(Le.updateMultisampleRenderTarget(De),Le.updateRenderTargetMipmap(De))}v.setRenderTarget(qe,Ve,Ke),v.setClearColor(P,z),He!==void 0&&(re.viewport=He),v.toneMapping=st}function et(T,O,Z){let re=O.isScene===!0?O.overrideMaterial:null;for(let q=0,De=T.length;q<De;q++){let Xe=T[q],qe=Xe.object,Ve=Xe.geometry,Ke=Xe.group,st=Xe.material;st.allowOverride===!0&&re!==null&&(st=re),qe.layers.test(Z.layers)&&tt(qe,O,Z,Ve,st,Ke)}}function tt(T,O,Z,re,q,De){T.onBeforeRender(v,O,Z,re,q,De),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(v,O,Z,re,T,De),q.transparent===!0&&q.side===qt&&q.forceSinglePass===!1?(q.side=zn,q.needsUpdate=!0,v.renderBufferDirect(Z,O,re,q,T,De),q.side=ur,q.needsUpdate=!0,v.renderBufferDirect(Z,O,re,q,T,De),q.side=qt):v.renderBufferDirect(Z,O,re,q,T,De),T.onAfterRender(v,O,Z,re,q,De)}function at(T,O,Z){O.isScene!==!0&&(O=ae);let re=Ue.get(T),q=p.state.lights,De=p.state.shadowsArray,Xe=q.state.version,qe=ve.getParameters(T,q.state,De,O,Z),Ve=ve.getProgramCacheKey(qe),Ke=re.programs;re.environment=T.isMeshStandardMaterial?O.environment:null,re.fog=O.fog,re.envMap=(T.isMeshStandardMaterial?Oe:Je).get(T.envMap||re.environment),re.envMapRotation=re.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",se),Ke=new Map,re.programs=Ke);let st=Ke.get(Ve);if(st!==void 0){if(re.currentProgram===st&&re.lightsStateVersion===Xe)return _t(T,qe),st}else qe.uniforms=ve.getUniforms(T),T.onBeforeCompile(qe,v),st=ve.acquireProgram(qe,Ve),Ke.set(Ve,st),re.uniforms=qe.uniforms;let He=re.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=Fe.uniform),_t(T,qe),re.needsLights=Ut(T),re.lightsStateVersion=Xe,re.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.lightProbe.value=q.state.probe,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.directionalShadowMap.value=q.state.directionalShadowMap,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotShadowMap.value=q.state.spotShadowMap,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMap.value=q.state.pointShadowMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=st,re.uniformsList=null,st}function lt(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=al.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function _t(T,O){let Z=Ue.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Mt(T,O,Z,re,q){O.isScene!==!0&&(O=ae),Le.resetTextureUnits();let De=O.fog,Xe=re.isMeshStandardMaterial?O.environment:null,qe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:dr,Ve=(re.isMeshStandardMaterial?Oe:Je).get(re.envMap||Xe),Ke=re.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,st=!!Z.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),He=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,ct=!!Z.morphAttributes.color,wt=Tr;re.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(wt=v.toneMapping);let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tt=ut!==void 0?ut.length:0,it=Ue.get(re),yt=p.state.lights;if(G===!0&&(F===!0||T!==M)){let Fn=T===M&&re.id===w;Fe.setState(re,T,Fn)}let pt=!1;re.version===it.__version?(it.needsLights&&it.lightsStateVersion!==yt.state.version||it.outputColorSpace!==qe||q.isBatchedMesh&&it.batching===!1||!q.isBatchedMesh&&it.batching===!0||q.isBatchedMesh&&it.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&it.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&it.instancing===!1||!q.isInstancedMesh&&it.instancing===!0||q.isSkinnedMesh&&it.skinning===!1||!q.isSkinnedMesh&&it.skinning===!0||q.isInstancedMesh&&it.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&it.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&it.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&it.instancingMorph===!1&&q.morphTexture!==null||it.envMap!==Ve||re.fog===!0&&it.fog!==De||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Fe.numPlanes||it.numIntersection!==Fe.numIntersection)||it.vertexAlphas!==Ke||it.vertexTangents!==st||it.morphTargets!==He||it.morphNormals!==je||it.morphColors!==ct||it.toneMapping!==wt||it.morphTargetsCount!==Tt)&&(pt=!0):(pt=!0,it.__version=re.version);let Ot=it.currentProgram;pt===!0&&(Ot=at(re,O,q));let hn=!1,$t=!1,_n=!1,Rt=Ot.getUniforms(),pn=it.uniforms;if(ue.useProgram(Ot.program)&&(hn=!0,$t=!0,_n=!0),re.id!==w&&(w=re.id,$t=!0),hn||M!==T){ue.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Rt.setValue(L,"projectionMatrix",T.projectionMatrix),Rt.setValue(L,"viewMatrix",T.matrixWorldInverse);let En=Rt.map.cameraPosition;En!==void 0&&En.setValue(L,ne.setFromMatrixPosition(T.matrixWorld)),X.logarithmicDepthBuffer&&Rt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Rt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,$t=!0,_n=!0)}if(q.isSkinnedMesh){Rt.setOptional(L,q,"bindMatrix"),Rt.setOptional(L,q,"bindMatrixInverse");let Fn=q.skeleton;Fn&&(Fn.boneTexture===null&&Fn.computeBoneTexture(),Rt.setValue(L,"boneTexture",Fn.boneTexture,Le))}q.isBatchedMesh&&(Rt.setOptional(L,q,"batchingTexture"),Rt.setValue(L,"batchingTexture",q._matricesTexture,Le),Rt.setOptional(L,q,"batchingIdTexture"),Rt.setValue(L,"batchingIdTexture",q._indirectTexture,Le),Rt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&Rt.setValue(L,"batchingColorTexture",q._colorsTexture,Le));let bn=Z.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&fe.update(q,Z,Ot),($t||it.receiveShadow!==q.receiveShadow)&&(it.receiveShadow=q.receiveShadow,Rt.setValue(L,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(pn.envMap.value=Ve,pn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&O.environment!==null&&(pn.envMapIntensity.value=O.environmentIntensity),$t&&(Rt.setValue(L,"toneMappingExposure",v.toneMappingExposure),it.needsLights&&St(pn,_n),De&&re.fog===!0&&Be.refreshFogUniforms(pn,De),Be.refreshMaterialUniforms(pn,re,D,ee,p.state.transmissionRenderTarget[T.id]),al.upload(L,lt(it),pn,Le)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(al.upload(L,lt(it),pn,Le),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Rt.setValue(L,"center",q.center),Rt.setValue(L,"modelViewMatrix",q.modelViewMatrix),Rt.setValue(L,"normalMatrix",q.normalMatrix),Rt.setValue(L,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let Fn=re.uniformsGroups;for(let En=0,fs=Fn.length;En<fs;En++){let Js=Fn[En];Te.update(Js,Ot),Te.bind(Js,Ot)}}return Ot}function St(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ut(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,O,Z){let re=Ue.get(T);re.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=O,Ue.get(T.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:Z,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Z=Ue.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0};let Qe=L.createFramebuffer();this.setRenderTarget=function(T,O=0,Z=0){C=T,S=O,A=Z;let re=!0,q=null,De=!1,Xe=!1;if(T){let Ve=Ue.get(T);if(Ve.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(L.FRAMEBUFFER,null),re=!1;else if(Ve.__webglFramebuffer===void 0)Le.setupRenderTarget(T);else if(Ve.__hasExternalTextures)Le.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let He=T.depthTexture;if(Ve.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(T)}}let Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Xe=!0);let st=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(st[O])?q=st[O][Z]:q=st[O],De=!0):T.samples>0&&Le.useMultisampledRTT(T)===!1?q=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(st)?q=st[Z]:q=st,R.copy(T.viewport),U.copy(T.scissor),W=T.scissorTest}else R.copy(te).multiplyScalar(D).floor(),U.copy(de).multiplyScalar(D).floor(),W=$;if(Z!==0&&(q=Qe),ue.bindFramebuffer(L.FRAMEBUFFER,q)&&re&&ue.drawBuffers(T,q),ue.viewport(R),ue.scissor(U),ue.setScissorTest(W),De){let Ve=Ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ve.__webglTexture,Z)}else if(Xe){let Ve=O;for(let Ke=0;Ke<T.textures.length;Ke++){let st=Ue.get(T.textures[Ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ke,st.__webglTexture,Z,Ve)}}else if(T!==null&&Z!==0){let Ve=Ue.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(T,O,Z,re,q,De,Xe,qe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe]),Ve){ue.bindFramebuffer(L.FRAMEBUFFER,Ve);try{let Ke=T.textures[qe],st=Ke.format,He=Ke.type;if(!X.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!X.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-re&&Z>=0&&Z<=T.height-q&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qe),L.readPixels(O,Z,re,q,Re.convert(st),Re.convert(He),De))}finally{let Ke=C!==null?Ue.get(C).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,re,q,De,Xe,qe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ve=Ve[Xe]),Ve)if(O>=0&&O<=T.width-re&&Z>=0&&Z<=T.height-q){ue.bindFramebuffer(L.FRAMEBUFFER,Ve);let Ke=T.textures[qe],st=Ke.format,He=Ke.type;if(!X.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,De.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+qe),L.readPixels(O,Z,re,q,Re.convert(st),Re.convert(He),0);let ct=C!==null?Ue.get(C).__webglFramebuffer:null;ue.bindFramebuffer(L.FRAMEBUFFER,ct);let wt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Yg(L,wt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,De),L.deleteBuffer(je),L.deleteSync(wt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){let re=Math.pow(2,-Z),q=Math.floor(T.image.width*re),De=Math.floor(T.image.height*re),Xe=O!==null?O.x:0,qe=O!==null?O.y:0;Le.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,Xe,qe,q,De),ue.unbindTexture()};let ft=L.createFramebuffer(),Ce=L.createFramebuffer();this.copyTextureToTexture=function(T,O,Z=null,re=null,q=0,De=null){De===null&&(q!==0?(Ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=q,q=0):De=0);let Xe,qe,Ve,Ke,st,He,je,ct,wt,ut=T.isCompressedTexture?T.mipmaps[De]:T.image;if(Z!==null)Xe=Z.max.x-Z.min.x,qe=Z.max.y-Z.min.y,Ve=Z.isBox3?Z.max.z-Z.min.z:1,Ke=Z.min.x,st=Z.min.y,He=Z.isBox3?Z.min.z:0;else{let bn=Math.pow(2,-q);Xe=Math.floor(ut.width*bn),qe=Math.floor(ut.height*bn),T.isDataArrayTexture?Ve=ut.depth:T.isData3DTexture?Ve=Math.floor(ut.depth*bn):Ve=1,Ke=0,st=0,He=0}re!==null?(je=re.x,ct=re.y,wt=re.z):(je=0,ct=0,wt=0);let Tt=Re.convert(O.format),it=Re.convert(O.type),yt;O.isData3DTexture?(Le.setTexture3D(O,0),yt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Le.setTexture2DArray(O,0),yt=L.TEXTURE_2D_ARRAY):(Le.setTexture2D(O,0),yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let pt=L.getParameter(L.UNPACK_ROW_LENGTH),Ot=L.getParameter(L.UNPACK_IMAGE_HEIGHT),hn=L.getParameter(L.UNPACK_SKIP_PIXELS),$t=L.getParameter(L.UNPACK_SKIP_ROWS),_n=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He);let Rt=T.isDataArrayTexture||T.isData3DTexture,pn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let bn=Ue.get(T),Fn=Ue.get(O),En=Ue.get(bn.__renderTarget),fs=Ue.get(Fn.__renderTarget);ue.bindFramebuffer(L.READ_FRAMEBUFFER,En.__webglFramebuffer),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let Js=0;Js<Ve;Js++)Rt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,q,He+Js),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,De,wt+Js)),L.blitFramebuffer(Ke,st,Xe,qe,je,ct,Xe,qe,L.DEPTH_BUFFER_BIT,L.NEAREST);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Ue.has(T)){let bn=Ue.get(T),Fn=Ue.get(O);ue.bindFramebuffer(L.READ_FRAMEBUFFER,ft),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ce);for(let En=0;En<Ve;En++)Rt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bn.__webglTexture,q,He+En):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bn.__webglTexture,q),pn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fn.__webglTexture,De,wt+En):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fn.__webglTexture,De),q!==0?L.blitFramebuffer(Ke,st,Xe,qe,je,ct,Xe,qe,L.COLOR_BUFFER_BIT,L.NEAREST):pn?L.copyTexSubImage3D(yt,De,je,ct,wt+En,Ke,st,Xe,qe):L.copyTexSubImage2D(yt,De,je,ct,Ke,st,Xe,qe);ue.bindFramebuffer(L.READ_FRAMEBUFFER,null),ue.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else pn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(yt,De,je,ct,wt,Xe,qe,Ve,Tt,it,ut.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,De,je,ct,wt,Xe,qe,Ve,Tt,ut.data):L.texSubImage3D(yt,De,je,ct,wt,Xe,qe,Ve,Tt,it,ut):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,De,je,ct,Xe,qe,Tt,it,ut.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,De,je,ct,ut.width,ut.height,Tt,ut.data):L.texSubImage2D(L.TEXTURE_2D,De,je,ct,Xe,qe,Tt,it,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot),L.pixelStorei(L.UNPACK_SKIP_PIXELS,hn),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_n),De===0&&O.generateMipmaps&&L.generateMipmap(yt),ue.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Le.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Le.setTextureCube(T,0):T.isData3DTexture?Le.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Le.setTexture2DArray(T,0):Le.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,ue.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}};var{PI:TS,cos:hd,sin:os,min:ud,max:Sh}=Math;function AS(r,e,t,n,i=0){r.save(),r.translate(e,t),r.rotate(i),r.beginPath(),r.moveTo(n,0);for(let s=0;s<4;s++)r.quadraticCurveTo(n*.11,n*.11,0,n),r.rotate(TS*.5);r.fill(),r.restore()}function fd(r,e,t,n,i,s=.055){let o=["M4 28V10Q4 1 13 1Q22 1 22 10V28Q22 37 13 37Q4 37 4 28M4 29L22 9","M5 2H14V36M4 36H24","M4 10Q4 1 13 1Q23 1 22 10C22 17 4 28 4 36H23","M4 2H22L10 17Q23 15 23 27Q23 37 13 37Q3 37 3 29","M17 37V2H15L2 26H25","M23 2H6L5 18Q7 15 14 15Q23 15 23 26Q23 37 13 37Q3 37 3 29","M22 8Q21 1 13 1Q4 1 4 11V28Q4 37 13 37Q23 37 23 26Q23 16 14 16Q6 16 4 23","M3 3V2H23L9 37","M13 18C2 13 2 1 13 1C24 1 24 13 13 18C0 23 1 37 13 37C25 37 26 23 13 18","M4 30Q5 37 13 37Q22 37 22 27V10Q22 1 13 1Q3 1 3 11Q3 21 12 21Q20 21 22 14"];r.save(),r.translate(t,n),r.scale(i/40,i/38),r.lineWidth=s*38,r.lineCap="square",r.lineJoin="miter";for(let a of e)a!==" "&&r.stroke(new Path2D(o[+a])),r.translate(31,0);r.restore()}function U2(r,{w:e,h:t,t:n,mode:i,neg:s,px:o=0,py:a=0,hover:l=-1}){let c=e<t,h=ud(1.8,devicePixelRatio,2100/e,2e3/t),u=Math.round(e*h),f=Math.round(t*h);(r.width!==u||r.height!==f)&&(r.width=u,r.height=f);let d=r.getContext("2d");if(d.setTransform(h,0,0,h,0,0),d.clearRect(0,0,e,t),i===3||i===4)return;let m=i===0,g=i===1,x=g?s?"#ededed":"#1d1d1d":s?"#ff715f":"#981309",p=s?"#eeeef0":"#121318",_=ud(e/1370,t/807),y=c?e*.068:e*.097,v=e-y;function b(U,W,P,z,Q=.7,ee=1,D=x){d.beginPath(),d.strokeStyle=D,d.lineWidth=Q,d.globalAlpha=ee,d.moveTo(U,W),d.lineTo(P,z),d.stroke(),d.globalAlpha=1}function S(U,W,P,z="left",Q=10){d.font="600 "+Sh(c?8:9,ud(16,_*Q))+"px Consolas,monospace",d.textAlign=z,d.letterSpacing=".65px",d.fillText(U,W,P)}function A(U,W,P=5){b(U-P,W,U+P,W,1),b(U,W-P,U,W+P,1)}let C=(.51+.135*os(n*.261)+o*.061)*e,w=t*(.34-.052*os(n*.441)+a*.072);if(d.fillStyle=d.strokeStyle=x,m){let U=!c&&t<=520,W=c?.221:U?.19:.175,P=e*.071,z=t*(.879+.044*a),Q=e*.934,ee=.135*t,D=F=>z+(ee-z)*(F-P)/(Q-P),le=C-(c?36:123),j=C+(c?18:58);b(P,z,le,D(le),.7,.62),b(j,D(j),Q,ee,.7,.62);let te=c?e*.152:ud(.079*e,t*(U?.112:.13)),de=t*W,$=(c?.75:U?.714:.689)*t;d.fillStyle=d.strokeStyle=x;let Me="10",G="01";if(c)fd(d,"10",y,de-.056*t,te),fd(d,"01",v-te*1.409,de-.056*t,te),S("TAN ONE",y,de-.066*t),S("FOLIO",v,de-.066*t,"right");else{fd(d,Me,y,de,te),fd(d,G,v-te*1.409,$,te);let F=te*.169;A(y+F*.56,de-F*.99,F*.4),A(y+F*1.77,de-F*.99,F*.4),S("TAN ONE",y+2,de+te+(U?12:17)),S("FOLIO",v,$-12,"right"),d.fillRect(v-te*.59,$+te+12,te*.59,3)}for(let F=0;F<3;F++){let H=e*[.407,.582,.647][F]+(o*14+8)*os(n*.632+F),ne=t*[c?.206:.274,.749,.24][F]+os(n*.712+F)*11;AS(d,H,ne,Sh(6,_*[12,22,8][F])*(1+os(n*1.62+F)*.23),.35*os(F+n*.35))}}else g?c||(S("01   /   03",e*.05,t*.9),S("↘",e*.95,t*.9,"right"),b(e*.05,t*.918,e*.118,t*.918,.72,.65),b(e*.882,t*.918,e*.95,t*.918,.72,.65)):c||b(.12*e,t*.815,.868*e,t*.116,.65,.45);let M=[[(c?.136:.272)*e,.72*t],[.766*e,.255*t],[.486*e,.144*t]],R=i===2?10:g?8:21;M.forEach(([U,W],P)=>{g&&(U=[.08,.923,.62][P]*e,W=t*[.775,.241,.848][P]);for(let z=0;z<R;z++){let Q=z*1.737+P*17.1,ee=((z+.24)/R)**.7*(.89+.113*hd(Q+n*.59))*Sh(37,90*_),D=n*(.227+.006*z)+Q,le=U+ee*(os(D)+.624*hd(D*1.983))+o*ee*.661,j=W+ee*(hd(D)-.61*os(D*.623))+a*ee*.481,te=le-e*(.5+o*.454),de=j-t*(.5+a*.454),$=Math.sqrt(te*te+de*de)+.001,Me=Sh(0,109-$);le+=.65*Me*te/$,j+=.65*Me*de/$;let G=Sh(1.75,_*(9.2+7.5*os(2*Q+n*.65)))*(z%7===0?1.76:.82);d.strokeStyle=p,d.lineWidth=Math.min(1.39,.63+G*.037),d.globalAlpha=(.425+.294*hd(D*2))*(i===2?.51:1),d.strokeRect(le-G*.5,j-G*.5,G,G),z%7===0&&z>0&&b(le,j,U,W,.55,.32,p),z%11===0&&(d.fillStyle=x,d.globalAlpha=.84,d.fillRect(le,j,3,3))}}),d.globalAlpha=1}var{sin:Jn,cos:Rr,min:dd,max:ES,PI:D2}=Math,wh,u0,No,Di,Bs,rr,Th,k2,Ui,L2=-3,o0,a0,F2=!1,N2,cl=0,Fo=0;function CS(){let r=window.handset42,e=r?228:396,t=r?32:52,n=[],i=[],s=[],o=new k,a=new k,l=new k,c=new k,h=new k;function u(g,x){let p=.617+.233*Rr(3*g+.32);return x.set(p*Rr(2*g),p*Jn(2*g),.303*Jn(3*g)+.049*Jn(4*g))}for(let g=0;g<=e;g++){let x=2*D2*g/e,p=1.26*Jn(3*x+.15)+.52*Rr(2*x);u(x,o),u(x+1e-4,a).sub(u(x-1e-4,l)).normalize(),c.set(-a.y,a.x,0).normalize(),h.crossVectors(a,c).normalize();let _=.205+.036*Jn(3*x+.8)+.017*Jn(8*x),y=.057+.029*Rr(x*3);for(let v=0;v<=t;v++){let b=2*D2*v/t,S=Rr(b),A=Jn(b),C=_*S,w=y*A*(1+.16*Rr(6*S+.9*Jn(x*3)))+_*(.19*S*S+.065*Jn(4*S+x*4)),M=C*Rr(p)-w*Jn(p),R=w*Rr(p)+C*Jn(p);if(n.push(o.x+M*c.x+R*h.x,o.y+M*c.y+R*h.y,o.z+M*c.z+R*h.z),i.push(g/e,v/t),g<e&&v<t){let U=g*(t+1)+v;s.push(U,U+1,U+t+1,U+t+1,U+1,U+t+2)}}}let f=new dt;f.setAttribute("position",new rt(n,3)),f.setAttribute("uv",new rt(i,2)),f.setIndex(s),f.computeVertexNormals();let d=f.attributes.normal;function m(g,x){c.fromBufferAttribute(d,g).add(h.fromBufferAttribute(d,x)).normalize(),d.setXYZ(g,c.x,c.y,c.z),d.setXYZ(x,c.x,c.y,c.z)}for(let g=0;g<=e;g++)m(g*(t+1),g*(t+1)+t);for(let g=0;g<=t;g++)m(g,(t+1)*e+g);return f}function l0(){return new Ct({side:qt,depthWrite:!1,transparent:!0,uniforms:{skin:{value:0},sampleMode:{value:0},shift:{value:0},time:{value:0}},vertexShader:`
 varying vec3 eye,coord;varying vec2 U;
 void main(){U=uv;coord=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);eye=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`
 varying vec3 eye,coord;varying vec2 U;
 ${Zd}
 uniform float sampleMode,time,shift,skin;
 float band(float d,float w,float f){return 1.-smoothstep(w,w+f,abs(d));}
 void main(){
 vec3 n=normalize(coord);if(n.z<0.)n=-n;
 vec3 ray=reflect(normalize(-vec3(eye.xy*.54,eye.z)),n);
 float b=ray.y+.196*ray.x+.123*ray.z+.11*sin(time*.49);
 float l=ray.x-.42*ray.y-.18*ray.z;
 float v=.077+.23*smoothstep(-.97,.1,b)+.69*smoothstep(.22,.92,b);
 v+=.47*band(b+.435,.13,.28)+.15*band(b+.69,.02,.11);
 v*=1.-.884*band(b+.078,.116,.093);
 v+=1.14*band(l+.44,.114,.14)+.39*band(l-.761,.103,.092);
 v*=1.-.88*band(l-.145,.125,.1);
 v+=.94*band(b-.25,.012,.056)+.86*band(l-.52,.005,.052);
 v+=.48*band(l+.133,.003,.016)+.72*band(b+.24,.002,.026);
 float edge=pow(1.-abs(n.z),3.);
 v=v*(1.-.4*edge)+edge*.65;
 v*=.73+.27*smoothstep(-.32,.44,4.-eye.z);
 v=clamp(v+.012*sin(U.y*1552.),.015,1.);
 vec3 outC=vec3(v*.988,v*.991,v)+.018;
 if(sampleMode>.5){
    float darken=band(U.y-.422,.044,.006);
    float seam=max(band(U.y-.494,.007,.002),band(U.y-.382,.003,.002));
    float reflection=band(b+.171,.096,.064)*smoothstep(-.7,.3,ray.x);
    outC=mix(outC,vec3(.31+v*.59,.013+.124*v*v,.006+.082*v*v),clamp(darken+seam+reflection,0.,1.));
    outC+=.2*band(b-.185,.009,.036);
 }
 float z=clamp(.58+(4.-eye.z)*.388+shift,.045,.999);
 if(sampleMode>.5){gl_FragColor=vec4(outC,1.);return;}
 // Store light, eye-space proximity, and grazing angle separately.
 // Alpha now controls actual material transmission. Back and front faces accumulate.
 float edgeWeight=facingWeight(n,vec3(0.,0.,1.),.87);
 float shine=pow(edgeWeight,3.65);
 float alpha=mix(.146,.968,edgeWeight)+.19*smoothstep(.63,.995,z);
 float luma=mix(v*.887+.036,1.,shine);
 if(skin>.5){
    alpha=.019+.734*pow(edgeWeight,1.95);
    luma=.866+.129*edgeWeight;
 }
 gl_FragColor=vec4(luma,z,edgeWeight,min(.985,alpha));
 }`})}function RS(){if(!(F2||wh))try{let r=document.createElement("canvas"),e=r.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1});if(!e)throw Error("no webgl");wh=new ci({canvas:r,context:e,alpha:!0,antialias:!1,premultipliedAlpha:!1}),document.getElementById("env22").append(r),u0=new gn,No=new $i(-1,1,1,-1,.1,16),No.position.z=4,Di=new bt(CS(),l0()),Bs=new bt(Di.geometry,l0()),rr=new bt(Di.geometry,l0()),rr.material.uniforms.skin.value=1,Bs.renderOrder=-2,Di.renderOrder=-1,rr.renderOrder=0,u0.add(Di,Bs,rr);let t=new qi($o(),32,32,32);t.format=rs,t.type=ti,t.wrapS=t.wrapT=t.wrapR=fr,t.minFilter=t.magFilter=Xt,t.unpackAlignment=1,t.needsUpdate=!0,Th=new Wn(2,2,{minFilter:li,generateMipmaps:!0}),Th.texture.generateMipmaps=!0,Ui={...K0(hi),impulse:{value:new Ft},beam:{value:new Ft},energy:{value:0},cloud23:{value:t},clock23:{value:0},tex:{value:Th.texture},size:{value:new Ge},point:{value:new Ge},contrast:{value:0},inverse:{value:0},fog:{value:0}},k2=new bt(new Jt(2,2),new Ct({depthTest:!1,depthWrite:!1,uniforms:Ui,vertexShader:"varying vec2 U;void main(){U=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex;uniform float contrast,inverse,fog;uniform vec2 size,point;varying vec2 U;
   ${ea}
   ${Jh}
   ${Qo}
   float dice(vec2 f){return fract(52.982*fract(.06711056*f.x+.00583715*f.y));}
   void main(){
     vec2 p=U,dp=(U-point)*size/size.y;float dist=dot(dp,dp);
     float grain=dice(gl_FragCoord.xy)-.5;
     float lift=.16*exp(-dist*21.)*energy;
     vec4 hit=textureLod(tex,p,2.23);
     float depth=clamp(hit.g/max(hit.a,.17),0.,1.);
     float body=hit.a;
     float weight=hit.b;
     float spread=1.-smoothstep(.44,.997,depth+.066*lift);
     float blur=mix(.5,5.81,pow(spread,.66))+.45*spread-.514*lift-.12*weight;
     blur+=log2(max(.57,size.y/865.));
     vec2 dx=vec2(.421,.287)*exp2(blur)/size,dy=vec2(-.287,.421)*exp2(blur)/size;
     vec2 facet=vec2(grain,dice(gl_FragCoord.yx+12.)-.5);
     p+=dp*.026*lift+facet*(1.-.7*lift)*(.00149+.0079*spread);
     vec3 color=textureLod(tex,p,blur).rgb*.27+
      .1825*(textureLod(tex,p+dx,blur).rgb+textureLod(tex,p-dx,blur).rgb+textureLod(tex,p+dy,blur).rgb+textureLod(tex,p-dy,blur).rgb);
     float rim=dot(U-.5,U-.5);
     float power=contrast+.12*lift;
     vec2 origin=(U-.5)*size/size.y;
     float lengthInFog=clamp(1.-depth+.15*(1.-body)-.18*lift,.035,1.);
     vec4 air=air23(origin,lengthInFog,.45,grain);
     float line=textureLod(tex,U,.54).b;
     vec3 core=vec3(color.r*.998,color.r,color.r*1.007);
     core+=vec3(.157)*pow(line,3.4)*(.41+depth);
     color=core*air.a+air.rgb;
     vec3 bg=vec3(.927,.926,.933)-.076*rim;
     color=mix(bg,color,clamp(power,.07,1.));
     color=mix(color,vec3(.969,.966,.976),.018+.042*spread);
     color+=grain*(.049+spread*.032+.023*body);
     vec3 negative=vec3(1.-dot(color,vec3(.299,.587,.114)));
     float r=length((U-.5)*vec2(size.x/max(size.x,size.y),size.y/max(size.x,size.y)));
     float f=smoothstep(r,r+.23,inverse*1.04);
     gl_FragColor=vec4(openGlass(tex,U,size,mix(color,negative,f),f,0.),1.);
   }`}))}catch{F2=!0,wh=null,document.getElementById("env22").classList.add("fallback22")}}function IS(r,e){No.left=-r/e,No.right=r/e,No.updateProjectionMatrix()}function z2({w:r,h:e,px:t,py:n,t:i,dt:s,goal:o,black:a,q:l,room:c,lab:h,video:u,reduce:f,hover:d}){if(document.hidden)return;let m=o===1&&c<0,g=c<0&&o<2&&a!==m,x=o===0&&c<0,p=x?0:m?1:h?2:c>=0?3:4,_=f?1:x?.026:m?.032:p===3?.083:.055;if(r<760&&(_=Math.max(_,p===3?.13:.047)),p===N2&&i-L2<_&&o0===r&&a0===e&&!!B2===g)return;N2=p,B2=g,L2=i;let y=f?1.6:i,v=r<e;RS();let b=document.getElementById("silver22");if(wh){let S=wh,A=r/e,C=Math.round(dd(r*(v?1.12:1),p===3?760:1350,(v?890:1080)*A)),w=Math.round(C/A);(o0!==r||a0!==e||S.domElement.width!==C||S.domElement.height!==w)&&(S.setSize(C,w,!1),Th.setSize(C,w),Ui.size.value.set(C,w),o0=r,a0=e,IS(C,w));let M=f?1:dd(1,(s+_)*3.3);cl+=((f?0:t)-cl)*M,Fo+=((f?0:n)-Fo)*M;let R=1+.27*l,U=.082*Jn(y*.44),W=(v?.995:1.24)*R;Di.rotation.set(.729+.297*Jn(y*.231)+Fo*.212,.052+Rr(y*.212)*.347+cl*.21,1.284+.41*Jn(y*.197)-.64*l),Di.scale.set(W*(v?.926:1.37),W*1.14,W),Di.position.set(.039*A+cl*.083,U+(v?.12:0)-Fo*.073,-.465+.244*Rr(y*.512)),Di.material.uniforms.time.value=y,Bs.visible=!0,Bs.position.set(-.43*A+.18*Jn(y*.423),-.43+Fo*.152,-1.42),Bs.rotation.set(-.65,1.36+U,-.43+.17*y),Bs.scale.setScalar(.972),Bs.material.uniforms.time.value=y+1.8,rr.visible=!0,rr.position.copy(Di.position),rr.position.z+=.29,rr.rotation.copy(Di.rotation),rr.rotateY(.065+.12*Jn(y*.29)),rr.scale.copy(Di.scale).multiplyScalar(1.213+.036*Jn(y*.35)),rr.material.uniforms.time.value=y,Ui.clock23.value=y,Ui.drift39.value.set(y,dd(r,e),0,0),S.setRenderTarget(Th),S.setClearColor(new nt(.848,0,0),0),S.render(u0,No),S.setRenderTarget(null),Ui.impulse.value.fromArray(Pt.motion),Ui.beam.value.fromArray(Pt.state),Ui.energy.value=Pt.amount*(1-(Pt.wrap||0)),Ui.point.value.set(.5+cl*.453,.5-Fo*.453);let P=x?.974:m?.691:p===2?.762:p===3?.39:.33,z=f?1:Math.min(1,s*9);h0+=(P-h0)*z,c0+=ES(-z*.716,dd(z*.716,(g?1:0)-c0)),Ui.contrast.value=h0,Ui.fog.value=.45,Ui.inverse.value=c0,S.render(k2,No)}b.classList.toggle("invert22",g),U2(document.getElementById("etch22"),{w:r,h:e,t:y,mode:p,neg:g,px:cl,py:Fo,hover:d})}var B2=!1,c0=0,h0=.974;var Dn=window.clock42;var ks=Array.from({length:3},()=>new Float32Array(16)),lw=Math.PI*2,Li,nn,f0=-1,Ir=0,ii=new Float32Array(16);function O2(r,e,t,n,i,s){for(let o=0;o<8;o++){let a=(o&1?.5:-.5)*n,l=(o&2?.5:-.5)*i;ks[r][2*o]=e+Math.cos(s)*a-Math.sin(s)*l+(o>=4?6:0),ks[r][2*o+1]=t+Math.sin(s)*a+Math.cos(s)*l+(o>=4?5:0)}}function V2(r,e){let{hover:t,w:n,h:i,q:s,enter:o,dt:a,t:l,phone:c}=r,h=t>=0&&s>.82&&o<.11&&!document.body.classList.contains("depth24");if(!h&&Ir<.006){e.wrap=Ir=0,Li&&(Li.hidden=!0);return}Li||(Li=document.createElement("canvas"),Li.id="sights36",document.getElementById("stage").append(Li),nn=Li.getContext("2d")),Li.hidden=!1,h&&(f0=t);let u=Math.min(1.6,devicePixelRatio);(Li.width!==Math.round(n*u)||Li.height!==Math.round(i*u))&&(Li.width=Math.round(n*u),Li.height=Math.round(i*u)),nn.setTransform(u,0,0,u,0,0),nn.clearRect(0,0,n,i);let f=ks[f0],d=1-Math.exp(-a*16),m=(f[0]+f[6])*.5,g=(f[1]+f[7])*.5;for(let y=0;y<8;y++){let v=e.state[0]*n+(y&1?1:-1)*Math.min(n,i)*.135+(y>=4?17:-6),b=(1-e.state[1])*i+(y&2?1:-1)*Math.min(n,i)*.135+(y>=4?12:-5);Ir<.006&&(ii[y*2]=v,ii[y*2+1]=b),ii[2*y]+=((h?m+(f[2*y]-m)*1.072:v)-ii[2*y])*d,ii[2*y+1]+=((h?g+(f[2*y+1]-g)*1.064:b)-ii[2*y+1])*d}Ir+=(Number(h)-Ir)*d,e.wrap=Ir;let x=r.black?"#b51a12":"#ff5543",p=r.black?"#17171a":"#fafaff";nn.save(),nn.lineWidth=.86;function _(y){nn.beginPath();for(let v of y)nn.lineTo(ii[v*2],ii[v*2+1]);nn.stroke()}nn.strokeStyle=p,nn.globalAlpha=.43*Ir,_([0,1,3,2,0]),nn.globalAlpha=.22*Ir,_([4,5,7,6,4]);for(let y=0;y<4;y++)_([y,y+4]);for(let y=0;y<4;y++){let v=ii[2*y],b=ii[2*y+1];nn.strokeStyle=x,nn.lineWidth=2,nn.globalAlpha=Ir,nn.beginPath();for(let S of[y^1,y^2]){let A=ii[2*S]-v,C=ii[2*S+1]-b,w=(c?13:19)/Math.hypot(A,C);nn.moveTo(v,b),nn.lineTo(v+A*w,b+C*w)}nn.stroke()}nn.globalAlpha=Ir,nn.fillStyle=x,nn.fillRect(ii[2]-23,ii[3]-6,23,12),nn.fillStyle=r.black?"#fff":"#0b0b0c",nn.textAlign="center",nn.font="bold 10px Consolas,monospace",nn.fillText("0"+(f0+1),ii[2]-11,ii[3]+3.5),nn.restore()}var PS=new k;function H2(){if(!ln)return null;ln.render(hl,Ei);let r=document.createElement("canvas");return r.width=ln.domElement.width,r.height=ln.domElement.height,r.getContext("2d").drawImage(ln.domElement,0,0),r}var US=["#1440ff","#e3e3df","#121316"],DS=["#f5f6ff","#111214","#ffffff"],_d=["游戏","空间","MV 视频"],bd=["GAMES","SPACE","MUSIC VIDEO"],Bo=Math.PI,{min:zs,max:G2,cos:LS,sin:vd}=Math,ln,hl,Ei,yd,pd,md;function W2(r,e,t){let n=document.createElement("canvas"),i=t?896:1312,s=Math.round(i*e);n.width=i,n.height=s;let o=n.getContext("2d");o.fillStyle=US[r],o.fillRect(0,0,i,s);let a=DS[r],l=r===1;o.fillStyle=o.strokeStyle=a;function c(u,f,d,m,g=600,x=-.05,p="left",_=i){o.font=g+" "+m+'px Arial,"Microsoft Yahei","PingFang SC",sans-serif',o.textAlign=p,o.textBaseline="middle",o.letterSpacing=m*x+"px",o.fillText(u,f,d,_)}function h(u,f,d){o.save(),o.translate(u,f),o.lineWidth=d*.144,o.beginPath(),o.moveTo(-.83*d,.83*d),o.lineTo(.779*d,-.779*d),o.moveTo(-.676*d,-.779*d),o.lineTo(.779*d,-.779*d),o.lineTo(.779*d,.671*d),o.stroke(),o.restore()}if(t)c(_d[r],.385*i,s*.501,r===2?114:137,830,-.081,"left",i*.483),c(bd[r],.397*i,s*.728,42,600,-.024),c("0"+(r+1),.397*i,s*.259,43,650),h(i*.901,s*.21,i*.038);else{c("0"+(r+1),.091*i,.093*s,65,600,-.065),h(.883*i,.091*s,i*.048),c(_d[r],.069*i,.745*s,r===2?211:258,850,-.088,"left",.832*i),o.globalAlpha=.42,o.fillRect(i*.089,s*.858,i*.822,3),o.globalAlpha=1,c(bd[r],.09*i,.912*s,53,620,-.031);for(let u=0;u<35;u++){let f=u%13*.69+2;o.fillRect(i*(.722+u*.0053),s*.896,f,s*.029)}}return n}function gd(r,e,t){let n=new Gn,i=-r/2,s=-e/2;return n.moveTo(i+t,s),n.lineTo(i+r-t,s),n.quadraticCurveTo(i+r,s,i+r,s+t),n.lineTo(i+r,s+e-t),n.quadraticCurveTo(i+r,s+e,i+r-t,s+e),n.lineTo(i+t,s+e),n.quadraticCurveTo(i,s+e,i,s+e-t),n.lineTo(i,s+t),n.quadraticCurveTo(i,s,i+t,s),n.closePath(),n}var FS="varying vec3 N,V,L;void main(){L=position;N=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);V=-mv.xyz;gl_Position=projectionMatrix*mv;}",xd;function NS(){if(xd)return xd;let r=document.createElement("canvas");r.width=512,r.height=48;let e=r.getContext("2d");return e.fillStyle="#fff",e.font="bold 35px Consolas,monospace",e.textBaseline="middle",e.textAlign="center",Array.from(" .:;+=*/0x1#%@&X").forEach((t,n)=>e.fillText(t,n*32+16,24)),xd=new kn(r),xd}var X2=[0,1,2].map(r=>({pointer22:{value:new Ge(.5,.5)},origin22:{value:new Ge(.5,.5)},viewport22:{value:new k(1,1,1)},open22:{value:0},phase22:{value:0},life22:{value:0},dark22:{value:0}})),BS=`uniform sampler2D glyph22;
uniform vec2 pointer22,origin22;
uniform vec3 viewport22;
uniform float open22,phase22,life22,dark22;
uniform sampler2D label; uniform vec3 ink;uniform float shape,kind,t,focus,phone;
varying vec3 N,V,L;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float strip(float x,float p,float w,float a){return 1.-smoothstep(w,w+a,abs(x-p));}
vec3 room(vec3 r){
 float v=r.y+.214*r.x;
 vec3 c=mix(vec3(.06,.074,.09),vec3(.74,.784,.815),smoothstep(-.85,-.1,v));
 c*=1.-.961*smoothstep(-.079,.018,v);
 c+=vec3(.728,.787,.875)*smoothstep(.123,.761,v);
 c+=vec3(1.)*strip(r.x-.321*r.z+.282*r.y,-.54,.15,.093);
 c+=vec3(.86,.933,1.)*strip(r.y-.573*r.x,.68,.066,.086);
 c+=vec3(.418,.437,.496)*strip(r.y-.393*r.x,-.853,.019,.051);
 c*=1.-.91*strip(r.x+r.y*.49,.161,.129,.133);
 return c;
}
void main(){
 vec3 n=normalize(N),v=normalize(V),r=reflect(-v,n);
 vec3 d=normalize(vec3(-.461,.818,.53)),s=normalize(vec3(.723,.33,-.314));
 float lam=dot(n,d),f=pow(1.-max(0.,dot(n,v)),3.);
 float rim=smoothstep(.812,.943,dot(n,s));
 float grain=hash(gl_FragCoord.xy)-.5;
 vec3 env=room(r);
 vec3 c=ink;
 if(kind<2.9){
  vec2 p=vec2(L.x+.5,L.y/shape+.5);
  vec3 pigment=texture2D(label,clamp(p,.001,.999)).rgb;
  float edge=1.-smoothstep(.034,.044,L.z);
  float light=.829+.31*lam;
  float spill=smoothstep(.27,.82,dot(n,normalize(vec3(-.146,.311,.74))));
  float trim=strip(p.y+p.x*.15,.032,.0027,.0013);
  float comb=hash(vec2(floor(p.y*1280.),floor(p.x*4.)))-.5;
  if(kind<.5){
    c=pigment*light+env*(.041+.118*f+.175*edge)+vec3(.028,.072,.142)*rim;
  }else if(kind<1.5){
    c=pigment*(.672+.233*lam+.241*dot(env,vec3(.333)))+env*(.052+.491*edge)+.009*comb;
    c*=1.-.126*edge;
  }else{
    c=pigment*(.83+.27*lam)+env*(.086+.17*f+.212*edge)+.042*rim;
  }
  c*=1.-edge*.236;
  c+=vec3(.143,.132,.115)*strip(p.x+.238*p.y,.49+.269*sin(t*.66)+.37*r.x,.0,.126)*(.134+focus*.583);
  c+=.011*grain;
 }else if(kind<3.5){
   c=ink*(.769+.207*lam)+.128*env+f*.12;
 }else if(kind<4.5){
   c=env*.914+vec3(.048,.047,.046)+.031*grain;
 }else{
   c=ink*(.779+.27*lam)+.082*env+.16*f;
 }
 // A hard colour gate, then a typeset travelling wave in screen coordinates
 float grey=dot(clamp(c,0.,1.),vec3(.299,.587,.114));
 float lum=clamp(.028+.976*grey,.018,.989);
 vec3 mono=vec3(mix(1.-lum,lum,dark22));
 if(open22>0.){
   vec2 v=gl_FragCoord.xy/viewport22.z,screen=viewport22.xy/viewport22.z;
   vec2 size=vec2(8.65,12.75)*clamp(screen.x*.00081,.82,1.48);
   vec2 cell=v/size,id=floor(cell);
   vec2 u=(id+.5)*size;
   float rng=hash(id+13.7),d=length(origin22*screen-u),d2=length(pointer22*screen-u);
   float edge=(phase22-.02)*min(screen.x,screen.y)*.87;
   float lead=edge-d+18.*sin(.043*u.y+life22*5.)+(rng-.5)*66.;
   float src=smoothstep(-26.,35.,lead);
   float echo=sin(.057*d2-life22*5.45+sin(u.x*.022)*.9);
   float trail=(1.-smoothstep(26.,98.,abs(lead)))+(.32+.21*echo)*smoothstep(.58,.995,echo)*src;
   float mask=clamp(trail+.44*(1.-smoothstep(10.,110.,d2)),0.,1.);
   vec2 shift=fract(cell+vec2(.03,.14)*mask*sin(.062*d2+life22*6.3));
   float ch=floor(1.+15.*fract(rng+.13*floor(life22*9.+rng*6.)+.27*grey));
   float letter=texture2D(glyph22,vec2((ch+.11+.78*shift.x)/16.,.05+.90*shift.y)).a;
   vec3 surf=mix(mono,clamp(c,0.,1.),src);
   vec3 strike=mix(vec3(.014),vec3(1.),step(dot(surf,vec3(.333)),.53));
   surf=mix(surf,strike,clamp(mask*(letter*1.2+.13*step(.86,rng)),0.,1.));
   mono=mix(mono,surf,open22);
 }
 gl_FragColor=vec4(mono,1.);
}`;function Ah(r,e=0,t=1,n=null){let i=[[.96,.966,1],[.132,.151,.188],[1,.146,.053]];return new Ct({uniforms:{...X2[r],glyph22:{value:NS()},kind:{value:e},ink:{value:new k(...i[r])},label:{value:n},shape:{value:t},t:{value:0},focus:{value:0},phone:{value:0}},vertexShader:FS,fragmentShader:BS})}function Eh(r,e,t,n,i=5){let s=new ji(r,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:i,curveSegments:18,steps:1});return s.translate(0,0,-e*.5),new bt(s,n)}function d0(r,e,t,n,i=0){let s=new Ct({transparent:!0,depthWrite:!1,uniforms:{a:{value:n},detail:{value:i}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float a,detail;void main(){vec2 p=abs(v-.5);vec2 u=p-vec2(.291,.278);float d=max(0.,length(max(u,vec2(0.)))+min(max(u.x,u.y),0.));float b=exp(-d*d*mix(148.,331.,min(1.,detail)));
if(detail>1.5){
 vec2 r=abs(v-.5);
 if(detail<2.5){float crossbar=min(max(r.x-.129,r.y-.347),max(r.x-.351,r.y-.125));b=1.-smoothstep(-.072,.132,crossbar);}
 else if(detail<3.5){float box=r.x*.849+r.y*.92;b=1.-smoothstep(.128,.467,box);}
 else {float pwr=.321*exp(-r.x*4.68)+.041;b=(1.-smoothstep(.328,.483,r.x))*(1.-smoothstep(pwr*.198,pwr+.12,r.y));}
}
gl_FragColor=vec4(.018,.024,.052,a*b);}`}),o=new bt(new Jt(r,e),s);return o.position.z=t,o}function kS(r,e,t){let n=new Cn,i=new kn(W2(r,e,t));i.anisotropy=zs(ln.capabilities.getMaxAnisotropy(),4);let s=gd(.972,e-.028,.054),o=new Qr,a=t?-.299:0,l=e*(t?.336:.41),c=t?.036:.068,h=t?.012:.018;o.moveTo(a-c,l-h),o.lineTo(a+c,l-h),o.absarc(a+c,l,h,-Bo/2,Bo/2,!1),o.lineTo(a-c,l+h),o.absarc(a-c,l,h,Bo/2,Bo*1.5,!1),o.closePath(),s.holes.push(o);let u=Eh(s,.055,.014,Ah(r,r,e,i),7);n.add(u);let f=Eh(gd(.942,e-.059,.053),.019,.009,Ah(r,4),3);f.position.z=-.048,n.add(f);let d=t?.519:1,m=new Cn;n.add(m),m.position.set(t?-.286:0,t?-e*.036:e*.118,.056),m.scale.setScalar(d);let g=d0(.65,.656,.006,.21,r+2);g.position.y=-.034,g.position.x=.012,m.add(g);let x=[];if(r===0){let y=new Gn,v=.222,b=.077;[[-b,v],[b,v],[b,b],[v,b],[v,-b],[b,-b],[b,-v],[-b,-v],[-b,-b],[-v,-b],[-v,b],[-b,b]].forEach(([C,w],M)=>M?y.lineTo(C,w):y.moveTo(C,w)),y.closePath();let A=Eh(y,.07,.013,Ah(r,3),6);A.position.z=.048,m.add(A),x.push(A);for(let C=0;C<4;C++){let w=new bt(new _o(.011,3),new en({color:2631720})),M=C*Bo/2;w.position.set(-.177*vd(M),.177*LS(M),.102),w.rotation.z=M+Bo/2,m.add(w)}}else if(r===1){g.scale.x=.8;for(let y=0;y<4;y++){let v=Eh(gd(.316,.316,.024),.022,.006,Ah(r,y===1?5:4));v.rotation.set(.663,.48,.611),v.position.set(0,(y-1.5)*.072,.258-(y-1.5)*.021),m.add(v),x.push(v)}}else{g.scale.y=.66;for(let y=0;y<13;y++){let v=[.099,.211,.164,.356,.243,.391,.557,.307,.238,.348,.125,.23,.099][y],b=Eh(gd(.021,v,.0103),.051,.004,Ah(r,5),3);b.position.set((y-6)*.044,0,.038),m.add(b),x.push(b)}}let p=d0(1.59,e*1.59,-.188,.172);n.add(p),p.position.x=.033,p.position.y=-.072;let _=d0(1.332,e*1.327,-.102,.216,1);return _.position.set(.006,-.038,-.102),n.add(_),{body:n,emblem:m,pieces:x,panel:u,shadow:p,seam:_,hot:0}}function g0(){if(ln)return!0;if(ln===null)return!1;try{let r=document.createElement("canvas");return r.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})?(ln=new ci({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),ln.setClearColor(0,0),hl=new gn,Ei=new Wt(31,1,.1,13e3),!0):(ln=null,!1)}catch{return ln=null,!1}}function zS(r){r?.traverse(e=>{e.geometry?.dispose(),e.material?.uniforms?.label?.value?.dispose(),e.material?.dispose()})}function q2(r,e,t,n,i=!0){let s=document.querySelector("#labels"),o=n?zs(.431,e*.195/(r*.774)):1.27,a=n?zs(r*.779,e*.467):zs(r*.248,e*.399);if(!i)return[a,a*o];if(g0())ln.domElement.parentNode!==s&&s.append(ln.domElement),ln.setPixelRatio(zs(1.7,t,1900/r,1980/e)),ln.setSize(r,e,!1),Ei.aspect=r/e,Ei.position.z=e/(2*Math.tan(Ei.fov*Bo/360)),Ei.near=Ei.position.z*.13,Ei.far=Ei.position.z*3.8,Ei.updateProjectionMatrix();else if(!s.children.length||md!==n||pd!==o){s.replaceChildren(),md=n,pd=o;for(let l=0;l<3;l++){let c=W2(l,o,n);c.style.position="absolute",c.style.borderRadius="6%",c.style.boxShadow="0 12px 18px #1112,0 6px 1px #333",s.append(c)}}if(ln&&(!yd||md!==n||pd!==o)){zS(hl),hl.clear(),md=n,pd=o,yd=[0,1,2].map(l=>kS(l,o,n));for(let l of yd)hl.add(l.body)}return[a,a*o]}var p0=0,m0=0;function Y2(r){let{t:e,w:t,h:n,width:i,height:s,q:o,phone:a,hover:l,dt:c,px:h,py:u,enter:f,chosen:d,still:m}=r,g=document.querySelectorAll("#targets button"),x=m?1:1-Math.exp(-c*9.1);p0+=(h-p0)*x,m0+=(u-m0)*x,h=p0,u=m0;for(let p=0;p<3;p++){let _=g[p],y=yd?.[p],v=m?1:1-Math.exp(-c*11.23),b=(y?.hot||0)*(1-v)+v*+(p===l),S=p-1,A=G2(0,zs(1,(o-p*.082)/.829));A=A*A*(3-2*A);let C=m?0:vd(e*1.29+2.046*p),w=t*.5+(a?S*.039*t:S*i*1.17)*(A*.669+.331),M=n*(a?.536:.53)+(a?S*s*1.165:(p===1?-.031:.024)*n)+n*(1-A)*1.046+i*(C*.014-b*(a?.014:.083)),R=(a?[.044,-.038,.025]:[.117,-.056,-.112])[p]*(1-b*.83)+S*(1-A)*.526+C*.012+h*.013;if(!m&&o<.99){let j=Math.max(0,Math.min(1,(o-.41-p*.039)/.471)),te=j*j*(3-2*j),de=Math.max(0,Math.min(1,(o-p*.063)/.556)),$=1-(1-de)**3,Me=1-te;w+=(t*.5+S*i*.052-w)*Me,M+=(n*(.524+(1-$)*1.09)+S*s*.026-M)*Me,R+=(-.118*S+.029-R)*Me}let U=1+b*(a?.044:.084);f>0&&(d===p?(w+=(t*.5-w)*f,M+=(n*.5-M)*f,R*=1-f,U+=f*1.872):(M+=n*f*(p%2?-1:1),w+=t*S*f*.77)),O2(p,w,M,i*U,s*U,-R);let W="translate3d("+(w-i/2)+"px,"+(M-s/2)+"px,0) rotate("+-R+"rad) scale("+U+")";(!_.dataset.geo||_.dataset.geo!==[t,n,a].join(":"))&&(_.dataset.geo=[t,n,a].join(":"),_.style.width=i+"px",_.style.height=s+"px",_.style.transform="translate3d("+(t*.5+(a?S*.039*t:S*i*1.17)-i/2)+"px,"+(n*(a?.536:.53)+(a?S*s*1.165:(p===1?-.031:.024)*n)-s/2)+"px,0) rotate("+-(a?[.044,-.038,.025]:[.117,-.056,-.112])[p]+"rad)",_.style.left=_.style.top="0");let P=X2[p],z=p===l&&o>.78&&(!f||d===p),Q=P.pointer22.value;if(Q.set(r.wx/t,1-r.wy/n),z&&!P.was&&(P.origin22.value.copy(Q),P.phase22.value=0,P.life22.value=0),P.was=z,P.phase22.value=m?1:zs(1,P.phase22.value+c*1.29),P.life22.value+=m?0:c,P.open22.value=z?1:0,P.dark22.value=+r.black,ln&&P.viewport22.value.set(ln.domElement.width,ln.domElement.height,ln.getPixelRatio()),!y){let j=document.querySelector("#labels").children[p];Object.assign(j.style,{width:i+"px",height:s+"px",filter:z?"none":"grayscale(1) invert("+(r.black?0:1)+")",transform:W,left:"0",top:"0"});continue}let ee=m?1:zs(1,G2(0,(o-.818)/.133));ee=ee*ee*(3-2*ee),y.emblem.scale.z=(a?.519:1)*(.058+.942*ee),y.hot=b,y.body.position.set(w-t*.5,n*.5-M,m?0:i*(p-1)*.16*(1-ee)),y.body.scale.setScalar(i*U);let D=1-b*.536;if(y.body.rotation.set((1-o)*.17+.084*D+u*(.085+b*.153),S*-.119*D*ee+h*(.084+b*.164),R,"ZXY"),Ei){y.body.updateMatrixWorld();for(let j=0;j<8;j++){let te=PS.set(j&1?.5:-.5,(j&2?-.5:.5)*s/i,j<4?.056:-.058).applyMatrix4(y.body.matrixWorld).project(Ei);ks[p][j*2]=(1+te.x)*t*.5,ks[p][j*2+1]=(1-te.y)*n*.5}}y.panel.material.uniforms.focus.value=b,y.panel.material.uniforms.t.value=e,y.shadow.position.y=-.072-b*.092,y.shadow.material.uniforms.a.value=.139+.081*b,y.seam.material.uniforms.a.value=.188-.137*b;let le=e*.901+p*1.481;p===0?(y.emblem.rotation.z=-.168+.024*C+.18*b,y.pieces[0].position.z=.048+2e-4*b*vd(e*8)):p===1?(y.emblem.rotation.z=.049*C+h*.114,y.pieces.forEach((j,te)=>{j.rotation.z=.61+.19*C+b*(te-1.5)*.263,j.position.y=(te-1.5)*(.072+b*.029)})):y.pieces.forEach((j,te)=>j.scale.y=1+(.079+.37*b)*(.18+.82*Dn.kick)*vd(Dn.n*1.571+te))}ln&&ln.render(hl,Ei),V2(r,Pt)}var{sin:gt,cos:cn,sqrt:Md,PI:Fi,abs:Z2,min:x0,max:Rh,floor:OS,round:VS,exp:Os}=Math,ul=2*Fi,Vs=(...r)=>new k(...r),Ch=r=>x0(1,Rh(0,r)),ko=(r,e,t)=>r+(e-r)*t;function J2({group:r,mesh:e,paint:t,cyl:n,box:i,bulb:s,ring:o,stamp:a,graphic:l,tex:c,rng:h,resources:u,api:f,silver:d,dark:m,brass:g,red:x,rubber:p,ivory:_}){let y=(G,F)=>new en({color:G,...F}),v=new gr(1,1),b=new tn,S=new Kr(1,0),A=new Yn(1,1,1,7),C=new Yn(0,1,1,8),w=t(1514016,.52,.38),M=t(3357255,.63,.43),R=t(14539208,.06,.63),U=y(16769943),W=t(10689812,.3,.29);function P(G,F,H,ne,Se,ae,ke,Ie){let L=e(G,b,Ie,F,H,ne);return L.scale.set(Se,ae,ke),L}function z(G,F,H,ne,Se){let ae=Vs(...F),ke=Vs(...H),Ie=ae.clone().lerp(ke,.5),L=e(G,A,Se,...Ie.toArray());return L.scale.set(ne,ae.distanceTo(ke),ne),L.quaternion.setFromUnitVectors(Vs(0,1,0),ke.sub(ae).normalize()),L}function Q(G){let F=new Map;G.updateWorldMatrix(!0,!0);let H=G.matrixWorld.clone().invert(),ne=new mt,Se=new Et,ae=Vs();G.traverse(ke=>{if(!ke.isMesh)return;let Ie=ke.material;F.has(Ie)||F.set(Ie,{pos:[],nor:[],uv:[],idx:[]});let{pos:L,nor:ie,uv:Ae,idx:X}=F.get(Ie),ue=ke.geometry,we=ue.attributes,Ue=L.length/3;ne.multiplyMatrices(H,ke.matrixWorld),Se.getNormalMatrix(ne);for(let Le=0;Le<we.position.count;Le++)ae.fromBufferAttribute(we.position,Le).applyMatrix4(ne),L.push(ae.x,ae.y,ae.z),ae.fromBufferAttribute(we.normal,Le).applyMatrix3(Se).normalize(),ie.push(ae.x,ae.y,ae.z),Ae.push(we.uv.getX(Le),we.uv.getY(Le));for(let Le=0;Le<(ue.index?.count||we.position.count);Le++)X.push(Ue+(ue.index?ue.index.getX(Le):Le))}),G.clear(),F.forEach(({pos:ke,nor:Ie,uv:L,idx:ie},Ae)=>{let X=new dt;X.setIndex(ie);for(let[ue,we,Ue]of[["position",ke,3],["normal",Ie,3],["uv",L,2]])X.setAttribute(ue,new rt(we,Ue));e(G,X,Ae)})}function ee(G,F,H,ne=.006,Se=!1){let ae=new mr(F.map(ke=>Vs(...ke)),Se);return e(G,new xr(ae,Rh(8,F.length*3),ne,5,Se),H)}function D(G,F,H,ne=52){return e(G,new $r(F.map(Se=>new Ge(...Se)),ne),H)}function le(G,F,H,ne,Se,ae,ke=.46,Ie=1119785){let L=new Ct({transparent:!0,depthWrite:!1,uniforms:{col:{value:new nt(Ie)},amp:{value:ke}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 col;uniform float amp;void main(){gl_FragColor=vec4(col,amp*max(0.,exp(-3.9*dot(v,v))-.022));}"}),ie=e(G,new Jt(Se,ae),L,F,H,ne);return ie.rotation.x=-Fi/2,ie}let j=`float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float n(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
 float fb(vec2 p){return .57*n(p)+.27*n(p*2.1+12.)+.11*n(p*4.4-3.)+.05*n(p*9.6);}`;function te(G,F=16,H=.12){return G.onBeforeCompile=ne=>{ne.vertexShader=`varying vec3 rockV;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rockV=position;`),ne.fragmentShader=`varying vec3 rockV;
`+j+`
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 pat=(rockV.xy+rockV.z*vec2(.36,.59))*`+F.toFixed(2)+";float ch=fb(pat)+.3*n(pat*6.);diffuseColor.rgb*=1.0+"+H.toFixed(3)+"*(ch-.67);")},G.customProgramCacheKey=()=>F+"-"+H,G}function de(G){let F=r(G.model,0,-.932,0),H=r(F),ne=r(H,-.153,0,-.13),Se=Array.from({length:6},(N,_e)=>{let Re=new gr(1,2),J=Re.attributes.position,Te=Re.attributes.normal;for(let B=0;B<J.count;B++){let K=J.getX(B),ye=J.getY(B),Y=J.getZ(B),ce=gt(3.282*K+1.045*ye+1.733*Y+_e*.821),se=gt(5.621*Y-1.37*K+ye*2+_e),Pe=.904+.106*ce+.074*se+.044*cn(8.57*ye+7.8*K-2.3*Y),be=Math.tanh(1.47*ye)/.94;J.setXYZ(B,K*Pe+.094*be,be*Pe*.94,Y*(Pe-.04*ce))}Re.computeVertexNormals();for(let B=0;B<J.count;B++){let K=Vs().fromBufferAttribute(Te,B).multiplyScalar(.47).addScaledVector(Vs().fromBufferAttribute(J,B).normalize(),.53).normalize();Te.setXYZ(B,K.x,K.y,K.z)}return Re}),ae=Array.from({length:4},(N,_e)=>{let Re=new Yn(.015,1,1,25,4,!1),J=Re.attributes.position;for(let Te=0;Te<J.count;Te++){let B=J.getX(Te),K=J.getY(Te),ye=J.getZ(Te),Y=Math.atan2(B,ye),ce=Math.hypot(B,ye),se=1+.159*gt(9*Y+2*_e)+.058*cn(5*Y)+.061*gt(7*Y)*ce;J.setXYZ(Te,B*se,K+(.069*gt(Y*8-_e)+.037*cn(Y*5))*ce,ye*se)}return Re.computeVertexNormals(),Re}),ke=[1845813,3753033,5001550,6119513,3357760,7829093].map(N=>te(t(N,.08,.73),22,1.214)),Ie=[1519408,2443576,3559224,6843970,8811332].map(N=>te(t(N,.03,.757),42,.85)),L=te(t(6897963,.05,.81),43,.86),ie=te(t(11874337,.18,.45),33,.68),Ae=new Ct({uniforms:{time:{value:0},lit:{value:1},theta:{value:0},amp:{value:0},tap:{value:-5}},vertexShader:`uniform float time,tap,amp;varying vec3 pt;
       void main(){vec3 p=position;float r=length(p.xz);
       float u=2.52*p.x+3.7*p.z+time;float h=.016*sin(u*2.)+.012*cos(22.*p.z+2.1*time+sin(u))+.006*sin(46.*p.x-time*1.5);
       h+=amp*.029*exp(-4.*abs(r-1.55*(time-tap)))*sin(50.*r-67.*(time-tap));
       p.y+=h*smoothstep(.54,.82,r)*(1.-smoothstep(1.48,1.57,r));pt=p;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec3 pt;uniform float time,lit,theta;${j}
       void main(){
        vec2 p=pt.xz;float d=length(p);float r=length((p+vec2(.045,.104))*vec2(.91,1.13));
        float a=fb(p*vec2(4.6,12.)+vec2(.3,.24)*time);
        float b=fb(p*vec2(21.,73.)+a*2.-vec2(.28,.92)*time);
        float h=sin(19.*d+time*1.52+7.*a+b*4.);
        float foam=(1.-smoothstep(.686,1.24,r+.32*(a-.5)))*smoothstep(.36,.79,b+.26*h);
        float glint=pow(max(0.,h),6.)*smoothstep(.554,.72,b);
        vec3 col=mix(vec3(.06,.209,.254),vec3(.12,.54,.56),.3*a+.65*b+.2*h);
        col=mix(col,vec3(.12,.59,.63),smoothstep(1.19,1.6,d)*.89);
        col*=.61+.44*smoothstep(.61,1.,r);
        float sun=pow(max(0.,dot(normalize(p+vec2(.15,.13)),vec2(cos(theta),-sin(theta)))),9.);
        col+=vec3(.86,.49,.2)*sun*lit*(.09+.27*b*b+.36*glint);
        col+=vec3(.75,.95,1.)*(.78*foam+.4*glint+.112*step(.69,b));
        col+=.47*smoothstep(1.54,1.57,d);
        gl_FragColor=vec4(col,1.);
       }`}),X=new es(.001,1.57,150,38);X.rotateX(-Fi/2),e(F,X,Ae);let ue=new Ct({uniforms:{time:Ae.uniforms.time},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float time;${j}void main(){float k=n(vec2(v.x*145.,v.y*.5))+n(vec2(v.x*45.,v.y*.25+time*.22));vec3 c=mix(vec3(.03,.11,.16),vec3(.055,.38,.42),v.y);c+=vec3(.06,.24,.25)*k*k*.26+.48*smoothstep(.90,1.,v.y);gl_FragColor=vec4(c,1.);}`});e(F,new Yn(1.57,1.533,.132,146,1,!0),ue,0,-.066,0),n(H,0,-.14,0,1.533,1.495,.032,M,146),o(H,0,-.124,0,1.531,.009,g,!0),n(H,0,-.185,0,1.476,1.315,.079,w,120);for(let N=0;N<203;N++){let _e=N*2.4,Re=.968*Md(N/203),J=Re*cn(_e)-.05,Te=.817*Re*gt(_e)-.148,B=e(H,Se[N%6],ke[N%6],J,.248*(1-Re*Re)-.019,Te),K=.098+(.144+.081*gt(3*_e))*h();B.rotation.set(h()*.52,h()*5,h()*.5),B.scale.set(K*.827,K*(1.27-.643*Re),K*.861)}n(H,-.12,.403,-.13,.638,.758,.117,Ie[2],15).scale.z=.847;for(let N=0;N<133;N++){let _e=N*2.4,Re=.71*Md(N/133),J=Re*cn(_e)-.12,Te=.833*Re*gt(_e)-.13,B=e(H,Se[N%6],Ie[2+N%3],J,.434-.093*Re*Re,Te),K=.078+.103*h();B.rotation.y=h()*5,B.scale.set(K,K*.43,K*.825)}for(let N=0;N<49;N++){let _e=N*2.4,Re=.557+h()*.257,J=Re*cn(_e)-.109,Te=.833*Re*gt(_e)-.15;if(Te>.08&&J>-.623||Te>-.38&&J>.05)continue;let B=r(H,J,.363-Re*Re*.263,Te),K=.79+h()*.895;B.rotation.z=(h()-.5)*.12,n(B,0,.148*K,0,.009,.024,.32*K,L,5);for(let ye=0;ye<5;ye++){let Y=e(B,ae[(ye+N)%4],Ie[(ye+N)%2+(ye>2?1:0)],0,(.157+.062*ye)*K,0);Y.rotation.y=ye*1.713,Y.scale.setScalar(K*(.124-.016*ye)),Y.scale.y=K*.208}}let we=te(t(15394262,.01,.84),39,.552);n(ne,0,.479,0,.358,.39,.087,M),n(ne,0,.525,0,.333,.36,.09,R);for(let N=0;N<5;N++){let _e=.308-N*.025,Re=[we,we,ie,we,ie][N];n(ne,0,.698+N*.271,0,_e-.025,_e,.272,Re,55),N>0&&o(ne,0,.565+N*.271,0,_e,.003,Re,!0);for(let J=0;J<3;J++){let Te=r(ne,0,.701+N*.271);if(Te.rotation.y=J*Fi*.66+(N%2?.37:0),N===0&&J===0){P(Te,0,0,_e,.135,.268,.044,w),P(Te,0,0,_e+.025,.092,.231,.014,L);for(let B=-2;B<=2;B++)P(Te,B*.017,0,_e+.035,.002,.215,.01,m);s(Te,.031,0,_e+.045,.01,g);for(let B=0;B<3;B++)P(Te,0,-.15-B*.03,_e+.046+B*.036,.173,.039,.065,R)}else P(Te,0,0,_e-.009,.082,.124,.024,w),P(Te,0,0,_e+.006,.055,.094,.011,U),P(Te,0,-.065,_e,.099,.012,.043,R),P(Te,0,.018,_e+.014,.06,.005,.007,M),P(Te,0,0,_e+.014,.005,.096,.007,M)}}let Ue=y(16769676);D(ne,[[.17,1.89],[.226,1.9],[.25,1.939],[.316,1.979],[.35,1.979],[.35,2.031],[.166,2.037]],w),n(ne,0,2.015,0,.353,.357,.049,ie),n(ne,0,2.185,0,.158,.158,.308,Ue);for(let N=0;N<24;N++){let _e=N*Fi/12,Re=gt(_e),J=cn(_e);n(ne,Re*.323,2.13,J*.323,.006,.008,.19,M,7),N%3===0&&(n(ne,Re*.178,2.186,J*.178,.012,.012,.314,M,8),z(ne,[Re*.207,1.84,J*.207],[Re*.3,1.987,J*.3],.008,w))}for(let N=0;N<3;N++)o(ne,0,2.09+N*.065,0,.326,.008,w,!0);for(let N=0;N<11;N++)o(ne,0,2.052+N*.026,0,.16,.0058,g,!0);D(ne,[[.155,2.318],[.244,2.334],[.265,2.353],[.26,2.363],[.19,2.385],[.135,2.439],[.04,2.485],[0,2.49]],w),o(ne,0,2.343,0,.258,.008,g,!0);for(let N=0;N<12;N++){let _e=N*ul/12;z(ne,[cn(_e)*.223,2.375,gt(_e)*.223],[0,2.495,0],.005,M)}n(ne,0,2.533,0,.006,.016,.16,g,12),s(ne,0,2.536,0,.033,ie);let Le=r(H,.339,.471,.032);Le.rotation.y=-.2,P(Le,0,.116,0,.461,.277,.293,we);for(let N of[-1,1]){let _e=P(Le,0,.269,N*.093,.513,.024,.226,ie);_e.rotation.x=N*.543;for(let Re=0;Re<13;Re++)P(Le,-.24+Re*.04,.282,N*.093,.009,.008,.222,W).rotation.x=N*.543;P(Le,N*.14,.101,.146,.074,.117,.018,w),P(Le,N*.14,.101,.16,.055,.084,.017,U),P(Le,N*.14,.101,.17,.006,.084,.006,M),P(Le,N*.226,.242,0,.009,.133,.134,we).rotation.x=Fi/4}P(Le,0,.097,.152,.082,.203,.013,L),P(Le,.178,.347,-.058,.053,.174,.055,we),P(Le,.178,.435,-.058,.065,.021,.065,M);for(let N=0;N<29;N++){let _e=.275+N*.034,Re=-.151+.463*(1-Os(-N*.07)),J=.456-Rh(0,x0(1,(N-3)/12))*.334;if(P(H,Re,J,_e,.212,.028,.041,L).rotation.y=Rh(0,.688-N*.043),N%4===0)for(let Te of[-1,1]){let B=Re+Te*.095;if(n(H,B,J*.5+.038,_e,.014,.017,J+.131,L,8),n(H,B,J+.101,_e,.015,.015,.02,R,8),N>0){let K=B+.463*(Os(-N*.07)-Os(-(N-4)*.07)),ye=.456-Rh(0,x0(1,(N-7)/12))*.334;ee(H,[[K,ye+.096,_e-.136],[(B+K)*.5,(ye+J)*.5+.071,_e-.068],[B,J+.096,_e]],w,.004)}}}for(let N=0;N<47;N++){let _e=ul*h(),Re=1+h()*.405;if(gt(_e)>.23)continue;let J=e(H,Se[N%6],ke[N%4],Re*cn(_e),-.003,Re*gt(_e)),Te=.025+.076*h();J.scale.set(Te,Te*.71,Te*.824),J.rotation.y=N}for(let N=0;N<455;N++){let _e=N*2.399,Re=.29+.348*Md(h()),J=-.107+cn(_e)*Re,Te=-.13+gt(_e)*Re*.825;if(J>-.233&&Te>-.214&&J<.641&&Te<.44)continue;let B=e(H,C,Ie[1+N%4],J,.447+.044*h()-Re*Re*.078,Te);B.scale.set(.012,.041+h()*.084,.015),B.rotation.z=.16+.275*h()}for(let N=0;N<17;N++){let _e=-.372-.009*N,Re=.178+N*.012,J=e(H,C,Ie[(N+1)%3],_e,.487,Re);J.scale.set(.018,.034+h()*.056,.015),J.rotation.x=.57,e(H,v,N%3===0?U:R,_e,.522+h()*.024,Re).scale.setScalar(.0091)}Q(H);let Je=[];for(let N=0;N<4;N++){let _e=r(F,[.551,-.606,-.935,1.009][N],0,[.956,.973,.643,.356][N]);n(_e,0,.011,0,.053,.074,.055,w,14),n(_e,0,.061,0,.032,.074,.103,ie,14),n(_e,0,.129,0,.021,.032,.052,R,14),n(_e,0,.164,0,.006,.026,.055,ie,14);let Re=o(F,_e.position.x,.022,_e.position.z,.102,.0036,_,!0);Je.push([_e,Re]),Q(_e)}let Oe=r(F),I=n(Oe,0,.036,0,.099,.068,.07,_,12);I.scale.x=2.4,n(Oe,0,.076,0,.089,.079,.015,L,12).scale.x=2.5,P(Oe,-.02,.12,0,.149,.077,.135,R),P(Oe,-.02,.144,0,.15,.037,.146,w),P(Oe,-.021,.182,0,.179,.03,.157,ie),z(Oe,[0,.18,0],[0,.36,0],.007,M),P(Oe,-.041,.332,.001,.095,.042,.007,x);for(let N of[-1,1])for(let _e=0;_e<3;_e++)ee(Oe,[[.15,.025,0],[-.02,.022,N*(.101+.013*_e)],[-.29,.024,N*.139],[-.379,.019,N*(.109+.025*_e)]],R,.004);Q(Oe);let E=[];for(let N=0;N<7;N++){let _e=r(F),Re=[];e(_e,v,R).scale.set(.052,.012,.012);for(let Te of[-1,1]){let B=r(_e);Re.push(B);let K=new dt;K.setAttribute("position",new rt([-.028,0,0,.027,0,0,.012,.032,Te*.064,.012,.032,Te*.064,-.047,.004,Te*.134,-.028,0,0],3)),K.computeVertexNormals(),e(B,K,y(N%2?4278615:9475481,{side:qt}))}E.push([_e,...Re])}let he=r(F,-.153,2.19,-.13),ve=new br(16751406,.89,2.15);he.add(ve),ve.position.x=.209;let Be=new Ct({transparent:!0,side:zn,depthWrite:!1,uniforms:{strength:{value:1},clock:{value:0}},vertexShader:"varying vec3 p,o;void main(){p=position;o=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p,o;uniform float strength,clock;
       void main(){
        vec3 dir=normalize(p-o);vec3 q=p+vec3(1.16,0.,0.);float d=0.;
        for(int i=0;i<29;i++){
          float r=length(q.yz)/max(.06,.064+.219*q.x);
          float b=smoothstep(.039,.23,q.x)*(1.-smoothstep(.49,2.27,q.x));
          d+=b*(.33+.67*exp(-r*r*3.1))*(1.-smoothstep(.74,1.12,r))*(.91+.07*sin(q.x*16.+q.z*7.-clock)+.11*sin(r*32.));
          q-=dir*.066;
        }
        gl_FragColor=vec4(1.,.658+.28*min(1.,d*.134),.283+.213*min(1.,d*.15),1.-exp(-strength*d*.186));
       }`});e(he,new tn(2.32,1.24,1.24),Be,1.16,0,0);let Ee=r(F),Ye=new Jt(1,1);for(let N=0;N<7;N++){let _e=new Ct({transparent:!0,depthWrite:!1,side:qt,uniforms:{tm:{value:0},density:{value:1}},vertexShader:"varying vec2 f;void main(){f=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 f;uniform float tm,density;${j}
       void main(){float a=fb(f*vec2(4.,2.)+vec2(tm*.18,tm*.24));float b=fb(f*vec2(5.,3.)+a*.78-vec2(.19*tm,0.));
       gl_FragColor=vec4(.843,.896,.955,(.31+b)*smoothstep(.12,.74,b)*density*exp(-dot(f,f)*19.));}`});e(Ee,Ye,_e,0,.32+.181*(N%4),-.84+.327*N).scale.set(3.77,.94,1)}let Fe=1,V=.35,me=0,fe=-5;G.animate=(N,_e,Re,J,Te)=>{let B=G.amt,K=G.hover,ye=f.reduced?1:1-Os(-_e*6.3);Fe=ko(Fe,G.phase&&B>.43?0:1,ye),V=ko(V,ko(.34,Re,B),ye),(G.phase!==me||Z2(Re-V)>.16)&&N-fe>1&&(fe=N),me=G.phase,he.rotation.y=gt(N*.76)*1.19+G.turn*.49-(B+K)*.43*J,he.rotation.z=-.125+.143*gt(.81*N)-.27*B*Te,Be.uniforms.strength.value=Fe*(.74+V*2.45),Be.uniforms.clock.value=N,ve.intensity=Fe*1.136,Ue.color.setRGB(.08+Fe*.92,.048+Fe*.723,.019+Fe*.2),Ee.children.forEach((se,Pe)=>{se.material.uniforms.tm.value=N*.74+Pe*10,se.material.uniforms.density.value=V*(.71+.25*B),se.position.x=.38*gt(N*.41+Pe*.84),se.position.y=.31+.207*(Pe%4)+gt(Pe+N*.62)*.058+V*.149});let Y=Ae.uniforms;Y.time.value=N,Y.theta.value=he.rotation.y,Y.lit.value=Fe,Y.tap.value=fe,Y.amp.value=B,Je.forEach(([se,Pe],be)=>{se.position.y=.027*gt(N*2.9+be),se.rotation.z=.18*gt(N*2.03+be),Pe.scale.setScalar(.92+.25*gt(be+N*3.2)),Pe.position.y=.024+.013*cn(N*2.82+be)});let ce=N*.193+.63;Oe.position.set(cn(ce)*1.335,.013+.023*gt(N*2.4),gt(ce)*1.361),Oe.rotation.set(.104*gt(N*2.1),-ce-Fi/2,.069*gt(N*2.44)),E.forEach(([se,Pe,be],pe)=>{let oe=N*(.433+pe*.014)+pe*.31+(pe>3?2.43:0),ge=1.01+.105*(pe%4);se.position.set(cn(oe)*ge,1.38+.202*(pe%3)+.114*gt(pe+N*1.51)+K*.116,gt(oe)*ge*.809),se.rotation.y=-oe-Fi/2,Pe.rotation.x=.53*gt(N*5.4+pe*2),be.rotation.x=-Pe.rotation.x})}}function $(G){let F=r(G.model,0,-.018,0),H=r(F),ne=r(F,0,-.709,0),Se=t(1447452,.56,.24),ae=t(1643294,.56,.185),ke=t(15460063,.41,.37),Ie=t(12517401,.52,.21,{emissive:5832708}),L=y(16124451),ie=t(3678250,.51,.31),Ae=[],X=[],ue=[],we=[],Ue=new tn(.305,.084,.305),Le=[Se,ke,ie,Ie],Je=new Xn(Ue,Se,49);Je.material=t(16777215,.36,.248),u.add(Ue),ne.add(Je);let Oe=new mt,I=new zt;for(let J=0;J<49;J++){let Te=J%7-3,B=OS(J/7)-3,K=Math.hypot(Te,B),ye=Ch((K-2.75)*.67+(Te*B>7?.23:0));X.push([Te*.315,B*.315,ye,h(),K]),Je.setColorAt(J,Le[Te===3&&B<0||Te===-2&&B===3?3:J%2].color)}n(H,0,-.839,0,.961,.904,.12,w,8);for(let J=0;J<3;J++)o(H,0,-.899+J*.055,0,.811+.065*J,.011,J===1?L:m,!0);let E=r(F,-.145,-.645,.002);D(E,[[0,0],[.364,0],[.384,.024],[.402,.073],[.402,.102],[.392,.124],[.358,.153],[.344,.194],[.293,.253],[.285,.284],[.322,.305],[.325,.352],[.249,.377],[.214,.409],[.178,.483],[.139,.655],[.13,.821],[.153,.926],[.18,.985],[.25,1.004],[.261,1.055],[.235,1.09],[.16,1.121],[.146,1.156],[.184,1.19],[.234,1.265],[.24,1.33],[.205,1.382],[.139,1.416],[0,1.429]],ae,80);for(let[J,Te]of[[.05,.391],[.136,.37],[.325,.322],[1.038,.255],[1.118,.161],[1.313,.237]])o(E,0,J,0,Te,.009,Ie,!0);for(let J=0;J<26;J++){let Te=J/26*ul;z(E,[gt(Te)*.357,.151,cn(Te)*.357],[gt(Te)*.297,.242,cn(Te)*.297],.006,w)}i(E,0,1.566,0,.087,.339,.118,ae,.01),i(E,0,1.613,0,.292,.085,.121,ae,.008),P(E,0,1.572,.062,.014,.285,.003,Ie),P(E,0,1.612,.064,.226,.012,.003,Ie),n(E,0,.034,0,.391,.391,.026,L,64),Q(E);for(let J=0;J<9;J++){let Te=r(F),B=J%3===2?ke:J===4?Ie:Se;D(Te,[[.001,0],[.158,.01],[.149,.059],[.108,.083],[.066,.139],[.055,.24],[.108,.26],[.11,.29],[.067,.312],[0,.336]],B,32),e(Te,v,B,0,.402,0).scale.setScalar(.115),o(Te,0,.043,0,.146,.006,Ie,!0);let K=1.23+J*ul/9,ye=1.09+h()*.208;Ae.push([Te,K,ye,h()]),Q(Te)}let he=r(F,-.146,.435,-.305),ve=r(he);for(let J=0;J<6;J++){let Te=r(he),B=.936+.069*J;o(Te,0,0,0,B,J===1?.012:.0045,[L,Ie,ae,L,w,ae][J]);for(let K=0;K<4;K++){let ye=K*2.13+J*.61;e(Te,v,K===0?Ie:w,B*cn(ye),B*gt(ye),0).scale.setScalar(.022+(K===0?.025:0))}Q(Te),ue.push(Te)}for(let J=0;J<119;J++){let Te=J*ul/119,B=J%5===0?1.04:1.08;z(ve,[cn(Te)*B,gt(Te)*B,0],[cn(Te)*1.121,gt(Te)*1.121,0],J%5===0?.008:.004,J%5===0?L:Se)}Q(ve);let Be=new Float32Array(2300*3),Ee=new Float32Array(Be.length);for(let J=0;J<2300;J++){let Te=J*2.39996,B=1-J/1150,K=Md(1-B*B),ye=.68+.11*gt(J*.031)+h()**6*.674,Y=K*cn(Te),ce=K*gt(Te);Be.set([Y*ye,B*ye,ce*ye*.701-.097],J*3);let se=new nt(J%3?15400986:1640980);Ee.set(se.toArray(),J*3)}let Ye=new dt;Ye.setAttribute("position",new kt(Be,3)),Ye.setAttribute("color",new kt(Ee,3));let Fe=new As({size:.015,vertexColors:!0,transparent:!0,opacity:.883,depthWrite:!1}),V=new Ji(Ye,Fe);he.add(V),u.add(Ye),u.add(Fe);let me=new br(16712212,4.9,3.715);F.add(me);let fe=Array.from({length:12},(J,Te)=>c("epoch"+Te));for(let J=0;J<3;J++){let Te=r(F),B=i(Te,0,0,-.028,1.004,.772,.046,w,.022),K=l(Te,0,0,.002,.96,.72,fe[J],.004);K.material.transparent=!1,P(Te,-.492,.013,.005,.014,.742,.013,L),we.push([Te,K])}G.panel=we[0][1],le(F,-.129,-.657,.02,1.185,1.34,.801);let N=.12,_e=0,Re=-2;G.animate=(J,Te,B,K,ye)=>{let Y=G.amt,ce=G.hover,se=f.reduced?1:1-Os(-Te*7.6),Pe=ko(.08+.085*ce,B,Y);N=ko(N,Pe,se);let be=VS(N*11),pe=Z2(Pe-N);be!==Re&&(_e=.999,Re=be),_e*=Os(-Te*6.71);let oe=Ch(ce*.614+Y*.48+pe*2.32);E.position.y=-.642+.064*oe+.136*_e,E.rotation.y=.24*gt(.72*J)+N*ul,ne.rotation.y=.21-.25*N;for(let ge=0;ge<X.length;ge++){let[xe,ze,Ne,We,Ze]=X[ge],$e=gt(J*1.36+We*15),et=Ne*Ne*.487;I.position.set(xe*(1+Ne*(.084+.12*oe)),Ne*($e*.086-.113)+et*((We-.44)*(1.43+oe))+.054*_e*gt(Ze*6),ze*(1+.123*Ne)),I.rotation.set(Ne*.24*$e,.156*Ne*gt(We+J),Ne*Ne*(We-.5)*1.8),I.updateMatrix(),Je.setMatrixAt(ge,I.matrix)}Je.instanceMatrix.needsUpdate=!0,Ae.forEach(([ge,xe,ze,Ne],We)=>{let Ze=xe+J*.091+N*1.9;ge.position.set(cn(Ze)*ze,-.456+.112*gt(J*1.1+xe)+Ne*Ne*(.52+.39*oe),gt(Ze)*ze*.843);let $e=Ch((ge.position.x+.128)*3.15)*Ch((ge.position.z+.088)*2.35)*(.78+.22*G.closeFrame);ge.position.z-=$e*1.33,ge.position.y-=$e*.071,ge.rotation.set(.3*gt(Ze),Ze,gt(xe*2.24+J*.69)*(.382+.35*oe)),ge.scale.setScalar(.653+.315*Ne)}),ve.rotation.z=-J*.093-N*Fi,ve.rotation.y=.19*gt(J*.46),he.rotation.set(.11+.06*ye,.067+.137*K,.08),ue.forEach((ge,xe)=>{ge.rotation.set(.19*gt(J*.74+xe)+(xe>2?1.01:.1)+N*.54,.261*cn(xe+J*.66)+xe*.09+N*.27,(xe%2?1:-1)*J*.36+xe+N*4.2)}),V.rotation.set(J*.165+N*2.57,J*.237+N*4.54,0),V.scale.setScalar(.953+.119*gt(J*1.89)+.233*oe+.19*_e),me.position.set(-.76+.334*gt(J*1.42),.361,-.568),me.intensity=2.162+1.178*gt(J*2.45)+2.78*oe,we.forEach(([ge,xe],ze)=>{let Ne=ze===0?Y:0,We=.17*Y+.12*ce;ge.position.set(.845+ze*.088+.063*cn(J*.72+ze)+.117*Ne,.198+ze*(.123+We)+.057*gt(J+ze)-_e*.143,.623-ze*(.183+We)+.102*Ne+G.closeFrame*.078),ge.rotation.set(-.123+gt(ze+J*.9)*.069,-.186-.057*ze-.14*K,.098+ze*.077-.137*Ne+.078*_e),ze||(ge.rotation.z*=1-.67*G.closeFrame,ge.rotation.y+=.23*G.closeFrame),ge.scale.setScalar(.827+.205*ce+Ne*.29),xe.material.map=fe[(be+ze)%12]})}}function Me(G){let F=r(G.model),H=r(F),ne=r(H),Se=t(10331829,.87,.253),ae=t(462878,.67,.12);i(ne,0,0,0,3.192,1.836,.171,Se,.081),i(ne,0,.002,.042,3.18,1.822,.13,w,.074),i(ne,0,.002,.084,3.151,1.803,.087,p,.071);for(let V=0;V<2;V++){i(ne,-.966+V*.361,-.922,0,.275,.029,.058,Se,.009);for(let me=0;me<6;me++)n(ne,1.597,(V?1:-1)*(.198+.05*me),0,.014,.014,.009,m,12).rotation.z=Fi/2}i(ne,.731,.92,0,.406,.031,.061,d,.015),i(ne,1.597,0,0,.012,.245,.05,m,.004),i(ne,-1.402,0,.142,.085,.286,.035,w,.015),n(ne,-1.402,.077,.165,.025,.025,.021,ae,24,!0),i(ne,.973,.29,-.108,.937,.942,.109,M,.069);for(let V=0;V<3;V++){let me=.993+.265*cn(Fi*2*V/3),fe=.28+.265*gt(Fi*2*V/3);n(ne,me,fe,-.183,.19,.19,.071,d,41,!0),n(ne,me,fe,-.224,.16,.16,.04,ae,37,!0),o(ne,me,fe,-.247,.103,.009,w),s(ne,me,fe,-.234,.073,ae)}Q(ne);let ke=l(H,0,0,.133,3.066,1.724,"p_city",.094),Ie=document.createElement("video");Ie.muted=!0,Ie.playsInline=!0,Ie.loop=!0,Ie.preload="none";let L=new Jr(Ie);L.colorSpace=jt,u.add(L);let ie=!1,Ae=!1,X=-1;function ue(V){X=V,ke.material.map=c("p_"+(V?"hud":"city")),ie=!1,Ae=!1,f.reduced||f.load(V?"hud":"city").then(me=>{X===V&&(Ie.onloadedmetadata=()=>{Ie.currentTime=V?2.31:12.15},Ie.src=me,ie=!1,Ae=!1)}).catch(()=>Ae=!0)}G.halt=()=>{ie&&Ie.pause(),ie=!1};let we=r(F,0,.584,-.023),Ue=r(we),Le=r(F,.12,-.879,.168),Je=new Ct({uniforms:{time:{value:0},phase:{value:0}},vertexShader:"varying vec3 p,v;void main(){p=position;v=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p,v;uniform float time,phase;${j}
       void main(){
        vec2 uv=vec2(p.x+p.z,p.y)*vec2(38.,29.);
        float k=hash(floor(uv));
        vec2 f=abs(fract(uv)-.5);
        float w=(1.-smoothstep(.16,.42,max(f.x,f.y)))*step(.396,k);
        vec3 c=mix(vec3(.018,.069,.16),vec3(.183,.363,.482),.5+.5*v.x)*(.65+.35*p.y);
        c+=w*(k<.732?vec3(.17,.74,1.):vec3(1.,.736,.285))*(.61+.424*sin(p.y*37.+k*16.+time))+.085*v.y;
        float scan=1.-smoothstep(.0,.135,abs(p.x-1.58*sin(.78*time)));
        gl_FragColor=vec4(c+vec3(.09,.308,.424)*scan,1.);
       }`}),Oe=y(5496831),I=y(16737586),E=t(667477,.79,.261);for(let V=0;V<3;V++)for(let me=0;me<15;me++){let fe=(me-7)*.17,N=.114-V*.234,_e=.318+.094*V+h()**2*.57+.38*Os(-4*fe*fe),Re=.117+h()*.046;P(Ue,fe,_e*.5,N,Re,_e,.172,Je),(me%4===0||_e>.99)&&(P(Ue,fe,_e+.029,N,Re*.736,.056,.138,E),z(Ue,[fe,_e,N],[fe,_e+.184,N],.005,d),e(Ue,v,me%3?Oe:I,fe,_e+.184,N).scale.setScalar(.015)),V===1&&me%3===1&&(P(Ue,fe,_e+.07,N,Re*.83,.138,.134,Je),P(Ue,fe,_e+.168,N,Re*.533,.076,.084,E),z(Ue,[fe,_e+.202,N],[fe,_e+.372,N],.005,E),e(Ue,v,I,fe,_e+.372,N).scale.setScalar(.011)),me%3===0&&P(Ue,fe-Re/2,_e*.5,N+.087,.009,_e,.009,me%2?Oe:d)}Q(Ue);let he=r(F,0,0,.17),ve=r(he),Be=[],Ee=[];for(let V=0;V<2;V++){let me=new mr(Array.from({length:15},(fe,N)=>Vs((N-7)*.226,-.627+.164*V+.133*gt(.691*N+1.9*V),.16+.124*gt(N*.95+2*V))));e(ve,new xr(me,120,.009,6,!1),V?Oe:I);for(let fe=0;fe<6;fe++){let N=e(he,v,fe===1?I:y(16121855));N.scale.setScalar(fe===1?.037:.016),Be.push([N,me,V,fe])}}for(let V=0;V<3;V++){let me=[-1.23,.861,1.382][V],fe=[.434,.56,-.136][V],N=r(he,me,fe,.26+V*.064),_e=V===0?I:Oe,Re=r(N);n(Re,0,0,0,.101,.101,.039,E,36,!0),o(Re,0,0,.021,.084,.014,_e),n(Re,0,0,.024,.023,.023,.017,_,14,!0),z(Re,[0,-.106,0],[0,-.306,0],.005,_e),e(Re,v,_e,0,-.304,0).scale.setScalar(.021),Q(Re);let J=o(N,0,0,.033,.109,.004,y(V?1817343:16468259,{transparent:!0,depthWrite:!1}));Ee.push([N,fe,J])}let Ye=r(Le);for(let V=0;V<56;V++){let me=(V-28)*.042,fe=.08+.219*gt(V*.113);P(Ye,me,0,fe,.009,V%5===0?.067:.028,.006,V%7===0?I:M)}P(Ye,-.04,-.06,.081,2.422,.013,.03,Oe),Q(Ye);let Fe=.75;G.animate=(V,me,fe,N,_e)=>{let Re=G.amt,J=G.hover,Te=Re>.01?G.phase:0;X!==Te&&ue(Te),Ie.hasAttribute("src")&&!f.reduced&&!Ae&&(Re>.19||J>.23||f.live()&&G.root.visible&&V>2)?(ie||(ie=!0,Ie.play().catch(()=>{X===Te&&(Ae=!0)})),Ie.readyState>=2&&!Ie.seeking&&(ke.material.map=L)):ie&&G.halt(),Fe=ko(Fe,ko(.786+.19*J,fe,Re),f.reduced?1:1-Os(-me*10));let B=Fe,K=B*(Te?.33:1),ye=Ch(B*3.75);he.children.forEach(Y=>{Ee.some(ce=>ce[0]===Y)&&Y.scale.setScalar(ye)}),we.scale.set(1,K,.93),we.visible=K>.014,we.position.y=.59+K*.186,we.rotation.y=.089*gt(V*.66),Je.uniforms.time.value=V,he.position.set(-N*.079*B,.031*gt(V*1.28)*B,B*(.261+.121*N)),he.scale.set(.9+.1*B,.85+.15*B,B),he.visible=B>.018,Le.position.y=-.81-.172*B,Le.position.z=.013+B*.207,Le.visible=B>.04,Ee.forEach(([Y,ce,se],Pe)=>{Y.position.y=ce+.061*gt(V*2+Pe);let be=(V*.682+Pe*.33)%1;se.scale.setScalar(1+be*.816),se.material.opacity=.88*(1-be)}),Be.forEach(([Y,ce,se,Pe])=>Y.position.copy(ce.getPoint((V*(se?.174:.219)+Pe/6)%1)))}}return{coast:de,epoch:$,reality:Me}}var Ih=new k;function Ni(r,e,t,n,i,s){let o=2*Math.PI*i/4,a=Math.max(s-2*i,0),l=Math.PI/4;Ih.copy(e),Ih[n]=0,Ih.normalize();let c=.5*o/(o+a),h=1-Ih.angleTo(r)/l;return Math.sign(Ih[t])===1?h*c:a/(o+a)+c+c*(1-h)}var fl=class r extends tn{constructor(e=1,t=1,n=1,i=2,s=.1){let o=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,g=new k,x=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*s,u[p+1]=h.y*Math.sign(l.y)+c.y*s,u[p+2]=h.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[_+0]=Ni(g,c,"z","y",s,n),d[_+1]=1-Ni(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[_+0]=1-Ni(g,c,"z","y",s,n),d[_+1]=1-Ni(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[_+0]=1-Ni(g,c,"x","z",s,e),d[_+1]=Ni(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[_+0]=1-Ni(g,c,"x","z",s,e),d[_+1]=1-Ni(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[_+0]=1-Ni(g,c,"x","y",s,e),d[_+1]=1-Ni(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[_+0]=Ni(g,c,"x","y",s,e),d[_+1]=1-Ni(g,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var{abs:Pr,max:Ur,min:j2,cos:Sd,sin:Ph,hypot:v0,round:K2,floor:zo}=Math,y0=25,as=375;function Q2(r,e,t){let n=[],i=[],s=[],o=new DataView(e.binary("model")),a=4,l=G=>(t.add(G),G),c=new nt,h=l(new To({vertexColors:!0,side:qt})),u=new zt;if(o.getUint32(0,!0)!==31)throw new Error("model table");for(let G=0;G<31;G++){let F=o.getUint32(a,!0)*9;a+=4;let H=new Float32Array(o.buffer,a,F),ne=l(new dt),Se=new Yr(H,9);for(let ae=3;ae<F;ae+=9)c.fromArray(H,ae).convertSRGBToLinear().toArray(H,ae);for(let[ae,ke]of["position","color","normal"].entries())ne.setAttribute(ke,new pr(Se,3,ae*3));n.push(ne),a+=F*4}let f=[],d=[],m=[],g=[],x=[],p=l(new Xn(l(new tn(1.011,1,1.011)),l(new Ai({roughness:.83})),as));r.add(p);let _=l(new Xn(l(new Ti(.167,10,8)),l(new en({color:16771657})),as));r.add(_);let y=0,v=0,b=6,S=0,A=0,C=0,w=0,M=!1,R=0;function U(G,F,H,ne,Se){let ae=new bt(n[G],h);return r.add(ae),ae.position.set(F-12,0,H-7),ae.scale.setScalar(ne),ae.rotation.y=Se,i.push(ae),ae}for(let[G,F,H,ne]of[[0,20.5,2.28,-.47],[1,22,7,-1.57],[2,20.52,11.72,-2.6]])U(G,F,H,1.24,ne);for(let[G,F]of[[2,1],[3,2],[1,12],[3,12],[9,1],[10,13],[13,1],[14,12],[15,13],[16,1],[23,5],[23,9],[18,13]])U(30,G,F,1.41+G%3*.35,G*1.44);let W=l(new tn(.48,.48,.48)),P=l(new Ai({color:10036789}));for(let G=0;G<=8;G++){let F=new bt(W,P);r.add(F),F.position.set(-11,1.75+1.11*Ph(Math.PI*G/8),1.14*Sd(Math.PI*G/8))}for(let G of[-1,1]){let F=new bt(W,P);r.add(F),F.position.set(-11,.93,1.14*G),F.scale.y=3.85}let z=Array.from({length:6},(G,F)=>U(3+F%3*6,18+F%2,3+zo(F/2)*4+F%2*.79,1.56,-1.57)),Q=l(new Xn(l(new Ti(.162,7,7)),l(new en({color:4652543})),20));r.add(Q),Q.count=0;let ee=(G,F)=>K2(G+12)+K2(F+7)*y0;function D(){let G=new Float32Array(as).fill(1e8),F=new Uint8Array(as);g=new Int16Array(as).fill(-1);for(let H=0;H<b;H++){let ne=z[H].position;G[ee(ne.x,ne.z)]=0}for(let H=0;H<as;H++){let ne=-1,Se=1e8;for(let ae=26;ae<349;ae++)!F[ae]&&G[ae]<Se&&(ne=ae,Se=G[ae]);if(ne<0)break;F[ne]=1;for(let ae of[ne-1,ne+1,ne-25,ne+25]){if(ae%y0===0||ae%y0===24||ae<26||ae>=349)continue;let ke=d[ne]-d[ae],Ie=1+Pr(ke)*1.85+Ur(0,ke)*2+(d[ne]<-.33?2.5:0)+(Pr(ke)>1.16?8:0)+Ur(0,d[ne]-.5)*.74;Se+Ie<G[ae]&&(G[ae]=Se+Ie,g[ae]=ne)}}m=[];for(let H=176;H>=0&&m.length<as;H=g[H])m.push(H);m.forEach((H,ne)=>{u.position.set(H%25-12,Ur(-.33,d[H])+.338,zo(H/25)-7),u.updateMatrix(),_.setMatrixAt(ne,u.matrix)}),_.count=m.length,_.instanceMatrix.needsUpdate=!0,_.computeBoundingSphere()}function le(){for(let G=0;G<as;G++){let F=G%25,H=zo(G/25),ne=d[G],Se=Ur(-.33,ne),ae=ne<-.33?2079705:ne>2.65?10926229:ne>.67?4683340:F>3&&F<9&&Pr(H-7)<2?9788726:Pr(H-7)<1.6?14532473:9027412;p.setColorAt(G,c.setHex(ae).multiplyScalar(.955+.093*Ph(F*.87+H*2)));let ke=new mt().makeScale(1,1.51+Se,1).setPosition(F-12,(Se-1.51)/2,H-7);p.setMatrixAt(G,ke)}p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0,p.computeBoundingSphere(),i.forEach(G=>G.position.y=Ur(-.33,d[ee(G.position.x,G.position.z)])-.026),D()}function j(){for(let G=0;G<15;G++)for(let F=0;F<25;F++){let H=Pr(F-6.15-Ph(G*.55)*1.13),ne=Ur(0,Pr(G-7)-4.15),Se=.11*Ph(F*.72+G*.39)+.07*Sd(G*.98-F*.22);Se+=ne*ne*.13*(.65+.35*Sd(F*.84))+.58*Ur(0,1-v0(F-11,G-3)/3.6),F>=16&&(Se=.085*j2(4,F-16)+.04*Sd(G*1.28)),F<=2&&Pr(G-7)<3&&(Se=0),H<1.62&&(Se=H*.69-1.06),Pr(G-7)<=1&&H<2.1&&(Se=.045),d[G*25+F]=Se}te(),le()}function te(){s.forEach(G=>r.remove(G.obj)),s=[],M=!1,y=A=S=v=0,b=6,Q.count=0,z.forEach(G=>G.visible=!0),D()}function de(G,F){if(!(G<0||!x.length)){for(let H=0;H<as;H++){let ne=v0(H%25-G%25,zo(H/25)-zo(G/25));H%25<=2||H%25>=17||(d[H]=j2(4.15,Ur(-1.28,x[H]+F*Ur(0,1-ne/3.4)**2)))}le()}}let $=[[0,0,1,0,1],[0,1,1,2,0,1,0],[2,1,0,2,1,1,0,2,1]];function Me(G,F,H){if(!M||H<.9)return;C+=G,w-=G;let ne=$[y];if(w<0&&A<ne.length){let ae=ne[A++],ke=new bt(n[21+ae*3],h);r.add(ke),ke.position.set(-11,0,0),ke.scale.setScalar([1.48,1.27,1.91][ae]),s.push({obj:ke,k:176,hp:[1.4,.92,2.1][ae],type:ae}),w=[1.52,1.27,1.11][y]}let Se=0;for(let ae of[...s]){let ke=ae.obj.position,Ie=g[ae.k];if(Ie<0||ae.hp<=0){if(r.remove(ae.obj),s.splice(s.indexOf(ae),1),ae.hp>0){if(z[--b].visible=!1,!b){M=!1,e.score(-1,0);return}D()}else v++;e.score(y+1,b);continue}let L=Ie%25-12-ke.x,ie=zo(Ie/25)-7-ke.z,Ae=v0(L,ie),X=[2.38,3.15,1.84][ae.type]*G/(1+Pr(d[Ie]-d[ae.k])*1.31+(d[Ie]<-.33?1.6:0));Ae<=X?(ke.x+=L,ke.z+=ie,ae.k=Ie):(ke.x+=L/Ae*X,ke.z+=ie/Ae*X),ke.y=Ur(-.33,d[ae.k])+.113*Pr(Ph(F*9)),ae.obj.rotation.y=Math.atan2(L,ie),ae.obj.geometry=n[21+ae.type*3+zo(F*6)%3]}for(let ae=0;ae<b;ae++){let ke=null,Ie=8.8;for(let L of s){let ie=L.obj.position.distanceTo(z[ae].position);ie<Ie&&(ke=L,Ie=ie)}ke&&(ke.hp-=G*(.11+.025*(ae%3)),u.position.copy(z[ae].position).lerp(ke.obj.position,(F*1.55+ae*.17)%1),u.position.y+=.974,u.updateMatrix(),Q.setMatrixAt(Se++,u.matrix))}if(Q.count=Se,Q.instanceMatrix.needsUpdate=!0,Q.frustumCulled=!1,!s.length&&A===ne.length){if(++y===3){M=!1,e.score(4,b);return}e.score(y+1,b),A=0,w=1.62}}return j(),{draw:Me,stop:te,reset:j,go(){return(!b||y>2)&&te(),M=!M,e.score(y+1,b),M},begin(){x=d.slice()},lift:de,pick(G){return G.intersectObject(p,!1)[0]?.instanceId??-1},ridge(){x=d.slice(),de(186,3.3)}}}var{min:or,max:Dh,abs:_0,sin:vi,cos:Dr,PI:vn,exp:sr,sqrt:bw,pow:Mw,round:GS}=Math,yn=(...r)=>new k(...r),yi=(r,e=0,t=1)=>or(t,Dh(e,r)),jn=(r,e,t)=>r+(e-r)*t,Uh=r=>yi(r)**2*(3-2*yi(r)),HS=r=>{let e=r;return()=>(e=1664525*e+1013904223>>>0)/4294967296};function $2(r,e){let t=new ci({canvas:r,alpha:!1,antialias:!0,powerPreference:"high-performance"});t.setClearColor(16777215),t.outputColorSpace=jt;let n=new gn,i=new Wt(33,1,.03,90),s=new Sr,o=new Ge(20,20),a=new Vn(new Uint16Array(e.file("softbox")),384,512,wn,nr);a.mapping=tr,a.minFilter=a.magFilter=Xt,a.generateMipmaps=!1,a.needsUpdate=!0;let l={texture:a,dispose:()=>a.dispose()};n.environment=l.texture,n.environmentIntensity=.81,n.fog=new vo(16777215,.0136);let c=new ns(16776179,11646917,1.08);n.add(c);function h(Ce,T,O,Z,re){let q=new Mr(Z,re);q.position.set(Ce,T,O),n.add(q)}h(-4,8,4,16774620,1.31),h(4,3,-4,13492991,2.42);let u=0,f=.016,d,m,g,x,p=1,_=1,y=-1,v=-1,b=-1,S=0,A=null,C=.46,w=0,M=0,R=1,U=1,W=0,P=!1,z=[],Q=[],ee={},D=new Set,le=HS(3284);function j(Ce,T=0,O=0,Z=0){let re=new Cn;return re.position.set(T,O,Z),Ce.add(re),re}function te(Ce,T=.08,O=.34,Z={}){let re=new Ai({color:Ce,metalness:T,roughness:O,...Z});return D.add(re),re}function de(Ce,T,O,Z=0,re=0,q=0){let De=new bt(T,O);return Ce.add(De),De.position.set(Z,re,q),D.add(O),D.add(T),De}let $=te(15133171,.93,.19),Me=te(2237226,.86,.26),G=te(1052948,.16,.52),F=te(1326079,.45,.19),H=te(16775661,.09,.26),ne=te(14103330,.41,.25),Se=te(14588485,.83,.22),ae=new tn,ke={},Ie=(Ce,T,O,Z,re,q,De,Xe,qe=.03)=>{let Ve=de(Ce,qe>0?new fl(re,q,De,3,qe):ae,Xe,T,O,Z);return qe||Ve.scale.set(re,q,De),Ve},L=(Ce,T,O,Z,re,q,De,Xe,qe=48,Ve=!1)=>{let Ke=de(Ce,new Yn(re,q,De,qe),Xe,T,O,Z);return Ve&&(Ke.rotation.x=vn/2),Ke},ie=(Ce,T,O,Z,re,q,De,Xe=!1)=>{let qe=de(Ce,new Ki(re,q,8,64),De,T,O,Z);return Xe&&(qe.rotation.x=vn/2),qe},Ae=(Ce,T,O,Z,re,q)=>de(Ce,new Ti(re,28,18),q,T,O,Z);function X(Ce,T){if(ee[Ce])return ee[Ce];let O=new _r().load(e.file(Ce),T);return O.colorSpace=jt,O.anisotropy=4,D.add(O),ee[Ce]=O}function ue(Ce,T,O,Z,re,q,De,Xe=0){let qe=new en({map:typeof De=="string"?X(De):De,transparent:!0,toneMapped:!1}),Ve=de(Ce,new Jt(re,q),qe,T,O,Z);return Xe&&(qe.onBeforeCompile=Ke=>{Ke.fragmentShader=Ke.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 d=abs(vMapUv-.5)*vec2(`+re.toFixed(4)+","+q.toFixed(4)+")-vec2("+(re/2-Xe).toFixed(4)+","+(q/2-Xe).toFixed(4)+"); if(length(max(d,0.))>"+Xe.toFixed(4)+")discard;")},qe.customProgramCacheKey=()=>[re,q,Xe].join(":")),Ve}function we(Ce,T,O,Z,re,q,De,Xe="#ffffff",qe=""){let Ve=document.createElement("canvas");Ve.width=512,Ve.height=GS(512*q/re);let Ke=Ve.getContext("2d");Ke.fillStyle=qe,qe&&Ke.fillRect(0,0,Ve.width,Ve.height),Ke.font="bold "+Ve.height*.85+"px Arial",Ke.textAlign="center",Ke.textBaseline="middle",Ke.fillStyle=Xe,Ke.fillText(De,256,Ve.height*.54,506);let st=new kn(Ve);return st.colorSpace=jt,D.add(st),ue(Ce,T,O,Z,re,q,st)}function Ue(Ce,T,O){let Z=new Ct({transparent:!0,depthWrite:!1,side:qt,uniforms:{density:{value:O}},vertexShader:"varying vec2 f;void main(){ f=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 f; uniform float density;void main(){float d=dot(f,f); gl_FragColor=vec4(.106,.133,.204,density*(.64*exp(-d*20.)+.36*exp(-d*84.))*(1.-smoothstep(.155,.25,d)));}"});return de(n,new Jt(Ce,T),Z)}function Le(Ce,T){let O=j(n),Z=j(O),re=j(Z),q=Ue(1,1,.115),De=z[Ce]={root:O,spin:Z,model:re,shade:q,id:Ce,rad:T/2,anchor:yn(),offset:yn(),vel:yn(),drift:yn(),base:T,yaw:0,pitch:0,turn:0,tip:0,hover:0,parts:[],amt:0,phase:0};return O.userData.obj=Ce,De}function Je(Ce){let T=Ce.model;Ie(T,0,0,-.05,3.35,2.27,.159,$,.093),Ie(T,0,0,.032,3.315,2.232,.065,G,.071);let O=ue(T,0,0,.066,3.188,2.125,"room",.038);we(T,-.1,.08,-.147,1.11,.29,"Tan one","#212631").rotation.y=vn,Ie(T,0,-1.163,-.067,.64,.18,.19,Me,.04),Ie(T,0,-1.299,-.104,.461,.18,.087,$),Ie(T,0,-1.412,-.028,1.166,.066,.493,$);for(let re=0;re<11;re++)Ie(T,1.681,-.32+re*.07,-.044,.008,.025,.078,Me,0);let Z=de(T,new Jt(3.179,2.114),new Ct({transparent:!0,depthWrite:!1,uniforms:{u:{value:0}},vertexShader:"varying vec2 f;void main(){f=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 f;uniform float u;void main(){float r=f.x-.39*f.y;float x=mix(-.88,1.44,u);float c=smoothstep(x-.45,x+.17,r);
      gl_FragColor=vec4(.025,.052,.169,c*(.60+.16*smoothstep(.16,.35,abs(fract(9.*r)-.5))));}`}),0,0,.071);Ce.animate=()=>{Z.material.uniforms.u.value=jn(.75,C,Ce.amt)}}function Oe(Ce){let T=Ce.model;Ie(T,0,0,0,2.39,1.492,.654,G,.102),Ie(T,-.945,-.011,.312,.491,1.471,.436,Me,.099),Ie(T,0,.577,0,2.422,.335,.696,$,.061),Ie(T,.136,.757,-.068,.833,.365,.58,Me,.053),Ie(T,.136,.955,-.063,.467,.047,.361,$,.01),Ie(T,.136,.75,.232,.594,.171,.039,G,.01),we(T,.136,.762,.255,.516,.126,"TAN ONE");for(let[qe,Ve]of[[-.849,.203],[.917,.18],[-.39,.119]]){L(T,qe,.811,0,Ve,Ve,.143,Me),L(T,qe,.892,0,Ve*.87,Ve*.87,.035,qe<-.5?ne:$);for(let Ke=0;Ke<18;Ke++)Ie(T,qe+Ve*vi(Ke*vn/9),.813,Ve*Dr(Ke*vn/9),.019,.11,.011,$,0)}let O=j(T,.113,-.06,.324);for(let[qe,Ve,Ke,st]of[[.656,.063,.12,$],[.595,.223,.215,Me],[.628,.437,.248,G],[.627,.571,.044,ne],[.583,.671,.18,Me],[.546,.766,.055,$],[.52,.798,.03,Me]])L(O,0,0,Ve,qe,qe,Ke,st,72,!0);let Z=j(O),re=new Xn(ae,te(4342344,.47,.44),80);Z.add(re),D.add(re);for(let qe=0;qe<80;qe++){let Ve=2*vn*qe/80;re.setMatrixAt(qe,new mt().makeRotationZ(Ve).scale(yn(.017,.039,.183)).setPosition(-vi(Ve)*.626,Dr(Ve)*.626,.438))}let q=te(2442599,.79,.115,{emissive:529963});Ae(O,0,0,.826,.434,q).scale.z=.312;for(let qe=0;qe<4;qe++)ie(O,0,0,.836+qe*.031,.456-.077*qe,.013,Me);let De=j(T,0,0,-.353);Ce.back=De,De.rotation.y=vn,Ie(De,0,0,0,2.201,1.318,.08,Me,.08);let Xe=["background_plate","structure","person","foreground","vines"].map((qe,Ve)=>{let Ke=ue(De,0,0,.047+Ve*.019,2.05,1.151,"val"+qe);return Ke.renderOrder=3+Ve,Ke.material.onBeforeCompile=st=>{let He={value:0};Ke.userData.focal=He,st.uniforms.blur=He,st.fragmentShader=`uniform float blur;
`+st.fragmentShader.replace("#include <map_fragment>",`
       vec4 s=texture2D(map,vMapUv);float n=1.;
       for(int i=0;i<10;i++){float a=float(i)*2.4;vec2 f=vec2(cos(a)*.5625,sin(a))*(.004+.00099*float(i))*blur;
          s+=texture2D(map,clamp(vMapUv+f,0.,1.));n+=1.;}
       diffuseColor*=s/n;`)},Ke.material.customProgramCacheKey=()=>"rack",Ke});Ce.animate=()=>{Z.rotation.z=C*3,Xe.forEach((qe,Ve)=>{let Ke=qe.userData.focal;Ke&&(Ke.value=Ce.amt*_0(C-[0,.697,.5,1,1][Ve])*1.68),qe.position.x=.014*Ce.amt*vi(u*.858)*(Ve-1)})}}function I(Ce){let T=Ce.model,O=new Ct({uniforms:{tm:{value:0},scatter:{value:0},size:{value:1},palette:{value:0}},vertexShader:`attribute vec3 hue;attribute vec3 off;varying vec3 rgb;uniform float tm,scatter,size,palette;
    void main(){vec3 d=position+off*scatter;d.x+=sin(tm+position.y*3.)*.018; vec4 pos=modelViewMatrix*vec4(d,1.);
      float spec=pow(abs(sin(position.x*8.+off.y*2.32+tm*.62)),9.);
      vec3 gold=vec3(.63,.426,.157)*(.76+.16*off.x+.61*spec+position.z*.63)+spec*vec3(.31,.333,.31);
      rgb=mix(hue,gold,palette);
      gl_Position=projectionMatrix*pos;gl_PointSize=clamp(size*(1.14+off.z*.27)/-pos.z,1.35,7.8);}`,fragmentShader:"varying vec3 rgb;void main(){if(distance(gl_PointCoord,vec2(.5))>.5)discard;gl_FragColor=vec4(rgb,1.);}"});D.add(O);let Z=new dt;D.add(Z);let re=new Ji(Z,O);T.add(re),re.frustumCulled=!1,re.visible=!1,X("pointPlate",q=>{let De=document.createElement("canvas");De.width=540,De.height=960;let Xe=De.getContext("2d");Xe.drawImage(q.image,0,0);let qe=Xe.getImageData(0,0,540,960).data,Ve=[],Ke=[],st=[];for(let He=105;He<854;He+=2){let je=[];for(let ut=36;ut<510;ut+=2){let Tt=(He*540+ut)*4,it=qe[Tt],yt=qe[Tt+1],pt=qe[Tt+2];(yt-it>15||it-yt>16)&&Dh(it,yt,pt)>46&&je.push({x:ut,r:it,g:yt,b:pt})}if(!je.length)continue;let ct=je[0].x,wt=je.at(-1).x;for(let ut of je){let Tt=(ut.x-ct)/(wt-ct||1),yt=vi(Tt*vn)**.5*(wt-ct)/846*(.75+.24*le())*(le()<.36?-1:1);Ve.push((ut.x-269+le()*2)*.00368,(481-He+le()*2)*.00368,yt),Ke.push(ut.r*.00491,ut.g*.00468,ut.b*.00482),st.push(le()*2-1,le()*2-1,le()*2-1)}}for(let[He,je]of[["position",Ve],["hue",Ke],["off",st]])Z.setAttribute(He,new rt(je,3));re.visible=!0}),Ce.animate=()=>{O.uniforms.tm.value=u,O.uniforms.scatter.value=Ce.amt*C*C*1.34+Ce.hover*.023,O.uniforms.size.value=m*.031*t.getPixelRatio()*Ce.scale,O.uniforms.palette.value=jn(1,Ce.phase?1:0,Ce.amt)}}function E(Ce){let T=Ce.model,O=new ts(.77,.317,360,64,2,3),Z=O.getAttribute("position"),re=O.getAttribute("normal"),q=O.getAttribute("uv");for(let Ve=0;Ve<Z.count;Ve++){let Ke=q.getX(Ve),st=2*vn*(q.getY(Ve)*8-16*Ke),He=yn().fromBufferAttribute(Z,Ve).addScaledVector(yn().fromBufferAttribute(re,Ve),.018*Dr(st)+.006*Dr(2*st)+.043*Dr(12*vn*Ke));Z.setXYZ(Ve,He.x,He.y,He.z)}O.center(),O.computeVertexNormals();let De=te(1459199,.724,.16),Xe=de(T,O,De),qe=[1197306,15462133,14644809,16379606].map(Ve=>new nt(Ve));Ce.animate=()=>{Xe.rotation.set(-.31,e.reduced?0:u*.236,.27);let Ve=Ce.phase;De.color.lerp(qe[Ve],1-sr(-f*9)),De.metalness=jn(De.metalness,[.66,1,.923,.09][Ve],1-sr(-f*8)),De.roughness=jn(De.roughness,jn(.137,.02+C*.69,Ce.amt),1-sr(-f*10))}}function he(Ce){let T=Ce.model;Ie(T,0,0,0,3.44,1.768,.154,$,.12),Ie(T,0,.002,.046,3.414,1.738,.096,Me,.109),Ie(T,0,.002,.078,3.36,1.69,.07,G,.098),Ie(T,.96,.897,-.005,.405,.043,.062,Me,.019);for(let q=0;q<2;q++)Ie(T,-1.1+q*.383,-.897,-.005,.291,.046,.062,$,.019);let O=ue(T,0,0,.12,3.31,1.638,"wrist",.096);O.material.map=X("deskAR"),O.material.color.setHex(6448761),Ie(T,-1.53,0,.126,.092,.437,.031,G,.015);let Z=j(T,0,0,.298);Z.rotation.x=vn/2,Z.scale.setScalar(.108);let re=Q2(Z,e,D);Ce.delta=re,Ce.animate=()=>{re.draw(f,u,Ce.amt),O.material.opacity=.33-Ce.amt*.215}}let{coast:ve,epoch:Be,reality:Ee}=J2({group:j,mesh:de,paint:te,cyl:L,box:Ie,bulb:Ae,ring:ie,stamp:we,graphic:ue,tex:X,rng:le,resources:D,api:e,silver:$,dark:Me,brass:Se,red:ne,rubber:G,ivory:H}),Ye=[3.322,3.49,2.62,2.86,2.86,3.63,3.255,3.625],Fe=[0,6,7],V=[1,2,3,4,5],me=!1,fe=0,N=-1,_e=0,Re=0,J=0,Te=yn(),B=yn(),K=yn(),ye=new Mr(16774879,1.66);n.add(ye,ye.target),t.shadowMap.enabled=!0,t.shadowMap.type=Fs,ye.castShadow=!0,ye.shadow.mapSize.set(1024,1024),Object.assign(ye.shadow.camera,{left:-3.1,right:3.1,top:3.1,bottom:-3.1,near:.18,far:22}),ye.shadow.camera.updateProjectionMatrix(),ye.shadow.normalBias=.006,ye.shadow.bias=-27e-5,ye.shadow.radius=2.4;let Y=()=>{let Ce=b===6?6:0,T=z[Ce];ye.position.copy(T.root.position).add(tt.set(3,7,3)),ye.target.position.copy(T.root.position),ye.intensity=(T.root.visible?.97:0)+.19,ye.castShadow=!0};[ve,Je,Oe,I,E,he,Be,Ee].forEach((Ce,T)=>{let O=Le(T,Ye[T]);O.primary=Fe.includes(T),O.primary?Ce(O):(O.pending=Ce,O.animate=()=>{},O.root.visible=!1),(T===0||T===6)&&O.root.traverse(Z=>{Z.isMesh&&Z.material?.isMeshStandardMaterial&&(Z.castShadow=!0,Z.receiveShadow=!0)})});let ce=[[.187,.467,.35,.473,.238,-.352,-.035],[.25,.353,-1.75,.463,.086,-.185,-.048],[.335,.701,1.32,.324,-.16,.42,-.105],[.767,.309,-1.12,.331,.017,-.18,.076],[.509,.395,.123,.318,-.27,.01,.11],[.693,.675,2.13,.467,-.759,-.334,.23],[.5,.466,-.98,.468,.212,-.283,.045],[.813,.48,1.13,.431,-.172,-.428,.143]],se=[[.279,.278,.11,.468,.21,-.264,-.012],[.323,.278,-1.78,.522,.05,-.18,-.045],[.291,.515,1.24,.425,-.158,.334,-.132],[.754,.284,-.5,.314,.017,-.32,.08],[.722,.514,.724,.378,-.27,.01,.11],[.509,.742,1.923,.589,-.802,-.24,.17],[.711,.502,-.345,.464,.185,-.319,.066],[.288,.713,.421,.487,-.218,.345,-.123]],Pe=0,be=!0,pe=!1,oe=0;function ge(){if(d=r.clientWidth,m=r.clientHeight,!m||!d)return;g=d/m<.93;let Ce=d/m;t.setPixelRatio(or(e.ratio(),1760/d,1730/m,1.636,Math.sqrt(205e4/(d*m)))),t.setSize(d,m,!1),i.aspect=Ce,i.updateProjectionMatrix(),p=or(m,d/(g?.772:1.69)),x=12,z.forEach((T,O)=>{let[Z,re,q,De,Xe,qe,Ve]=(g?se:ce)[O],Ke=(12-q)*Math.tan(vn*i.fov/360)*2/m;T.scale=De*(g?or(d,m*(T.primary?.468:.723)):T.primary?or(m,d/1.72):p)*Ke/T.base,T.rot=[Xe,qe,Ve],T.anchor.set((Z-.5)*d*Ke,(.5-re)*m*Ke,q),T.size=T.scale*T.base,T.r=T.size*(O===1?.48:O===3?.333:O===0?.46:O===7?.433:.436),T.offset.setScalar(0),T.vel.setScalar(0)})}function xe(Ce){let T=r.getBoundingClientRect();o.set(2*(Ce.clientX-T.x)/T.width-1,1-2*(Ce.clientY-T.y)/T.height),s.setFromCamera(o,i)}function ze(){let Ce=1,T=-1;for(let O of z){if(O.primary===me)continue;let Z=O.root.position.clone().project(i),re=(o.x-Z.x)*d*.5,q=(o.y-Z.y)*m*.5,De=O.size/(2*i.position.distanceTo(O.root.position)*Math.tan(vn*i.fov/360))*m*.57,Xe=Math.hypot(re/(De*[.93,1,1,.55,1,1,1,1][O.id]),q/(De*[1,.83,.77,1,.91,.729,1,1][O.id]));Xe<Ce&&(T=O.id,Ce=Xe)}return T}let Ne=yn(0,0,0),We=yn(0,0,12),Ze=yn(),$e=yn(),et=yn(),tt=yn(),at=-1;function lt(){for(let Ce of z)if(Ce.pending){let T=Ce.pending;Ce.pending=null,T(Ce)}}function _t(Ce){if(Ce>=0&&!z[Ce].primary&&lt(),A=null,y=N=-1,at=-1,_e=0,Ce>=0&&b>=0&&Ce!==b&&Pe>.001&&!e.reduced){at=Ce,v=-1;return}if(v=Ce,Ce>=0){me=!z[Ce].primary,b=Ce;let T=z[Ce];T.turn=0,T.tip=0,T.phase=0,C=[.54,.72,.5,.075,.18,.5,.09,.75][Ce],T.delta?.stop()}e.focus(Ce,C)}function Mt(Ce,T,O,Z){if(!d||!m||P)return;f=or(.046,T),u=e.reduced?1.7:Ce,_=e.reduced?0:_*sr(-f*4.5);let re=v<0?-1:1;Pe=e.reduced?+(v>=0):yi(Pe+re*f/(at>=0?.61:.963)),S=Uh(Pe);let q=S,De=m/(24*Math.tan(vn*i.fov/360)),Xe=0;fe=e.reduced?+me:jn(fe,+me,1-sr(-f*5.72));for(let He=0;He<z.length;He++){let je=z[He];je.hover=jn(je.hover,(y===He||N===He)&&v<0?1:0,1-sr(-f*9.5)),je.amt=b===He?q:0,je.drift.set(.074*vi(u*.63+He*4),.106*Dr(u*.832+He*2),.118*vi(u*.68+He*.84)).multiplyScalar(je.size*(je.primary?.216:.435)*(1-je.amt)),(A?.id!==He||!A.moved)&&(je.vel.addScaledVector(je.offset,-f*24).multiplyScalar(sr(-f*6.05)),je.offset.addScaledVector(je.vel,f)),je.root.position.copy(je.anchor).add(je.offset).add(je.drift)}for(let He=0;He<4;He++)for(let je=0;je<z.length;je++)for(let ct=je+1;ct<z.length;ct++){if(z[je].primary!==z[ct].primary||z[je].primary===me)continue;let wt=z[je],ut=z[ct],Tt=wt.root.position,it=ut.root.position,yt=Ze.subVectors(Tt,it).length()||.001,pt=(wt.r+ut.r)*1.095,Ot=12/(12-Tt.z),hn=12/(12-it.z),$t=Tt.x*Ot-it.x*hn,_n=Tt.y*Ot-it.y*hn,Rt=Math.hypot($t,_n)||.001,pn=(wt.r*Ot+ut.r*hn)*.915,bn=or(.33,Dh(0,pn-Rt)),Fn=Dh(0,pt-yt);if(!He&&Rt<1.23*pn&&A){let fs=f*23*(pn*1.23-Rt);A.id!==je&&wt.vel.add(tt.set($t/Rt*fs,_n/Rt*fs,0)),A.id!==ct&&ut.vel.sub(tt.set($t/Rt*fs,_n/Rt*fs,0))}if(bn+Fn<1e-5)continue;let En=A?.id===je?.04:A?.id===ct?.96:.5;tt.set($t/Rt*bn,_n/Rt*bn,0).addScaledVector(Ze,Fn/yt),Tt.addScaledVector(tt,En),it.addScaledVector(tt,En-1),wt.offset.addScaledVector(tt,En),ut.offset.addScaledVector(tt,En-1)}for(let He of z){let je=He.id,ct=He.amt,wt=He.root.position,ut=b>=0&&je!==b?q:0,Tt=He.primary?fe:1-fe,it=Uh(Tt*1.52);if(it>.998||ut>.873){He.root.visible=He.shade.visible=!1,He.halt&&He.halt();continue}He.model.rotation.y=jn(He.model.rotation.y,He.turn,1-sr(-f*13)),He.model.rotation.x=jn(He.model.rotation.x,He.tip,1-sr(-f*12)),He.spin.rotation.set(jn(He.rot[0]+.06*Z+(e.reduced?0:.047*Dr(je*2+u*.74)),[.252,.007,0,0,.14,-.816,.188,-.046][je],ct),jn(He.rot[1]+.091*O+.064*vi(je+u*.591),je===2?vn:je===0?-.204:je===6?-.153:je===7?-.087:0,ct),jn(He.rot[2]+(He.primary?.023:.046)*Dr(u*.599+je*3),0,ct)+_*(je%2?-.48:.45),"YXZ"),He.spin.rotation.y+=it*(je%2?-.79:.79)+vi(vn*ct)*(je===0?-.378:je===6?.419:.168),wt.y-=it*(He.primary?3.32:-3.32),wt.z-=it*3.97;let yt=He.scale*(1-.92*it)*(1+He.hover*.079*(1-q))*(1-Uh((ut-.07)/.756)*.998)*(1-.235*_);if(He.root.scale.setScalar(yt),ut>0&&z[b]){let hn=je%2?1:-1;wt.x+=(wt.x>=z[b].anchor.x?1:-1)*ut*ut*4,wt.y+=hn*ut*ut*2}He.root.visible=ut<.849;let pt=He.size,Ot=He.shade;Ot.visible=He.root.visible,Ot.position.copy(wt),Ot.position.y-=pt*[.521,.548,.485,.618,.553,.433,.477,.421][je],Ot.position.z-=.25,Ot.position.x+=pt*.052,Ot.rotation.x=-1.23,Ot.scale.set(pt*[1.43,1.64,1.59,.93,1.56,1.67,1.43,1.382][je],pt*.473,1),Ot.material.uniforms.density.value=(He.primary?.214:.165)*(1-it)*(.95+.12*vi(u*.92+je))*(1-q*.87)*(1-ut),He.closeFrame=ct*Uh(Re),He.root.visible&&He.animate(u,f,C,O,Z)}R=jn(R,U,e.reduced?1:1-sr(-f*9));let qe=w+yi(O,-1,1)*.045,Ve=M+yi(Z,-1,1)*.026,Ke=12*R+5*_;if(et.set(0,0,0),We.set(Ke*vi(qe),Ke*vi(Ve)+.45*_,Ke*Dr(qe)*Dr(Ve)),b>=0){let He=z[b],je=He.root.position,ct=[.701,.807,.764,.564,.592,.884,.675,.862][b],wt=or(.703*m,ct*m,.91*d);[1,2,5,7].includes(b)&&(wt=or(ct*m,(g?.849:.805)*d)),g&&(wt=or(wt,.515*m));let ut=He.size*m/(2*wt*Math.tan(vn*i.fov/360))+(b===2?.478:0)*He.scale,Tt=(m/2-m*(g?.447:b===0?.501:.47))/m*(ut*2*Math.tan(vn*i.fov/360)),it=je.clone().add(yn(0,-Tt,0)),yt=e.reduced?1:1-sr(-f*4.309),pt=b===0||b===6||b===7;Re=jn(Re,+(_e===1&&v>=0),yt),J=jn(J,+(_e===2&&v===0),yt);let Ot=pt?Uh(Re+J):0,hn=yi(J/Dh(.001,Re+J));if(pt){let Rt=e.reduced?0:.064*vi(u*.59);Ot>1e-5&&(b===0&&K.set(-.153,1.023,-.13).lerp(B.set(.074,-.694,.559),hn),b===6&&K.set(.964,.175,.709),b===7&&K.set(0,.134,.049),He.model.localToWorld(K),K.y-=Tt*(g?.496:.364),it.lerp(K,Ot),ut*=jn(1,b===7?.855:b===6?.459:jn(.423,.521,hn),Ot)),Te.set((.056*O+Rt+.18*Ot*(hn-.59))*ut,(.041*Z+Rt*.31-.088*Ot)*ut,0)}else Te.setScalar(0);et.lerp(it,q);let $t=vi(vn*q),_n=je.x<0?1:-1;We.lerp(it.clone().add(yn(0,0,ut)).add(Te),q),We.x+=$t*_n*.86,We.y+=$t*(b===6?1.16:.568),i.rotation.z=0}i.position.copy(We),i.lookAt(et),i.rotateZ((b%2?.022:-.022)*vi(vn*q)),i.updateMatrixWorld(),Y(),t.render(n,i);let st=v>=0?v:N>=0?N:y;if(st>=0){let He=z[st],je=He.root.position.clone().project(i);e.follow((je.x+1)*.5,(1-je.y)*.5,He.size*De/m,st,S,A?.moved||!1)}else e.follow(.5,.144,0,-1,q,!1);b>=0&&q===0&&(z[b].turn=z[b].tip=0,b=-1,at>=0&&_t(at))}function St(Ce){if(Ce.button>0||!Ce.isPrimary)return;xe(Ce),r.setPointerCapture(Ce.pointerId);let T=v>=0?v:ze(),O=z[T];A={id:T,x:Ce.clientX,y:Ce.clientY,off:O?.offset.clone(),yaw:w,tilt:M,turn:O?.turn,tip:O?.tip,slide:C,moved:!1},T===5&&v===5&&Pe>.72&&(A.cell=O.delta.pick(s),A.cell>=0&&O.delta.begin(A.cell))}function Ut(Ce){if(xe(Ce),!A){if(v===6&&S>.96&&z[6].panel){r.style.cursor=s.intersectObject(z[6].panel,!1).length?"pointer":"grab";return}let De=v<0?ze():-1;y!==De&&(y=De,e.hover(De)),r.style.cursor=De>=0?"pointer":"grab";return}let T=A,O=T.id,Z=z[O],re=Ce.clientX-T.x,q=Ce.clientY-T.y;if(_0(re)+_0(q)>5&&(T.moved=!0),!!T.moved){if(v===5&&T.cell>=0){Z.delta.lift(T.cell,-q/or(m,d)*19);return}if(v>=0)O===2||O===1?(C=yi(T.slide+re/(d*.58)),e.control(C)):(Z.turn=T.turn+re/d*(O===3?1.34:O===7?2.5:4.33),Z.tip=yi(T.tip+q/m*2.6,-.577,.582));else if(O<0)w=yi(T.yaw-re/d*1.77,-.56,.56),M=yi(T.tilt+q/m*1.167,-.303,.317);else{let De=(12-Z.anchor.z)*2*Math.tan(vn*i.fov/360)/m;Z.offset.copy(T.off).add(yn(re*De,-q*De,0)),Z.offset.x=yi(Z.offset.x,-d*De*.423-Z.anchor.x,d*De*.423-Z.anchor.x),Z.offset.y=yi(Z.offset.y,-m*De*.34-Z.anchor.y,m*De*.34-Z.anchor.y),Z.vel.setScalar(0)}}}function Qe(Ce){if(!A)return;let T=A;if(A=null,Ce.type!=="pointercancel"){if(T.moved){e.release(T.id);return}if(v===6&&S>.95&&z[6].panel&&s.intersectObject(z[6].panel,!1).length){e.clip();return}if(v>=0){e.activate(v);return}T.id>=0?_t(T.id):(w=M=0,U=1)}}r.onpointerdown=St,r.onpointermove=Ut,r.onpointerup=r.onpointercancel=Qe,r.onpointerleave=()=>{A||(y=-1,e.hover(-1))},r.onwheel=Ce=>{!e.live()||!Ce.shiftKey||Ce.ctrlKey||Ce.metaKey||(Ce.preventDefault(),v<0?U=yi(U+(Ce.deltaY||Ce.deltaX)*481e-6,.806,1.43):v!==5&&(C=yi(C-(Ce.deltaY||Ce.deltaX)*728e-6),e.control(C)))};function ft(){if(b!==2||S<.97)return null;t.render(n,i);let Ce=[yn(-1.015,.562,.12),yn(1.015,-.562,.12)].map(Xe=>z[2].back.localToWorld(Xe).project(i)),T=Ce[0],O=Ce[1],Z=document.createElement("canvas"),re=r.width,q=r.height;return Z.width=884,Z.height=492,Z.getContext("2d").drawImage(r,(1+T.x)*re/2,(1-T.y)*q/2,(O.x-T.x)*re/2,(T.y-O.y)*q/2,0,0,Z.width,Z.height),Z}return ge(),{expose:ft,prepare(){t.compileAsync&&t.compileAsync(n,i).catch(()=>{})},still(Ce){t.render(n,i),Ce.drawImage(r,0,0,Ce.canvas.width,Ce.canvas.height)},cut(Ce){_e=Ce},highlight(Ce){N=Ce},halt(){z[7].halt(),z[5].delta?.stop()},switchDeck(Ce){Ce&&lt(),me=Ce,y=N=-1,U=1,w=M=0,_t(-1)},resize:ge,focusOn:_t,tick:Mt,set(Ce){C=Ce},phase(Ce){v>=0&&(z[v].phase=Ce)},get delta(){return z[5].delta},reset(){me=!1,Re=J=fe=0,y=N=-1,_t(-1),w=M=0,U=R=1,_=1,Pe=0,b=-1},orient(){w=M=0,U=1;for(let Ce of z)Ce.turn=Ce.tip=0},dispose(){P=!0,D.forEach(Ce=>Ce.dispose()),l.dispose(),t.dispose()}}}var{min:b0,max:S0,sin:Lt,cos:Kn,sqrt:ww,PI:Lr,pow:Tw,abs:WS,round:Aw,exp:Ew,floor:Cw}=Math,M0=Lr*2,ex=(...r)=>new k(...r),Lh=r=>b0(1,S0(0,r)),wd=r=>Lh(r)**2*(3-2*Lh(r));function tx(r){let{scene:e,root:t,camera:n,hemi:i,key:s,rim:o,fill:a,rng:l,resources:c,group:h,paint:u,mesh:f,silver:d,dark:m,rubber:g,blue:x,ivory:p,red:_,brass:y,box:v,cyl:b,ring:S,bulb:A,tex:C,graphic:w,stamp:M,soft:R,basic:U,ball:W,cube:P,rock:z,rod:Q,cone:ee,ink:D,iron:le,snow:j,lit:te,carmine:de,brick:$,post:Me,weld:G,line:F,profile:H,smudge:ne,noise:Se,grain:ae,plane:ke,extrude:Ie,panel:L,sprite:ie,drop:Ae}=r,X=u(1516856,.589,.297),ue=ae(u(15132130,.321,.275),121,.074),we=u(14765074,.551,.273),Ue=ae(u(13735250,.881,.283),64,.088),Le=u(462626,.48,.23),Je=U(16752168),Oe=U(13958143),I=u(16738321,.34,.35,{emissive:13782531}),E=U(16768958);a.color.setHex(16748342),a.intensity=5.2,a.position.set(2.3,1.5,3.2),o.color.setHex(7773183),o.intensity=3.93,s.intensity=2.14;let he=h(t,0,-2.163,0),ve=h(he),Be=h(t),Ee=h(Be,0,-.331,0),Ye=h(Ee,0,.081,0),Fe=h(Ye,0,1.585,0),V=h(Fe),me=[],fe=[],N=[],_e=[],Re=[],J=[],Te=h(t,.6,.39,-2.644),B=b(Te,0,0,0,2.38,2.33,.055,U(461078),96,!0);S(Te,0,0,0,2.377,.011,Je),S(Te,0,0,0,2.396,.004,E);let K=ie(Te,0,0,-.077,8.98,8.98,15290640,1.34),ye=h(Te);for(let be=0;be<72;be++){let pe=M0*be/72,oe=be%6?2.464:2.522;Me(ye,[2.443*Kn(pe),2.443*Lt(pe),0],[oe*Kn(pe),oe*Lt(pe),0],.004,be%6?X:Ue)}G(ye);for(let be=0;be<3;be++)S(ve,0,.016-be*.083,0,1.858+.07*be,.016,be===1?Je:X,!0);b(ve,0,-.084,0,1.86,1.798,.139,X,90),b(ve,0,-.177,0,1.786,1.698,.053,Ue,90),b(ve,0,.002,0,1.567,1.68,.016,Le,88);for(let be=0;be<3;be++)S(ve,0,.025,0,1.106+.175*be,.007,be===1?le:y,!0);for(let be=0;be<88;be++){let pe=be*M0/88;$(ve,Kn(pe)*1.73,.015,Lt(pe)*1.73,be%4?.072:.162,.022,.024,be%4?le:Je).rotation.y=-pe}G(ve);let Y=h(he);for(let be=0;be<12;be++){let pe=h(Y),oe=h(pe),ge=[];for(let xe=0;xe<=9;xe++)ge.push([2.196*Kn(-.23+xe*.46/9),2.196*Lt(-.23+xe*.46/9)]);for(let xe=9;xe>=0;xe--)ge.push([2.017*Kn(-.23+xe*.46/9),2.017*Lt(-.23+xe*.46/9)]);Ie(oe,ge,.078,X).rotation.x=-Lr/2,$(oe,2.112,.051,0,.118,.013,.021,Ue);for(let xe of[-1,1])b(oe,2.067,.052,xe*.312,.024,.024,.01,le,16);pe.rotation.y=be*Lr/6,fe.push([pe,oe]),G(oe)}ne(he,0,.061,0,3.14,2.185,.824);for(let be of[-1,1])ne(he,be*.65,.078,.07,1.252,1.483,.973);b(Ye,0,.283,0,.411,.31,.68,g,8);for(let be=0;be<5;be++)b(Ye,0,.04+be*.107,0,.425+be*.021,.389+be*.02,.103,be===1?Ue:X,8);b(Ye,0,.814,0,.688,.481,.673,X,8).scale.z=.671,v(Ye,0,.905,.294,.809,.499,.19,ue,.061);let ce=h(Ye);for(let be of[-1,1]){let pe=h(ce);pe.scale.x=be,Ie(pe,[[.033,.779],[.444,.255],[.624,.448],[.579,.99],[.723,1.314],[.143,1.124]],.165,X,0,0,.405,.026),Ie(pe,[[.027,.91],[.487,.777],[.699,1.24],[.434,1.169],[.159,1.189]],.103,ue,0,0,.534),Ie(pe,[[.074,.777],[.454,.473],[.596,.69],[.469,.62]],.051,Ue,0,0,.543);for(let xe=0;xe<4;xe++)$(pe,.4+xe*.027,.776+xe*.04,.578,.113,.022,.019,m).rotation.z=.233;v(Ye,be*.354,-.083,0,.384,.338,.474,X,.046).rotation.z=be*.23,v(Ye,be*.344,-.07,.252,.303,.104,.053,we,.015).rotation.z=be*.236;let oe=h(Ye,be*.431,.717,-.433);v(oe,0,0,0,.246,.981,.31,le,.04);for(let xe=0;xe<5;xe++)$(oe,0,.26-xe*.12,-.161,.21,.037,.012,Ue);let ge=f(Ye,ee,Je,be*.447,.21,-.435);ge.rotation.x=Lr,ge.scale.set(.087,.49,.087),J.push(ge)}G(ce);let se=h(Ye,0,.856,.648);S(se,0,0,.009,.224,.025,X),S(se,0,0,.018,.195,.007,Ue);for(let be=0;be<3;be++)b(se,0,0,be*.032,.174-.046*be,.174-.046*be,.04,[Ue,we,Oe][be],6,!0);ie(Ye,0,.855,.731,.795,.795,16747063,.773),v(V,0,.008,0,.887,.71,.731,ue,.177),v(V,0,-.041,.244,.834,.431,.427,Le,.118),v(V,0,-.255,.362,.395,.192,.226,ue,.05),$(V,0,-.172,.474,.211,.027,.042,I);for(let be of[-1,1]){let pe=h(V);pe.scale.x=be,Ie(pe,[[.048,.203],[.403,.516],[.369,.266],[.156,.092]],.063,Ue,0,0,.33),Ie(pe,[[.364,.226],[.636,.679],[.52,.126],[.463,-.118]],.086,we,0,0,-.033),v(pe,.367,.037,.287,.073,.305,.093,X,.029);let oe=b(pe,.433,-.019,.01,.154,.154,.118,X,12);oe.rotation.z=Lr/2,b(pe,.498,-.019,.01,.089,.094,.046,Ue,12).rotation.z=Lr/2;for(let ge=0;ge<3;ge++)$(pe,.281+ge*.037,.297,.198,.019,.039,.067,D)}Ie(V,[[0,.363],[.079,.208],[0,.106],[-.079,.208]],.039,I,0,0,.447),G(V),b(Ye,0,1.247,0,.203,.246,.316,le,12);for(let be of[-1,1]){let pe=h(Ye,be*.743,.921,0),oe=h(pe),ge=h(pe,0,-.767,0);A(oe,0,0,0,.252,le),b(oe,0,-.406,0,.204,.17,.646,X,9);let xe=h(pe),ze=h(xe);ze.scale.x=be,Ie(ze,[[-.15,.208],[.151,.311],[.571,.026],[.451,-.26],[.073,-.284],[-.209,-.091]],.548,we,0,0,0,.041),Ie(ze,[[.008,.115],[.198,.207],[.521,.023],[.31,-.046]],.064,Ue,0,0,.295);for(let tt=0;tt<2;tt++){let at=tt?.409:-.073,lt=tt?-.15:.109;b(ze,at,lt,.32,.029,.029,.014,X,16,!0),b(ze,at,lt,.331,.016,.016,.008,d,6,!0)}for(let tt=0;tt<3;tt++)$(ze,.114+tt*.089,-.133,.333,.041,.13,.02,X).rotation.z=-.233;b(oe,0,-.602,0,.185,.22,.103,Ue,10),G(oe),G(xe);let Ne=h(ge);A(Ne,0,0,0,.169,D),b(Ne,0,-.349,.007,.256,.194,.531,ue,8),b(Ne,0,-.369,.01,.252,.223,.206,X,8);for(let tt of[-1,1])S(Ne,0,-.37+tt*.118,.011,tt===1?.248:.223,.008,Ue,!0);b(Ne,0,-.632,0,.225,.228,.08,we,8),v(Ne,0,-.819,0,.34,.324,.327,D,.05);for(let tt=0;tt<4;tt++)v(Ne,-.127+tt*.083,-.862,.168,.074,.148,.129,le,.011),$(Ne,-.127+tt*.083,-.79,.187,.061,.027,.05,y);v(Ne,-.153*be,-.781,.132,.121,.154,.143,g,.04),G(Ne);let We=h(Ee,.292*be,-.119,0),Ze=h(We),$e=h(We,0,-.808,0),et=h($e);b(Ze,0,-.376,0,.264,.202,.63,X,9),b(Ze,0,-.621,0,.235,.206,.119,we,9),b(Ze,0,-.52,0,.236,.242,.051,Ue,9),v(Ze,0,-.29,.186,.244,.45,.092,Le,.032),G(Ze),b(et,0,-.365,0,.239,.176,.791,ue,9),v(et,0,-.011,.142,.371,.342,.256,X,.06),Ie(et,[[-.115,.057],[.115,.057],[0,-.144]],.05,we,0,0,.29),v(et,0,-.749,.094,.412,.256,.682,X,.057),v(et,0,-.841,.092,.442,.083,.673,Ue,.028),$(et,0,-.39,.193,.104,.378,.054,le),G(et),me.push({k:be,shoulder:pe,plate:xe,lower:ge,hip:We,knee:$e})}for(let be=0;be<6;be++){let pe=h(t),oe=h(pe),ge=u(be%2?15242061:11385544,.792,.193);for(let xe of[-1,1]){let ze=new Es(.159,.426,6,1,!1),Ne=f(oe,ze,xe>0?ge:m,0,.213*xe,0);Ne.rotation.x=xe>0?0:Lr,S(oe,0,.027*xe,0,.145,.007,Ue,!0)}$(oe,0,.03,.121,.015,.29,.009,Oe),G(oe),N.push([pe,oe])}for(let be=0;be<4;be++){let pe=f(t,new Ki(1.656+be*.131,.008+be%2*.015,5,69,Lr*(.429+be*.119)),U(be%3===0?16676627:be%2?6146815:16771791,{transparent:!0,depthWrite:!1}));Re.push(pe)}let Pe=ex();return{center:.587,width:8.74,targets:[...N.map(([be])=>({mesh:be,action:"dash"})),{mesh:V,action:"head"},{mesh:se,action:"disc"}],tick(be){let pe=be.darkCue,oe=be.brightCue,ge=be.hot==="dash";o.color.setRGB(.145+oe*.851,.292+pe*.396,1-oe*.744),a.intensity=4.32+2.24*oe+(be.hot==="disc"?3:0),K.material.uniforms.color.value.setRGB(.913-.787*pe,.076+.413*pe,.013+.987*pe),Je.color.setRGB(1-.861*pe,.419+.318*pe-.32*oe,.021+.974*pe),I.emissive.setRGB(.652-.613*pe,.089+.462*pe,.016+.861*pe),se.scale.setScalar(be.hot==="disc"?1.153:1);let{t:xe,age:ze,deploy:Ne,delta:We,choice:Ze,turn:$e,tilt:et}=be,tt=be.still?0:1-wd((ze-.153)/1.97),at=S0(Ne,tt),lt=Ze===2?Lt(Lh(We/1.286)*Lr)**1.29:0,_t=Ze===2?Lh(We/1.41):0;Be.position.set(.33*lt,.114+.068*Lt(xe*1.52)+.165*at,.653*lt),Be.rotation.set(et*.55-.207*lt,$e-.263+.13*Lt(xe*.633)+.14*be.px+1.25*tt+1.232*lt,-.073*lt),Fe.position.y=1.578+at*.25,Fe.rotation.y=-.21*be.px+.22*Lt(.53*xe)-.362*lt,Ye.rotation.y=.213*lt,ce.position.z=at*.421;for(let{k:Mt,shoulder:St,plate:Ut,lower:Qe,hip:ft,knee:Ce}of me)St.position.x=Mt*(.721+.421*at),St.rotation.z=Mt*(.304+.856*at+.149*Lt(xe*1.394+Mt)),St.rotation.x=(Mt===1?-1.251:-.1)*lt-.046,Qe.rotation.x=-.45+.078*Lt(1.7*xe)+lt*(Mt===1?.404:-.981),Qe.position.y=-.771-.305*at,Ut.position.set(Mt*.243*at,at*.36,0),ft.rotation.z=Mt*(.231+.07*at+.242*lt),ft.rotation.x=-.22+.149*Mt-.284*lt*Mt,Ce.rotation.x=.288+.22*lt,Ce.position.y=-.808-.163*at;for(let Mt of J)Mt.scale.y=.344+at*.582+.058*Lt(xe*21);Y.rotation.y=.133*xe+at*.187;for(let[Mt,[St,Ut]]of fe.entries())St.position.y=.112*Lt(Mt+xe*1.4)*(.45+at),Ut.position.x=.552*at+.3*lt,Ut.rotation.z=at*.053*Lt(Mt+xe);return N.forEach(([Mt,St],Ut)=>{let Qe=(Ut<3?Ut-3:Ut-2)*.517+.041*Lt(xe+2*Ut),ft=1.99+.47*at+.093*Lt(xe*1.68+Ut);Mt.position.set(Lt(Qe)*ft,.471+Kn(Qe)*ft*.909,-.536-.17*Kn(Ut+xe)),Mt.rotation.z=-Qe+xe*.02,St.rotation.y=xe*1.29+Ut,St.scale.setScalar(.717+.12*Kn(Ut+2*xe)+lt*.359+(ge?.23:0))}),ye.rotation.z=xe*.038,K.material.uniforms.brightness.value=1.24+.197*Lt(1.46*xe)+lt*2,Re.forEach((Mt,St)=>{Mt.material.opacity=.94*lt,Mt.rotation.set(.11+.13*St,.56+.179*St,-1+4.9*_t),Mt.position.set(.607,.11,.729)}),Pe.set(0,-.031,.479),Fe.localToWorld(Pe),t.worldToLocal(Pe),Kn(Be.rotation.y+Fe.rotation.y)<.28&&Pe.set(.873,2.44,.412),{eye:Pe,tilt:-.118*lt,width:.8,yaw:.034+.054*Lt(xe*.38),pitch:.174-.071*at,zoom:1.063-.111*at+.135*lt,roll:-.068*lt}}}}function nx(r){let{scene:e,root:t,camera:n,hemi:i,key:s,rim:o,fill:a,rng:l,resources:c,group:h,paint:u,mesh:f,silver:d,dark:m,rubber:g,blue:x,ivory:p,red:_,brass:y,box:v,cyl:b,ring:S,bulb:A,tex:C,graphic:w,stamp:M,soft:R,basic:U,ball:W,cube:P,rock:z,rod:Q,cone:ee,ink:D,iron:le,snow:j,lit:te,carmine:de,brick:$,post:Me,weld:G,line:F,profile:H,smudge:ne,noise:Se,grain:ae,plane:ke,extrude:Ie,panel:L,sprite:ie,drop:Ae}=r,X=u(11740950,.24,.32),ue=ae(u(3155745,.07,.76),8,.66),we=u(12554574,.69,.294),Ue=ae(u(14929836,.1,.72),24,.258),Le=ae(u(4468775,.214,.53),65,.758),Je=U(9579541),Oe=U(12859417);s.intensity=1.32,o.color.set(16766357),a.color.set(16758897),a.intensity=.76;let I=h(t,-.11,-.015,-.04),E=h(I),he=h(I),ve=h(I),Be=b(E,2.14,1.573,-1.77,.843,.843,.038,Oe,88,!0),Ee=[14800829,13221798,11316120,8619638,5462357,2634290].map(K=>U(K)),Ye=[];function Fe(K){let ye=document.createElement("canvas");ye.width=1792,ye.height=376;let Y=ye.getContext("2d"),ce=ye.width,se=ye.height,Pe=ze=>202+56*Lt(.0083*ze+K*1.782)+32*Lt(.0213*ze+K*1.339)+9*Kn(.0382*ze)+11*Lt(ze*.066)+7*Lt(ze*.123)+2.4*Kn(ze*.25)+K*30,be=0;for(let ze=0;ze<11;ze++){Y.beginPath(),Y.moveTo(0,se);for(let Ne=0;Ne<=ce;Ne+=2){be=.859*be+l()-.5;let We=Pe(Ne)+2.27*be+ze*6+8*Lt(ze+Ne*.0195)+(ze<2?l()*9:0);Y.lineTo(Ne,We)}Y.lineTo(ce,se),Y.closePath(),Y.fillStyle="rgba(28,48,45,"+(.058-.003*ze)+")",Y.fill()}for(let ze=0;ze<1200;ze++){let Ne=l()*ce,We=Pe(Ne)+l()*55,Ze=5+l()*55;Y.strokeStyle="rgba(32,49,47,"+(.02+l()*.079)+")",Y.lineWidth=.38+1.02*l(),Y.beginPath(),Y.moveTo(Ne,We),Y.quadraticCurveTo(Ne+2,We+Ze*.27,Ne+6*Lt(Ne*.02),We+Ze),Y.stroke()}for(let ze=0;ze<347;ze++){let Ne=l()*ce,We=Pe(Ne)+l()*20,Ze=2+l()*13;Y.fillStyle="rgba(14,35,40,"+(.091+.223*l())+")",Y.fillRect(Ne,We-Ze,.74,Ze+3);for(let $e=0;$e<4;$e++)Y.fillRect(Ne-Ze*.067*($e+1),We-Ze+$e*Ze*.161,Ze*.148*($e+1),Ze*.175)}Y.globalCompositeOperation="destination-in";let pe=Y.createLinearGradient(0,0,0,se);pe.addColorStop(0,"#fff"),pe.addColorStop(.61,"#fffb"),pe.addColorStop(.965,"#fff0"),Y.fillStyle=pe,Y.fillRect(0,0,ce,se);let oe=Y.createLinearGradient(0,0,ce,0);oe.addColorStop(0,"#fff0"),oe.addColorStop(.14,"#fff"),oe.addColorStop(.87,"#fff"),oe.addColorStop(1,"#fff0"),Y.fillStyle=oe,Y.fillRect(0,0,ce,se);let ge=new kn(ye);ge.colorSpace=jt,ge.anisotropy=4;let xe=w(he,0,2.027,-1.97+K*.491,11.6,2.443,ge);xe.material.depthWrite=!1,xe.material.opacity=.497+.147*K,xe.renderOrder=K-8,Ye.push(xe)}for(let K=0;K<3;K++)Fe(K);let V=h(ve);v(V,0,0,-.062,8.232,3.852,.049,Le),$(V,0,0,-.011,7.872,3.45,.041,Ue),$(V,0,-.012,.027,7.634,3.081,.056,ue);for(let K of[-1,1]){for(let ye of[3.83,3.993])$(V,K*ye,0,.029,.021,3.831,.024,we);for(let ye of[1.576,1.619,1.816,1.867])$(V,0,K*ye,.02,8.17,.013,.016,we);for(let ye=0;ye<2;ye++)$(V,0,K*(1.656+ye*.179),.019,8.13,.009,.014,Ue)}G(V);let me=[];for(let K of[-1,1]){let ye=h(I,K*4.12),Y=h(ye),ce=h(ye,0,-2.244,0);H(Y,[[0,-2.231],[.16,-2.231],[.181,-2.173],[.102,-2.11],[.112,-1.946],[.164,-1.91],[.16,1.91],[.098,1.967],[.108,2.11],[.181,2.176],[.156,2.226],[0,2.226]],ue),b(Y,0,0,0,.174,.174,3.815,Ue);for(let se of[-1,1])for(let Pe of[1.754,1.812,1.927,2.074,2.16,2.197])b(Y,0,se*Pe,0,Pe===2.074?.134:.184,Pe===2.074?.134:.184,.032,we);for(let se=0;se<3;se++)A(ce,0,-.06-se*.104,0,.073,se===1?y:X);for(let se=0;se<14;se++)Me(ce,[.031*Kn(se*2),-.291,.033*Lt(se*2)],[.08*Kn(se*2),-.645-l()*.042,.087*Lt(se*2)],.015,X);G(Y),G(ce),me.push([K,ye,ce])}let fe=L(ve,7.547,2.998,0,0,.066,"cross"),N=fe.material.map,_e=[];for(let K=0;K<5;K++){let ye=h(E,-2.044+K*.359,2.129+.346*Lt(K*.66)+l()*.238,-1.014),Y=[];for(let ce of[-1,1])Y.push(Ie(ye,[[0,0],[.068*ce,.062],[.151*ce,.038],[.064*ce,.032],[0,-.034]],.006,Ee[5],0,0,0,0));ye.scale.setScalar(.441+l()*.45),_e.push([ye,Y])}let Re=[],J=[];for(let K=0;K<2;K++){let ye=Ie(I,[[-.12,0],[-.046,.015],[-.041,.09],[-.018,.038],[.044,.131],[.041,.049],[.118,.084],[.062,.016],[.133,-.021],[.047,-.037],[-.007,-.028],[-.088,-.039]],.008,K?X:we,0,0,0,0);J.push(ye),ye.visible=!1}for(let K=0;K<18;K++){let ye=f(t,J[K%2].geometry,J[K%2].material);ye.scale.setScalar(.277+l()*.633),Re.push([ye,12*l(),6*l(),K%3===0?1+l()*2:-.87-l(),.177+l()*.446])}let Te=h(t,0,0,.49),B=[];for(let K=0;K<4;K++){let ye=[],Y=[];for(let ce=0;ce<=52;ce++){let se=ce/52,Pe=(se-.5)*7,be=-.86+4.13*(se-.42)**2+K*.107;if(ye.push(Pe,be,0,Pe,be+Lt(se*Lr)**2*(K?.039:.168),.03),ce>0){let pe=ce*2;Y.push(pe-2,pe,pe-1,pe-1,pe,pe+1)}}ke(Te,ye,Y,U(K===1?16777215:K===2?14781740:K===3?2628118:11806997,{transparent:!0,depthWrite:!1,side:qt}))}for(let K=0;K<24;K++){let ye=f(Te,z,K%2?te:Je);ye.scale.set(.026+l()*.153,.014,.009),B.push([ye,l()*M0,.46+l()*1.643])}return Ae(.24,-2.689,.06,9.3,1.321,.33),{width:9.86,center:.61,targets:[{mesh:Be,action:"sun"}],tick(K){let ye=K.darkCue,Y=K.brightCue;Oe.color.setRGB(.583+.249*Y,.039+.344*ye,.011+.37*ye),Be.scale.setScalar(1+.109*Y+(K.hot==="sun"?.082:0)),Be.position.y=1.817+.282*ye-.31*Y,s.color.setRGB(1-.123*ye,.858+.068*ye,.711+.29*ye);for(let[Ze,$e]of Ee.entries()){let et=[.737,.571,.403,.226,.091,.032][Ze];$e.color.setRGB(et*(1-.233*ye),et*(.934+Ze*.037),et*(.776+.436*ye+Ze*.05))}a.intensity=.808+Y*4.5;let{age:ce,t:se,hold:Pe,delta:be,choice:pe,dir:oe,still:ge}=K;for(let[Ze,$e]of Ye.entries())$e.position.x=(Ze+1)*(.112*Lt(.273*se)+.127*K.px);let xe=ge?1:.035+.965*wd(ce/1.183),ze=ge?0:Lh(be/.737),Ne=(1-ze)**2;fe.material.map!==(K.map||N)&&(fe.material.map=K.map||N,fe.material.needsUpdate=!0);let We=K.video?.videoWidth/(K.video?.videoHeight||1);if(We>0){let Ze=b0(1,2.517/We);fe.material.map.repeat.set(Ze,1),fe.material.map.offset.set((1-Ze)/2,0)}ve.scale.x=xe,me.forEach(([Ze,$e,et])=>{$e.position.x=Ze*4.12*xe,$e.rotation.y=Ze*3*(1-xe),et.rotation.z=.086*Lt(2.88*se+Ze)+Ze*(Ne*.59+Pe*.37)}),I.rotation.set(-.034+.046*Lt(se*.71),-.064+.089*Lt(se*.428)+.128*K.px,.016*Lt(se*.51)+.037*oe*Ne),I.position.y=.082*Lt(se*1.19),_e.forEach(([Ze,$e],et)=>{Ze.position.x=-2.146+et*.351+.64*Lt(se*.227),$e.forEach((tt,at)=>tt.rotation.z=(at?1:-1)*.373*Lt(5*se+et))});for(let[Ze,$e,et,tt,at]of Re){let lt=se*at,_t=(lt+et)%6.48;Ze.position.set(5.85-(lt*.698+$e)%12+.32*Lt(se*.721+$e)+oe*Ne*1.6,3.383-_t+.408*Lt(2*lt+$e)+.32*Pe,tt+.322*Lt(lt+$e)),Ze.rotation.set(lt*2+$e,se*.621+et,_t*2.021+$e),Ze.scale.y=.327+.393*WS(Kn($e*1.742))+.194*Pe}if(Te.rotation.z=pe===2?1.071:pe===3?-1.07:pe===4?.119:oe*.41,Te.position.x=oe*(wd(ze*1.7)-.444)*2,Te.scale.set(S0(.04,wd(ze*3)),1,1),Te.visible=be<.737&&!ge,Te.visible){for(let Ze of Te.children.slice(0,4))Ze.material.opacity=b0(1,3*Ne);for(let[Ze,$e,et]of B){let tt=et*(1-Ne)*1.74;Ze.position.set(tt*Kn($e),tt*Lt($e)-.59,.19),Ze.rotation.z=$e,Ze.scale.y=.021*Ne}}return{eye:ex(-2.619+.693*Lt(.713*se)+oe*1.354*Ne,2.182+.069*Kn(se*2)-Pe*.265,.294),tilt:.143*oe*Ne-Pe*.086,zoom:1.011+Pe*.132+.086*Ne,pitch:.088+.068*Ne,yaw:.047*Kn(se*.43)+.072*oe*Ne,roll:.031*oe*Ne}}}}var{min:w0,max:Oo,sin:vt,cos:ri,sqrt:XS,PI:Ci,pow:Iw,abs:Gs,round:qS,exp:Go,floor:YS}=Math,Vo=Ci*2,Tn=(...r)=>new k(...r),dl=r=>w0(1,Oo(0,r)),Bi=r=>dl(r)**2*(3-2*dl(r));function ix(r){let{scene:e,root:t,camera:n,hemi:i,key:s,rim:o,fill:a,rng:l,resources:c,group:h,paint:u,mesh:f,silver:d,dark:m,rubber:g,blue:x,ivory:p,red:_,brass:y,box:v,cyl:b,ring:S,bulb:A,tex:C,graphic:w,stamp:M,soft:R,basic:U,ball:W,cube:P,rock:z,rod:Q,cone:ee,ink:D,iron:le,snow:j,lit:te,carmine:de,brick:$,post:Me,weld:G,line:F,profile:H,smudge:ne,noise:Se,grain:ae,plane:ke,extrude:Ie,panel:L,sprite:ie,drop:Ae}=r,X=h(t),ue=h(X,0,-2.331),we=h(X),Ue=[],Le=[],Je=[],Oe=ae(u(14134642,.846,.283),68,.068),I=u(15785925,.106,.252),E=u(11014426,.416,.213),he=ae(u(6292757,.036,.84,{side:qt}),96,.146),ve=u(1774618,.576,.285),Be=u(3149587,.514,.24),Ee=U(16772549),Ye=U(16761694);a.position.set(1.76,2.45,2.3),a.intensity=2.7,a.color.set(16744448),s.color.set(16767926),o.color.set(16767913),o.intensity=4.1,H(ue,[[0,-.538],[2.899,-.538],[3.051,-.411],[3.163,-.375],[3.167,-.279],[3.055,-.228],[3.055,-.123],[3.216,-.098],[3.23,-.053],[3.111,.057],[0,.057]],Be,96);for(let[Y,ce]of[[3.156,-.363],[3.239,-.074],[3.077,-.19],[2.967,-.485],[3.113,.046]])S(ue,0,ce,0,Y,.017,Oe,!0);for(let Y=0;Y<70;Y++){let ce=Vo*Y/70;A(ue,3.061*vt(ce),-.193,3.061*ri(ce),.023,Oe)}let Fe=h(ue),V=ae(u(4399142,.551,.335),34,.111);for(let Y=0;Y<5;Y++)for(let ce=0;ce<30;ce++){let se=new es(Y*.582+.028,(Y+1)*.582+.022,4,1,ce*Vo/30,Vo/30);f(Fe,se,(Y+ce)%2?ve:V,0,.06,0).rotation.x=-Ci*.5}S(Fe,0,.079,0,2.944,.015,Oe,!0),G(Fe),G(me());function me(){let Y=h(ue);for(let ce of ue.children.slice())ce!==Y&&ce!==Fe&&Y.add(ce);return Y}function fe(Y,ce,se,Pe,be){let pe=h(X,Y,ce,se);pe.scale.setScalar(Pe),Ue.push([pe,be]),S(pe,0,0,0,.818,.078,Be),S(pe,0,0,.081,.838,.021,y),b(pe,0,0,0,.34,.34,.232,ve,28,!0),b(pe,0,0,.125,.241,.283,.072,Oe,28,!0),b(pe,0,0,.172,.134,.152,.045,D,14,!0);for(let oe=0;oe<8;oe++){let ge=$(pe,0,0,0,1.623,.072,.066,Be);ge.rotation.z=oe*Ci/8}for(let oe=0;oe<be;oe++){let ge=Vo*oe/be;$(pe,.922*ri(ge),.922*vt(ge),0,.14,.116,.179,Be).rotation.z=ge}G(pe)}for(let Y of[-1,1]){fe(Y*2.354,1.269,-1.383,.837,30);let ce=h(we,Y*2.236,0,-.684);H(ce,[[.371,-2.31],[.428,-2.176],[.242,-2.046],[.19,1.898],[.337,2.18],[.176,2.26]],ve);for(let ge=0;ge<17;ge++)S(ce,0,ge*.241-1.853,0,.221,.015,Oe,!0);b(ce,0,2.24,0,.311,.39,.117,Oe),A(ce,0,2.432,0,.192,Oe);let se=h(X,Y*2.286,0,-.04),Pe=[],be=[],pe=[];for(let ge=0;ge<=24;ge++)for(let xe=0;xe<=64;xe++){let ze=xe/64,Ne=ge/24,We=vt(Ne*Ci)**1.6,Ze=Y*(-.917+ze*1.637+We*(.58-.687*ze)+.183*vt(Ne*4.712)),$e=2.174-4.231*Ne-.183*vt(ze*Ci*4)*Ne**9,et=.171*ri(ze*34.557)+.293*(1-We);if(xe||pe.push([Ze,$e,et]),Pe.push(Ze,$e,et),xe*ge){let tt=ge*65+xe;be.push(tt-66,tt-65,tt,tt-66,tt,tt-1)}}ke(se,Pe,be,he),F(se,pe,Oe,.038);for(let ge of[-1,1]){let xe=S(se,Y*.193,-.281+ge*.06,0,.527,.04,Oe,!0);xe.scale.y=.58,xe.rotation.z=Y*.109}F(se,[[Y*.477,-.29,.292],[Y*.637,-.456,.522],[Y*.589,-.876,.593]],Oe,.031),b(se,Y*.59,-1,.593,.053,.142,.364,Oe,13),Le.push([se,Y]);let oe=h(we,Y*1.39,0,.08);$(oe,0,0,0,.119,4.49,.15,Be);for(let ge of[-1,1])$(oe,ge*.066,0,.094,.012,4.491,.017,Oe);for(let ge=0;ge<23;ge++)b(oe,0,ge*.194-2.108,.103,.043,.043,.056,Oe,24,!0),f(oe,W,ge%2?Ye:Ee,0,ge*.194-2.108,.153).scale.setScalar(.028)}v(we,0,.029,-.291,2.772,4.77,.44,ve,.076),v(we,0,2.302,.104,4.43,.136,.296,Be,.062);for(let Y of[-1,1])$(we,0,2.303+.063*Y,.267,4.462,.012,.018,Oe);let N=[];for(let Y=0;Y<=64;Y++)N.push([-2.37+4.74*Y/64,2.278+.653*vt(Ci*Y/64)**.669,.224]);Ie(we,N.map(([Y,ce])=>[Y,ce]),.169,ve,0,0,.134),F(we,N,Oe,.038);for(let Y=1;Y<32;Y++){let[ce,se,Pe]=N[Y*2];f(we,W,Y%2?Ee:Ye,ce,se-.092,Pe+.03).scale.setScalar(.027)}S(we,0,2.844,.361,.39,.016,Oe),b(we,0,2.844,.339,.39,.39,.106,E,44,!0);for(let Y of[-1,1])for(let ce=0;ce<5;ce++)$(we,Y*(.63+ce*.252),2.496,.293,.032,.138,.024,Oe).rotation.z=-.17*Y;G(we);let _e=L(X,2.51,4.46,0,.049,.034,"sorry"),Re=ie(X,0,2.824,.535,1.838,1.187,16659727,.266);for(let Y of[-1,1]){let ce=h(X,2.119*Y,-2.235,1.042),se=h(ce,0,1),Pe=h(se),be=h(se),pe=h(ce),oe=[];for(let ge=0;ge<=164;ge++){let xe=ge/164*Ci*8.98;oe.push([.143*ri(xe),ge*.0047,.143*vt(xe)])}F(pe,oe,Oe,.022),b(ce,0,.024,0,.202,.228,.055,Oe,44),b(ce,0,.074,0,.174,.211,.054,ve,44),ne(X,2.119*Y,-2.235,1.042,1.347,1.426,.928),G(pe);for(let ge of[-1,1]){let xe=ge>0?be:Pe;A(xe,0,.251*ge,0,.524,E).scale.set(1.038,.287,.627);for(let ze=-4;ze<=4;ze++){let Ne=ze*.32,We=v(xe,.456*vt(Ne),ge*(.098+.026*Gs(Ne)),.239*ri(Ne),.142,.191-.031*Gs(Ne),.178,I,.041);We.rotation.y=Ne}}b(be,0,.421,0,.441,.466,.08,ve),b(be,0,.646,0,.32,.263,.403,ve),b(be,0,.51,0,.285,.287,.093,E),S(be,0,.837,0,.322,.013,Oe,!0);for(let ge of[-1,1]){let xe=f(Pe,W,ve,ge*.131,-.417,.132);xe.scale.set(.177,.121,.097),xe.rotation.z=.37*ge}A(Pe,0,-.411,.23,.071,Oe),G(Pe),G(be),Je.push([ce,se,be,pe,Y])}let J=h(X,3.218,.69,1.351),Te=h(J,0,-.404),B=ae(u(16241570,.038,.683),90,.217);for(let[Y,ce,se]of[[J,.157,1.11],[Te,-.197,.372]]){v(Y,0,ce,0,1.01,se,.027,B,.012);for(let Pe of[-1,1])$(Y,Pe*.435,ce,.025,.017,se-.093,.005,E),$(Y,0,ce+Pe*(se/2-.062),.026,.892,.017,.005,E)}for(let Y=-5;Y<=5;Y++)$(J,Y*.084,-.395,.024,.046,.013,.008,ve);M(J,0,.379,.036,.802,.282,"SORRY","#970514"),M(J,0,.174,.036,.795,.127,"A D M I T   O N E","#970514"),M(Te,0,-.2,.039,.725,.166,"NO.   001","#950412");for(let Y=-15;Y<=15;Y++)$(J,Y*.023,-.132,.031,.003+.015*l(),.214,.014,ve);let K=[];for(let Y=0;Y<48;Y++){let ce=(Y-23.5)*.048,se=h(X,vt(ce)*3.04,-2.168,ri(ce)*3.04);se.rotation.y=ce;let Pe=$(se,0,.18,0,.068,.36,.041,Y%8?Oe:I);K.push(Pe)}let ye=[];for(let Y=0;Y<12;Y++)ye.push([$(t,0,0,0,.064,.033,.013,[I,Oe,E][Y%3]),l()*7.35,l()*6.5,l()*3-1.8]);return Ae(0,-2.947,.37,9.452,1.522,.786),{width:9.04,center:.609,cy:.476,targets:[{mesh:J,action:"ticket"},...Je.map(([Y])=>({mesh:Y,action:"spring"}))],tick(Y){let{t:ce,sec:se,focus:Pe,hold:be,signal:pe,delta:oe}=Y,ge=.205+.138*vt(se*9.36)+pe*.76,xe=Y.darkCue,ze=Y.brightCue,Ne=Y.hit==="spring"?Go(-Y.poke*2.75)*Gs(vt(Y.poke*11.9)):0;e.environmentIntensity=.752-.372*xe+.109*ze,s.intensity=1.83-.996*xe,o.intensity=4.16+1.17*ze,a.position.set(Y.px*3.533,2.11-Y.py*2.63,2.53),a.intensity=3.92+ze*3.98+ge*2.37,he.color.setRGB(.166-.105*xe,.002+.008*xe,.008+.012*xe),J.scale.setScalar(1+(Y.hot==="ticket"?.048:0));let We=Bi(oe/.21)*(1-Bi((oe-.25)/.78)),Ze=ri(se*10)*.42+.57;Y.map&&(_e.material.map=Y.map),X.rotation.set(.02+Y.tilt*.51,-.092+.094*Y.px+.136*vt(ce*.44)*(1-Pe)+Y.turn,.013*vt(ce*.53)*(1-Pe));for(let[et,tt]of K.entries()){let at=Go(-((et-23.5-Y.px*26.1+5)**2)/14),lt=.028+.275*Y.bands[et]+.226*at*(.64-Y.py*.351);tt.scale.y=lt,tt.position.y=lt*.5}Fe.rotation.y=-se*.178-ce*.041,Ue.forEach(([et,tt],at)=>et.rotation.z=(at%2?-1:1)*(ce*.346+Ne*.452+vt(ce)*.149+We*.61)*16/tt),Le.forEach(([et,tt])=>{et.position.x=tt*(2.31-Bi(Y.intro)*1.38-.189*xe-.43*We-.251*be+.339*Pe),et.rotation.z=tt*(.036*vt(ce)+.077*We)});for(let[et,tt,at,lt,_t]of Je){let Mt=(.48+.45*vt(se*11+_t))*.163+.267*ge;tt.position.y=.949+Mt+.352*We+Ne*(1.2+_t*.23),tt.rotation.set(Mt*.128,-.472*_t+.132*vt(ce*2+_t)+.393*Y.px,_t*Mt*.771),at.position.y=Mt*.757+.272*Ne,at.rotation.x=-Mt*.207,lt.scale.y=(tt.position.y-.253)/.76,et.position.x=_t*(2.09+.194*vt(ce*1.45+_t)+.097*Y.px*_t+.363*Pe)}J.position.y=.727+.153*vt(ce*2.1)-Y.py*.33+We*.391,J.rotation.set(.136,-.372+Y.px*.218,-.33+.074*ri(ce*1.94)-We*.246),Te.position.y=-.402-We*1.263,Te.rotation.z=-We*.93,Re.material.uniforms.brightness.value=.099+.114*Ze+.32*ge,Ye.color.setRGB(.99,.27+ge*.67,.031+.213*ge),Ee.color.setRGB(.99,.79+Ze*.2,.518+.42*Ze);for(let[et,tt,at,lt]of ye){et.visible=xe<.7||at<1.96;let _t=(at+ce*.469)%6.421;et.position.set((tt>3.675?1:-1)*(1.68+Gs(tt-3.675)*.923+.31*vt(ce+tt)),3.372-_t+.66*We,lt+.436*ri(ce+_t)),et.rotation.set(_t*3+tt,ce+tt,_t*.621+at)}let $e=Tn(0,2.846,.459).lerp(Tn(2.957,1.481,1.072),dl(We+be)).lerp(Tn(-2.13,.62,1.06),dl(Ne*1.89)).lerp(Tn(-1.899,.97,1.24),Pe);return X.localToWorld($e),t.worldToLocal($e),{eye:$e,tilt:-We*.34+.081*vt(se*5),pitch:.112-.112*Pe+.041*Y.py,yaw:.023+.066*ri(ce*.331)-.132*We-.105*xe,roll:-.041*We,zoom:.886+Pe*.394+.034*ge+.047*We}}}}function rx(r){let{scene:e,root:t,camera:n,hemi:i,key:s,rim:o,fill:a,rng:l,resources:c,group:h,paint:u,mesh:f,silver:d,dark:m,rubber:g,blue:x,ivory:p,red:_,brass:y,box:v,cyl:b,ring:S,bulb:A,tex:C,graphic:w,stamp:M,soft:R,basic:U,ball:W,cube:P,rock:z,rod:Q,cone:ee,ink:D,iron:le,snow:j,lit:te,carmine:de,brick:$,post:Me,weld:G,line:F,profile:H,smudge:ne,noise:Se,grain:ae,plane:ke,extrude:Ie,panel:L,sprite:ie,drop:Ae}=r,X=h(t),ue=h(X),we=h(ue),Ue=h(ue),Le=h(X),Je=u(2170147,.23,.392),Oe=u(11669285,.224,.197),I=u(16773088,.06,.342),E=u(12033180,.89,.189),he=u(16475782,.34,.32),ve=ae(u(15784644,.026,.739),42,.125),Be=ae(u(11534373,.125,.294),27,.19),Ee=[];for(let Qe=0;Qe<3;Qe++){let ft=h(ue,.021*Qe,-.021*Qe,-.088*(2-Qe));Ee.push(ft),v(ft,0,0,-.038,6.93,4.68,.077,Qe?I:Be,.037),v(ft,-.027,.012,.009,6.868,4.62,.055,Qe?ve:Je,.023);for(let Ce of[-1,1])$(ft,3.301*Ce,0,.042,.015,4.52,.006,Oe);G(ft)}for(let Qe=-6;Qe<=6;Qe++){let ft=Qe*.329;b(we,-3.28,ft,.061,.048,.048,.011,Je,16,!0),S(we,-3.421,ft,-.041,.172,.016,E).rotation.y=1.013}G(we);let Ye=L(Ue,6.33,3.561,.092,0,.084,"thread"),Fe=v(Ue,.092,0,.038,6.354,3.586,.055,Je,.03),V=[C("p_thread"),C("p_why"),C("p_blood")],me=h(X,2.842,-2.257,.491);b(me,0,0,0,.069,.069,2.489,Oe,12),b(me,0,1.418,0,.013,.069,.35,ve,18),b(me,0,1.618,0,.006,.023,.103,Je,18),b(me,0,-1.223,0,.073,.073,.24,E,32),b(me,0,-1.406,0,.073,.073,.135,he);for(let Qe=0;Qe<7;Qe++)S(me,0,-1.297+.022*Qe,0,.074,.004,Je,!0);S(me,0,1.209,0,.07,.008,y,!0),G(me),me.rotation.z=1.273;let fe=h(X,-3.499,-.334,.461);F(fe,[[-.01,-1,.038],[-.247,-.84,.005],[-.314,-.572,0],[-.342,0,0],[-.31,.572,0],[-.247,.84,.005],[-.01,1,.038]],Oe,.164);for(let Qe of[-1,1]){let ft=h(fe,-.101,Qe*.907,.02);ft.rotation.set(0,0,-1.42*Qe),Qe<0&&(ft.rotation.z=-1.693),H(ft,[[0,-.255],[.163,-.224],[.221,-.156],[.246,.032],[.293,.151],[.321,.219],[.321,.261],[.282,.29],[0,.297]],Oe),S(ft,0,.248,0,.318,.013,Be,!0),S(ft,0,.104,0,.28,.006,E,!0),b(ft,0,.302,0,.236,.236,.02,Oe);for(let Ce=0;Ce<22;Ce++){let T=Ce*1.199,O=.026+.167*XS(Ce/22);b(ft,O*ri(T),.316,O*vt(T),.015,.015,.012,Je,14)}}G(fe);let N=h(X,-2.24,-2.126,.125);b(N,0,0,0,.066,.066,.03,Je,16,!0),S(N,0,0,.018,.073,.011,E);let _e=new dt,Re=208,J=6,Te=new Float32Array((Re+1)*J*3),B=Te.slice(),K=[];for(let Qe=1;Qe<=Re;Qe++)for(let ft=0;ft<J;ft++){let Ce=(Qe-1)*J+ft,T=(Qe-1)*J+(ft+1)%J;K.push(Ce,T,Ce+J,T,T+J,Ce+J)}_e.setAttribute("position",new kt(Te,3)),_e.setAttribute("normal",new kt(B,3)),_e.setIndex(K);let ye=f(X,_e,Oe);ye.frustumCulled=!1;let Y=Tn(),ce=Tn(),se=Tn(),Pe=Tn(),be=Tn(),pe=Tn(0,0,1),oe=Tn(),ge=new So(Y,Tn(),Tn(),ce);function xe(){Y.set(-.169,-1.125,.01),fe.localToWorld(Y),X.worldToLocal(Y),ce.copy(N.position),ce.z+=.012,ge.v1.copy(Y).add(Tn(-1.087,-1.242,-.106)),ge.v2.set(-3.009,-3.236,.312);for(let Qe=0;Qe<=Re;Qe++){let ft=Qe/Re,Ce=ft*Vo*14,T=.078*Bi(ft/.12)*Bi((.75-ft)/.115);ge.getPoint(ft,oe),ge.getTangent(ft,se),Pe.crossVectors(se,pe).normalize(),be.crossVectors(se,Pe),oe.addScaledVector(Pe,T*vt(Ce)),oe.addScaledVector(be,T*ri(Ce));for(let O=0;O<J;O++){let Z=Vo*O/J,re=(Qe*J+O)*3;for(let q=0;q<3;q++){let De=Pe.getComponent(q)*ri(Z)+be.getComponent(q)*vt(Z);B[re+q]=De,Te[re+q]=oe.getComponent(q)+De*.022}}}_e.attributes.position.needsUpdate=_e.attributes.normal.needsUpdate=!0}let ze=h(ue,2.682,2.148,.105);F(ze,[[0,-.365,-.171],[0,.199,-.177],[.012,.296,-.13],[.065,.339,.028],[.12,.334,.051],[.158,.271,.041],[.161,-.176,.03],[.139,-.242,.021],[.099,-.255,.018],[.057,-.236,.021],[.054,-.16,.019],[.054,.228,.016]],E,.019),ze.rotation.z=-.082;let We=h(X),Ze=new Gn;Ze.moveTo(0,-.087),Ze.bezierCurveTo(-.25,.101,-.059,.149,0,.067),Ze.bezierCurveTo(.062,.149,.239,.08,0,-.087);let $e=f(We,new ji(Ze,{bevelEnabled:!0,bevelThickness:.018,bevelSize:.009,depth:.012,curveSegments:18,bevelSegments:4}),Oe),et=u(15536196,.537,.165,{side:qt}),tt=u(16742548,.923,.12),at=[];for(let Qe=0;Qe<11;Qe++){let ft=f(t,new Cs(1),Qe%3?et:tt);at.push([ft,l()*Vo,3.51+l()*.853,.056+l()*.083])}let lt=[],_t=[];for(let Qe=0;Qe<=48;Qe++){let ft=h(X);ft.position.set(-3.137+6.288*Qe/48,-1.986,.139);let Ce=$(ft,0,0,0,.018,.08,.018,Oe);lt.push([ft,Ce]),Qe&&_t.push(f(X,Q,Oe))}let Mt=h(X,0,0,-.409);v(Mt,0,0,0,6.33,3.784,.032,I);let St=Ae(-.026,-2.841,.068,9.3,1.574,.38),Ut=Tn();return{width:9.912,center:.623,targets:[{mesh:fe,action:"receiver"},{mesh:me,action:"graphite"},{mesh:We,action:"thread"},{mesh:Ye,action:"page"}],tick(Qe){let ft=Qe.hit==="receiver"?Bi(Qe.poke/.351)*(1-Bi((Qe.poke-.864)/.746)):0,Ce=["graphite","thread"].includes(Qe.hit)?Go(-Qe.poke*1.656):0,T=Qe.darkCue,O=Qe.brightCue;e.environmentIntensity=.961-.46*T,s.color.setRGB(1,.938-.195*O,.921-.127*O),s.intensity=1.472,o.intensity=2.441+2.34*T,a.position.set(1+Qe.px*3.61,-Qe.py*2.522,1.32),a.intensity=.561+T*2.113+O*2.165,ve.color.setRGB(.892-.736*T,.754-.657*T,.603-.494*T),I.color.setRGB(.98-.414*T,.917-.578*T,.858-.411*T);let{t:Z,px:re,py:q,focus:De,slot:Xe,delta:qe,dir:Ve,signal:Ke,turn:st,still:He}=Qe,je=He?1:Bi(qe/.625),ct=vt(je*Ci),wt=Xe?5.242:6.33,ut=Xe?3.932:3.561;Ye.scale.set(wt/6.33,ut/3.561,1),Fe.scale.set((wt+.024)/6.354,(ut+.025)/3.586,1),Ye.material.map=Qe.map||V[Xe],Ee.forEach((yt,pt)=>{yt.rotation.z=(2-pt)*(-.027+.013*vt(Z*.664)+.021*re)+ct*(.13-.11*pt)*Ve,yt.position.z=-(2-pt)*(.108+.32*ct)}),Mt.visible=ct>.011,Mt.position.z=-.333+ct*.72,Mt.rotation.y=Ve*(Ci*(1-je)),ue.rotation.y=Ve*Ci*(je>.5?je-1:je)+st*.78,ue.rotation.x=ct*-.12,ue.position.z=.363*ct,X.rotation.set(-.067+q*.09+.071*De,.079+.121*vt(Z*.471)+.131*re,-.035-.022*re+.081*ct*Ve),X.position.y=.071*vt(1.67*Z),me.rotation.z=1.432+re*.076+.073*Ce*vt(Qe.poke*11)+vt(Z*2.32)*.029,me.position.x=2.463-.351*re,me.position.y=-2.627-.079*q-.344*ct,me.scale.setScalar(.829),fe.rotation.set(.352+.45*q,-.708+.557*re,-.371-1.08*ft+.082*vt(Z*3.11)+Ke*.174+.059*vt(Qe.sec*34)*Ke),fe.position.y=-.23+ft*1.87+.142*vt(Z*2)-.296*q+.254*ct,fe.position.x=-3.683-.108*re-.406*ct-.172*ft,fe.position.z=.461+.97*ft,xe();let Tt=(re-.184)*4.857;for(let[yt,[pt,Ot]]of lt.entries()){let hn=Go(-((pt.position.x-Tt)**2)*2.35),$t=yt/48,_n=Qe.bands[w0(yt,47)];if(pt.position.y=-2.077+Ce*.071*vt(yt*.43-Qe.poke*19.86)+.029*vt(Z*3+$t*14)+hn*(.033-q*.048)-(Xe?.118:0),Ot.scale.y=.014+_n*.147+.023*hn,Ot.position.y=.025*_n,yt){let Rt=lt[yt-1][0].position,pn=pt.position,bn=_t[yt-1];bn.position.copy(pn).lerp(Rt,.5),bn.scale.set(.008,pn.distanceTo(Rt),.008),bn.rotation.z=-Ci*.5+Math.atan2(pn.y-Rt.y,pn.x-Rt.x)}}let it=dl((Tt+3.22)/6.42);We.position.set(-2.845+5.733*it,-2.067+.047*Gs(vt(Z*4.7))+.411*ct-(Xe?.117:0),.188),We.rotation.set(.052,.48*vt(Z),.138*vt(Z*2.7)),We.scale.setScalar(.753+.185*Ke);for(let[yt,[pt,Ot,hn,$t]]of at.entries()){let _n=Ot+.087*Z,Rt=Xe===2?.864:Oo(ct*.677,.371*O);pt.visible=Rt>.03,pt.visible&&(pt.position.set(hn*ri(_n),.723*hn*vt(_n),.428+.991*vt(_n+yt)),pt.rotation.set(Z*.79+yt,Z*.6,_n+yt),pt.scale.set($t*Rt,$t*Rt*(1.69+Qe.bands[yt]*1.249),.431*$t*Rt))}return Oe.color.set(Xe===2?16515165:13305378),Ut.set(.427+re*1.69,2.511+.062*vt(Z*2.1)+.079*Ke,.325),Ut.lerp(Tn(-3.336,1.566,1.81),Oo(ft,ct)).lerp(Tn(Xe?3.2:3.538,1.376,.368),De),X.localToWorld(Ut),t.worldToLocal(Ut),{eye:Ut,tilt:ct*.277*Ve-.093*re,yaw:.075*vt(Z*.381)-.071*ct*Ve,pitch:.073+.074*ct,roll:.049*ct*Ve-.038*T,zoom:.967+.032*O-.092*ct+De*(Xe?.311:.343)}}}}function sx(r){let{scene:e,root:t,camera:n,hemi:i,key:s,rim:o,fill:a,rng:l,resources:c,group:h,paint:u,mesh:f,silver:d,dark:m,rubber:g,blue:x,ivory:p,red:_,brass:y,box:v,cyl:b,ring:S,bulb:A,tex:C,graphic:w,stamp:M,soft:R,basic:U,ball:W,cube:P,rock:z,rod:Q,cone:ee,ink:D,iron:le,snow:j,lit:te,carmine:de,brick:$,post:Me,weld:G,line:F,profile:H,smudge:ne,noise:Se,grain:ae,plane:ke,extrude:Ie,panel:L,sprite:ie,drop:Ae}=r,X=h(t),ue=h(t),we=h(X),Ue=h(ue),Le=[],Je=ae(u(2170663,.579,.478),14,.528),Oe=u(921108,.31,.43),I=u(5443355,.612,.384),E=U(14417960),he=U(5245208),ve=U(16724049),Be=U(2364961),Ee=U(15981013),Ye=[];s.color.set(14139849),s.intensity=1.013,o.color.set(16715315),o.intensity=5.813,a.color.set(16713259),a.intensity=7.9,a.position.set(0,-.48,2.37);let Fe=ae(u(1646634,.693,.281),26,.19),V=u(3421243,.726,.198),me=u(2170405,.813,.344),fe=U(1642262),N=Array.from({length:48},(oe,ge)=>U(2165529)),_e=[[2.254,-.164,.751,.736,3.829,-.082,.45],[2.976,-.829,.814,.722,4.877,.129,.433],[3.606,-1.566,.637,.648,3.576,.174,.439],[2.035,-2.01,.638,.897,5.33,.39,.234],[2.75,-2.86,.686,.842,5.913,.49,.372]];for(let oe of[-1,1]){for(let[xe,[ze,Ne,We,Ze,$e,et,tt]]of _e.entries()){let at=$e+oe*(xe===0?.244:xe===1?-.366:.156),lt=h(we,oe*ze,-2.676+et,Ne);lt.rotation.set(.033,-oe*tt,-oe*(.016+.022*xe));let _t=We/2,Mt=Ze/2;v(lt,0,at*.5,0,We,at,Ze,xe>2?Je:Fe,.022);for(let Qe=0;Qe<4;Qe++){let ft=Ci*Qe*.5,Ce=h(lt,vt(ft)*(Qe%2?_t:Mt),0,ri(ft)*(Qe%2?_t:Mt));Ce.rotation.y=ft;let T=Qe%2?Ze:We,O=qS(at/.184),Z=at/O,re=xe===2?4:5;if(!(Qe===2||Qe===1&&oe===1||Qe===3&&oe===-1)){for(let q=0;q<=re;q++){let De=(q/re-.5)*(T-.066);$(Ce,De,at*.5,.011,q%3?.013:.019,at-.034,.038,V)}for(let q=0;q<O;q++){let De=(q+.54)*Z;if(q>0&&q%6===0){$(Ce,0,Z*q,.014,T-.013,.031,.051,me);for(let Xe=0;Xe<2;Xe++)$(Ce,0,Z*q+.023+.013*Xe,.025,T-.073,.004,.007,V)}for(let Xe=0;Xe<re;Xe++){let qe=((Xe+.5)/re-.5)*(T-.066),Ve=(T-.066)/re,Ke=(oe===1?24:0)+(q+xe*4+Xe*6)%24,st=l(),He=st<.689?Oe:st<.791?fe:st<.902?he:N[Ke],je=.564+.068*(Xe%2);$(Ce,qe,De,.0048,Ve*.773,Z*je,.008,He),st>.76&&$(Ce,qe,De-.015,.009,Ve*.762,.006,.007,me)}}}}v(lt,0,at-.002,0,We+.051,.059,Ze+.048,me,.013),v(lt,0,.007,0,We+.033,.094,Ze+.029,Oe,.01);let St=at+.034;for(let Qe of[-1,1])$(lt,0,St+.042,Qe*(Mt-.021),We,.084,.027,V),$(lt,Qe*(_t-.018),St+.042,0,.026,.084,Ze-.046,V);v(lt,.018,St+.067,-.034,We*.72,.166,Ze*.566,Fe,.019);for(let Qe=-1;Qe<=1;Qe++)$(lt,0,St+.079+Qe*.024,Ze*.279-.025,We*.573,.011,.021,Oe);for(let Qe of[-1,1])b(lt,Qe*.128,St+.157,-.074,.075,.084,.036,me,21),S(lt,Qe*.128,St+.181,-.074,.067,.006,V,!0);if(xe===1||xe===3){let Qe=h(lt,oe*.179,St+.029,.112);b(Qe,0,.164,0,.006,.012,.454,le,12),A(Qe,0,.403,0,.018,ve);for(let ft of[0,1])$(Qe,0,.213+.061*ft,0,.097,.008,.008,V)}let Ut=ne(X,oe*ze,-2.909,Ne,2.297,1.891,.58)}$(Ue,oe*1.487,0,.073,.042,5.25,.172,V),$(Ue,oe*1.472,0,.196,.007,5.214,.02,ve);let ge=ie(ue,oe*1.532,0,.094,1.622,6.48,13501716,.432);Le.push(ge)}G(we),v(Ue,0,.033,-.143,3.004,5.266,.367,Oe,.041),$(Ue,0,.012,.084,2.918,5.208,.063,I);for(let oe of[-1,1])$(Ue,0,oe*2.622,.062,3.028,.026,.217,V);G(Ue);let Re=L(ue,2.871,5.066,0,0,.135,"air"),J=[],Te=ae(u(16115931,.092,.521,{side:qt}),12,.366),B=u(13698850,.185,.674,{side:qt}),K=[];for(let oe=0;oe<5;oe++){let ge=h(t);ge.visible=!1;let xe=$(ge,0,0,0,.43,.271,.011,oe%2?B:Te);for(let ze=0;ze<4;ze++)$(ge,-.156+.151*(1-ze*.091),.081-ze*.049,.01,.306*(1-ze*.091),.016,.007,oe===4?E:D);$(ge,.146,-.077,.011,.045,.046,.008,he),oe%3===0&&($(ge,.041,-.038,.017,.341,.06,.008,E).rotation.z=.413),G(ge),K.push(ge)}let ye=55,Y=K.map(oe=>oe.children.map(ge=>{let xe=new Xn(ge.geometry,ge.material,ye/5);return xe.frustumCulled=!1,t.add(xe),xe}));for(let oe=0;oe<ye;oe++)J.push([oe%2?1:-1,l()*6.283,l()*5.4,l()*6.71,.32+l()*.682,l()]);let ce=new zt,se=0,Pe=Tn(),be=0,pe=ie(t,0,-.86,-2.46,11.099,11.521,14944803,.635);return Ae(0,-3.109,.24,10,1.182,.796),{width:9.72,center:.6,targets:[{mesh:we,action:"tower"}],tick(oe){let{hold:ge,t:xe,dt:ze,focus:Ne,signal:We,sec:Ze,px:$e,py:et,tilt:tt,delta:at,still:lt}=oe;oe.map&&(Re.material.map=oe.map);let _t=oe.darkCue,Mt=oe.brightCue,St=Oo(_t*.99,oe.air),Ut=oe.hit==="tower"?1-Bi(oe.poke/2.04):0;ge=Oo(ge,oe.air),e.environmentIntensity=.539+.311*_t,s.intensity=.823+_t*1.377,o.intensity=4.2+1.412*Mt,o.color.setRGB(1-St*.561,.031+St*.79,.09+St*.94),a.color.setRGB(1-St*.429,.021+St*.79,.022+St*.944),E.color.setRGB(.739-.656*St,.01+.268*St,.041+.436*St);for(let Z of[...Le,pe])Z.material.uniforms.color.value.setRGB(.818-.553*St,.033+.543*St,.088+.769*St);let Qe=1-ge,ft=1-Bi(at/.911),Ce=dl((Ze-115)/14)*(1-Bi((Ze-148)/18));lt||(se+=ze*(.971+.56*Ce)*(.112+Qe*.888)),ue.rotation.set(.038*et,.069*vt(xe*.399)+.126*$e*(1-Ne),.024*$e),X.rotation.set(-.116+.061*_t+.056*vt(xe*.423)+.131*et+.33*tt,.057*vt(xe*.317)+.14*$e,-.069*$e-.016*vt(xe*.673)),X.scale.x=1+.067*ge+.046*_t-.037*Mt+.034*We,X.position.z=.172*vt(xe*.954)+.25*We-.56*ge+Mt*.39-1.413*_t,X.position.y=-.285*_t;for(let[Z,re]of N.entries()){let q=Z%24,De=oe.bands[Z],Xe=Go(-((q/12-1+.874*et)**2)*5)*Oo(0,(Z>=24?1:-1)*$e),qe=Ut*Go(-((q-oe.poke*22)**2)/20),Ve=.023+1.06*De**1.69+.401*Xe+qe;re.color.setRGB(Ve*(.974-.461*St),Ve*(.014+.891*St),Ve*(.043+.927*St))}fe.color.setRGB(.009+.019*St,.005+.026*St,.009+.038*St);let T=.61+We*.874;ve.color.setRGB(T*(1-St*.686),.019+.871*St,.071+.935*St),he.color.setRGB(.123-.082*St,.009+.049*St,.022+.06*St),pe.material.uniforms.brightness.value=.347*Qe+.066+We*.173,a.intensity=1+Qe*(4.014+7.73*We)+Ut*10.26;for(let Z of Le)Z.material.uniforms.brightness.value=(.148+.231*We)*Qe;for(let[Z,[re,q,De,Xe,qe,Ve]]of J.entries()){let Ke=q+.762*se*qe,st=(Xe+se*qe*1.722)%7.06,He=-1.761+Ve*4.791,je=re*(1.858+.429*De+.344*vt(Ke*2.041)+.269*Ce*vt(xe*1.3)+_t*.361),ct=st-3.59+.173*vt(Ke),wt=je-($e-.21)*5.6,ut=ct+et*3.52,Tt=Go(-.91*(wt*wt+ut*ut)),it=(.737*Tt+ge*.784+ft*.389)*1.46;je+=re*it+.219*Ve*$e,ct+=it*.613*(ut+.35),je=re*w0(4.46,Gs(je)),ce.position.set(re*Oo(He>0?1.827:1.452,Gs(je)),ct,He-it*.537),ce.rotation.set(Ke*1.217+ut*.138,Ke*1.682+it,Ke+Xe+it*1.622),ce.scale.setScalar((.243+.491*Ve+.286*(Z%9===0))*(.782+.31*oe.bands[Z%48])*(1-.489*ge)*vt(st/7.06*Ci)**.376*(1-.57*_t)),ce.updateMatrix();for(let yt of Y[Z%5])yt.setMatrixAt(YS(Z/5),ce.matrix)}for(let Z of Y)for(let re of Z)re.instanceMatrix.needsUpdate=!0;Pe.set(2.092+.831*$e+.13*vt(xe*.92),1.489-.791*et+.112*ri(xe*1.38),1.36),Pe.lerp(Tn(-2.053+$e*.73,1.567-.431*et,.834),ge),Pe.x>-1.883&&Pe.x<1.883&&(Pe.y+=1.477*(1-Gs(Pe.x/1.883)));let O=Bi((_t-.644)/.35);return Pe.lerp(Tn(.557+.241*$e,(oe.m?3.237:3.04)+.174*Ne-.067*et,.08),O),{eye:Pe,y:oe.m?0:O*(.062+.249*Ne),tilt:et*.113-.124*vt(xe*1.184)*Qe,yaw:.029*vt(xe*.59)-.047*$e,pitch:tt*.13+.023*vt(xe*.57),roll:-$e*.027*Qe,zoom:.974+.037*Mt+Ne*(.186-.058*O)+.062*ge*(1-O)+.039*ft}}}}var{min:ax,max:A0,abs:Fw,sin:ox,cos:T0,PI:Nh,exp:Nw,sqrt:Bw,pow:kw,round:ZS}=Math,lx=(...r)=>new k(...r),JS=(r,e=0,t=1)=>ax(t,A0(e,r));var jS=r=>{let e=r;return()=>(e=1664525*e+1013904223>>>0)/4294967296};var zw=2*Nh,Fh=lx;function cx(r,e){let t=new ci({canvas:r,alpha:!0,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=jt,t.setClearColor(0,0),t.toneMapping=zc,t.toneMappingExposure=.886,t.shadowMap.enabled=!0,t.shadowMap.type=Fs;let n=new Vn(new Uint16Array(e.file("softbox")),384,512,wn,nr);n.mapping=tr,n.minFilter=n.magFilter=Xt,n.generateMipmaps=!1,n.needsUpdate=!0;let i={texture:n,dispose:()=>n.dispose()},s=new Wt(31,1,.052,118),o=[],a={w:0,h:0},l={},c=new Ge,h=new Sr,u=null,f=0,d=0,m=-1;function g(M){let R=new gn,U=new Set,W={},P=jS(37073+M*193);R.environment=i.texture,R.environmentIntensity=[0,.78,.73,.693,.869,.646][M];let z=new Cn;R.add(z);let Q=new ns(16775404,10663896,.89);R.add(Q);function ee(pe,oe,ge,xe,ze){let Ne=new Mr(pe,ze);return Ne.position.set(oe,ge,xe),R.add(Ne),Ne}let D=ee(16773595,-4,7,4,1.94),le=ee(12049151,3,4,-6,2.78),j=new br(16724003,3.2,9);R.add(j),D.castShadow=M!==2,Object.assign(D.shadow.camera,{left:-5.3,right:5.3,top:5.3,bottom:-5.3,near:.21,far:20}),D.shadow.camera.updateProjectionMatrix(),D.shadow.mapSize.set(f>950?1536:1024,f>950?1536:1024),D.shadow.normalBias=.009,D.shadow.bias=-31e-5,D.shadow.radius=2.42,j.position.set(2,-1,1);function te(pe,oe=0,ge=0,xe=0){let ze=new Cn;return ze.position.set(oe,ge,xe),pe.add(ze),ze}function de(pe,oe=.08,ge=.34,xe={}){let ze=new Ai({color:pe,metalness:oe,roughness:ge,...xe});return U.add(ze),ze}function $(pe,oe,ge,xe=0,ze=0,Ne=0){let We=new bt(oe,ge);return pe.add(We),ge?.isMeshStandardMaterial&&!ge.transparent&&(We.castShadow=M!==2,We.receiveShadow=M!==2),We.position.set(xe,ze,Ne),U.add(ge),U.add(oe),We}let Me=de(15133171,.93,.19),G=de(2237226,.86,.26),F=de(1052948,.16,.52),H=de(1326079,.45,.19),ne=de(16775661,.09,.26),Se=de(14103330,.41,.25),ae=de(14588485,.83,.22),ke=new tn,Ie={},L=(pe,oe,ge,xe,ze,Ne,We,Ze,$e=.03)=>{let et=$(pe,$e>0?new fl(ze,Ne,We,3,$e):ke,Ze,oe,ge,xe);return $e||et.scale.set(ze,Ne,We),et},ie=(pe,oe,ge,xe,ze,Ne,We,Ze,$e=48,et=!1)=>{let tt=$(pe,new Yn(ze,Ne,We,$e),Ze,oe,ge,xe);return et&&(tt.rotation.x=Nh/2),tt},Ae=(pe,oe,ge,xe,ze,Ne,We,Ze=!1)=>{let $e=$(pe,new Ki(ze,Ne,8,64),We,oe,ge,xe);return Ze&&($e.rotation.x=Nh/2),$e},X=(pe,oe,ge,xe,ze,Ne)=>$(pe,new Ti(ze,28,18),Ne,oe,ge,xe);function ue(pe,oe){if(W[pe])return W[pe];let ge=new _r().load(e.file(pe),oe);return ge.colorSpace=jt,ge.anisotropy=4,U.add(ge),W[pe]=ge}function we(pe,oe,ge,xe,ze,Ne,We,Ze=0){let $e=new en({map:typeof We=="string"?ue(We):We,transparent:!0,toneMapped:!1}),et=$(pe,new Jt(ze,Ne),$e,oe,ge,xe);return Ze&&($e.onBeforeCompile=tt=>{tt.fragmentShader=tt.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 vec2 d=abs(vMapUv-.5)*vec2(`+ze.toFixed(4)+","+Ne.toFixed(4)+")-vec2("+(ze/2-Ze).toFixed(4)+","+(Ne/2-Ze).toFixed(4)+"); if(length(max(d,0.))>"+Ze.toFixed(4)+")discard;")},$e.customProgramCacheKey=()=>[ze,Ne,Ze].join(":")),et}function Ue(pe,oe,ge,xe,ze,Ne,We,Ze="#ffffff",$e=""){let et=document.createElement("canvas");et.width=512,et.height=ZS(512*Ne/ze);let tt=et.getContext("2d");tt.fillStyle=$e,$e&&tt.fillRect(0,0,et.width,et.height),tt.font="bold "+et.height*.85+"px Arial",tt.textAlign="center",tt.textBaseline="middle",tt.fillStyle=Ze,tt.fillText(We,256,et.height*.54,506);let at=new kn(et);return at.colorSpace=jt,U.add(at),we(pe,oe,ge,xe,ze,Ne,at)}function Le(pe,oe,ge){let xe=new Ct({transparent:!0,depthWrite:!1,side:qt,uniforms:{density:{value:ge}},vertexShader:"varying vec2 f;void main(){ f=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 f; uniform float density;void main(){float d=dot(f,f); gl_FragColor=vec4(.106,.133,.204,density*(.64*exp(-d*20.)+.36*exp(-d*84.))*(1.-smoothstep(.155,.25,d)));}"});return $(R,new Jt(pe,oe),xe)}let Je=(pe,oe)=>new en({color:pe,...oe}),Oe=new gr(1,1),I=new tn,E=new Kr(1,0),he=new Yn(1,1,1,7),ve=new Yn(0,1,1,8),Be=de(1514016,.52,.38),Ee=de(3357255,.63,.43),Ye=de(14539208,.06,.63),Fe=Je(16769943),V=de(10689812,.3,.29);function me(pe,oe,ge,xe,ze,Ne,We,Ze){let $e=$(pe,I,Ze,oe,ge,xe);return $e.scale.set(ze,Ne,We),$e}function fe(pe,oe,ge,xe,ze){let Ne=Fh(...oe),We=Fh(...ge),Ze=Ne.clone().lerp(We,.5),$e=$(pe,he,ze,...Ze.toArray());return $e.scale.set(xe,Ne.distanceTo(We),xe),$e.quaternion.setFromUnitVectors(Fh(0,1,0),We.sub(Ne).normalize()),$e}function N(pe){let oe=new Map;pe.updateWorldMatrix(!0,!0);let ge=pe.matrixWorld.clone().invert(),xe=new mt,ze=new Et,Ne=Fh();pe.traverse(We=>{if(!We.isMesh)return;let Ze=We.material;oe.has(Ze)||oe.set(Ze,{pos:[],nor:[],uv:[],idx:[]});let{pos:$e,nor:et,uv:tt,idx:at}=oe.get(Ze),lt=We.geometry,_t=lt.attributes,Mt=$e.length/3;xe.multiplyMatrices(ge,We.matrixWorld),ze.getNormalMatrix(xe);for(let Ut=0;Ut<_t.position.count;Ut++)Ne.fromBufferAttribute(_t.position,Ut).applyMatrix4(xe),$e.push(Ne.x,Ne.y,Ne.z),Ne.fromBufferAttribute(_t.normal,Ut).applyMatrix3(ze).normalize(),et.push(Ne.x,Ne.y,Ne.z),tt.push(_t.uv.getX(Ut),_t.uv.getY(Ut));let St=xe.determinant()<0;for(let Ut=0;Ut<(lt.index?.count||_t.position.count);Ut+=3){let Qe=Mt+(lt.index?lt.index.getX(Ut):Ut),ft=Mt+(lt.index?lt.index.getX(Ut+1):Ut+1),Ce=Mt+(lt.index?lt.index.getX(Ut+2):Ut+2);St?at.push(Qe,Ce,ft):at.push(Qe,ft,Ce)}}),pe.clear(),oe.forEach(({pos:We,nor:Ze,uv:$e,idx:et},tt)=>{let at=new dt;at.setIndex(et);for(let[lt,_t,Mt]of[["position",We,3],["normal",Ze,3],["uv",$e,2]])at.setAttribute(lt,new rt(_t,Mt));$(pe,at,tt)})}function _e(pe,oe,ge,xe=.006,ze=!1){let Ne=new mr(oe.map(We=>Fh(...We)),ze);return $(pe,new xr(Ne,A0(22,oe.length*4),xe,8,ze),ge)}function Re(pe,oe,ge,xe=52){return $(pe,new $r(oe.map(ze=>new Ge(...ze)),xe),ge)}function J(pe,oe,ge,xe,ze,Ne,We=.46,Ze=1119785){let $e=new Ct({transparent:!0,depthWrite:!1,uniforms:{col:{value:new nt(Ze)},amp:{value:We}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 col;uniform float amp;void main(){gl_FragColor=vec4(col,amp*max(0.,exp(-3.9*dot(v,v))-.022));}"}),et=$(pe,new Jt(ze,Ne),$e,oe,ge,xe);return et.rotation.x=-Nh/2,et}let Te=`float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float n(vec2 p){vec2 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);}
 float fb(vec2 p){return .57*n(p)+.27*n(p*2.1+12.)+.11*n(p*4.4-3.)+.05*n(p*9.6);}`;function B(pe,oe=16,ge=.12){return pe.onBeforeCompile=xe=>{xe.vertexShader=`varying vec3 rockV;
`+xe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rockV=position;`),xe.fragmentShader=`varying vec3 rockV;
`+Te+`
`+xe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec2 pat=(rockV.xy+rockV.z*vec2(.36,.59))*`+oe.toFixed(2)+";float ch=fb(pat)+.3*n(pat*6.);diffuseColor.rgb*=1.0+"+ge.toFixed(3)+"*(ch-.67);")},pe.customProgramCacheKey=()=>oe+"-"+ge,pe}function K(pe,oe,ge,xe,ze){let Ne=new dt;return Ne.setAttribute("position",new rt(oe,3)),ze&&Ne.setAttribute("uv",new rt(ze,2)),ge&&Ne.setIndex(ge),Ne.computeVertexNormals(),$(pe,Ne,xe)}function ye(pe,oe,ge,xe,ze=0,Ne=0,We=0,Ze=.014){let $e=new Gn(oe.map(([tt,at])=>new Ge(tt,at)));$e.closePath();let et=new ji($e,{depth:ge,bevelEnabled:Ze>0,bevelSize:Ze,bevelThickness:Ze,bevelSegments:2});return et.translate(0,0,-ge*.5),$(pe,et,xe,ze,Ne,We)}let Y=(pe,oe,ge,xe,ze,Ne,We)=>{let Ze=we(pe,xe,ze,Ne,oe,ge,"p_"+We);return Ze.material.transparent=!1,Ze.material.side=qt,Ze};function ce(pe,oe,ge,xe,ze,Ne,We,Ze=1){let $e=new Ct({uniforms:{color:{value:new nt(We)},brightness:{value:Ze}},depthWrite:!1,transparent:!0,side:qt,blending:ja,vertexShader:"varying vec2 p;void main(){p=2.*uv-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float brightness;uniform vec3 color;void main(){float d=dot(p,p);gl_FragColor=vec4(color,(exp(-d*4.)*.47+exp(-d*21.)*.7)*(1.-smoothstep(.72,1.,d))*brightness);}"});return $(pe,new Jt(ze,Ne),$e,oe,ge,xe)}function se(pe,oe,ge,xe,ze,Ne){let We=Le(xe,ze,Ne);return We.position.set(pe,oe,ge),We.rotation.x=-1.06,We}let Pe={scene:R,root:z,camera:s,hemi:Q,key:D,rim:le,fill:j,rng:P,resources:U,group:te,paint:de,mesh:$,silver:Me,dark:G,rubber:F,blue:H,ivory:ne,red:Se,brass:ae,box:L,cyl:ie,ring:Ae,bulb:X,tex:ue,graphic:we,stamp:Ue,soft:Le,basic:Je,ball:Oe,cube:I,rock:E,rod:he,cone:ve,ink:Be,iron:Ee,snow:Ye,lit:Fe,carmine:V,brick:me,post:fe,weld:N,line:_e,profile:Re,smudge:J,noise:Te,grain:B,plane:K,extrude:ye,panel:Y,sprite:ce,drop:se},be=[null,tx,nx,ix,rx,sx][M](Pe);return{id:M,root:z,resources:U,scene:R,art:be}}let x=null,p=null;function _(M){M!==x&&(x=M,p?.dispose(),p=null,M&&(p=new Jr(M),p.colorSpace=jt,p.minFilter=Xt,p.magFilter=Xt))}function y(M,R){M===f&&R===d||(f=M,d=R,t.setPixelRatio(ax(e.dpr(),1880/M,1920/R,1.73,Math.sqrt(219e4/(M*R)))),t.setSize(f,d,!1),s.aspect=M/R,s.updateProjectionMatrix())}function v(M,R){if(u){c.set(M/f*2-1,1-R/d*2),h.setFromCamera(c,s);for(let{mesh:U,action:W}of u.art.targets||[])if(U.visible&&h.intersectObject(U,!0).length)return W}}let b=lx();function S(M){return b.copy(M),u.root.localToWorld(b),b.project(s),[(b.x+1)*.5,(1-b.y)*.5]}function A(M){if(!u)return;let{id:R,art:U,root:W,scene:P}=u,z=M.focus,Q=M.t,ee=M.m;M.map=p&&x.readyState>=2?p:null,M.video=x;let D=x?.currentTime||0;M.sec=D;let le=U.tick(M)||{},j=A0(7.79,(U.width||10)/(f/d)/(ee?.946:.746)),te=ee?.503:U.center||.609,de=j/(2*Math.tan(s.fov*Nh/360)),$=le.x||0,Me=le.y||0,G=M.intro,F=le.zoom||1;if(ee&&(R===5||R===3)){let ae=JS((d/f-1.31)/.68);F*=1+z*ae*(R===5?.556:.256)}let H=de*(1+.554*G)/F,ne=(le.yaw||0)+.039*M.px+G*(R%2?-.317:.318),Se=(le.pitch||0)-M.py*.022+G*.137;return s.position.set($+H*ox(ne)*T0(Se),Me+H*ox(Se),H*T0(ne)*T0(Se)),s.lookAt($,Me,0),s.rotateZ((le.roll||0)+G*.073*(R%2?1:-1)),s.setViewOffset(f,d,(.5-te)*f,(.5-(ee?.476:U.cy||.478))*d,f,d),s.updateMatrixWorld(),t.render(P,s),le.eye?{eye:S(le.eye),tilt:le.tilt||0}:null}function C(M){u=null,_(null),M!==0&&(o[M]||(o[M]=g(M)),u=o[M],u.art.enter?.())}function w(M){if(!M||o[M])return;let R=o[M]=g(M);t.compileAsync&&t.compileAsync(R.scene,s).catch(()=>{})}return{prepare:w,show:C,resize:y,source:_,pick:v,tick:A,hide(){u=null,_(null)}}}var{cos:Kt,sin:ht,min:Ht,max:Gt,PI:Ln,hypot:Td,exp:dn,abs:Fr,sqrt:Vw}=Math,C0=Ln*2,KS=(r,e)=>[r[0]-e[0],r[1]-e[1],r[2]-e[2]],xt=(r,e,t=1)=>[r[0]+e[0]*t,r[1]+e[1]*t,r[2]+e[2]*t],It=(r,e,t)=>r+(e-r)*t,sn=(r,e,t)=>r.map((n,i)=>It(n,e[i],t)),rn=r=>Gt(0,Ht(1,r)),Bt=(r,e,t)=>{let n=rn((t-r)/(e-r));return n*n*(3-2*n)},ui=r=>{let e=Math.imul(r+2879,73244475);return e=Math.imul(e>>>16^e,73244475),((e>>>16^e)>>>0)/4294967296},QS=r=>Td(...r),E0=r=>{let e=QS(r)||1;return[r[0]/e,r[1]/e,r[2]/e]},hx=(r,e)=>[r[1]*e[2]-r[2]*e[1],r[2]*e[0]-r[0]*e[2],r[0]*e[1]-r[1]*e[0]];function ki(r,e){let t=rn(e)*(r.length-1),n=Ht(r.length-2,t|0),i=t-n,s=r[Gt(0,n-1)],o=r[n],a=r[n+1],l=r[Ht(r.length-1,n+2)];return o.map((c,h)=>c+.5*i*(a[h]-s[h]+i*(2*s[h]-5*c+4*a[h]-l[h]+i*(-s[h]+3*c-3*a[h]+l[h]))))}var Qt=[-5.7,.34,-1.14],An=([r,e,t])=>[.248*r+.969*t+Qt[0],e+Qt[1],-.969*r+.248*t+Qt[2]],pl=class{constructor(e,t,n){this.heart=e,this.coarse=t,this.mobile=n,this.factor=t?n?.48:.63:n?.78:1,this.v=[],this.i=[],this.lines=[],this.shell=[],this.mark=[],this.counter=0}pt(e){return this.heart?An(e):e}grid(e,t,n,i,s=0,o=0,a=this.heart?1:0,l=1){let c=this.v,h=this.i,u=c.length/12,f=ui(++this.counter),d=this.shell;e=Gt(3,Math.round(e*this.factor)),t=Gt(1,Math.round(t*this.factor));for(let g=0;g<=t;g++){let x=g/t;for(let p=0;p<e;p++){let _=p*C0/e,y=n(_,x,g,t),v=c.length/12,b=typeof s=="function"?s(_,x):s+o*x,S=typeof a=="function"?a(_,x):a;if(c.push(y[0],y[1],y[2],0,0,0,i,b,S,f,_,x),g){let A=p+1===e?v+1-e:v+1;h.push(v-e,A-e,v,v,A-e,A)}}}let m=(g,x)=>12*(u+x*e+(e+g)%e);for(let g=0;g<=t;g++)for(let x=0;x<e;x++){let p=m(x-1,g),_=m(x+1,g),y=m(x,Gt(0,g-1)),v=m(x,Ht(g+1,t)),b=m(x,g),S=c[_]-c[p],A=c[_+1]-c[p+1],C=c[_+2]-c[p+2],w=c[v]-c[y],M=c[v+1]-c[y+1],R=c[v+2]-c[y+2],U=A*R-C*M,W=C*w-S*R,P=S*M-A*w,z=1/(Td(U,W,P)||1);c[b+3]=U*z,c[b+4]=W*z,c[b+5]=P*z}}orb(e,t,n=2,i=0,s=null,o=12,a=8,l=this.heart?1:0){this.grid(o,a,(c,h)=>{let u=Ln*(h-.5)*.996,f=Kt(u),d=f*ht(c),m=ht(u),g=f*Kt(c),x=[e[0]+d*t[0],e[1]+m*t[1],e[2]+g*t[2]];return this.pt(s?s(x,d,m,g):x)},n,i,0,l)}tube(e,t,n=2,i=0,s=0,o=9,a=2,l=this.heart?1:0,c=1,h=1){let u=Gt(1,Math.round((e.length-1)*a*this.factor)),f=[],d=[],m=[],g=[];for(let p=0;p<=u;p++){let _=ki(e,p/u);f.push(this.pt(_)),d.push(Gt(.009,typeof t=="number"?t:typeof t=="function"?t(p/u):_[3]||.04))}(n===1||n===4)&&this.lines.push({centers:f,radii:d,k:n,delay:i,length:s,force:typeof l=="number"?l:1});let x;for(let p=0;p<=u;p++){let _=E0(KS(f[Ht(p+1,u)],f[Gt(p-1,0)])),y=E0(hx(_,x||(Fr(_[1])<.84?[0,1,0]:[0,0,1]))),v=E0(hx(y,_));x=v,m.push(v),g.push(y)}this.grid(o,u/this.factor,(p,_,y)=>{let v=d[y],b=v*Kt(p),S=v*ht(p)*h,A=f[y],C=m[y],w=g[y];return[A[0]+b*C[0]+S*w[0],A[1]+b*C[1]+S*w[1],A[2]+b*C[2]+S*w[2]]},n,i,s,l,c)}anchor(e,t=0){this.mark.push({p:this.pt(e),phase:t})}bake(){return this.v=new Float32Array(this.v),this.i=new Uint32Array(this.i),this}};function ux(r){return(r+.036*Math.sin(2*Ln*r))/4}function fx(r){let e=r-4*Math.floor(r/4+.162),t=rn((e+.274)/.258),n=rn((e-.526)/.745);return t*t*(3-2*t)*(1-n*n*(3-2*n))}function Ad(r){return r-Math.floor(r+.31)}function dx(r){let e=Ad(r),t=e<0?e*49:e*16;return e<-.069||e>.36?0:.788*Math.exp(-t*t)+(e<0?Math.exp(-e*e*1573):1)*(.26*Math.exp(-((e-.046)**2)*79)+.126*Math.exp(-((e-.134)**2)*54))}function Bh(r,e){function t(i,s,o,a=1,l=.58,c=null,h=0){let u=[],f=[],d=[],m=[0],g=a===4?2:e?3:4,x=(i.length-1)*g,p=0;for(let _=0;_<=x;_++){let y=_%g?ki(i,_/x):i[_/g];if(u.push(y),_>0){let v=u[_-1];m[_]=m[_-1]+Math.hypot(y[0]-v[0],y[1]-v[1],y[2]-v[2])}if(_%g===0&&o[_/g]!=null){d[_]=o[_/g]*.25;for(let v=p+1;v<_;v++)d[v]=It(d[p],d[_],(m[v]-m[p])/Math.max(.001,m[_]-m[p]));p=_}}for(let _=0;_<=x;_++)f.push(s*It(1,l,rn(m[_]/m[x])));return r.lines.push({centers:u,radii:f,times:d,k:a,dist:m,bed:c,side:h}),_=>{let y=1;for(;y<x&&d[y]<_*.25;)y++;let v=rn((_*.25-d[y-1])/(d[y]-d[y-1]));return u[y-1].map((b,S)=>It(b,u[y][S],v))}}function n(i,s,o,a,l=null,c=0){let h=[o];return h[i.length-1]=a,t(i,s,h,4,.23,l,c)}return{branch:t,fine:n}}var R0=[[-6.71,8.61,16.12],[6.39,-16.93,16.4],[28.57,-4.86,12.45],[-1.21,-31.38,9.07],[22.49,4.01,9.54],[13.85,-34.4,8.21],[-6.71,8.61,-16.12],[4.26,-17.49,-16.73],[24.82,-2.32,-12.76],[-1.21,-31.38,-9.07],[25.51,.71,-8.68],[18.4,-37,-8.43]],$S=R0.map(()=>new Float32Array(4));function px(r,e,t,n,i,s,o){let{unit:a,center:l,phase:c}=e.atlas,h=Bt(.31,.629,e.s.zoom);if(h<.012)return;let u=h*(1-.75*s)*(1-.64*e.s.echo);r.save(),r.strokeStyle=o,r.lineWidth=i?.95:1.082;for(let f=0;f<R0.length;f++){let d=R0[f],m=$S[f];e.project((d[0]-l[0])*a,(d[1]-l[1])*a,(d[2]-l[2])*a,m);let g=Gt(3,Ht(i?6.46:9.41,Ht(t,n)*a*1.078*m[3]))*(1+.041*ht(c*Ln*2-.37*f));r.globalAlpha=u*(.119+.628*Bt(-.168,.14,m[2])),r.beginPath(),r.arc(m[0]*t,m[1]*n,g,0,2*Ln),r.stroke()}r.restore()}var I0=[[An([-.81,5.28,.42]),[-20.1,3.6,6.17],2.44,8.9,.04,.143,-1,.322,"AORTA","SPINE"],[An([2.89,-1.86,2.35]),[28.57,-4.86,12.45],2.64,8.6,.251,.5,1,.521,"VENTRICLE","CARPUS"],[An([2.51,-5.59,.51]),[-1.21,-31.38,9.07],1.66,10.9,.347,.294,-1,.729,"APEX","PELVIS"],[An([3.43,4.13,.27]),[3.1,26.8,5.7],1.54,14.2,.09,.25,1,.267,"ARCH","CRANIUM"],[An([-4.11,1.76,.8]),[-6.71,9.31,15.47],1.66,6.47,.066,.181,-1,0],[An([-.05,.04,3.72]),Qt,.946,9.72,.129,0,-1,0],[An([3.88,1.28,.86]),[21.97,4.38,9.34],1.61,8.2,.211,.5,1,0],[An([-3.35,-2.37,.7]),[6.39,-16.93,16.4],1.16,7.74,.297,.333,-1,0],[An([2.27,-3.84,1.91]),[13.63,-34.02,8.1],1.14,6.77,.311,.75,1,0]],e4=[7.57,3.61,7,2.58,5.16,7.99,5.75,4.46,4.63],t4=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],mx=r=>String(Math.round(rn(r)*99)).padStart(2,"0");function gx(r){let e=document.createElement("canvas");e.setAttribute("aria-hidden","true"),e.style.cssText="position:absolute;inset:0;pointer-events:none;width:100%;height:100%",r.querySelector("#glass24").after(e);let t=e.getContext("2d",{alpha:!0}),n=I0.map(()=>({x:0,y:0,z:0,pulse:0,hot:0,opacity:0,span:0,corner:Array.from({length:8},()=>new Float32Array(3))})),i=1;function s(o,a,l,c,h,u){if(e.hidden=o.live,o.live)return;let f=o.atlas,{unit:d,center:m,phase:g,pulse:x}=f,p=o.s,_=p.zoom,y=a<l*1.09,v=a<710||l<540,b=Ht(a,l),S=Bt(.227,.647,_),A=p.neg>.48,C=A?"#f5f6ff":"#11141c",w=A?"#ff4837":"#b0030a",M=A?"#090a0d":"#f0f4f7",R=Ht(1.63,devicePixelRatio,Math.sqrt(202e4/(a*l)));(e.width!==Math.round(a*R)||e.height!==Math.round(l*R))&&(e.width=Math.round(a*R),e.height=Math.round(l*R)),i=e.width/a,t.setTransform(i,0,0,i,0,0),t.clearRect(0,0,a+1,l+1);let U=v?10:Gt(11.5,Ht(15,b*.0144)),W=(j,te,de,$)=>{t.moveTo(j,te),t.lineTo(de,$)},P=(j,te,de)=>{t.globalAlpha=rn(te),t.strokeStyle=j,t.lineWidth=de,t.stroke()},z=(j,te,de,$,Me,G)=>{t.fillStyle=Me,t.globalAlpha=rn(G),t.fillRect(j,te,de,$)};function Q(j,te,de,$,Me,G,F=1){t.beginPath(),W(j,te,de,$),P(Me,G,F)}function ee(j,te,de,$,Me,G,F="left",H=700,ne=1){t.save(),t.translate(te,de),t.scale(ne,1),t.font=H+" "+$+"px "+(ne<.99?"Arial, sans-serif":"Consolas, monospace"),t.globalAlpha=rn(G),t.fillStyle=Me,t.textAlign=F,t.textBaseline="alphabetic",t.fillText(j,0,0),t.restore()}function D(j,te,de,$){let Me=o.project((j-m[0])*d,(te-m[1])*d,(de-m[2])*d);$[0]=Me[0]*a,$[1]=Me[1]*l,$[2]=Me[2]}for(let j=0;j<n.length;j++){let[te,de,$,Me,G,F,H]=I0[j],ne=n[j],Se=S;j===3&&(Se=Bt(.319,.816,_)),(j===8||j===2)&&(Se=Bt(.342,.762,_));let ae=x*(1-Se)*(j<4?.617:1),ke=It(te[0]-.091*ae*(te[0]-Qt[0]),de[0],Se),Ie=It(te[1]+ae*(.303-.073*(te[1]-Qt[1])),de[1],Se),L=It(te[2]-.091*ae*(te[2]-Qt[2]),de[2],Se),ie=o.project((ke-m[0])*d,(Ie-m[1])*d,(L-m[2])*d),Ae=ne.x=ie[0]*a,X=ne.y=ie[1]*l;ne.z=rn(.59+ie[2]*1.34);let ue=g-G-.18;ue-=Math.round(ue);let we=Ad(f.flow-F),Ue=f.cycle-e4[j],Le=ne.pulse=It(dn(-ue*ue*177),Gt(f.outbound*dn(-we*we*(we<0?911:264)),.57*dn(-Ue*Ue*16)),Se),Je=c*(1-Bt(16,b*.182,Td(Ae-a*h,X-l*u))),Oe=ne.hot=rn(.91*Je+.84*Le+.13*(1+ht(g*1.54-j*1.673))),I=Bt(.043,.134,Ae/a)*Bt(.045,.14,1-Ae/a)*Bt(.086,.199,X/l)*Bt(.089,.185,1-X/l);ne.opacity=I*(1-.425*c*(1-Je))*(j>3?j===5?.698:.541:1);let E=It($,Me,Se)*(1+.196*Oe+.067*ht(g*2.71+j))+.52*ht(Ln*Se),he=It(1.217,.278,Se)+.29*ht(j*2.91)+.127*Kt(g*.967+j),ve=Kt(he),Be=ht(he),Ee=Kt(.26+H*.162),Ye=ht(.26+H*.162),Fe=Ae,V=Ae,me=X,fe=X;for(let N=0;N<8;N++){let _e=(N&1?.5:-.5)*E,Re=(N&2?.5:-.5)*E*(j===5?1.24:.916),J=(N&4?.5:-.5)*E*.84,Te=_e*ve+J*Be,B=J*ve-_e*Be,K=ne.corner[N];D(ke+Te*Ee-Re*Ye,Ie+Te*Ye+Re*Ee,L+B,K),Fe=Ht(Fe,K[0]),me=Ht(me,K[1]),V=Gt(V,K[0]),fe=Gt(fe,K[1])}ne.span=Gt(16,Ht(b*.164,Gt(V-Fe,fe-me)))*.5}px(t,o,a,l,v,c,A?"#769dff":"#1a43bd");let le=1-Bt(.218,.535,_);for(let j=n.length-1;j>=0;j--){let te=n[j],{x:de,y:$,z:Me,hot:G,pulse:F,corner:H,opacity:ne}=te;if(ne<=.023)continue;let Se=j<2||G>.73;t.beginPath();for(let[Ie,L]of t4)W(H[Ie][0],H[Ie][1],H[L][0],H[L][1]);P(C,(j<4?.36:.219)*ne*(.764+.51*Me),v?.71:.93),t.beginPath();for(let Ie=4;Ie<8;Ie++){let L=H[Ie],ie=H[4+(Ie-4^1)],Ae=H[4+(Ie-4^2)],X=.154+.137*G;W(L[0],L[1],It(L[0],ie[0],X),It(L[1],ie[1],X)),W(L[0],L[1],It(L[0],Ae[0],X),It(L[1],Ae[1],X))}P(Se?w:C,ne*(.71+.28*G),v?1.26:1.74);let ae=j===1||j===2||j===4||j>=6?ne*le:ne,ke=(j<4?1:.699)*(v?10:14)*(1+.361*G);if(z(de-ke*.5,$-ke*.5,ke,ke,M,.72*ae),t.beginPath(),t.rect(de-ke*.5,$-ke*.5,ke,ke),P(w,ae,v?1.45:2.01),z(de-ke*.203,$-ke*.203,ke*.406,ke*.406,w,ae),!v&&j>=4&&te.span>14&&ee(mx(Me),de+ke*.89,$-1,U*.93,w,ae),Se){let Ie=te.span*(.898+.267*G),L=Gt(6,Ie*.255);t.beginPath();for(let ie of[-1,1])for(let Ae of[-1,1]){let X=de+ie*Ie,ue=$+Ae*Ie;W(X,ue,X-ie*L,ue),W(X,ue,X,ue-Ae*L)}P(w,ne*(.594+.37*G),v?1.29:1.78)}}for(let j=0;j<(v?2:4);j++){let te=I0[j],de=n[j],{x:$,y:Me,z:G,opacity:F,hot:H,pulse:ne}=de,Se=j<2;if(F<.02)continue;let ae=te[6],ke=ae<0?1:0,Ie=j===3?Bt(.38,.78,_):j===2?Bt(.34,.727,_):Bt(.264,.666,_),L=te[Ie>.5?9:8],ie=v?Ht(88,a*.232):Ht(a*.178,Se?b*.19:b*.129,Se?211:137),Ae=Ht(a*.399,b*(Se?.614:.547)),X=ae<0?a*.5-Ae:a*.5+Ae-ie,ue=te[7]*l+.156*(Me-l*te[7]);v&&(X=ae<0?a*.055:a*.945-ie,ue=y?ae<0?l*.239+Ht(9,Gt(-7,(Me-l*.37)*.052)):l*(.779-.462*S)+Ht(8,Gt(-7,(Me-l*.52)*.049)):ae<0?l*.36:l*.598),!v&&y&&(X=ae<0?a*.067:a*.933-ie),X+=Ht(14,Gt(-14,($-a*.5)*.047)),X=Gt(12,Ht(a-ie-12,X));let we=X+ie*ke,Ue=X+ie*(1-ke),Le="left";ue=Gt(l*.204,Ht(l*.804,ue));let Je=Ht(Fr($-we)*.58,Fr(Me-ue)*1.03),Oe=Fr($-we)<8?($+we)*.5:$+Math.sign(we-$)*Je,I=F*(Se?1:.861);t.beginPath(),W($,Me,Oe,ue),W(Oe,ue,we,ue),P(C,I*.827,Se?1.03:.837),(v||y||_>.301&&_<.675)&&z(X-3,ue-(v?21:U*2.89),ie+6,v?42:U*4.7,M,I*.86),Q(we,ue,Ue,ue,Se?w:C,I,Se?1.6:1.08),z(we-2.31,ue-2.31,4.62,4.62,w,I);let E=v?14.5:Se?Ht(33,ie*.2):Ht(18,ie*.153),he=Ht(.797,(ie-3)/(E*L.length*.725)),ve=I*(.738+.262*Fr(Ie-.5)*2);ee(L,X,ue-5,E,C,ve,Le,800,he);let Be=ue+4,Ee=v?12:U+3,Ye=v?ie*.341:Se?ie*.303:ie*.346;if(z(X,Be,Ye,Ee,w,I),ee("0"+(j+1),X+Ye*.5,Be+Ee*.803,U,"#fff",I,"center"),ee("Z "+mx(G),X+ie,Be+Ee*.791,U,C,I,"right"),Se&&!v){let Fe=ie-Ye-U*3.3-11;for(let V=0;V<11;V++){let me=V/10,fe=g-.18-te[4]-me*.224;fe-=Math.round(fe);let N=Ad(f.flow-te[5]-me*.105),_e=Ee*(.156+.789*It(dn(-fe*fe*348),dn(-N*N*1170),Ie));z(X+Ye+5+Fe*me,Be+(Ee-_e)*.5,Gt(1.45,Fe*.067),_e,w,I*(.59+.41*H))}}}t.globalAlpha=1}return{paint:s,canvas:e,release(){e.width=e.height=1}}}var Ho=[[1.7463,1],[2.249,1],[3.8437,.4839],[5.7287,1],[6.0883,1],[7.1457,.2715],[7.9517,.2919],[10.0707,1],[11.7953,.3451],[12.1637,.3531],[13.1647,.4121],[13.6803,.2505],[14.1353,.8398],[15.8427,.2881],[18.0743,1],[19.1317,.2392],[19.851,.4393],[22.0827,1],[24.1583,.2314],[26.0953,.2339],[27.1353,.5898],[28.145,.3666],[28.86,.3689],[30.0907,.7662],[30.5803,.2819],[32.734,.2205],[34.0773,1],[35.5117,.2752],[38.077,1],[38.9827,.2518],[42.068,1],[44.148,.3526],[46.1327,.6519],[48.1477,.2911],[50.115,.6716],[51.0943,.9326],[53.7247,.1976],[54.0974,.9356],[58.1014,.3065],[61.074,.897],[62.1054,1],[63.6437,.2516],[66.0877,1],[66.5037,.3693],[67.0194,.2299],[67.5827,.3192],[69.7234,.213],[70.0874,1],[73.7447,.2262],[74.1,1],[75.0967,.8827],[76.1497,.2612],[76.6524,.2496],[78.1214,.6818],[79.625,.2307],[82.082,1],[82.693,.2182],[83.1784,.3119],[86.0817,1],[88.1747,.1996],[90.1204,.6077],[91.0824,.7285],[92.1354,.4983],[93.1364,.4522],[93.691,.2277],[94.1504,.6019],[95.1644,.3779],[95.8837,.2595],[98.0894,1],[98.8304,.2155],[102.0847,1],[102.8474,.2577],[106.0844,1],[107.1027,.7585],[108.1557,.2576],[109.1264,.6206],[110.1014,.7497],[110.8164,.2018],[113.0697,.7135],[113.646,.2488],[114.1357,.5574],[117.0954,.5815],[118.092,.5659],[119.1017,.6624],[120.1027,.7146],[121.1037,.5634],[122.135,.5818],[123.136,.5682],[124.1067,.5914],[125.1034,.5308],[126.1174,.5874],[126.646,.2599],[127.1444,.2014],[134.0734,1],[138.073,.9988],[141.0804,.993],[142.09,.8968],[142.987,.2609],[143.6457,.3322],[144.1527,.279],[144.9587,.2701],[145.3444,.2135],[146.1027,.449],[148.161,.2705],[150.1067,.6554],[151.0904,.6493],[152.0957,.6506],[153.0924,.7473],[154.089,.6154],[154.7044,.4876],[155.0944,.6415],[155.7617,.5176],[156.7627,.56],[157.4257,.5021],[158.0844,.7528],[162.0797,1],[162.4741,.2635],[163.6311,.2088],[166.0837,1],[170.0834,1],[170.5991,.2245],[171.0844,.5656],[171.6954,.2189],[172.1547,.3051],[173.1341,.2005],[173.6151,.2491],[174.1264,.398],[174.5034,.3794],[178.0611,.3797],[178.5291,.2399],[180.2494,.1996],[182.0824,.5195],[183.0834,.5366],[184.0844,.3591],[185.0854,.621],[186.0864,.5619],[186.4981,.2655],[187.0831,.4078],[187.7634,.3018],[188.7341,.6414],[189.0894,.4849],[190.1294,.4599],[190.5021,.3766],[191.1651,.2782],[194.0814,1],[194.5061,.3392],[195.1474,.2101],[198.0811,1],[202.0807,1],[203.0861,.4983],[205.0881,.4948],[206.0847,.806],[206.5007,.2199],[207.1637,.2738],[210.0844,1],[210.4527,.2537],[214.0711,1],[215.1717,.2485],[216.1727,.2561],[221.6891,.2008],[223.6174,.6224]];function Ed(r){let e=r-224*Math.floor(r/224),t=0,n=Ho.length;for(;t<n;){let o=t+n>>1;Ho[o][0]<=e?t=o+1:n=o}let i=0,s=[];for(let o=t-1;o>t-1-Ho.length;o--){let[a,l]=Ho[(o+Ho.length)%Ho.length],c=e-a+(o<0?224:0);if(c>4.23)break;let h=c*60/130,u=Math.exp(-(((c-.085)/(c<.085?.081:.292))**2)),f=.22*Math.exp(-(((c-.446)/.184)**2));i=Math.max(i,l*(u+f)),l>.56&&s.length<3&&s.push({age:h,beat:c,power:l})}return{impact:i,hits:s}}var xx="8Vjs1Gv/nYz/cI/2anm/bGSSbGh4c4JqhJlilppgoIBcoGBRmVNLlWJPmmpuoFi9m0D6iDD/aSb5TB3FPheWORd6NRxrMixiNFdcPplVVLlOZqFLc4NLin1Mm3VJom1DrHU5uJswxeMx1f8/5v9E9Pk4+8Av/IQx/WM3/VM3/Ugy/kMs/kEm/0Ih/0Ie/j4a/jwT/UIL/lgK/msW/mYi/lYj/kwe/kwa/lEm/lBa/kic/UKn/EeF/F5p/Wpv/F6i9lzf4H/+r6r/h7L8iZ/Rkniel1l/mFdvl2tynHp3pHBqpVxXnVtLk2VVkGKGkE/Xizz/eTr/YEX0VEq7Vz+QVyx3UiFwUyx9XGaEY7h2cuBkhtFVlqJKp31DrmI6qlEvqFsmr38jvMIwyvpK2v9d7P9b+fdJ/bc4/n4q/V8k/FAp/Ecs+0Ep+z0k+zog+zkc+jkV+T4N+VAI+l4G+1gF+0wE+0oG+00J+lwK+pcO+ewS+P8S+PkU+b8k+YFH9GRw5FGHw0iMnFeWjma9jFT3hzf/hjj8i2fRmqyfttGezbTU0oDty2DGymuY04SV1nbPy1j8rz/4jy/ChyySijl1hkxlgU9hf0Fkd0NhZWpcUYdaSYJXT3lUZHxSdoZRf49PiJFLlJdJp7NPuuZny/+a3fbh6bn/73/v8F638U2N8kV18kNn80Bg8jxc8Txh8kOG9EfH9UPv9D7g8z2x8kCK8UNz8Epm8FVf8WBa83Fe84V88o+s75G/7p+n8J6L7n+Q42W50HLuy8D93vrd7eqn8quD9Htt9F5h9FJa9WJV9JdZ79Rk5fZm4v5c6OhQ7LFZ6JGB4K+L3ehw4/5h7OZq8aiA9Hed9Vux9k6m9FuE649n2NZezfxj1fxc3d1P37ZG2ZZA0ns50nkv2q0j6+ge+d8c/qQc/3Qb/1ka/0sZ/0MY/z4V/zsS/zoP/zkP/zsS/z4T/0AQ/0EM/0EK/0MI/0UG/0gE/0kE/0kQ/0Y//0N0/kB6/Uxi/WNP/WhW/FmH9VXM3HD7qIz/eYr9cHTWc1GhbzKBZipuaUJkgGBikmZpmWVsnG5kpHBnq16TqUffnTb/gyj1XBu9QRKPNhB0KQ9lGwxdGBRgI0lnOaxjZvVdl/tdtMlcxIdZwnRSr4NKrZc/vp8yycIn0fog4f8i8/wt+8Y2/YQ1/mEs/k8j/kUb/j8W/TwW/T4e/kYk/kki/kUb/kgU/k4P/ksM/kUL/kcK/lUK/l0L/Vca/UxP/UOV/ECq+06M+m1u/Hp4/Gi89Fr52mP/n3/+ZpjgZJ+seYOHgFRye0BmdFhffXpcjn9alnpWlYtXm5ttpomwqWL3m0P/dTHlQiCrJRSJJA+HJQ2IIAp3GQ5nFhteFiRdFCFzDhqdDSOqGUuPMJh1X99hlfZUttJRw6VYxrlnyel42Oh+5bVy6n5h62Be60+B60TK7D767UTh7Ves62GH6F1y5mFm5WZf6F9c61RZ7UlX7UNX7EVV609S7FhV7Vlv70+n8EXa7T3a6jmw5ziN4juP2D/JzkT7zl771onR352e5pV/6oBt7GVn61Fu6UVw5T5p4jpk4D1h30Re3Udb3ERZ2kFY2T9W2TpU2TdT2ThT2DZU1jNV1TJV1TVX1jlW1TZY0TNczTBZyzRVzUpWz3Nm0pWL1aW22MHF3uuv6vON9Md1+Y5o+2dg+1Rc+lxZ+HNX8nVW6Gpa5HJl6IZp6Xtx3V+gzErgxk/9zXrr2au+47yd666H8JB29G9y9Vd/9UuN9EaL80J/8kB48kB78EqQ6XTF27/51Pn23v/H6eiv7rm88qKw9ZyK95ds+I9t93qn9WLs82Dw8nG+8niQ8IN26qxz3+pz2/9l4P9V5P9Q6Ptc7NJp8KNm8IJb63dS3oxMyK5JusJMvsNUxbNixZRywnOAv2WbvG7NsJP7pcP/tNr7yc/M2Mma5uB7899p+a5d+nxZ+GJf9Wxl9oR6+Hiu913n80z08UzJ82OX+HV1+3Bn+2xp+3tf/JBP/JRK/YZl/niK/nCM/mR//laq/Ezz80T/2Tz/ojXxYDm3R1mNWnN+b2aCdEl5akFiVFVQQGNHOFdENkdDQDxLRC5uNR6uHxPqDwv+CQf5BQfcAQatAASHAAVwAA5jAStdCllaKHRXQ2dUV1VSblhRfF5RgGBfiGOclnTuqJb/usnozvew5P6J8+Rx+qld/XlU/V19/k7P/UX8/D/++z3e+0Kl/E5+/U1l/UVk+0B6+j6a+UPP+VP7+W37+o3R/J+b/pN3/nVe/mBN/2BD/2xJ/2l0/lm6+Uz05UH/sTb/ay3lUUGrY2iHeXp1h3RijWxTjGxMiGpMflhSbElgW0N0TTamPCTwJRX/FA34DhDDDRaUDRV4DQ9nCwldCAdXBgxUBCJSC0RSHV9VMmhXSm9VXIVTa59Rg65PmqpZr5qLupfevp7+x5ng0n+p2F+F21Bx4Fho52B47Faj7Em66kKl6kiR7FC070vx7UL+6T3j5T2t5EWI5FBy5FNm5FZg5GVf6IN575a49IXu9Wfr9FO89EyW9EWj7j/a2Dr8qTL6aiXSPBejJQ+DGQpzEwdsDwloDhKDFBjJFhf7Fhn9HiTXKUOgNYh9X9homO5cvrde0Hpo01dn00Vb1DxL1zlH2T9O1mBJ0KE51t4s6uYs97Mx+oEs9pEk6eYd2v8g5v8r9v8r/P8l/Osj+r0i+I0d9WcY9U8T9UMQ9UAO9kIM90wK+E8J+VIN93wY9r0l+dot/Lot/oQn/mAg/lUc/lgZ/1YX/04W/0YW/0MX/0UY/0Mj/0E8/j9P/UBI+0o1+Gsp9pEh958W+aYM+scJ+ugS++Af+sgm98ci9dQe9tEe+LId+oca+mYV+l0O+XUI9p8E87oC87sB9bUB9sEE+NsI+u8Q/PAd/twn/rcn/pog/ocb/m4X/VgS+lAM81kK8noT+Kwg/MUl/rAi/4kc/28X/3AU/p8a/PMu+v9E/P9K/uo9/50v/4Al/Jci+Kcr96E++Y1z+nS6+mXX+2K6+1+O/Fhv/VNZ/U9M/Udh/UGO/D6U+zx9+jtp+EJd9GBX8YJd9Ixn93tk+GJd+FZZ91dW91pU9lNT9kxT9k5S91VT91pb+V99+WK2+F7q9WD/8W7+733k8Xux8muL8l908lln8VJg8U9b8lFV8lFO81VJ9VxF9mFA8GtO3HONwXrfspH/s7XxwN3E1vmZ5/h78ehq9uBg+tla/cBV/pRX/m5t/FuE+1V9+Fht8Vdt4VOD0GeX0Kqe4fGp8vy8+tXJ/aLJ/oey/niN/m1w/mRn/lt7/lGR/kmO/kmE/VKE/GCA/HV8/oSF/3uC/2Nv/1Jh/kta/UtX+lJZ9WVg8neD8ofJ9ZX7+I7t+nbV+mD1+VH/9kn69FDI9F2X815581xl8l9Z8WVU8WRX8Ftc7U9a6Uha6EpZ6FBW4VJaz1Rwt1uIqneCsbBnx+df3ep86rmx8Yfj9Gz192HX+Fmm+VGD+klv+khj+09k+1OK/E/N+1T0+XDj+I+195eM9ot3935w+Xlo+m9f+2lY+3hO+5RD+p0/+YZI+GlT9WtR7aJF591N7uh398aa+56Y/ImC/YJr/YJX/YZJ/YI9/HIz+2Em+14Y+2MP+3QM/IAN/HoQ/HAV+2oZ+14Z+1AZ+0ga+kUa+UQY+UoV+VcT+msT+oYX+YYe+G8k9oAj89Ah8/4g+P8g/fcf/7sf/4Af/18c/00X/0QU/z8S/z0U/zsa/z0f/0cm/1Mw/1A2/0gz/0Ir/j4m/j4m/0Ev/0E4/z45/zsz/zou/zsq/zsp/zop/zoo/zso/z4u/j9C+0hX8mxX651G9LM3+5Yt/Wsk/FMb+UkW9kgT8E0S6VMR51UT6VAb6kUl50os44U03+w14f8q7v8g+v8c/vgY/s8T/M4P+u0M+P4K9f8H9v8F+PwE9OIF5dQK0t0QzOEV0r8W2owS3G4Oz38MwMkJzv0H6P8H9/kL/cYM/owM/2gN/1ML/0gJ/0YI/0sI/08W/kxK/UeZ+EbR7UbU5EPE30Dc3EL8203u22e43pGO5MF27eFm9edd+txg/cVs/pmR/nHa+Vn/5Vj5sW7Ed3KSZmh0aVdlbj1cbStVYSVSTzBWQD5ePk5dUGpXbIRWhpBvmoiypHj3pYH/q73nwPmv2v2G6tZx8ZZl8W1a71hR61ZM5lxj21u1xGL5p3L3k3XCjG6XimmZjm7Mmnjxpo7lsLe8xuGT3fR47ulp+Mdk/ZZm/m59/lfD+0n69UP270nE8FGn8lHP9Ej880D+8Tvb8Dml8D2D8VBx9HRu+Jxw/K1o/ptf/3tf/2tl/2ll/19i/lFw+EqP4FWsrG61dXCwX1moWzyVViV8TRlwQxppQy1fUUdYZVZVdFZaf1BmhE15iGS1kKb4o+r/vf/51fLE5tSc8a2a9oKY+GKA+FBq+EVg+EOE9UTc60r/3FL5y1vHvW6XroF5pYdhqYtOr6xeteaayP+x3/+X7/F59rZl+YJZ+WhS+WZP+WtN+mpN+19R/FBV+0ZW9z9v8Dus6jro6ED+503w5ljF516Y6mh87oJr86Jh+LNZ+7FQ/aVI/ohM/Whl91WX4V7VsXzsfn3Na2OfaEiAazducS9kcyxebjZiaD5/ZjqraUG9d16ljXWPoHmqqYzjrb/6tu3dxuis0rOH2Xxy3Fpm3khg30Re31Rz3GWx1mLz0F7+y23hx32rvn2GrH1voZZiqtRlwf6A2/+z7fbo9LLz93vK912a+Ex7+UNt+T9/+UKs+ErB91Om9F+C7HJn3HhZ0W940pPA3uDu7fvd9tOs+pmG/Hpw/W5j/WBZ/lFX/Udu/kab/kXF/UXH+Fej6IqC2MKB29qV5ceU66t/75lt8oRi82tc9F1h9WKJ9m7M93r4+Ybm+oiy+3Wa+ly590zX9E7I8mmf9Ix79qxi98FL97M5+Is5+G03+YE6+b1a+t6H+8KU/JJ5+pBZ9M1A6vws5f0e5N4U38IO4MUO5tIN6cEL7ZYI728G8FcH70sJ7UcK700O8VIT8lAW80wT80gN8kkK8FQH7mMG7nMM7ooY75ke8IYb8nUV9oUO+o0J/HwJ/WgX/mNE/ol7/N6I9/9q9/xM+Mo59YAo7lMZ40EO4DoI3DgG1z8F2kkH3lUK5VwR6l4o62Jz6XPO25f7zsr/0/r55f/X8+W0+q6I/Yxk/nlJ/nM1+2wr9l8n8XAl86Us+rI3/Yk2+3Qs76Eh2ega1/8W6P8R9fwM+uUI/MYH/aII/X4M/GkO+2sO93wM8osJ7o4J7ooj7od07nvZ7Gf/6l7+6F7e6FSm6EeD5z5v5jtj5kJd5l9Y6JdS7M5L8dNH9qZL93lo9WuR75Ce68+E8eNh+bVL/HhO/WBm/Wdq/WlU/V49/E8p/EUd/EIc+0kj+Fkp9mMq82co6nwm3qck5t0h9+4f/sAj/4o6/3Nc/3hs/4Bd/3VH/183/04s/kcn/kkt/lE4/V469mkx6mgk6XMd85sZ+78Y/tYd/tki/7kh/4oc/2wX/2cS/moO/GgJ+mMH+VwI+FsK+FgJ908H91IJ+FoK+FkI+VAF+UgE+EYE90IJ9j4S9EIX9FEV9WIV9mIm9llR9mF39H5y86NU+LFD/Z1H/4NN/3xH/308/3c5/246/nI3/Zsw+tgi+fQX+9sT/aQP/XUN+2UQ+W4U94QT+JoR+JkP+HwO9mAN9U8O9Eoe81NW81+o82Li8mL871r/6VHn21qww2iIsoF1t7qCyviN4f+I8fiM98CK+Yt6+W1r+Fhh90tf9lJy9Xaa9pO3+Iep92uI71Zv21VdxHxjycuP3/bD7tnZ9KDB9neY92R7+GRr+G5m+HN/+Git+Fa69kid8UR+5Ulsz0pzu0ietmLOw6HW1cq14sSP66d28Ihn821d9Vhg9kuZ9knp9kr19UfC70mT11N1sVxkpnllvbRj19Ba5bRr6Ymp6XnW64K+74eb83uo9WXc9VP99U/7813Q7HSe3Yl9y5BmxYlbxoVsxoqUzKGr28yV69519Mtf+K5S+pBO+nFT+WZU+WtU+mpT+lxP+k5I+UpG+VVG+2dC/Wo7/WE1/l4x/mIu/mEt/lg2/k9B/U1B/FY+/GRD/WRZ/FeC9Uyk3kiir0qMdkaCTTyANiuIIxmtEw/QCxLFDh/LGSj5IiP/IBrqGR62GyWyISDmIRb/Fw76CwjJBwuYDxV/GhaNGxC2Egq+CgahDAWrEAXoEAX/DAn4CSXEG2OVS6SAdbaNjLeypuLPyf/M6P+s+OaM/bt4/pZn/3Jc/1lX/0tT/0NV/kNv/Ux+/Vd1/VaN/Uze+kb/80X87U/R7lud8V9+81xr9Vpg9l1Y92JU+GVS+WFP+llP+lVW+lFq+UiS9EC84j7LtU6/cWurSoCbUn+VYmOZZj+jXCipTRyxRxzeSBz+PhbwJw+9FgmkFAfUGAf+FAb/CwPeBQOnBwePDQqmDwnIDAbABgOcBAKTBAK7BQTvBRP7B0rQGp6fTdmSeOO/jbT1nZH/p6nyrd7Dwf2X2v976+5r87Bi93xc+V5Y+U5U9klR9FBR9mJe+WaX+lbo90n/8ED56z/G606X7Fl77FVr7Fdl7Wdi8Hte8oFa9HFY811Z8lhh8lZn70tr4kJuv0Z7hF6QU3OJR3h1U3FmZGRdc1Rae0RpfTSWeSncbCD+WBj0TBS/SxKTSBF9PA6LLAqvGwbECwO4AgGcAQGCAQJwAgJlAgFnAQGTAADhAAH/AAn8ATXREYueRtKLdeOhjMu0otyju/2J1/966/t49MeC9oaD9mNx9VVd9FlR815R82JU82xR825L72dI4F9ZyVyXum7Kv5+60NeS4+iJ7sSz8p3T9p26+qiR/Zd7/nWO/V62/Va2/FGY+lCW8V++4Ino18Xw4vbO7++g9sR++a9s+qph+pZZ+31T+4ZK+6dC+60/+o9J+W9W9GJS5XhEz7M7zt4y3t8n5u4h6v8c7/8b9/8f/Ngh/pIc/nQW/IUR+64T/LsZ/Z0e+osj7aIo2bwo2M8k5OId6voU8f8O9+8M+rAO+30Z+l4i904j9UQd9EMY9EsX800a8kse8mAd9I0Y+qIU/Y0U/msY/1Qd/0gd/0Ea/j4Y/j0Z/kAd/kEg/kUg/kkh/kYx/kFh/ECg9ku/8Wat8nmL83F87l6b4UvD0UG30lqS4IB463xq7mFq6k2B4kiF3Gd02aln0+9fzP9mzv942P914/ho6bxh6IBn4WZz3G1t3HZj33Bd32tq3HCM2WyR1mB/zWSEuXGxp4napL/Xsvmyzv+c5vam8LOu9Huf9WOE915w+lZk+kpg+UJx9z6D9z54+D9p9zxg9Tpg8T5q8FZp83Vh93da+GFp9lSS9F2b9HOE9pRv+Mth+Ppa+fZk+sN2+Yyd8mnX3Vb4t0/rlFDDiE2diEGJhjKEeyeAbCV1ZSt4aC+wayzsbijpcC65almPY7F3cfhpmP9huf9dzfla18Zc3Ipx3WWn2lvV123O13uo2W+o2Vja10ju1kXO10mg0UqBv018p1qkmnPVlpHgm7PBr86Zxsp91aRs3Xxi4mpZ5mhV6WJf7Fdr7lN18FN+71iL6FqW2VWlzFLCyWzT0aa33cyO58p+7a+T8IyX8W1+8Vhn8EpX7kJQ7kRO7k5L6VlJ11xOvlBhq0pmqXNmu8Z11PV65t9r7qxc8YVS9G9N9m9M931N+YRM+nlK+mVJ9l1W5WKMx2Pgsmr/taD/xejn2Pev5dCI7KVx8Iti831i9Xd/+Hq++X3w+nLl+1yy91CI6GZ1zaeKw+2w1v+46fOb8LB98IBw7pFy8clw9Llm8oRc6WZV43pU6KNi8aBt8Hxm4l1fz1BcznRl37V87r9885Jq9HBf9YJl+qpp/Zte/HNR9lpO7llf7Xxw8ZJw8Htr5GBq0Vhqy35t18B05dJx7Kte7YxS8Jlc9rFf+aBQ+HlD72VC5Y9U5+dp8vxw99Bh8Y1O3mlCz4BJ1b1U4b5P45VE4IY75Kw08NIv+L0x+Yo78mVN51pa43VV6IdK53NH2GhkvnOurHf3qHr/qpXitqirwp2Hx4VyynlmzHlfzXBbyVthwk50vVZ3v3KBxoW/ynn6ymn8y3bS0ZGg2pOq4Xvo417+4Uzh30yo4FKF4UmS2z7BzjfJxDqnwkuGvk51rD9siDJnUidtIRh0Cw93BxV2DBluExZjGBFkGhF1GRR7FRNwEBFpEBFwDw5zCglqBAVoAQJ3AAF+AAOEAAWNAAWBAAVuAAZhAAhXAApVAAl8AAnBAAzTAxGuBxCJCAtyBgdlAwRpBQOTBQK7AQG1AACTAAB5AAFqAAdpABOMARrWAxX+BBH6ChPJERKdDwyvCAfxAgT/AQTpAQa2AAa1AAXeAAT8AATnAAaxAAaLAAWNAATDAATfAAi9ABOYBB6kDBzZDxX0FBPeGRGxFAuOCAZ4AQJrAAFpAARxAA6KARasAxOzBAyYBwqFCgmcCAa+BAS7AQOZAAN7AANmAANcAANmAAV5AAh4AApqABBfABlZAiNWCDBUFFFTKIhSTaxTap9fcnKBelupfF22bVahVT2ENSVwFRJlAwdfAANbAAFZAAFcAANnAAdrAAdyAASbAAPOAATcAAS4AAWYAAWyAAbvAAj/AAjiAAasAAacAAewAAjKAAvGARGiBRmCDCBvEx1jFBRfGBJgHRBcFwxaDAlcBApZAgtVAghZAQhxAAuSAAuwAAq2AgybBQt+BQdtAgRkAAJqAANzAANsAAJjAAJmAAF5AAF9AANvAAhkAAxgABBtAR6BB0Z5HIRrRqthY6NabHtaeGhwf2OMd1S2az70WCv/NhvyEw25BgWOAwJ+AQGjAALRAAbAAAeWAAR7AANsAARtAAVyAAZzAAaZAAfYAAj1AAnZAQioAQaFAAOAAAKhAAOwAAmXARKBBBeUCBXNCQ72DAvxDgjKBwWeAQJ/AAFuAAJmAAVjAA1sABmPAya5DTfFHFqrLpaJUcd3c9WIicqsmuCgp/59uf9nz/Rh3a5k5Hlo6Gdk6G1b4IBVzpBVtZRYoI1XkodVjH5ViGxih12Oj2m9mpLGosCmtNmFydVx2MZl4cBf5qxb6YRY62JX609W6ktZ7WFt83Gn9mPx9FH/8Evz7l668YKO9o10+XR3+FqU9U2T9FR99196+FWd9ki69EGp8j6I8T916j6R3j/P01LV1n6r36ma6KvD7Ynk7mjN7mSf8X+G9n+U9mWs81Kr7lCZ7mSA8m5w9V6B9E2r8EWz7EuV7GR78Hd6822c81ev8Uyb8VaA9Gh49GSQ8l6i7WGR6mZ443Nm03ViuXWPoIXNl6fQnsqrs9mJx8p41KNw239n4W9g5mVb6lVb6Utm51pu53to64Rs7m2O7VW06UbA5j+n5kiG6VZ27FaN7FCx7FOs7VqN71p28Fd77WCh6Wi06GGc51B/4EN41Euaz3is2KyU47mC66CV73q071y37Uuc7UqF8E2O8Eer7kC06jqc6Dp/6UJt6khk6UN15UKV5VWV6XCA73R/8WGW8FCe7U2M61V27Fp27Vab61a96Vi151SU4F2Jy2utsnPFp4eqo66IqNV6u+V6z9aI3beK5Kh5565m6rBe7Zte8Hpb82BV9F1S8Whg52pv0WByumNxt5ZnyeJe3v5x6+WZ8a+j9X+H9WJs9Vdk9Vx09l1391Ro909b81RU51RX0Epuu0qCtHmDvsSD0ed+4Nd56rac8aLQ9pzY+KKw+pqK+n1z+mBl+VFe+E5Y8U5b4kl80Ey5yHHSz6ux3tCP7NSU9MGv+KKu+oWR/HJ4/WVo/Vhf/k5a/VFW+mBV625bymyCq2DJoGb7op3zuuq91v+W6P2c8tiv9Zqe83GE6l6Q4miy4pay6q6U7It55Gdt0FaFuGG0rHLArn2gtKOAwtt41/2M6fqh8smY8Y595Wxp2Xxs37mQ7Mab8JeD5m1u0lx1xXaxzKPt2p/g3oGr3IeM4bqV79Km9qqZ9Hp951522maS4K2p7t2b9bx99Ilm7Wpj6W+L7Y7G8Y/X8XO07lyd7V6k8Hyb84h+83Vl73Rj65107blx8qRe8n1M5mQ8zmYzuo40tsA0u900xuA20tI23Lc34pg95YFA5m0552Ix6Gor6nMq7H0p7qAl7tEg7eIX7cMN7Y4G72YD8FAF8EcK8UMP8U0T8mkc9H0p9nYw+F8r+U8j+WIl+L0r9P4m8v8b+P8U/NUP+4QK9FkF5UYC0zsByjwBzDwByjYBzDMDyjQIxDQawTFXtCykpivEpDOorUR6uUxaxkZFyDw1xTYnyTsa0VAP1pUM2PQQ4/8V9v8Y/voZ/74a/5wa/bEV7sEP1sQMzs8K1ecM4v0V7/4Z9+cW/L4P/ZkI/YAE/WwD/mIG/mYI/moI/X4H/KwG+csJ9bcO9IkO9GQL9E4J9EsG9GkF9J4E9sgC+cYB+50A/XUC/V4J/Vga/IUr+OQs9P8h+P8Z+9QU+IQN6lgH1kQDyz0CxUgDylYCz1EB0EQByjoCwzQMwjBAtCuqnCX4iSD/iCD/jCHoiCGwhieJkTNznjdnoEhfopRYtvRO2P9G9P9F/vdE/74//6w5/rYu9bkg4bgV1cEW2dkg5PYs8P439+Y7+7s2/Jgt/H0k/W4c/WMc/Vgm/Vwr/XYk/KQb+MQa9bMi84cn9GQk9FQe9FgY9FwU9GMT9Xwe+JYr+54s/JYm/YIi/Wwu/H08+c41+P4l+/Ia/K0U+W4N7E0G2D4CyjYBwjcAxj8ByT4ByzgByzMByTIBxz4CwmAFxIkIxZMHv3QFwFcExE0CwEoBv1MBz2wB4HoF5qYO5vUU6/8V+f8a/voi/7sh/4Ia/X4S8I4N3aML274J584F8dcC99YA+8MA/aIA/n4B/XkD+qoE+uAH/doK/qMO/m4O+lMM9EsI9VwH+3UE/nYC/3cA/4UA/40A/4gA/oEB/HYC+2UD/FsE/VsJ/VwT+Ggg84Ai9KQb+sYV/sAQ/5gI/3AD/1gB/00A/1QA/2YC/YYE+s8F9/4G+v8I/fgI/cAG9cYF5PsH3v8I6/8I8vYG9bMF9oIE9nID9YYC8rkC6fAC4v8C4/8D5fAE5ccF4JoH03UKv2YJtGcItHgGupYDxrkB19wA5uwA8dgA96oA+4AB/HIC/XsD/YEL/nAw/lp5/Ey590PL8D3F7Tuz7T6m7EPH60n57FL871/T8m2e9Xt894dj+Y1N+oZJ+25t+le79Er54UP9vUPXoVuho45/s6prwKJeyYpXzXJTzl9PzVdPy1xPy2hPznBW0XF91GnL1ln91E//0lXx1Ga52HWS22+K3FqK2lV+2XBt3Itl33+B4GLF3VLx11Da01aqzl6gxWHNtWzhrHu1qX6Dnn1yk5eEoNiavP2r0ve038Gr5YmR6Wd261Vi7UpX7kFV7j1d7Dpl5zdw4TaC4D2R4kiT5EyT5U2z5U7w5k3/51Df6lmn7WWA8Wdm8l1V805a8UOR6D3k0zn8u0TVuWyfyJh916dp36Fc5JNU535S6Gla6VVf6Eda6EBZ50Rk6E6J6U/Q6Ej95Ur/42H35X6/6oaU7nqJ8WWC8VR571WA7mJ572dq71l57Eqx50bL4let23GWyH22q4LmnYXnnXfClmSgjHSMl6x3sN1sxeVx08913q925pJw64Fk7nhY73JQ6W5L2WBIwFROqldTo2VRppNPtNdZyv1k3f9e5/RU7N1O7rtK8ZBL8nFX82ds8WBu6Vlo01uHtGfPpnf9qX35rpXHusuYzOp72dlt4a1o5IBl5Gts432F5Jei5pCx5m+q31ufzVOsuE7Fr1TNsWPEt4uwwryb0c6J3Ll64pt45Y5/6ouD7X+H72aG7lKG7UyM6FCE2VVwv2Rlr4lwsb6Hwe+s2f/Y6vXs897T+MSk+ZyC+XVw+F5x+FV4+Utv+UNk9EJe5UdZzUxXw2BkzJqK3N+d6veO8954+LJp+ohg+mhf+FRe81Jb8Xlg9MFq+Nhz+Kl98XiB2lp8slJ9k1aHjEyJhDd1cydfXx9XUydZTkFXWVtTaGBVdGRni3R3nnl0oZRtp95fxf9V6P9d+v9b/vdL/7o+/4I2/2Qx/2Yv/ogq+KMl7KUg3agf0sMg0OIg2dUd3p0Z1ngYyHshwI8tw8Ew1Pku6f8t9v0o/NUj/ZYf/m8d/Vga/UwZ/Uwg/k1F/kaW/EHn9z798j/c8Umn8k6D8khu8UBj8Dxf7j1g7kpe8Fha8VlX8lxW821a9Htx8nCX62Os3nag1qmg4NvN7Of49Nf8+MHc+p+o+niE91xu9Vdk8mty8XaR8Wyk8Vyo7lCa6EaA3Ult0ldhzlpczlhjzmplznJezmFgy1hxxmF1wlxpvkphuT9gskRjrF1gonxXm4tQnZFKqq9DvOpA0f9D5v9Z8/t2+tOA/aBx/nZg/lxV/lFN/VhI/mdK/mdk/len/Uru+0P7+UnT+Fqf91t+9k9s9UZh9EVc80lZ805X81VW82JV9GdW9V1g9U92802Z62231b6+u/u2wP+y1fSz36644ILA33qy34OR45F46I5p6XRg6WRc6Xlf649n7IBv6myA5myf42iv4lWe4EmC3VZx321w5Hht6Gxk6V5e6Wxb7Ila8Y9j9H1x82Zu5mRmx250qnevrZDbvbnI0Ouc5f9/9f+A++qO/beH/oxz/mt3/Va0+krg90bE91iX+WZ4+Vpn9kph8EJd7EJX6kZa6FFk6F5i6GdY6mxU7GlX7V5W7FdS7F5X7Ghp7Gd46WJ53mdvyYFftaBesqyHuqrMwKDsxIfPxWWgxE+Aw1JuwVViu0hasztbrDpmoztxmjyUmFHPoXX2sYvnv5a3yJyOzot20Wxq01lk1FRf1lRc2lRg21iG1mfH0HHoy3DLwXqdsYR+qIV+q5Wgtcy8x/u13/+X7/989+Vr+qRh+3dc+2hY/GdX+2Jb+lZq+Upz9UNq6UNf2VNa141t5c6P8tuV+saH/buE/L2N+76N+7Z9+6Jq/INa/GdP+1ZO+0pd+kR99ESr5Vzk16X+3/L67fzK9tWZ+aF7+n5s+Wlr+GBn+F9g92Re9m5d+HNW+GpP82ZL44lQzM1gzPt14f+C8v5/+uh3/b55/puC/oR//nRt/GdX+nFI+KJA+MxD+sFD+Zk98nQ052Uo43Yd6pMd8aYs9bQ9+MdI+cxQ+rFP+4ZE+2Q4/FU4/F1S/HNv/YN3/o1t/pxk/qJZ/pNI/3xA/2VC/1M8/0g3/0I2/0Eu/lEi/osa/tgW/vUV/80j/49U/2SV/lCv9lSe4m+R1J6f4NCo8NmW+LR++oZ4+2d6/Fxs/Fhe/Vdx/Vuq/mHQ/mG5/n2M/Mtr+f1U+vxB/dc4/aw1/JY4+4FF+WVE9lE49Est8lgm8mQj8F8j71cj7WEj7mwg62ce5moh64Yv9apA+8xF/PY+/f8z/fcu/cYv/psr/ogk/nof/mkd/mIc/2Qa/1sX/1AU/loS/mgT/mwW/28V/2US/18Q/2oO/2wL/2IJ/nQJ/rUN/t8T/8Ug/45A/2Rm/FRt7mVdzpljvd6O0/+77PXC9rSg+Yl6+YBi+Ylg+plz+6GR/Zq9/orT/Xm0+4GG9cJg8/tD+f8w/dov/pA9/mZE/VM++Uk08kAq7D0h50wc5m8a64Qa8Xca82UZ82gb824c8W8a8XQX94IW+5MT/aYR/rcO/rUN/aML/Y8J+3sG+2YE/FYF/EwH/UUK/EAN+kQO+1cL/GcJ/WgG/l8D/VQB/EoC/EMD/EQD/UwC/U4C/VAE/VoJ/WId/lhU/kuP+0SX+Exz+W1T/Yo//4ws/3kb/mIR/lEO/kcL/kUJ/FQI928H8ooE9JoD95wD+YkC+msB910B9G8C9qsF+usH/uEJ/6UJ/3IJ/1cI/0kG/0IE/z4D/zwC/zsB/0UB/WwB+LAA8OkA9PsA/N0A/qEA/3EA/1cA/0kA/0IA/z4A/zsA/zoA/zkA/zkB/zkA/z4A/0UA/0cA/0IA/z4A/zsA/zoA/zkA/zkA/zkA/zgA/zkA/0EA/1sA/n4E/pEW/4s+/3Jv/1mI/Ux6+1Fb/H5F/6U4/5Uv/24n/1Qf/0gZ/0QV/0IS/z8S/z0S/0IP/1MM/2IJ/2MH/1kG/00G/kUF/kgE/VUC/WAB+2UB+WsC9IAC8KYB9cQB/L8B/5cE/28H/1YI/0sG/1cE/28E/3AC/14B/04A/0UA/z8A/zwA/zsA/zwA/0QA/0wA/1EA/1MA/1IA/lIA/FIA+k8A+E4A92QA9aEA8+oG8/8m9/9p+uyf+7iX+px0+5he/IVu+mes";var ml=16,Cd=224,ls=Cd*ml,n4=atob(xx),{min:kh,max:vx,sin:i4,cos:r4,PI:s4,floor:U0,round:o4}=Math,P0=2*s4,D0=new Float32Array(ls*3);for(let r=0;r<D0.length;r++)D0[r]=n4.charCodeAt(r)/255;var Rd=(r,e)=>D0[3*((r%ls+ls)%ls)+e],zh=new Float64Array(ls+1);function Id(r){let e=Rd(r,1);return .38+.215*Rd(r,0)+1.83*e*e}for(let r=0;r<ls;r++)zh[r+1]=zh[r]+(Id(r)+Id(r+1))*(.5/ml);var a4=zh[ls]/Cd;function L0(r){let e=U0(r/Cd),t=(r-e*Cd)*ml,n=kh(ls-1,U0(t)),i=t-n,s=Id(n),o=Id(n+1);return e*zh[ls]+zh[n]+i*(s+.5*(o-s)*i)/ml}function _x(r){let e=U0(r*ml),t=r*ml-e,n=l=>Rd(e,l)*(1-t)+Rd(e+1,l)*t,i=n(0),s=n(1),o=n(2),a=kh(1,.19*i+s*1.045);return{n:r,position:L0(r),lift:a,lead:o,body:i,response:s,leadGain:.951+.099*o,returnGain:.702+.298*a,tail:.81+.19*kh(1,.72*i+.36*s)}}function yx(r){let e=r;for(let t=0;t<4;t++)e-=(e+.036*i4(P0*e)-r)/(1+.036*P0*r4(P0*e));return e}function bx(r,e,t,n){let i=e.blue?e.t[0]:e.turn,s=e.t.at(-1);if(!r||t<=i||t>=s)return t;let o=o4((r.n-t)/n)*n;if(e.window41?.origin!==o){let u=o+yx(i),f=o+yx(s),d=L0(u),m=L0(f),g=f-u,x=(m-d)/g,p=kh(.891,.495+.401*x/a4);e.window41={origin:o,p0:d,rate:(s-i)/vx(1e-8,m-d),strength:p}}let{p0:a,rate:l,strength:c}=e.window41,h=kh(s,vx(i,i+(r.position-a)*l));return t+c*(h-t)}function F0(r,e=!1){let t=r.centers.slice(),n=r.radii.slice(),i=r.times.map(s=>s*4);return{p:t,r:n,t:i,local:e,cap:r.k===4,bed:r.bed,side:r.side,turn:100,blue:!1}}function Mx(r,e){r.turn=r.t.at(-1);for(let t=1;t<e.centers.length;t++)r.p.push(e.centers[t]),r.r.push(e.radii[t]),r.t.push(4*e.times[t])}function Sx(r,e){let t=r.lines.map(u=>F0(u)),n={lines:[]},{branch:i}=Bh(n,e),s=[];function o(u,f,d,m=1.32,g=!1){return i(u,d,f,g?4:1,m),n.lines.pop()}function a(u,f,d,m){let g=F0(o(u,f,d,m));g.blue=!0,s.push(g)}let l=[-10.64,-22.13,1.42],c=[-6.47,1.37,-.04],h=[-8.38,7.46,.4];for(let u of[-1,1]){let f=u,d=f>0,m=[-3.72,20.1,4.02*f],g=[-6.2,9.49,f*15.4],x=d?[27.12,-6.21,13.65]:[23.69,-3.25,-13.27],p=d?[5.57,-18.51,16.93]:[3.14,-18.81,-16.32],_=d?[13.03,-35.41,8.54]:[17.12,-37.77,-8.52],y=d?[21.25,1.68,10.58]:[24.51,-1.27,-9.49],v=[-13.83,1.23,4.56*f];for(let b of t){if(!b.bed||b.side!==u)continue;let S=b.p.at(-1),A=b.t.at(-1),C=xt(S,[.36,.3,.52*f]),w;b.bed==="rib"?w=o([S,C,[-5.33,S[1]-.85,7.89*f],[-10.34,S[1]+.27,8.27*f],v],[A,A+.17,null,null,2.49],.042,2.12,!0):b.bed==="head"?w=o([S,C,xt(sn(S,m,.45),[-1.13,.65,.871*f]),m],[A,A+.214,null,2.58],.075,2.22,!0):b.bed==="hand"?w=o([S,C,xt(sn(S,x,.53),[1.98,-1.39,.27*f]),x],[A,A+.208,null,3.61],.062,1.79,!0):b.bed==="foot"&&(w=o([S,C,xt(sn(S,_,.54),[-.341,-.94,-.67*f]),_],[A,A+.216,null,4.63],.068,1.77,!0)),Mx(b,w)}a([m,[-6.16,13.63,5.39*f],[-7.55,9.31,3.47*f],h],[2.58,null,null,3.48],.197,1.55),a([v,[-12.09,4.5,6.1*f],[-9.51,6.37,4.62*f],h],[2.49,null,null,3.48],.141,1.46),a([x,xt(sn(x,p,.48),[-.29,-1.19,1.44*f]),p,[.78,-10.59,17.55*f],g,[-9.07,9.89,7.91*f],h],[3.61,null,4.46,null,5.16,null,5.55],.183,1.94),a([_,xt(sn(_,y,.47),[-1.99,.72,.83*f]),y,[13.74,-8.22,10.6*f],[2.48,-24.74,9.19*f],[-3.74,-27.11,7.34*f],l],[4.63,null,5.75,null,6.466,null,7],.181,2.09)}for(let u of[3.48,5.55])a([h,[-7.47,5.36,1.51],c,Qt],[u,null,u<4?3.91:5.91,u<4?4:6],.381,1.15);return a([l,[-13.3,-15.1,2.84],[-14.06,-8.58,3.61],[-10.58,-3.56,1.33],c,Qt],[7,null,null,null,7.91,8],.412,1.268),t.concat(s)}function wx(r,e){let t=[],n=r.lines.filter(c=>c.k===1),i=An([-3.7,1.71,1.33]),s=An([-.84,3.32,1.13]),o=An([-.48,.44,3.51]),a={lines:[]},l=Bh(a,e).branch;for(let c=0;c<n.length;c++){if(c>=4&&(c>22||(c-4)%3!==0))continue;let h=n[c],u=h.centers.slice(),f=h.radii.map(b=>.044+3.2*b),d=h.delay*1.72,m=c===0?.815:c<4?.699+.052*c:.784+.014*(c-4),g=u.map((b,S)=>It(d,m,S/(u.length-1))),x={p:u,r:f,t:g,turn:m,local:!0,cap:c>=4,blue:!1},p=u.at(-1),_=Math.floor(u.length*.48),y=c===0?An([2.17,-3.86,2.9]):xt(u[_],[-.19,.257,.38]),v=c<4?i:o;l([p,xt(p,[.106,-.068,.172]),y,xt(sn(y,v,.644),[.496,.19,-.16]),v],.094,[m,m+.115,null,null,c<4?1.693:1.503],4,1.73),Mx(x,a.lines.pop()),t.push(x)}for(let[c,h]of[[[o,An([-1.11,.83,3.12]),An([-2.7,1.55,2.53]),i],[1.503,null,null,1.693]],[[i,An([-3.89,2.86,.99]),An([-2.7,3.23,1.54]),s],[1.693,null,null,2]]]){l(c,.279,h,1,1.438);let u=F0(a.lines.pop(),!0);u.blue=!0,t.push(u)}return t}var N0="";var B0;function Tx(){if(B0)return B0;let r=globalThis.mesh42;r||(r=Uint8Array.fromBase64?Uint8Array.fromBase64(N0):Uint8Array.from(atob(N0),o=>o.charCodeAt(0)));let[e,t]=new Uint32Array(r.buffer,0,2),n=new Int16Array(r.buffer,8,e*3),i=new Uint32Array(new Uint16Array(r.buffer,8+e*6,t)),s=new Float32Array(e*12);for(let o=0;o<e;o++){let a=o*12,l=o*3;s[a]=n[l]/512,s[a+1]=n[l+1]/512,s[a+2]=n[l+2]/512,s[a+6]=2}for(let o=0;o<t;o+=3){let a=12*i[o],l=12*i[o+1],c=12*i[o+2],h=s[l]-s[a],u=s[l+1]-s[a+1],f=s[l+2]-s[a+2],d=s[c]-s[a],m=s[c+1]-s[a+1],g=s[c+2]-s[a+2],x=u*g-f*m,p=f*d-h*g,_=h*m-u*d,y=1/(3e-4+Math.sqrt(x*x+p*p+_*_));for(let v=o;v<o+3;v++){let b=i[v]*12;s[b+3]+=x*y,s[b+4]+=p*y,s[b+5]+=_*y}}for(let o=3;o<s.length;o+=12){let a=1/(Math.hypot(s[o],s[o+1],s[o+2])||1);s[o]*=a,s[o+1]*=a,s[o+2]*=a}return B0={v:s,i}}var l4=`#version 300 es
precision highp float;
uniform mat3 view;
uniform vec3 center;
uniform vec2 res;
uniform float unit,scale,pulse,organ;
layout(location=0) in vec3 pos;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 code;
out vec3 P,N;
out float k;
void main(){
 vec3 r=pos-vec3(-5.7,.34,-1.14);
 float w=pulse*code.z*organ;
 float b=.071*w*clamp(.41-.127*r.y,-.31,1.);
 P=view*((pos-center+w*vec3(-.092*r.x,.303-.073*r.y,-.092*r.z)+b*vec3(-r.z,0.,r.x))*unit);
 N=view*normal;
 k=code.x;
 float D=2.61-P.z;
 gl_Position=vec4(5.22*scale*P.xy*min(res.x,res.y)/res,D-2.21,D);
}`,c4=`#version 300 es
precision highp float;
uniform float organ,opacity,plane,splitMode,mist;
in vec3 P,N;
in float k;
out vec4 ink;
void main(){
 if(k==1.||k==4.)discard;
 vec3 norm=normalize(N);
 vec3 eye=normalize(vec3(0.,0.,2.61)-P);
 if(dot(norm,eye)<0.)norm=-norm;
 float d=abs(dot(eye,norm));
 float rim=pow(1.-d,2.31),edge=1.-smoothstep(.04,.19,d);
 float spec=exp(-pow(abs(d-.33)*13.,2.));
 float z=clamp(.622+P.z*1.69,.08,1.);
 float w=1.-smoothstep(.048,.224,abs(plane-z));
 float key=.5+.5*dot(norm,vec3(-.54,.79,.25));
 float inkTone=.126+.345*key+.19*d-.291*edge+.73*spec;
 float weight=mix(.108+.413*rim+.261*edge+.163*spec,.024+.28*rim+.31*edge+.24*spec,organ);
 weight*=mix(1.,.19+.81*smoothstep(.24,.61,z),organ);
 weight*=mix(1.,.803+.197*w,splitMode);
 if(organ<.5){
   float light=clamp(dot(norm,normalize(vec3(-.61,.83,.29))),-.84,1.);
   float fres=pow(1.-d,1.8);
   float silver=.389+.483*light+.124*d+.284*spec-.414*fres;
   float focus=clamp(.701+1.61*P.z,.065,1.);
   float transmittance=exp(-4.36*max(.0,mist-.014-focus));
   weight=(.52+.346*fres+.121*w+.081*spec)*(.109+.891*transmittance);
   inkTone=silver;
   z=focus;
 }
 ink=vec4(clamp(inkTone,.016,1.),z,0.,weight*opacity);
}`;function Ax(r,e){let t=e(l4,c4),n=new WeakMap;for(let s of["center","unit","pulse","organ","opacity"])t[s]=r.getUniformLocation(t.prog,s);function i(s,o,a){if(!s||a<=.008)return;let l=n.get(s);if(l)r.bindVertexArray(l);else{l=r.createVertexArray(),r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,s.v,r.STATIC_DRAW),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ELEMENT_ARRAY_BUFFER,s.i,r.STATIC_DRAW);for(let c=0;c<3;c++)r.enableVertexAttribArray(c),r.vertexAttribPointer(c,3,r.FLOAT,!1,48,12*c);n.set(s,l)}r.uniform1f(t.organ,o),r.uniform1f(t.opacity,a),r.drawElements(r.TRIANGLES,s.i.length,r.UNSIGNED_INT,0)}return(s,o)=>{let a=s.atlas;o(t),r.uniformMatrix3fv(t.view,!1,s.view),r.uniform3fv(t.center,a.center),r.uniform1f(t.unit,a.unit),r.uniform1f(t.scale,s.scale),r.uniform1f(t.pulse,a.pulse),r.disable(r.CULL_FACE),r.enable(r.BLEND),r.depthMask(!1),a.bone>.008&&(r.depthMask(!0),i(a.shell,0,a.bone),r.clear(r.DEPTH_BUFFER_BIT),r.depthMask(!1)),i(a.form,1,1-a.bone*.76),r.depthMask(!0)}}var h4=[[-6.78,.06,.09,2.98,.21],[-6.38,.79,.89,2.7,.34],[-5.33,1.97,1.74,2.01,.38],[-3.77,3.49,2.71,1.01,.23],[-1.73,4.74,3.53,.27,.11],[.12,4.84,3.67,-.28,0],[1.22,4.53,3.12,-.36,-.19],[2.12,3.24,2.34,-.52,-.31],[2.92,1.33,1.2,-.23,-.52],[3.09,.12,.1,-.05,-.62]],Ex=r=>.47-1.06*r+.087*ht(6*r);function Hs(r,e,t=0){let[n,i,s,o,a]=ki(h4,e),l=ht(r),c=Kt(r),h=.068*dn(-84*(r-Ex(e))**2)+.05*dn(-120*(e-.597-.036*l)**2),u=1+.054*Kt(r*2-3*e)+.023*ht(4*r+.45+2*e)+.013*Kt(6*r-8*e)-h+.006*ht(17*r+11*e)*ht(9*r-33*e);return[o+(i*u+t)*l,n+.48*l*ht(Ln*e)+.19*ht(2*r)*ht(2*Ln*e),a+(s*u+t)*c]}function Cx(r,e){let t=new pl(!0,r,e),n=(c,h,u,f,d=!1)=>t.tube(c,h,d?4:1,u,f,d?6:9,d?1:2,1,d?0:.22);t.grid(72,52,(c,h)=>t.pt(Hs(c>Ln?c-Ln*2:c,h)),0,(c,h)=>.095+.355*(1-h)+.038*ht(5*c+h*6),0,1,1.18),t.orb([-3.58,1.85,-.33],[2,2.48,2.28],0,.084,(c,h,u,f)=>[c[0]+.306*u,c[1]-.43*h,c[2]+.27*u],30,20,.68),t.orb([1.27,1.75,-1.85],[2.51,2.21,2.03],0,.09,null,28,18,.7),t.orb([-2.91,2.33,1.54],[1.79,1.12,1.01],0,.12,(c,h,u,f)=>[c[0],c[1]+.42*h+.08*ht(h*16),c[2]+.16*Kt(h*6)],26,16,.84),t.orb([2.88,1.87,.89],[1.42,1.39,1.61],0,.113,(c,h,u,f)=>[c[0]+.23*u,c[1]+.42*h+.16*ht(8*f),c[2]+.71*u],27,18,.83);let i=(c,h,u,f,d=0)=>{let m=p=>h*(1-.134*p+.049*ht(6*p)),g=(p,_)=>1-.79*_;t.tube(c,m,d,u,f,24,5,g,1);let x=c.slice(-2);t.tube(x,p=>m(1)*(.69+.159*p),3,u+f,0,18,3,g,0),t.tube([ki(c,.976),ki(c,.993),c.at(-1)],p=>m(1)*(.996+.086*ht(Ln*p)),0,u+f,0,21,1,.24,.18)};i([[-.91,1.5,.03],[-1.05,4.48,.53],[-.45,5.96,.47],[1.16,6.97,.25],[3.09,6.48,-.15],[3.84,4.79,-.48],[3.6,1.6,-3.46],[2.96,-2.36,-4.25]],.921,0,.126),i([[-.44,5.57,.52],[-1.11,6.98,.66],[-1.32,7.79,.54],[-1.97,8.45,.63]],.489,.042,.041),i([[.74,6.33,.21],[.52,7.72,.18],[.68,8.97,.21]],.388,.055,.044),i([[1.81,6.06,-.01],[2.35,7.6,.02],[3.11,8.62,-.24]],.461,.059,.041),i([[-3.6,2.58,-1],[-3.82,4.67,-1.16],[-3.69,6.23,-1.48],[-4.13,7,-1.38]],.84,.14,.19),i([[-3.21,.47,-1.7],[-3.64,-1.74,-2.22],[-3.83,-3.69,-2.21]],.84,.155,.112),i([[-.36,.62,2.02],[.36,2.58,2.04],[1.33,3.56,1.61],[2.56,3.82,.55],[3.93,3.71,.33],[5.12,3.84,-.228]],.832,.021,.1),i([[1.52,3.91,.77],[-.75,4.21,-1.07],[-2.95,3.95,-2.1],[-5.59,3.58,-1.92]],.727,.12,.09);for(let c of[-1,1])for(let h=0;h<2;h++){let u=1.33+h*1.282-.22*c;i([[c*1.6,u,-1.88],[c*3.51,u+.11,-2.27],[c*(4.61+h*.43),u+.61,-2.42]],.511,.16,.06)}function o(c,h,u,f,d=!1,m=23){let g=[];for(let x=0;x<=m;x++){let p=x/m,[_,y]=c(p);g.push(Hs(_,rn(y),h*(.42-.26*p)+.026))}n(g,x=>h*(1-.81*x),u,f,d)}let a=c=>{let h=.72-.667*c;return[Ex(h)+.048*ht(8.7*c),h]};o(a,.139,.005,.349,!1,31),o(c=>[-.21-2.82*c,.629-.106*c-.036*ht(6*c)],.119,.041,.239),o(c=>[-.074+2.91*c,.684-.156*c+.021*ht(8*c)],.121,.032,.247),o(c=>[-2.75-.98*c,.64-.52*c],.082,.12,.308);for(let c=0;c<(r?8:19);c++){let h=c%2?1:-1,u=.079+.042*c,[f,d]=a(u),m=.55+.714*ui(37+c),g=Ht(d-.04,.139+.193*ui(c+121)),x=.014+.328*u,p=_=>[f+h*(_*m+.079*ht(_*5))+.023*(ht(_*17+c)-ht(c))+.016*ht(_*33),d-_*g+.019*ht(_*7)];if(o(p,.031+.043*ui(c+33),x,.164,!1,19),!r)for(let _=0;_<(e?3:5);_++){let y=.166+.158*_,[v,b]=p(y);o(S=>[v+h*S*(.212+.18*ui(_+6*c))+.041*ht(S*9)+.023*ht(S*21),b-S*g*(_%2?.67:-.23)+.017*ht(5*S)],.024,x+.164*y,.097,!0,9)}}for(let c=0;c<(r?5:12);c++){let h=c%2?1:-1,u=(.66+.162*c)*h,f=.628+.015*ht(2*c);o(d=>[u+.29*ht(d*3.2+.21*c)+.034*Kt(11*d),f-.42*d],.061,.098+.011*c,.302,!1,13)}for(let c=0;c<(e?7:13);c++){let h=c%2?1:-1,u=.19+c*.051,f=h<0?-.21-2.82*u:-.074+2.91*u,d=h<0?.629-.106*u-.036*ht(6*u):.684-.156*u+.021*ht(8*u);o(g=>[f+h*(.312*g+.063*ht(5.13*g)+.034*ht(19*g)),d+.197*g+.017*ht(g*12)],.044,.038+.24*u,.092,!1,13)}let l=(c,h,u,f)=>n(c,d=>h*(1-.641*d+.052*ht(31*d)),u,f);l([[-.84,3.32,1.13],[-1.28,2.43,1.85],[-1.56,2,2.3],[-1.38,1.36,2.89],Hs(-.22,.72)],.11,0,.061),l([[-1.1,1.44,2.76],[-.32,2.28,2.93],[.64,3.14,2.8],[1.54,3.46,2.34],[2.81,3.57,1.55],[4.14,3.89,.89]],.083,.021,.086);for(let c of[-1,1])for(let h=0;h<5;h++){let u=.21+.23*h,f=Hs(u*c,.608),d=c*(2.56+.36*h),m=.06+h*.019;l([f,[d*.89,1.27,2.73-.135*h],[d,1.98,2.64-.117*h],[d+.21*c,2.54,2.34-.141*h],[d+.064*c,3.18,2.01-.13*h]],.047,m,.106)}for(let c of[[-1.71,7.62,.451],[3.01,5.8,.22],[-4.72,2.15,.83],Hs(.81,.51),Hs(.25,.22),Hs(-1.48,.4),Hs(.23,.063)])t.anchor(c);return t.bake()}var Pd=[[-4.9,23.4,0],[-12.2,19.7,0],[-17.9,13,0],[-21.46,4.7,0],[-22.45,-4.1,0],[-20.87,-13.8,0],[-16.3,-21.9,0],[-10.21,-26.9,0],[-6.08,-29.11,0]];function Rx(r,e){let t=new pl(!1,r,e),n=!r,i=(g,x,p=10,_=2,y=1)=>t.tube(g,x,2,0,0,p,_,0,1,y),s=(g,x,p=x,_=p,y=10,v=7)=>t.orb(g,[x,p,_],2,0,null,y,v),{branch:o,fine:a}=Bh(t,e),l=[-7.2,4.95,-2.1],c=[-9.48,-21.78,0],h=o([Qt,l,[-10.66,3.91,-3.88],[-15.66,-.09,-2.46],[-17.4,-8.85,-1.34],[-14.73,-17.88,-1.2],c],.606,[0,.213,null,.443,.67,null,1],1,.737),u=(g,x,p,_=p,y=.69)=>i([g,sn(g,x,.14),sn(g,x,.55),sn(g,x,.84),x],v=>It(p,_,v)*(.721+.424*dn(-120*(v-.081)**2)+.48*dn(-135*(v-.927)**2)+.04*ht(9*v)),9,2,y);for(let g=0;g<25;g++){let x=.024+g*.0398,p=ki(Pd,x),_=ki(Pd,x-.0174),y=ki(Pd,x+.0174),v=.9+.872*x,b=Math.atan2(_[1]-y[1],_[0]-y[0]),S=[-ht(b),Kt(b),0];i([_,p,y],A=>v*(1.04-.115*ht(Ln*A)),10,1,1.13),i([xt(p,S,.76*v),xt(p,S,v*1.85),xt(y,S,2.79*v)],A=>v*(.67-.42*A),7,1);for(let A of[-1,1]){let C=xt(p,S,1.31*v);C[2]=A*v*1.79,i([p,sn(xt(p,S,1.48*v),C,.63),C],v*.334,7,1),n&&s(C,.46,.46,.54)}}for(let g of[-1,1]){for(let x=0;x<12;x++){let p=x/11,_=ki(Pd,.224+.39*p),y=6.8+6.19*ht(Ln*(p*.88+.076)),v=_[1],b=1.66-4.31*p*p,S=_[0],A=v-4.5-1.05*ht(3*p),C=[[S,v,.69*g],[S-1.64,v-.12,g*4.04],[S+.67,v-.4,g*y*.816],[S*.654,A+1.73,g*y],[S*.331,A-.2,g*y*.919],[b-1.97,A-.57,g*y*.593],[b,A+(x>6?(x-6)*1.44+.34:1.07),g*(1.15+Gt(0,x-6)*.56)]];if(x===11&&(C=C.slice(0,5)),x===10&&(C=C.slice(0,6)),i(C,w=>(.475+.074*ht(Ln*p))*(.93+.11*Kt(w*6.28))*(x>9?1-.77*w:1),8,3,.72),x<9&&x%2===0){let w=.365+x*.0438;a([h(w),...C.map(M=>xt(M,[.1,-.5,.14*g]))],.097,w,w+.61+.035*p,"rib",g)}}i([[-.54,10.94,g],[1.85,7.24,1.65*g],[1.1,4.98,6.54*g],[-1.3,5.63,11*g],[-4.7,8.92,g*15.81]],x=>.69+.235*Kt(5*x),11,3,.84),t.grid(18,9,(x,p)=>[-17.72+5.64*p+4.69*ht(x)*p,13.71*p-3.35,g*(9.07+4.55*p+1.23*ht(x)*p+.54*Kt(x)*p)],2),i([[-17.67,9.74,10.06*g],[-10.1,9.1,15.73*g],[-6.7,10.1,15.34*g]],.71,8),t.grid(19,13,(x,p)=>{let _=2.31+3.85*p,y=-31.83+12.11*p;return[-3.85+_*ht(x)+1.07*p,y+.98*ht(x)*p,g*(6.07+4.89*p+.962*Kt(x)+1.77*ht(x)*p)]},2),i([[-.19,-31.09,8.72*g],[-1.84,-34.43,7.61*g],[.86,-36.41,4.42*g],[4.21,-33.03,1.91*g],[4.37,-31.94,.21*g]],1.41,11,3),i([[3.81,-32.53,.04*g],[3.71,-31.67,4*g],[.14,-30.83,7.85*g]],1.22,10,2),i([[-8.57,-27.68,.17*g],[-6.97,-25.11,6.62*g],[-3.11,-26.52,8.73*g]],1.61,10,2)}i([[-.19,9.72,0],[1.64,3.27,0],[2.14,-3.49,0],[1.71,-6.17,0]],g=>1.39*(1-.63*g),11,3,.51);let f=([g,x,p])=>[1.76+.569*g+.822*x,27.31-.822*g+.569*x,p],d=(g,x,p=2,_=null,y=15,v=10)=>t.orb(g,x,p,.25,(b,S,A,C)=>f(_?_(b,S,A,C):b),y,v),m=(g,x,p=8)=>i(g.map(f),x,p,3);d([-.92,1.85,0],[9.7,8.03,7.28],2,(g,x,p,_)=>{let y=dn(-((Fr(g[2])-3.38)**2+(g[1]+.54)**2)*.175)*Gt(0,x);return[g[0]-2.92*y-.86*Gt(-p,0)*Gt(x,0),g[1]+.55*x,g[2]*(1-.185*Gt(0,-p))]},38,26);for(let g of[-1,1]){d([5.67,-3.19,2.16*g],[2.69,2.53,2.14]),d([7.52,-.784,3.37*g],[.87,2.11,2.136],3,null,17,12);let x=[];for(let p=0;p<=18;p++){let _=p/18*C0;x.push([8.14-.69*ht(_)+.16*Kt(_),-.74+2.22*Kt(_),g*(3.32+2.27*ht(_))])}if(m(x,.397,8),m([[8.31,1.55,.36*g],[8.44,1.98,3.39*g],[7.67,1.36,5.17*g],[6.43,-1.91,5.71*g],[6.3,-2.68,5.95*g],[2.64,-3.21,6.68*g],[-.84,-2.67,6.22*g]],p=>.66-.21*p),m([[.62,-2.8,5.24*g],[.32,-6.99,5.32*g],[2.72,-8.14,4.14*g],[6.66,-8.53,2.3*g],[7.38,-8.21,.06*g]],p=>.83+.336*ht(3*p),10),m([[7.94,.19,.52*g],[8.98,-1.88,.75*g],[8.18,-3.69,1.34*g]],.453),d([2.26,-1.16,6.28*g],[1.31,1.73,.45],3),n)for(let p=0;p<7;p++){let _=p*.192;for(let y=0;y<2;y++)d([4.44+3.65*Kt(_)-.14*y,-5.66-y*1.115,g*(.36+3.92*ht(_))],[.46,.611,.447],2,null,7,5)}if(n){let p=[];for(let _=0;_<24;_++){let y=-1.21+_*.102;p.push([-.46+ht(_*1.71)*.168,1.91+8.1*Kt(y),g*7.29*ht(y)])}m(p,.071,5)}}d([8.06,-2.86,0],[.66,1.47,1.12],3),t.anchor(f([2,6.79,7])),t.anchor([-21,-10,7]);for(let g of[-1,1]){let x=g>0,p=[-6.71,8.61,16.12*g],_=x?[6.39,-16.93,16.4]:[4.26,-17.49,-16.73],y=x?[28.57,-4.86,12.45]:[24.82,-2.32,-12.76],v=[-1.21,-31.38,9.07*g],b=x?[22.49,4.01,9.54]:[25.51,.71,-8.68],S=x?[13.85,-34.4,8.21]:[18.4,-37,-8.43],A=xt(y,[2.23,2.1,-1.7*g]),C=xt(S,[2.63,-4.08,1.669*g]);s(p,2.18,2.3,2.17),s(_,1.63,1.57,1.68),u(p,_,1.77,1.43,.92);for(let te of[-1,1]){let de=[-.47*te,.79*te,.49*te*g],$=xt(_,de),Me=xt(y,de,1.09);i([$,xt(sn($,Me,.32),de,.28),xt(sn($,Me,.69),de,.416),Me],G=>.69+.42*dn(-47*(G-(te===1?.03:.963))**2),8,3),s(Me,.794,.677,.718)}for(let te=0;te<5;te++){let de=(te-2)*.98,$=[.74,.94,1,.927,.81][te],Me=xt(y,[-de*.51,de*.94,g*de*.18]),G=xt(Me,[2.56+de*.39,1.91+de*.43,-g*(3.12-.16*de)],$),F=xt(G,[.51,.49,-g*3.25],$),H=xt(F,[-1.36,-.65,-g*1.94],$),ne=xt(H,[-1.23,-.83,-g*.69],$);s(Me,.61,.632,.61,7,5),u(Me,G,.475,.422,.87),u(G,F,.397,.313,.93),u(F,H,.322,.267),u(H,ne,.28,.21),a([A,Me,G,F,H,ne],.128,2.12,2.47+.139*$,"hand",g)}s(v,2.42);let w=xt(v,[1.3,-1.1,g*2.32]);s(w,1.83),i([v,w,xt(sn(v,b,.37),[.7,-.17,.91*g]),sn(v,b,.81),b],te=>1.29+.59*dn(-45*(te-.19)**2)+.83*dn(-71*(te-.958)**2),13,4);for(let te of[-1,1])s(xt(b,[0,0,te*1.29]),2.61,2.31,1.71);s(xt(b,[2.33,1.28,0]),1.19,1.86,1.75);let M=xt(b,[1.08,-2.81,-.58*g]);i([M,xt(sn(M,S,.22),[.87,0,0]),xt(sn(M,S,.71),[.66,0,0]),S],te=>1.11+1.21*dn(-33*te*te)+.59*dn(-73*(1-te)**2),10,4,.9),u(xt(M,[-.64,-.21,g*2.58]),xt(S,[-.93,.29,1.52*g]),.689,.655,.93),s(S,1.69,1.61,1.67);let R=xt(S,[-3.32,-.73,0]);s(R,2.36,2.03,2.07);for(let te=0;te<5;te++){let de=(te-2)*1.32,$=xt(S,[.5,-1.99,.63*de]),Me=xt($,[2.49,-4.14,.29*de]),G=xt(Me,[6.41-te*.35,-4.22-te*.174,.38*de]);s($,1.18,1.51,.89),u($,Me,.968,.84),u(Me,G,.679,.537);let F=xt(G,[2.31,-1.45,.11*de]);u(G,F,.436,.356),u(F,xt(F,[1.87,-1.01,0]),.34,.29);let H=xt(S,[3.94,-6.56,(2.12-.41*de)*g]),ne=xt(S,[7.26-.375*te,-8.81+.265*te,(2.68-.722*de)*g]),Se=xt(S,[10.08-.641*te,-10.28+.362*te,(2.67-.875*de)*g]);a([C,H,ne,Se],.131,3.168,3.601-.038*te,"foot",g)}let U=[-6.84,6.19,g*1.9],W=[-6.21,19.66,g*4.36],P=f([3.2,.48,g*6.39]);o([l,U,[-8.74,13.03,g*3.92],W,f([.37,-4.87,g*5.81]),P,f([1.16,5.58,g*5.91])],.331,[.213,.321,null,.699,null,1,1.21],1,.31,"head",g),a([P,f([.41,3.71,g*6.13]),f([-4.17,4.17,g*5.91]),f([-6.9,2.69,g*4.57])],.162,1,1.41,"head",g),a([W,f([2,-6,5*g]),f([7,-3,4*g]),f([8,1.14,g*4])],.167,.699,1.283,"head",g);let z=[-2.69,6.06,17.8*g],Q=xt(_,[1.74,.13,1.41*g]),ee=xt(y,[.81,1.31,.74*g]);o([U,[-4.01,8.91,8.34*g],z,[2.1,-5.63,g*18.24],Q],.35,[.321,null,.724,null,1.424],1,.656),o([Q,xt(sn(Q,ee,.51),[0,1.82,1.18*g]),ee,A],.222,[1.424,null,2,2.12],1,.65),a([Q,xt(sn(Q,ee,.55),[2,-1.39,.54*g]),ee],.167,1.424,2);let D=[1.69,-25.14,11.4*g],le=xt(b,[-2.19,-.89,g*2.56]),j=xt(S,[1.37,.76,2*g]);o([c,[-4.69,-21.77,6.32*g],D,xt(sn(v,b,.58),[1.41,0,2.56*g]),le],.386,[1,null,1.314,null,2],1,.723),o([le,xt(b,[1.42,-3.41,2.74*g]),xt(sn(M,S,.5),[1.75,.29,2.23*g]),j,C],.274,[2,null,null,3,3.168],1,.51),a([D,xt(sn(v,b,.4),[-1.16,.78,2.38*g]),le],.179,1.314,2),a([le,xt(sn(M,S,.36),[-1.69,0,2.82*g]),j],.161,2,3),t.anchor(p),t.anchor(_),t.anchor(b),t.anchor(S)}return t.bake()}var z0=(r,e,t)=>(r+301)*1048576+(e+301)*1024+t+301;function Ix(r,e){let t=r.v,n=r.i,i=r.heart?1.029:0,s=Kt(i),o=ht(i),a=new Map,l=1/e;function c(u,f,d,m,g){let x=1-m-g,p=x*t[u]+m*t[f]+g*t[d],_=x*t[u+1]+m*t[f+1]+g*t[d+1],y=x*t[u+2]+m*t[f+2]+g*t[d+2],v=Math.round((s*p-o*y)*l),b=Math.round(_*l),S=Math.round((o*p+s*y)*l),A=z0(v,b,S),C=a.get(A);if(!C){let w=ui(A+613),M=ui(A+6487);C={x:(s*v+o*S)*e,y:b*e,z:(s*S-o*v)*e,X:0,Y:0,Z:0,t:0,w:0,n:0,q:M,r:w,key:A,k:t[u+6],ax:0,ay:i,az:0,shade:0},a.set(A,C)}C.X+=p,C.Y+=_,C.Z+=y,C.t+=x*t[u+7]+m*t[f+7]+g*t[d+7],C.w+=t[u+8],C.n++,C.shade+=-.47*t[u+3]+.76*t[u+4]+.37*t[u+5]}let h=(u,f)=>Math.sqrt((t[u]-t[f])**2+(t[u+1]-t[f+1])**2+(t[u+2]-t[f+2])**2);for(let u=0;u<n.length;u+=3){let f=n[u]*12,d=n[u+1]*12,m=n[u+2]*12;if(t[f+6]===1||t[f+6]===4)continue;let g=Math.min(14,Math.max(1,Math.ceil(Gt(h(f,d),h(f,m),h(d,m))*l*1.024)));for(let x=0;x<g;x++)for(let p=0;p<g-x;p++)c(f,d,m,x/g,p/g)}for(let u of a.values()){let f=r.heart?.16:.46;u.x=It(u.x,u.X/u.n,f),u.y=It(u.y,u.Y/u.n,f),u.z=It(u.z,u.Z/u.n,f),u.t/=u.n,u.w/=u.n,u.shade/=u.n,u.size=e*(.868+.157*u.r),u.ax=(u.q-.5)*.092,u.ay+=(u.r-.5)*.087,u.az=(u.r*u.q-.25)*.118}return Array.from(a.values())}function Oh(r,e,t){let n=new Map,i=Kt(t),s=ht(t);for(let o of r){let a=z0(Math.round((i*o.x-s*o.z)/e),Math.round(o.y/e),Math.round((s*o.x+i*o.z)/e)),l=n.get(a);l||(l={x:0,y:0,z:0,w:0,t:0,n:0,r:o.r,q:o.q,key:a,k:o.k,ax:o.ax,ay:o.ay,az:o.az,shade:0},n.set(a,l)),l.x+=o.x,l.y+=o.y,l.z+=o.z,l.t+=o.t,l.w+=o.w,l.shade+=o.shade,l.n++}for(let o of n.values())o.x/=o.n,o.y/=o.n,o.z/=o.n,o.t/=o.n,o.w/=o.n,o.shade/=o.n,o.size=e*(.642+.221*Ht(1,o.n/4)+.132*o.q);return Array.from(n.values())}function Px(r,e){let t=[[],[],[]],n=[];for(let s of r){let{x:o,y:a,z:l,q:c,r:h}=s,u=o>24&&Math.abs(a)<11||a<-38,f=a>18||a<-26&&o<6||a>-4&&o>18,d=z0(Math.round(o/5.17),Math.round(a/5.17),Math.round(l/5.17)),m=ui(d+313);if(u||m<.18||c<.14){n.push(s);continue}t[m>(f?.75:.88)?2:m>.51?1:0].push(s)}let i=[...n];for(let s=0;s<3;s++)i.push(...Oh(t[s],e*[1.47,2.03,2.77][s],0));for(let s of i){let{x:o,y:a,z:l,r:c,q:h}=s,u=a<-6&&o>11,f=l>13&&o>-9&&a<9;s.tilt=f?o<5?.46:1.98:u?-.167:a>17?-.48:o<-14?-.297:-.54,s.long=f||u||o<-18,s.size*=.758+.489*c,s.ax+=.205*(h-.5),s.ay+=.17+.383*ht(a*.134+l*.277)}return i}function Ud(r,e){let t=[];for(let{centers:n,radii:i,k:s,delay:o,length:a,force:l,times:c,dist:h}of r.lines){let u=n.length-1,f=e?s===4?2:3:1;for(let d=0;d<u;d+=f){let m=Ht(u,d+f);t.push(...n[d],i[d],...n[m],i[m],c?c[d]:o+a*d/u,c?c[m]:o+a*m/u,s===4?.68:1,h?h[m]-h[d]:l)}}return new Float32Array(t)}function Dd(r,e,t){for(let n of r){let i=1e7,s=0;for(let a=0;a<e.length;a+=12){let l=n.x-e[a],c=n.y-e[a+1],h=n.z-e[a+2],u=e[a+4]-e[a],f=e[a+5]-e[a+1],d=e[a+6]-e[a+2],m=rn((u*l+f*c+d*h)/(u*u+f*f+d*d+1e-5));l-=m*u,c-=m*f,h-=m*d;let g=l*l+c*c+h*h;g<i&&(i=g,s=It(e[a+8],e[a+9],m))}let o=Math.sqrt(i);n.t=s+(t?.014:.007)+Ht(t?.194:.048,o*(t?.104:.013)),n.wet=t?.013+.987*dn(-i*3.86):.025+.975*dn(-i*.436)}}var Wo=(r,e,t)=>dn(-((r-e)**2)/(t*t)),k0=new Float32Array(512),Ux=new Float32Array(1024);for(let r=0;r<1024;r++)Ux[r]=dx(r/1024);for(let r=0;r<512;r++){let e=r/512;k0[r]=Wo(e,.181,e<.181?.029:.057)+.154*Wo(e,.289,.038)+.285*Wo(e,.681,e<.681?.025:.05)}var Ld=class{constructor(e){let t=e?1.29:1;this.phone=e;let n=Cx(!1,e),i=Ix(n,.413*t);this.levels=[i,Oh(i,.724*t,1.029),Oh(i,1.27*t,1.029)],this.arteries=[Ud(n,!1),Ud(n,!0)],this.center=new Float32Array(3),Dd(i,this.arteries[0],!0);for(let s of this.levels.slice(1))Dd(s,this.arteries[1],!0);this.form=n,this.localCourses=wx(n,e),this.facets=Oh(i,e?1.075:.842,1.031),Dd(this.facets,this.arteries[1],!0),this.mark=n.mark,this.phase=0,this.lod=0,this.makeBones=()=>{if(this.spar)return;let s=Rx(!1,e);this.shell=Tx(),this.outerCourses=Sx(s,e);let o=Ix(this.shell,1.185*t);this.spar=[Px(o,1.086*t),Px(Oh(o,1.47*t,0),1.495*t)],this.circulation=[Ud(s,!1),Ud(s,!0)];for(let a of this.spar)Dd(a,this.circulation[0],!1);this.tags=s.mark},typeof requestIdleCallback=="function"?requestIdleCallback(this.makeBones,{timeout:1200}):setTimeout(this.makeBones,196)}build(e){let t=e.t,n=e.s.zoom||0,i=e.s.beat??t*130/60,s=this.phase=i*.5+.17,o=s%1;this.flow=ux(i),this.cycle=this.flow*4%8,this.voices=_x(i),this.drums=Ed(i);let a=this.drums.impact;this.outbound=1-Bt(3.816,4.36,this.cycle),this.accent=.65*Wo(i,Math.round(i),.157)+.55*a;let l=Bt(.238,.805,n),c=fx(i)*(1-Bt(.44,1.22,Math.abs((i+4)%8-4))),h=this.pulse=.82*a+(1-.48*a)*(Wo(o,.17,.083)+.345*Wo(o,.67,.068)-.129*Wo(o,.42,.131))*It(1,.255+.745*c,l);this.coronary=It(1,.105+.895*c,l);let u=Bt(0,1,n),f=Bt(.29,.602,n),d=e.H/e.W>1.17,m=It(d?.062:.0421,d?.01305:.00772,u*(2-u)),g=It(Qt[0],3.41,u),x=It(Qt[1]+.944,-4.86,u),p=It(Qt[2],-.72,u);this.center[0]=g,this.center[1]=x,this.center[2]=p,this.unit=m,this.bone=f,this.lod=n<.352?0:n<.706?1:2,f>0&&!this.spar&&this.makeBones();let _=Qt[0],y=Qt[1],v=Qt[2],b=1-Bt(.194,.552,n);if(b>.01){let U=s*512|0;for(let W of this.facets){let{x:P,y:z,z:Q,key:ee,r:D,q:le,w:j,t:te}=W,de=W.wet*this.coronary*k0[U-(te*512|0)&511],$=h*j,Me=(P-g-.091*$*(P-_))*m,G=(z-x+$*(.303-(z-y)*.073))*m,F=(Q-p-.091*$*(Q-v))*m,H=ui(ee+33),ne=ui(ee+73),Se=ui(ee+333),ae=ui(ee+798),ke=m*(.446+.58*le+.455*H*H)*(z>3.08?.635:1)*(1-.46*Bt(3.06,6.67,y-z))*(e.mobile?1.026:1),Ie=.162+.38*ht(.33*z+.72*P)+.14*ht(t*.27+z*.8)+.052*$,L=.83+.736*ht(Q*.32+P*.44)+.179*Kt(.38*t+P),ie=-.125+.28*Kt(z*.43-Q*.24)+.261*(ae-.5)+.054*$,Ae=rn(.585+e.project(Me,G,F)[2]*1.21),X=ke*(.649+.077*$+.082*de+.19*D)*(1+a*(.063+.119*Se)),ue=b*(.363+.309*ne);if(D>.799||le>.966){let we=ne>.727?4:0;e.put(Me,G,F,X*(.61+.54*Se),X*(.76+.77*ae),X*(.891+.59*H),Ie,L,ie,we,Ae,D,de*.51,ue)}if(Se>.675||z>3.94&&Se>.426){let we=ke*(D>.697?1.387:1.026);e.put(Me,G,F,we,we*(.72+.72*H),we*(.814+.44*D),Ie,L,ie,Se>.957?2:1,Ae,ae,de*.767,b*(.53+.42*D))}if(le>.926&&ke<(e.mobile?.914:1.34)*m&&z>y-4.29&&z<y+3.04){let we=ke*(1.64+.84*ne);e.put(Me+(ae-.5)*X,G+.34*X,F-.28*X,we,we*(.66+.37*ae),we*(.641+.56*D),Ie,L,ie,ne>.621?2:1,Ae,le,de*.44,b*(.715+.248*ae))}if(H>.773){let we=ke*(.33+.631*Se);e.put(Me+.21*X,G+.28*X,F+.15*X,we,we*.246,we*(1.1+ae),Ie,L,ie,D>.57?4:0,Ae,le,de,b*.761)}}}let S=(U,W,P,z=0,Q=!1)=>{if(W<.015)return;let ee=s*512|0,D=this.flow*1024|0;for(let le of U){let{x:j,y:te,z:de,r:$,q:Me,size:G,w:F}=le,H=W;if(!P){let Fe=ui(le.key+1184);if(Fe>.493&&Me<.8||Fe>.764||te>16.8&&Fe>.248)continue;if(z>0&&z<1){let V=Bt(.032+.757*Fe,.194+.806*Fe,z);if(H=f*(Q?V:1-V),H<.032)continue}}let ne=le.t+($-.5)*(P?.022:.01),Se=le.wet*(P?k0[ee-(ne*512|0)&511]*this.coronary:Ux[D-(ne*1024|0)&1023]*.56*this.outbound),ae=h*F;if(P){let Fe=.071*ae*Gt(-.31,Ht(1,.41-.127*(te-y))),V=j-_;j-=V*.092*ae+(de-v)*Fe,te+=(.303-(te-y)*.073)*ae,de-=(de-v)*.092*ae-V*Fe}let ke=($-.5)*G*(.172+.17*Se+.38*e.s.slice*(1-Se)),Ie=(j-g+ke)*m,L=(te-x+ke*(Me-.5))*m,ie=(de-p-ke*.68)*m,Ae=e.project(Ie,L,ie);if(Ae[0]<-.045||Ae[0]>1.045||Ae[1]<-.055||Ae[1]>1.055)continue;let X=rn(.59+Ae[2]*(P?1.188:1.41)),ue=1-Bt(.014,P?.132:.11,Fr(X-e.s.z)),we=Bt(.026,.689,Se),Ue=e.s.slice*(1-we),Le=(P?.081:.57)+(P?.234:.263)*ue,Je=P&&b>.04?It(1-Ue*(1-Bt(1-Le-.079,1-Le+.051,$)),(.204+.796*we)*(.636+.364*ue)*Bt(.32-.3*we,.64-.22*we,Me),b):1-Ue*(1-Bt(1-Le-.079,1-Le+.051,$));if(P&&te>y+3.32&&(Je=Gt(Je,.62*Bt(.185,.834,$))),Je<.037)continue;let Oe=G*m*(P?1:.919)*(1+a*(P?.184:.088)*(.41+.59*Me))*(P&&te>y+3.3?.921:1)*(.612+.388*H)*(1-.076*ae+.085*Se)*It(1,It(P?.65:.946,P?.854:1.016,ue),Ue)*(P?.51+.881*Me:1),I=P?le.k===3?11:8:9,E=(Me-.5)*(Se*.248+(P?.72:.16)),he=!P&&le.long,ve=P?1:he?1.23+.498*$:.76+.56*Me,Be=P?1:he?.684+.283*Me:1.08-.36*$,Ee=le.az+E*.6+(P?0:le.tilt*.864),Ye=e.put(Ie,L,ie,Oe*Be,Oe*(.923+.113*$)*ve,Oe*(.891+.157*Me),le.ax+E,le.ay-E*.7,Ee,I,X,$,Se,H*Je*(P?1:te>17?.294:.462));if(!P&&$>.928&&Me>.58&&te<17.4){let Fe=Oe*(1.14+1.148*Me);e.put(Ie,L,ie,Fe*Be,Fe*ve,Fe*(.86+.23*$),le.ax+E,le.ay-E*.7,Ee,Me>.827?2:1,X,Me,Se*.731,.368*H*Je),$>.943&&e.put(Ie,L,ie,.82*Fe*Be,Fe*ve*.19,Fe*.798,le.ax,le.ay,Ee,4,X,$,Se*.81,H*.32)}if(!(Ye<0)&&(e.xyz[Ye*16+15]=le.shade,$>.987&&H>.84&&P&&te>y-3.78&&te<y+2.79)){let Fe=Oe*(1.15+Me*.676);e.put(Ie+Oe*(Me-.5),L-Oe*.153,ie+Oe*.344,Fe,Fe,Fe,le.ax+E,le.ay,le.az,Me>.64?2:1,X,Me,Se*.16,.332*W)}}},A=Bt(.287,.411,n),C=Bt(.632,.831,n);S(this.levels[0],1-A,!0),S(this.levels[1],A*(1-C),!0),S(this.levels[2],C,!0),f>0&&(S(this.spar[0],f*(1-C),!1,C),S(this.spar[1],f*C,!1,C,!0));let w=(U,W,P,z,Q,ee,D,le,j,te)=>{if(j<=.01)return;let de=(U-g)*m,$=(W-x)*m,Me=(P-p)*m,G=rn(.59+1.39*e.project(de,$,Me)[2]),F=.043*ht(t*.638+te),H=1+.037*Gt(h,0);e.put(de,$,Me,z*m*H,Q*m*H,ee*m*H,.125+F,le,D,2,G,te,0,j*.609),e.put(de,$,Me,z*m*.941,Q*m*.843,ee*m*.931,.125+F,le,D,1,G,.58,0,j*.249),te>.64&&e.put(de,$,Me,z*m*1.077,Q*m*.104,ee*m*1.045,.125+F,le,D,1,G,.81,0,j*.421)},M=Bt(.161,.359,n)*(1-Bt(.42,.851,n));w(_,y,v,10.3,13.7,9.3,-.132,1.07,M*.53,.79),w(_+.1,y+1.6,v,4.42,6.46,6.9,.11,1.38,M*.72,.58),f>.01&&(w(2.5,27.8,1,17.4,21.9,16.7,-.885,.214,f*.769,.77),w(-21.1,-3.5,2.31,7.8,13.6,8.3,-.099,.52,f*.89,.34),w(-7,8.2,15.43,9.4,11.73,9.63,.39,-.29,f*.68,.48),w(4.9,-16.2,16.3,7.8,8.1,7.34,.47,-.2,f*.721,.64),w(27,-3.6,10.8,9.72,8.4,12,.56,.48,f*.86,.76),w(-4.21,-29.4,9.45,16,12.8,9.2,-.38,.23,f*.781,.421),w(22.4,3.8,9.2,10.7,12,10.9,-.312,.12,f*.635,.26),w(14.1,-34,8.6,7.47,10.42,7.74,-.36,.22,f*.716,.78));let R=n>.523?this.tags:this.mark;for(let U=0;U<R.length&&U<11;U++){let W=R[U].p,P=(W[0]-g)*m,z=(W[1]-x)*m,Q=(W[2]-p)*m,ee=rn(.59+e.project(P,z,Q)[2]*1.34);e.landmarks[U]=e.put(P,z,Q,.002,.002,.002,0,0,0,7,ee,1,0,0)}}};var{sin:cs,cos:gl,min:Dx,max:Vh,abs:Xo,hypot:u4}=Math,f4=(r,e,t)=>r+(e-r)*t,Ws=2.61,Gh=23200,O0=384,qo=16,Fd=class{constructor(){this.xyz=new Float32Array(Gh*qo),this.sorted=new Float32Array(Gh*qo),this.pos=new Float32Array(Gh*4),this.index=new Int32Array(Gh),this.bucket=new Int32Array(O0),this.view=new Float32Array(9),this.point=new Float32Array(4),this.hud=[],this.count=0,this.hover=.5,this.X=this.Y=.5,this.landmarks=new Int32Array(11)}build(e,t){let{time:n,aspect:i,mobile:s}=e;this.aspect=i,this.W=Vh(1,i),this.H=Vh(1,1/i),this.mobile=s,this.live=!1,this.t=n,this.s=t,this.scale=.979;let o=t.zoom||0,a=o*o*(3-2*o),l=t.yaw+(f4(-1.269,-.234,a)+.104*cs(.49*n))+.157*t.rx,c=t.pitch+(-.051+.041*cs(.38*n))+.1*t.ry,h=gl(l),u=cs(l),f=gl(c),d=cs(c),m=this.view;m[0]=h,m[3]=0,m[6]=u,m[1]=d*u,m[4]=f,m[7]=-d*h,m[2]=-f*u,m[5]=d,m[8]=f*h;{let _=(1-a)*(-.128+.041*cs(.312*n)),y=gl(_),v=cs(_);for(let b=0;b<9;b+=3){let S=m[b],A=m[b+1];m[b]=y*S+v*A,m[b+1]=y*A-v*S}}this.count=0,this.landmarks.fill(-1),this.bucket.fill(-1),this.atlas||(this.atlas=new Ld(s)),this.atlas.build(this);let g=0;for(let _=0;_<O0;_++)for(let y=this.bucket[_];y!==-1;y=this.index[y]){let v=y*qo;if(this.xyz[v+3]!==7)for(let b=0;b<qo;b++)this.sorted[g++]=this.xyz[v+b]}this.drawCount=g/qo;let x=this.hud;x.length=0;for(let _ of this.landmarks)if(_>=0){let y=_*4,v=this.pos[y],b=this.pos[y+1];if(v<.073||v>.922||b<.209||b>.798)continue;let S=!0;for(let A of x)if(u4((this.pos[A*4]-v)*this.W,(this.pos[A*4+1]-b)*this.H)<(s?.202:.154)){S=!1;break}S&&x.push(_)}let p=x.length?x[Math.floor(x.length*.45)]:-1;this.X=p<0?.5:this.pos[4*p],this.Y=p<0?.5:this.pos[4*p+1]}project(e,t,n,i=this.point){let s=this.view,o=s[2]*e+s[5]*t+s[8]*n,a=this.scale*Ws/(Ws-o);return i[0]=.5+(s[0]*e+s[3]*t+s[6]*n)*a/this.W,i[1]=.5-(s[1]*e+s[4]*t+s[7]*n)*a/this.H,i[2]=o,i[3]=a,i}put(e,t,n,i,s,o,a,l,c,h,u,f,d=0,m=1){let g=this.count;if(g>=Gh)return-1;let x=this.project(e,t,n),p=.62*Vh(i,s,o)*x[3];if(Xo(x[0]-.5)>.507+p/this.W||Xo(x[1]-.5)>.507+p/this.H)return-1;this.count++;let _=Vh(0,Dx(O0-1,(x[2]+1.36)*138|0));this.index[g]=this.bucket[_],this.bucket[_]=g;let y=this.xyz,v=qo*g;return y[v++]=e,y[v++]=t,y[v++]=n,y[v++]=h,y[v++]=i,y[v++]=s,y[v++]=o,y[v++]=u,y[v++]=a,y[v++]=l,y[v++]=c,y[v++]=f,y[v++]=d,y[v++]=m,y[v++]=x[2],y[v++]=0,y=this.pos,v=g*4,y[v++]=x[0],y[v++]=x[1],y[v++]=x[2],y[v]=p,g}pick(e,t){let n=1/0,i=0,s=this.xyz,o=this.view,a=(e-.5)*this.W/this.scale,l=(.5-t)*this.H/this.scale,c=a*o[0]+l*o[1]-Ws*o[2],h=a*o[3]+l*o[4]-Ws*o[5],u=a*o[6]+l*o[7]-Ws*o[8];for(let f=0;f<this.count;f++){let d=f*4,m=f*qo;if(s[m+3]===7||s[m+3]===2||s[m+3]===5||s[m+3]===6||Xo(e-this.pos[d])*this.W>this.pos[d+3]*1.54||Xo(t-this.pos[d+1])*this.H>this.pos[d+3]*1.54)continue;let g=o[2]*Ws-s[m],x=o[5]*Ws-s[m+1],p=o[8]*Ws-s[m+2],_=gl(s[m+10]),y=cs(s[m+10]),v=_*g+y*x,b=_*x-y*g,S=_*c+y*h,A=_*h-y*c;_=gl(s[m+9]),y=cs(s[m+9]);let C=_*v-y*p,w=y*v+_*p,M=_*S-y*u,R=y*S+_*u;_=gl(s[m+8]),y=cs(s[m+8]);let U=_*b+y*w,W=-y*b+_*w,P=_*A+y*R,z=-y*A+_*R,Q=-C/(M||1e-8),ee=-U/(P||1e-8),D=-W/(z||1e-8),le=Xo(.5*s[m+4]/(M||1e-8)),j=Xo(.5*s[m+5]/(P||1e-8)),te=Xo(.5*s[m+6]/(z||1e-8)),de=Vh(Q-le,ee-j,D-te);Dx(Q+le,ee+j,D+te)>=de&&de<n&&(n=de,i=s[m+7])}return i}};var Yo=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Nd=class{constructor(){this.time=0,this.plane=.45,this.body=new Fd}resize(e,t,n){this.mobile=n,this.aspect=e/t}update(e,t,n){!t&&!n&&(this.time+=e)}};var Nx="01:7#%0+8@13=05*",ar=new Float32Array(384*8),{min:Zo,max:Wh,abs:zT,exp:kd,floor:V0,sqrt:d4}=Math,Hh=[],xl=new Int32Array(0);function Lx(r,e,t,n,i,s,o,a,l,c,h,u){let{center:f,unit:d,pulse:m}=r.atlas;if(e){let R=t-Qt[0],U=n-Qt[1],W=i-Qt[2],P=.071*m*Wh(-.31,Zo(1,.41-.127*U));t-=R*.092*m+W*P,n+=(.303-U*.073)*m,i-=W*.092*m-R*P}let g=r.atlas.voices,x=g?g.leadGain:1,p=g?g.returnGain:1,_=rn(s*2.1),y=(1-l)*(1-l),v=(.35+.65*_)*(.38+.62*o),b=(r.atlas.drums?.impact||0)*(.58+.42*o)+u*.37;c*=1+y*(.32+.26*v+(.92+.5*v)*b),h*=1+y*(.063+.068*_+.184*b+.026*o+.111*u),c*=It(x,.42*p,l),h*=It(1,.868*(g?.957+.043*g.lift:1),l);let S=r.project((t-f[0])*d,(n-f[1])*d,(i-f[2])*d);if(S[0]<0||S[0]>1||S[1]<0||S[1]>1||c<.034)return;let A=h*(.664+.41*_+.144*o+.104*a)*(.89+.102*S[3]),C=c*(1+.52*o+.172*_+(o===1?.62:0))*(.81+.58*S[2]),w=Hh.length,M=Fx[w]||(Fx[w]={});M.x=S[0],M.y=S[1],M.z=S[2],M.size=A,M.code=V0(a*127)%16,M.blue=l,M.alpha=c,M.crest=o,M.priority=C,Hh.push(M)}var Fx=[];function Bd(r,e,t,n,i,s,o=0){let{local:a,cap:l,turn:c,p:h,r:u,t:f,blue:d,bed:m}=e,g=f.length-1,x=a?2:8;if(o&&(d||t>c+.37))return;let p=o?t:t%x;!o&&p<f[0]-.085&&(p+=x);let _=(a?.448:m==="rib"?.42:l?.535:.815)*(o?.75+.47*o:1);if(o&&(n*=(1-Bt(c+.028,c+.37,p))*(l?.71:1)),p<f[0]-.084||p>f[g]+_)return;let y=r.atlas.voices;o||(p=bx(y,e,p,x));let v=r.atlas.accent,S=n*(m==="rib"?.461:l?.759:1),A=1.04+.102*v,C=a?.176:m==="rib"?.295:.389,w=(s+1)*97%211/211;for(let M=0;M<g;M++){let R=f[M],U=f[M+1];if(p<R-.044||p>U+_)continue;let W=h[M],P=h[M+1],z=P[0]-W[0],Q=P[1]-W[1],ee=P[2]-W[2],D=d4(z*z+Q*Q+ee*ee),le=Zo(16,Wh(1,Math.ceil(D/(a?.197:l?1.257:.857))));if(p>=R&&p<U){let j=(p-R)/(U-R),te=d?1:Bt(c,c+C,p);Lx(r,a,W[0]+z*j,W[1]+Q*j,W[2]+ee*j,It(u[M],u[M+1],j),1,w,te,Zo(1,S*1.19*It(A,1,te)),i,o)}for(let j=0;j<le;j++){let te=(j+.52)/le,de=p-It(R,U,te);if(de<-.034||de>_)continue;let $=d?1:Bt(c,c+C,p-Wh(0,de)*.53),Me=de/(_*It(1+.19*(r.atlas.drums?.impact||0),.67*(y?y.tail:1),$));if(Me>1)continue;let G=de<0?kd(-de*de*4290):.79*kd(-Me*Me*7.63)+.265*kd(-Me*Me*2.57),F=(s*101+M*73+j*67+3)%197/197,H=Zo(1,te+.45*de/(_*le)),ne=rn(It(u[M],u[M+1],H)*2.1),Se=G*S*It(A,1,$)*(.775+.195*F+.25*ne),ae=(a?.104:.561)*(.216+ne)*(.37+.92*Me);Lx(r,a,W[0]+z*H+(F-.5)*ae,W[1]+Q*H+((M+j)%3-1)*.45*ae,W[2]+ee*H,u[M],rn(G*.84),F,$,Se,i,o)}}}function zd(r,e,t){let n=r.atlas,i=Zo(e,t),s=e<710||t<540,o=Zo(1.54,Wh(.82,i/800)),a=(s?14.4:15.75)*o,l=n.bone,c=1-Bt(.27,.646,r.s.zoom);Hh.length=0;let h=1;if(c>.009)for(let p of n.localCourses)Bd(r,p,n.cycle,c,a*1.12,h++);if(h=62,l>.009&&n.outerCourses)for(let p of n.outerCourses)Bd(r,p,n.cycle,l,a,h++);let u=n.drums?.hits||[];for(let p=0;p<u.length;p++){let{power:_,beat:y}=u[p],v=y+.036*Math.sin(6.283185307*y),b=_*(1-Bt(3.72,4.22,v))/(1+p*.24);if(c>.009&&v<1.71){h=1;for(let S of n.localCourses)Bd(r,S,v,c*b,a*1.12,h++,_)}if(l>.009&&n.outerCourses&&v<4.22){h=62;for(let S of n.outerCourses)Bd(r,S,v,l*b,a,h++,_)}}Hh.sort((p,_)=>_.priority-p.priority);let f=o*((s?7.99:8.86)+1.16*c),d=Math.ceil(e/f)+2,m=Math.ceil(t/f)+2;xl.length<d*m&&(xl=new Int32Array(d*m)),xl.fill(-1,0,d*m);let g=s?82:149,x=0;for(let p of Hh){let _=p.x*e,y=p.y*t,v=(V0(y/f)+1)*d+V0(_/f)+1,b=xl[v]===-1;for(let A=-1;A<=1&&b;A++)for(let C=-1;C<=1;C++){let w=xl[v+A*d+C];if(w<0)continue;let M=ar[w]*e-_,R=ar[w+1]*t-y;if(M*M+R*R<f*f*.898){b=!1;break}}if(!b)continue;let S=x*8;if(xl[v]=S,ar[S]=p.x,ar[S+1]=p.y,ar[S+2]=p.z,ar[S+3]=p.size,ar[S+4]=p.code,ar[S+5]=p.blue,ar[S+6]=Zo(1,p.alpha),ar[S+7]=p.crest,++x===g)break}return ar.subarray(0,x*8)}function Bx(){let r=document.createElement("canvas");r.width=1024,r.height=64;let e=r.getContext("2d");e.fillStyle="#fff",e.font="bold 54px Consolas,monospace",e.textAlign="center",e.textBaseline="middle";for(let t=0;t<16;t++)e.fillText(Nx[t],t*64+32,34);return r}function G0(r,e,t,n,i,s=!1,o=0){let a=e.s.neg>.49;r.save(),r.textAlign="center",r.textBaseline="middle";for(let l=0;l<i.length;l+=8){let c=i[l+2],h=i[l+5],u=s?1:kd(-.45*Wh(0,.16-c)*6.23);r.globalAlpha=u*i[l+6],r.fillStyle="rgb("+Math.round(It(a?255:177,a?88:8,h))+","+(a?107:31)+","+Math.round(It(a?96:25,a?255:202,h))+")",r.font="bold "+Math.round(i[l+3]*.85*t/innerWidth)+"px Consolas,monospace",r.filter!==void 0&&(r.filter=u<.654?"blur(1px)":"none");let f=i[l]*t,d=i[l+1]*n,m=Nx[i[l+4]];r.fillText(m,f,d),o>.01&&(r.globalAlpha*=.47,r.fillStyle="#cf130c",r.fillText(m,f+o,d-o*.15),r.fillStyle="#026ac6",r.fillText(m,f-o,d+o*.15))}r.restore()}var p4=`#version 300 es
precision highp float;
`+ea+`
uniform highp sampler2D anatomy39;
uniform vec2 res;
uniform float dpr39,mist;
layout(location=0) in vec4 pose;
layout(location=1) in vec4 ink;
flat out vec4 optical;
flat out vec4 inkInfo;
void main(){
 vec2 uv=vec2(pose.x,1.-pose.y);
 gl_Position=vec4(uv*2.-1.,0.,1.);
 float extent=max(4.,pose.w*dpr39);
 gl_PointSize=extent;
 vec4 hit=textureLod(anatomy39,uv,0.);
 float front=clamp(.626+pose.z*1.68,0.,1.);
 float obstruction=max(.0,hit.g/max(.09,hit.a)-front-.03)*hit.a;
 float veil=clamp(max(0.,.886-front)*1.84+obstruction*1.37,0.,1.31);
 vec4 air=air23((uv-.5)*res/min(res.x,res.y),veil,mist,.0);
 float transmission=pow(air.a,1.32)*exp(-obstruction*1.86);
 float sharp=max(.0,log2(64./extent)-.58);
 float soft=sharp+min(1.93,veil*1.86+.55*air.r);
 optical=vec4(sharp,soft,transmission,exp(-.92*obstruction));
 inkInfo=ink;
}
`,m4=`#version 300 es
precision highp float;
uniform sampler2D letters39;
flat in vec4 optical;
flat in vec4 inkInfo;
out vec4 light39;
void main(){
 vec2 uv=vec2((inkInfo.x+gl_PointCoord.x)/16.,gl_PointCoord.y);
 float crisp=textureLod(letters39,uv,min(3.92,optical.x)).a;
 float fog=textureLod(letters39,uv,min(4.,optical.y)).a;
 vec2 bands=vec2(1.-inkInfo.y,inkInfo.y)*inkInfo.z*(.995+.32*inkInfo.w);
 light39=vec4(bands*crisp*optical.w,bands*fog*optical.z);
}
`,kx=`
#define INK39
uniform highp sampler2D pigment39;
vec3 expose39(vec3 base,vec2 bands,float night){
 float mask=bands.r+bands.g;
 float v=bands.g/max(.001,mask);
 vec3 arterial=mix(vec3(.718,.009,.023),vec3(1.,.188,.119),night);
 vec3 venous=mix(vec3(.018,.139,.81),vec3(.228,.592,1.),night);
 vec3 dye=mix(arterial,venous,v)+vec3(.142,0.,.138)*4.*v*(1.-v);
 return mix(base,dye,min(1.,mask));
}
`;function zx(r,e,t){let n=e(p4,m4),i=m=>r.getUniformLocation(n.prog,m),s=i("clock23"),o=i("dpr39"),a=r.createFramebuffer(),l=r.createVertexArray(),c=r.createBuffer();r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,c),r.bufferData(r.ARRAY_BUFFER,384*32,r.DYNAMIC_DRAW);for(let m=0;m<2;m++)r.enableVertexAttribArray(m),r.vertexAttribPointer(m,4,r.FLOAT,!1,32,m*16);r.bindVertexArray(null),r.useProgram(n.prog),r.uniform1i(i("anatomy39"),0),r.uniform1i(i("letters39"),1),r.uniform1i(i("cloud23"),2),r.useProgram(t.prog),r.uniform1i(r.getUniformLocation(t.prog,"pigment39"),3);function h(m,g){r.activeTexture(r.TEXTURE0+m);let x=r.createTexture(),p=r.TEXTURE_2D;r.bindTexture(p,x),r.texParameteri(p,r.TEXTURE_MIN_FILTER,g?r.LINEAR_MIPMAP_LINEAR:r.LINEAR),r.texParameteri(p,r.TEXTURE_MAG_FILTER,r.LINEAR);for(let _ of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(p,_,r.CLAMP_TO_EDGE);return x}h(1,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,Bx()),r.generateMipmap(r.TEXTURE_2D),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_3D,r.createTexture()),r.texImage3D(r.TEXTURE_3D,0,r.R8,32,32,32,0,r.RED,r.UNSIGNED_BYTE,$o());for(let m of[r.TEXTURE_MIN_FILTER,r.TEXTURE_MAG_FILTER])r.texParameteri(r.TEXTURE_3D,m,r.LINEAR);let u=h(3,!1);r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,u,0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.activeTexture(r.TEXTURE0);function f(m,g){r.activeTexture(r.TEXTURE3),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,m,g,0,r.RGBA,r.UNSIGNED_BYTE,null),r.activeTexture(r.TEXTURE0)}function d(m,g,x){let p=zd(m,innerWidth,innerHeight);r.bindFramebuffer(r.FRAMEBUFFER,a),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),p.length&&(r.useProgram(n.prog),r.uniform1f(s,m.t),r.uniform1f(o,g/innerWidth),r.uniform2f(n.res,g,x),r.uniform1f(n.mist,.45),r.bindVertexArray(l),r.bindBuffer(r.ARRAY_BUFFER,c),r.bufferSubData(r.ARRAY_BUFFER,0,p),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE),r.drawArrays(r.POINTS,0,p.length/8),r.disable(r.BLEND),r.bindVertexArray(null)),r.bindFramebuffer(r.FRAMEBUFFER,null)}return{draw:d,resize:f}}var Od=`#version 300 es
precision highp float;
precision highp int;
uniform vec2 res;
uniform float mist,plane,tm,neg,splitMode,echoMode,demo;
`,g4=Od+`
uniform mat3 view;
uniform float scale;
uniform int pass;
layout(location=0) in vec3 corner;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 local;
layout(location=3) in vec4 centre;
layout(location=4) in vec4 span;
layout(location=5) in vec4 axes;
layout(location=6) in vec4 params;
out vec2 U;
out vec3 P;
flat out vec3 N;
flat out vec4 data;
flat out vec4 style;
mat2 spin(float x){float c=cos(x),s=sin(x);return mat2(c,s,-s,c);}
void main(){
  float k=centre.w,z=span.w;
  float slice=1.-smoothstep(.017,.084,abs(z-plane));
  float echo=smoothstep(.035,.34,params.x)*echoMode;
  if(k>=8.)slice=1.-smoothstep(.025,.158,abs(z-plane));
  if(k>=8.&&pass==0&&splitMode>.42&&params.x<.791){gl_Position=vec4(3.,3.,0.,1.);return;}
  if(k==7.||pass==0&&((k!=.0&&k!=4.&&k<8.)||splitMode>.22&&slice<.31||params.y<.49)){
    gl_Position=vec4(3.,3.,0.,1.);return;
  }
  float size=mix(1.,.52+.48*slice,splitMode);
  if(k>=8.)size=mix(1.,.926+.074*slice,splitMode);
  if(k<5.&&demo>.5)size=mix(1.,.851+.149*slice,splitMode);
  vec3 p=corner*span.xyz*size*(pass==0?.693:1.),n=normal;
  mat2 a=spin(axes.x),b=spin(-axes.y),c=spin(axes.z);
  p.yz=a*p.yz;p.xz=b*p.xz;p.xy=c*p.xy;
  n.yz=a*n.yz;n.xz=b*n.xz;n.xy=c*n.xy;
  P=view*(centre.xyz+p);N=view*n;U=local;
  data=vec4(k,z,axes.w,params.y);
  style=k>=8.?vec4(slice,params.x,params.w,size):vec4(slice,mix(echo,params.x,demo),params.z,size);
  float D=2.61-P.z;
  gl_Position=vec4(5.22*scale*P.xy*min(res.x,res.y)/res,D-2.21,D);
}
`,x4=Od+`
in vec2 U;
in vec3 P;
flat in vec3 N;
flat in vec4 data;
flat in vec4 style;
uniform int pass;
out vec4 ink;
float band(float x,float w){return 1.-smoothstep(0.,w,abs(x));}
void main(){
  float k=data.x,z=data.y,r=data.z,contact=clamp(.49+P.z*1.09,.025,1.);
  float slice=style.x,echo=style.y;
  vec2 b=.5-abs(U),db=max(fwidth(U),vec2(.0001)),edge=b/db;
  float px=min(edge.x,edge.y),line=1.-smoothstep(.02,1.135,px);
  float back=gl_FrontFacing?0.:1.;
  if(k==2.){
    if(px>1.65)discard;
    if(demo>.5)contact=clamp(.622+P.z*1.83,.05,1.);
    float alpha=(1.-smoothstep(.2,1.62,px))*(1.-.39*back)*mix(1.,.16+.84*smoothstep(.3,.81,contact),demo);
    ink=vec4(.009,contact,.0,alpha*data.w);return;
  }
  if(k>=5.&&k<8.){
    if(back>.0)discard;
    ink=vec4(.083+line*.12,contact,k==5.?.986:0.,data.w*(.93-.59*splitMode));return;
  }
  if(back>.0&&k!=1.)discard;
  vec3 ray=normalize(P-vec3(.0,.0,2.61));
  float grazing=1.-abs(dot(ray,N));
  vec3 R=reflect(ray,N);
  float h=R.y-.47*R.x+.228*R.z+.18*P.x-.11*P.y+.036*sin(tm*.441);
  float key=clamp(.51+dot(N,normalize(vec3(-.59,.82,.29)))*.53,0.,1.);
  float light=.23*key+.138*smoothstep(-.36,.66,h)+.371*band(h-.367,.48);
  light+=.46*band(h+.726,.284)+.27*band(h-.733,.084);
  light+=.564*band(R.x+.314*R.y+.368,.14);
  float l=.089+1.063*light+.318*(r-.5)+.091*U.y;
  l*=1.-.74*band(h+.28,.25);
  l+=.68*band(h+.401,.041)+.46*band(R.x-.19,.035);
  if(k>=8.){
    bool bone=k==9.;
    float peak=style.y,thin=band(1.-slice,.071);
    float sculpt=.486+.305*style.z;
    l=mix(l,sculpt,.41)+.096*key;
    l=mix(l,.952*key+.027*line,.36*line);
    if(k==11.)l*=.243;
    float ruby=peak*(bone?.282:.441+.211*r);
    ruby=max(ruby,echoMode*peak*.61);
    l+=.128*peak;
    if(!bone)l-=.073;
    float gain=smoothstep(.014,.835,peak);
    float bodyAlpha=.491+.143*key+.152*grazing+.194*line;
    float pane=mix(.051,.144,slice)+.066*grazing+line*mix(.152,.347,slice);
    if(bone){pane+=.125;l=mix(l,.037+.123*key,.364*line);l+=.135*band(px-1.47,.53);}
    if(!bone)l+=.139*key;
    float opacity=mix(bodyAlpha,mix(pane,bone?.385:.592, gain)*(.824+.176*slice),splitMode)*data.w;
    if(pass==0)opacity=1.;
    float focus=clamp(.561+1.72*P.z+(bone?.117:.059)+.027*slice*splitMode,.07,.992);
    float transmission=exp(-4.76*max(0.,(.709+mist*.165)-focus));
    opacity*=.139+.861*transmission;
    ruby*=.32+.68*transmission;
    ink=vec4(clamp(l,.015,1.),focus,min(1.,ruby),min(.996,opacity));return;
  }
  if(demo>.5){l=(l-.438)*1.348+.475;contact=clamp(.603+P.z*1.86,.035,.994);}
  if(k==4.)l=l*.373+.006;
  if(pass==0){
    ink=vec4(clamp(l,.007,1.),contact,max(mix(.983,.0,demo)*slice*splitMode,echo*.78),1.);return;
  }
  float film=min(b.x,b.y),bevel=1.-smoothstep(.003,.043,film);
  float rim=clamp(.39-.83*U.x+.89*U.y+.27*N.y,.0,1.);
  float parallel=band(film-.033,max(.004,min(db.x,db.y)*.65));
  l=mix(l,rim*.84+.102,max(.731*bevel,.86*line));
  l+=.172*parallel+.18*pow(grazing,2.42);
  float alpha=(.405+.184*key+.24*grazing+.33*line)*data.w;
  float ruby=k==3.?.98:0.;
  if(demo>.5&&k<5.)ruby=max(ruby,.387*style.y);
  if(k==3.)alpha=.88;
  if(k==1.){
    float streak=band(U.x-.423*U.y+.357*N.x,.49);
    alpha=(.047+.129*pow(grazing,1.8)+.056*streak+.34*line+.072*parallel)*data.w;
    if(demo>.5){
       float fin=band(film-.105,max(.004,min(db.x,db.y)*.74));
       float panel=smoothstep(-.27,-.239,U.y+U.x*.183)*(1.-smoothstep(.157,.186,U.y+U.x*.183));
       float flash=band(U.y+.31*U.x-.219,.041);
       alpha+=data.w*(.052*panel+.105*flash+.153*fin+.081*line);
       l+=.34*flash-.234*panel+.253*fin;
    }
    if(back>.5)alpha*=.49;
    l=mix(l,.077+.921*key,.32);
    if(line>.251)l=mix(.022,.951,smoothstep(.63,.86,rim));
  }
  ruby=max(ruby,max(mix(.958,.0,demo)*slice*splitMode,echo*mix(.765,.402,demo)*step(.54,r)));
  if(demo>.5)alpha*=.12+.88*exp(-5.1*max(0.,mist+.11-contact));
  alpha*=mix(1.,mix(.154,.664,demo)+mix(.82,.316,demo)*slice,splitMode);
  ink=vec4(clamp(l,.006,1.),contact,ruby,min(.988,alpha));
}
`,v4=Od+`out vec2 U;
void main(){U=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(U*2.-1.,0.,1.);}
`,y4=Od+kx+Jh+Qo+`
uniform sampler2D src;
uniform vec4 origin39;
uniform vec4 impulse13;
in vec2 U;
out vec4 result;
float grain(vec2 x){return fract(52.982*fract(dot(x,vec2(.06711056,.00583715))));}
void main(){
  vec2 px=gl_FragCoord.xy;
  float shortSide=min(res.x,res.y),scale=shortSide/840.;
  float tile=max(4.,floor(scale*9.));
  vec2 center=(floor(px/tile)+.5)*tile/res;
  float z=textureLod(src,center,max(1.,log2(tile)-.59)).g;
  vec4 raw=textureLod(src,U,0.);
  float direct=raw.g/mix(1.,max(.089,raw.a),demo);
  z=clamp(mix(z,max(z,direct),mix(.794,.993,demo)),0.,1.);
  float spread=1.-smoothstep(mist-.47,mist+.162,z);
  if(demo>.5)spread=1.-smoothstep(.493,.954,z);
  float noise=grain(px)-.5;
  float level=max(.246,.524+spread*3.73+log2(max(.5,scale)));
  if(demo>.5)level=max(0.,.021+pow(spread,.74)*4.16+min(0.,log2(max(.5,scale))));
  vec2 p=U+vec2(noise,grain(px.yx+21.)-.5)*(.57-.343*demo+spread*spread*5.13)*scale/res;
  vec2 n=exp2(level)*vec2(.337,.232)/res;
  vec3 a=textureLod(src,p,level).rgb;
  if(spread>.08)a=.5*a+.25*(textureLod(src,p+n,level).rgb+textureLod(src,p-n,level).rgb);
  vec2 ray=(U-.5)*res/shortSide;
  float vapor=.43+.214*sin(ray.y*3.71+ray.x*3.34+tm*.22)+.17*sin(dot(ray,vec2(-2.77,4.08))-.28*tm);
  vec3 paper=vec3(.955,.975,.999)-.036*vapor-.023*dot(ray,ray);
  float fog=1.-exp(-1.14*pow(1.-z,1.82));
  vec3 ink=paper+(a.r-.941)*(1.215-.62*fog)*vec3(1.,1.,.984);
  if(demo>.5){ink=(ink-.54)*1.08+.52;ink=mix(ink,paper,.52*spread*spread+.32*mist*spread); }
  ink+=noise*(.033+.032*spread+.036*z);
  // A two-beat acoustic sweep and two fainter, expanding returns.
  // Every reflection is sampled in space relative to the projected heart.
  if(echoMode>.002){
    vec2 rel=U-origin39.xy;
    float dist=length(vec3(rel*res/shortSide,(z-.62-1.7*origin39.z)*.106));
    float age=fract(origin39.w*.5),phase=age-dist*1.26;
    vec3 times=fract(phase+vec3(.5,.328,.194))-.5;
    vec3 k=times*vec3(9.5,11.6,13.);
    vec3 reflected=exp(-k*k);
    // Two independent reflections can coexist on a double kick.
    vec2 force=impulse13.yw;
    vec2 lag=impulse13.xz;
    vec2 spread13=(dist-(.024+lag*(.54+.31*force)))/(.034+.072*force);
    vec2 crest13=force*exp(-spread13*spread13)*(1.-smoothstep(vec2(.29),vec2(.81),lag));
    float front=max(crest13.x,crest13.y);
    reflected=max(reflected*(1.-.32*max(force.x,force.y)),vec3(front*1.22,front,front*.76));
    float ring=length(rel*res/shortSide);
    vec2 dir=rel/max(.044,ring);
    float shift=.006*sin(6.283*(age-1.3*ring));
    vec2 step1=dir*(.014+shift+.057*ring+.039*front);
    // A moving oscilloscope relief. Dark rows climb the illuminated
    // surface, then split into discrete reflected traces in the air.
    vec4 local=textureLod(src,p,max(1.92,level));
    vec4 m1=textureLod(src,p-step1,max(1.28,level-.95));
    vec4 m2=textureLod(src,p-step1*2.14,max(1.66,level-1.12));
    float normal=clamp((.941-local.r)*2.37,.0,1.);
    float relief=abs(raw.r-local.r);
    float slope=clamp(local.g*.58+.62*normal,0.,1.);
    float pitch=max(4.58,7.33*scale);
    float row=px.y/pitch-1.88*slope-.14*sin(6.283*phase);
    float stroke=1.-smoothstep(.065,.277,abs(fract(row)-.5));
    float raster=.16+.84*stroke;
    float fade=1.-spread*.427;
    float visible=smoothstep(.018,.56,local.a);
    float cut=max(0.,.941-a.r);
    float silver=(.079+.28*raster+.91*reflected.x)*cut+relief*(.396+.92*reflected.x)*(1.-spread);
    silver+=visible*(.377+.449*reflected.x)*raster*(.23+.77*slope);
    vec2 halo=max(vec2(0.),vec2(m1.a-local.a*.923,m2.a-m1.a*.954));
    vec2 traces=4.*halo*(1.-min(vec2(1.),halo));
    float ghost=(.02+.52*stroke)*(.39*traces.x+.212*traces.y);
    ghost+=max(0.,.941-m1.r)*(.124+.68*reflected.y)+max(0.,.941-m2.r)*(.04+.45*reflected.z);
    // Broken silver wavefronts follow the measured surface. No pigment
    // is copied into the echoes, so circulation stays single and legible.
    vec3 path=fract(age-ring*1.26+vec3(.5,.465,.433))-.5;
    float edge=dot(vec3(.816,.381,.167),1.-smoothstep(vec3(.00045),vec3(.0028),abs(path)));
    float osc=edge*(.15+.85*visible)*(.55+.45*stroke)*exp(-3.7*ring*ring);
    float signal=(silver+.83*ghost)*fade+osc;
    signal=signal/(1.+.436*signal);
    vec3 reflection=paper-vec3(1.12,1.07,1.)*signal+noise*(.054+.034*z);
    ink=mix(ink,reflection,echoMode);
  }
  vec3 color=mix(ink,vec3(1.)-ink.bgr,neg);
  vec2 soft=textureLod(pigment39,U,0.).ba;
  color=expose39(color,soft,neg);
  result=vec4(openGlass(src,U,res,color,neg,1.),1.);
}
`;function _4(){let r=[];for(let e=0;e<3;e++)for(let t of[-1,1]){let n=[0,0,0];n[e]=t;for(let[i,s]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let o=[0,0,0];o[e]=t*.5,o[(e+1)%3]=i*t*.5,o[(e+2)%3]=s*.5,r.push(...o,...n,i*.5,s*.5)}}return new Float32Array(r)}function Ox(r){let e=r.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,powerPreference:"low-power",preserveDrawingBuffer:!1});if(!e)return null;function t(S,A){let C=e.createProgram();for(let[M,R]of[[e.VERTEX_SHADER,S],[e.FRAGMENT_SHADER,A]]){let U=e.createShader(M);if(e.shaderSource(U,R),e.compileShader(U),!e.getShaderParameter(U,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(U));e.attachShader(C,U),e.deleteShader(U)}if(e.linkProgram(C),!e.getProgramParameter(C,e.LINK_STATUS))throw Error(e.getProgramInfoLog(C));let w={prog:C};for(let M of["res","tm","plane","mist","neg","splitMode","echoMode","pass","view","scale","beam","impulse","energy","demo"])w[M]=e.getUniformLocation(C,M);return w}let n=t(g4,x4),i=t(v4,y4),s=Ax(e,t),o=j0(e,i.prog),a=e.getUniformLocation(i.prog,"impulse13"),l=e.getUniformLocation(i.prog,"origin39"),c=zx(e,t,i),h=e.createBuffer(),u=e.createBuffer(),f=e.createVertexArray();e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,_4(),e.STATIC_DRAW);for(let S=0;S<3;S++)e.enableVertexAttribArray(S),e.vertexAttribPointer(S,S===2?2:3,e.FLOAT,!1,32,S*12);e.bindVertexArray(null);function d(S){let A=e.createTexture();e.bindTexture(e.TEXTURE_2D,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,S?e.LINEAR_MIPMAP_LINEAR:e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,S?e.LINEAR:e.NEAREST);for(let C of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,C,e.CLAMP_TO_EDGE);return A}let m=d(!0),g=e.createFramebuffer(),x=e.createRenderbuffer(),p=0,_=0,y=0,v=0;function b(S,A){c.resize(S,A),e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,S,A,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindRenderbuffer(e.RENDERBUFFER,x),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,S,A),e.bindFramebuffer(e.FRAMEBUFFER,g),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,m,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,x),e.bindFramebuffer(e.FRAMEBUFFER,null),p=S,_=A}return{name:"gl",sleep(){b(1,1),r.width=r.height=1,e.bindTexture(e.TEXTURE_2D,null)},draw(S,A){let C=r.width,w=r.height;(C!==p||w!==_)&&b(C,w);let M=S.body;function R(D){e.useProgram(D.prog),e.uniform1f(D.demo,1),e.uniform2f(D.res,C,w),e.uniform1f(D.tm,S.time),e.uniform1f(D.plane,A.z),e.uniform1f(D.mist,.45),e.uniform1f(D.neg,A.neg),e.uniform1f(D.splitMode,A.slice),e.uniform1f(D.echoMode,A.echo)}if(e.viewport(0,0,C,w),e.bindFramebuffer(e.FRAMEBUFFER,g),R(n),e.uniformMatrix3fv(n.view,!1,M.view),e.uniform1f(n.scale,M.scale),e.bindVertexArray(f),e.bindBuffer(e.ARRAY_BUFFER,h),y===0){e.bufferData(e.ARRAY_BUFFER,M.sorted.byteLength,e.DYNAMIC_DRAW);for(let D=3;D<7;D++)e.enableVertexAttribArray(D),e.vertexAttribPointer(D,4,e.FLOAT,!1,64,(D-3)*16),e.vertexAttribDivisor(D,1);y=1}M.drawCount&&e.bufferSubData(e.ARRAY_BUFFER,0,M.sorted,0,M.drawCount*16),e.enable(e.DEPTH_TEST),e.depthMask(!0),e.clearColor(.941,0,0,M.live?1:0),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA),M.live||(s(M,R),R(n),e.bindVertexArray(f)),e.enable(e.CULL_FACE),e.disable(e.BLEND),e.uniform1i(n.pass,0),(M.live||A.slice<.86)&&e.drawArraysInstanced(e.TRIANGLES,0,36,M.drawCount),e.disable(e.CULL_FACE),e.enable(e.BLEND),e.depthMask(!1),e.uniform1i(n.pass,1),e.drawArraysInstanced(e.TRIANGLES,0,36,M.drawCount),e.disable(e.BLEND),e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.disable(e.DEPTH_TEST),e.bindTexture(e.TEXTURE_2D,m),e.generateMipmap(e.TEXTURE_2D),c.draw(M,C,w);let{center:U,unit:W,cycle:P}=M.atlas,z=M.project((Qt[0]-U[0])*W,(Qt[1]-U[1])*W,(Qt[2]-U[2])*W);R(i),o(M.t,A),e.uniform4f(l,z[0],1-z[1],z[2],P);let[Q,ee]=M.atlas.drums.hits;e.uniform4f(a,Q?.age||0,Q?.age<.84?Q.power:0,ee?.age||0,ee?.age<.84?ee.power:0),e.uniform4fv(i.impulse,Pt.motion),e.uniform4fv(i.beam,Pt.state),e.uniform1f(i.energy,Pt.amount*(document.body.classList.contains("iris36")?0:1)),e.drawArrays(e.TRIANGLES,0,3)}}}var{cos:hs,sin:us,min:Xh,max:Vd,abs:b4}=Math,Vx=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[1,5,7,3],[0,2,6,4]];function Gx(r){let e=r.getContext("2d",{alpha:!1}),t=document.createElement("canvas"),n=t.getContext("2d",{alpha:!1}),i=document.createElement("canvas"),s=i.getContext("2d",{alpha:!1}),o=new Float32Array(16);function a(l,c){l.beginPath();for(let h of c)l.lineTo(o[h*2],o[h*2+1]);l.closePath()}return{name:"2d",sleep(){r.width=r.height=t.width=t.height=i.width=i.height=1},draw({body:l},c){let{sorted:h,drawCount:u}=l,f=r.width,d=r.height,m=Xh(f,d),g=c.neg>.5;(t.width!==f||t.height!==d)&&(t.width=f,t.height=d,i.width=Math.ceil(f/6),i.height=Math.ceil(d/6)),n.fillStyle=g?"#101013":"#edf0f3",n.globalAlpha=1,n.fillRect(0,0,f,d),n.strokeStyle=g?"#fff":"#181b24",n.lineWidth=.74;for(let _=0;_<u;_++){let y=_*16,v=h[y+3],b=h[y+7],S=h[y+11],A=b4(b-c.z)<.063;if(v>=5&&v<8&&S<.4)continue;let C=h[y],w=h[y+1],M=h[y+2],R=h[y+8],U=h[y+9],W=h[y+10],P=hs(R),z=us(R),Q=hs(U),ee=us(U),D=hs(W),le=us(W);for(let Me=0;Me<8;Me++){let G=(Me&1?.5:-.5)*h[y+4],F=(Me&2?.5:-.5)*h[y+5],H=(Me&4?.5:-.5)*h[y+6],ne=P*F-z*H,Se=z*F+P*H,ae=Q*G+ee*Se,ke=l.project(C+D*ae-le*ne,w+le*ae+D*ne,M-ee*G+Q*Se);o[Me*2]=ke[0]*f,o[Me*2+1]=ke[1]*d}let j=l.live?v===3||v===5||c.slice>.5&&A&&v<8||c.echo>.5&&h[y+12]>.21:!1;if(v>=5&&v<8){n.globalAlpha=.87,n.beginPath(),n.moveTo(o[0],o[1]),n.lineTo(o[14],o[15]),n.strokeStyle=j?"#8e0911":"#101014",n.stroke();continue}let te=Math.hypot(C,w),de=l.atlas.cycle*.5-1.26*te,$=c.echo>.002?1-c.echo*(.81-.81*Math.exp(-87*(de-Math.round(de))**2)):1;n.strokeStyle=g?"#fff":"#181b24";for(let Me=0;Me<6;Me++){let G=Vx[Me],F=o,H=2*G[0],ne=2*G[1],Se=2*G[2];if((F[ne]-F[H])*(F[Se+1]-F[H+1])-(F[ne+1]-F[H+1])*(F[Se]-F[H])<0&&v!==2)continue;let ke=Xh(253,Vd(17,32+S*95+[27,60,0,101,12,61][Me]-.32*b*100));g&&(ke=255-ke),n.fillStyle=j?g?"#ef2b1d":"#a6050b":"rgb("+ke+","+ke+","+(ke+4)+")";let Ie=(.21+.73*b)*(c.slice>.5&&!A?v===9?.673:v>=8?.282:.17:1);v>=8&&(Ie*=h[y+13]*(1-c.slice*.65*(1-h[y+12]))),Ie=$*Vd(.005,Xh(1,Ie)),a(n,G),v!==2&&(n.globalAlpha=Ie*(v===1?.16:.87),n.fill()),(v===1||v===2)&&(n.globalAlpha=$*(v===2?.62:.36),n.stroke())}}s.drawImage(t,0,0,i.width,i.height),e.globalAlpha=1,e.drawImage(i,0,0,f,d),e.globalAlpha=.18,e.drawImage(t,0,0);let x=zd(l,innerWidth,innerHeight);G0(e,l,f,d,x);let p=Pt.amount;if(p>.009){let z=function(ee){let D=[];for(let le of ee){let j=o[2*le],te=o[2*le+1];for(;D.length>1;){let de=D[D.length-2]*2,$=D[D.length-1]*2;if((o[$]-o[de])*(te-o[de+1])>(o[$+1]-o[de+1])*(j-o[de]))break;D.pop()}D.push(le)}return D.pop(),D},[_,y,v,b]=Pt.motion,S=y*m*.179*(.85+.15*p),A=Pt.state[0]*.886+Pt.state[2]*.114,C=Pt.state[1]*.886+Pt.state[3]*.114,w=Vd(S*.46,Xh(f-S*.46,A*f)),M=Vd(S*.46,Xh(d-.46*S,(1-C)*d)),R=.572+.87*_-(A-.5)*.47,U=-.419-.51*_-(C-.5)*.37,W=-.175-1.23*_-.187*(A-.5);for(let ee=0;ee<8;ee++){let D=ee&1?1:-1,le=ee&2?1:-1,j=ee&4?1:-1,te=D*hs(R)-j*us(R),de=D*us(R)+j*hs(R),$=le*hs(U)-de*us(U),Me=5.36/(5.36-le*us(U)-de*hs(U));o[ee*2]=w+S*Me*(te*hs(W)-$*us(W)),o[ee*2+1]=M-S*Me*(te*us(W)+$*hs(W))}let P=Array.from({length:8},(ee,D)=>D).sort((ee,D)=>o[ee*2]-o[D*2]),Q=[...z(P),...z(P.reverse())];e.save(),a(e,Q),e.clip(),e.globalAlpha=p,e.drawImage(t,0,0),G0(e,l,f,d,x,!0,2.615*v),$0(e,f,d,l,g,w,M,S),b>.001&&(e.globalAlpha=b*p,e.globalCompositeOperation="difference",e.fillStyle="#fff",e.fillRect(0,0,f,d)),e.restore(),e.save(),e.globalAlpha=.23*p,e.translate(v*1.1,-v*.49),e.strokeStyle="#ca2632",a(e,Q),e.stroke(),e.translate(-2.2*v,.98*v),e.strokeStyle="#22accc",e.stroke(),e.restore(),e.strokeStyle=g!==b>.5?"#fafbff":"#16171e",e.globalAlpha=p*.57;for(let ee of Vx)a(e,ee),e.stroke();a(e,Q),e.globalAlpha=p*.89,e.stroke()}e.globalAlpha=1}}}var{abs:Xs,min:qh,max:Gd,round:Jo,exp:H0,sin:M4}=Math,Hx=r=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+r+'"/></svg>',W0=(r,e,t,n="")=>'<button id="'+r+'" title="'+e+'" aria-label="'+e+'" '+n+">"+Hx(t)+"</button>",Wx="M7 5v14M17 5v14",S4="M6.5 4.5v15l12-7.5z",w4=`<canvas id="glass24" aria-label="立方深度场。拖动旋转，双击局部反色，长按放大，滚轮或双指缩放，R 复位。" tabindex="0"></canvas>
 <nav id="modes24" aria-label="深度显示模式"><button aria-pressed="false">显影</button><button aria-pressed="true">切片</button><button aria-pressed="false">回声</button></nav>
 <svg id="links25" aria-hidden="true"><path></path></svg><div id="marks25" aria-hidden="true"></div><div id="guide24" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
 <div id="probe24" aria-hidden="true"><i></i><span>∿</span></div>
 <div id="labtitle24"><span>脉动</span><b>PULSE</b><i></i></div>
 <div id="plane24"><span>Z</span><output id="digit24">45</output></div>
 <div id="dock24">
  <button id="next36" title="拉远至全身，再进入瞳孔" aria-label="缩至全身"><span>↓</span></button>
  @pause@
  @reset@
  @save@
 </div>
 <div id="focus27"><button id="wide27" title="缩至全身（−）" aria-label="缩至全身">−</button><input id="range27" type="range" min="0" max="100" value="100" aria-label="缩放"><button id="near27" title="靠近心脏（+）" aria-label="靠近心脏">+</button></div>
 <button id="source24" aria-label="骨骼模型与授权" title="骨骼模型与授权">ⓘ</button>
 <dialog id="license24">
  <form method="dialog"><button aria-label="关闭作品信息">×</button></form>
  <strong>Tan one　/　脉动</strong>
  <p>骨骼模型采用 <a href="https://github.com/Kevin-Mattheus-Moerman/BodyParts3D" target="_blank" rel="noopener noreferrer">BodyParts3D</a> 的解剖数据。纯新小白对骨骼进行了减面、镜像配对、重新摆姿和压缩。改编骨骼模型沿用原许可。</p>
  <p lang="en">BodyParts3D, © The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en" target="_blank" rel="noopener noreferrer">CC Attribution-Share Alike 2.1 Japan</a>.</p>
  <p>心脏和脉动为程序化艺术演示。蓝色表示回流与关节位置。</p>
 </dialog>
 <div id="toast24" role="status" hidden></div>`.replace("@pause@",W0("pause24","定格深度",Wx,'aria-pressed="false"')).replace("@save@",W0("save24","保存玻璃画面","M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5")).replace("@reset@",W0("reset24","复位视角与透镜（R）","M4 4v7h7M4 11a8.2 8.2 0 1 1 1.8 6"));function Xx(r,e){r.innerHTML=w4;let t=V=>r.querySelector("#"+V+"24"),n=Array.from(t("modes").children),i=t("pause"),s=t("probe"),o=matchMedia("(prefers-reduced-motion:reduce)").matches,a=()=>matchMedia("(pointer:coarse)").matches||innerWidth<780||navigator.deviceMemory<=4,l=t("glass"),c,h=new Nd,u=!1,f=!1,d=1,m=!1,g=0,x=-90,p=1,_=0,y=0,v=null,b,S="",A=0,C=0,w=0,M=.5,R=.41,U=.5,W=.167,P=!0,z=-1,Q=-1,ee=0,D=0,le=0,j=0,te=null,de=-1,$=r.querySelector("#range27"),Me=new Map,G=r.querySelector("#focus27");function F(V,me=!1){let fe=j;j=Yo(me?j+V:V),$.value=Jo((1-j)*100),ne&&(H.title=j>.997?"进入瞳孔":"缩至全身",H.setAttribute("aria-label",H.title),r.dataset.limit=j>.997?"far":j<.003?"near":"free"),!(me&&fe===j)&&(de=performance.now(),P=!0)}r.querySelector("#wide27").onclick=()=>{F(1),e.cue(2)},r.querySelector("#near27").onclick=()=>{F(0),e.cue(0)},$.oninput=()=>F(1-$.value/100);let H=r.querySelector("#next36"),ne=!!H,Se=-999,ae=0,ke=0;function Ie(V,me=!1){let fe=performance.now(),N=Math.sign(V);if(!N||t("license").open||e.blocked?.())return;let _e=N!==ae||fe-Se>115;if(Se=fe,ae=N,N<0?j<=0:j>=1){if(fe-de<(me?180:375)||Math.abs(j-ie.zoom)>.082){ke=0;return}_e&&(ke=0),ke+=Math.abs(V),(me||ke>(_e?24:126))&&(ke=0,e.edge?.(N));return}ke=0;let J=Yo(j+Yo(V/475,-.255,.255));Math.floor(J*4)!==Math.floor(j*4)&&e.cue(Jo(J*2)),F(J)}H.onclick=()=>{j>.996?ie.zoom>.9&&e.edge?.(1):(F(1),e.cue(2))},r.addEventListener("wheel",V=>{V.ctrlKey||V.metaKey||Xs(V.deltaX)>Xs(V.deltaY)||(V.stopPropagation(),V.preventDefault(),Ie(V.deltaY*(V.deltaMode===1?18:V.deltaMode===2?innerHeight:1)))},{passive:!1});let L=()=>{let V=[...Me.values()];return Math.max(4,Math.hypot(V[0].x-V[1].x,V[0].y-V[1].y))},ie={zoom:0,z:.45,beat:0,neg:0,slice:1,echo:0,rx:0,ry:0,yaw:0,pitch:0},Ae=gx(r),X=-1;function ue(V,me,fe,N){Ae.paint(V,me,fe,N,Pt.state[0],1-Pt.state[1])}function we(V){t("toast").hidden=!V,t("toast").textContent=V,clearTimeout(b),b=setTimeout(()=>t("toast").hidden=!0,3200)}function Ue(V,me){return h.body.pick(V,me)}function Le(){if(!c){try{c=Ox(l)}catch(V){console.warn("Glass",String(V));let me=l.cloneNode();l.replaceWith(me),l=me}c||(c=Gx(l)),r.dataset.engine=c.name,l.addEventListener("webglcontextlost",V=>{V.preventDefault(),c=null}),l.addEventListener("webglcontextrestored",()=>{u&&(Le(),P=!0)})}}function Je(V){V=(V+3)%3,d=V,P=!0;for(let me=0;me<3;me++)n[me].setAttribute("aria-pressed",V===me);e.cue(V)}function Oe(V){i.disabled&&V||(f=V,Q=g,P=!0,i.innerHTML=Hx(f?S4:Wx),i.setAttribute("aria-pressed",f),i.title=f?"继续":"定格深度",i.setAttribute("aria-label",i.title))}function I(){Oe(!f),e.cue()}function E(){m=!m,P=!0,r.classList.toggle("ink24",m),e.invert(m),e.cue()}function he(){if(!u||!c||t("save").disabled)return;c.draw(h,ie);let V=l;if(!h.body.live){V=document.createElement("canvas"),V.width=l.width,V.height=l.height;let me=V.getContext("2d");me.drawImage(l,0,0),me.drawImage(Ae.canvas,0,0,l.width,l.height)}V.toBlob(me=>{if(!me)return we("未能保存");let fe=document.createElement("a"),N=URL.createObjectURL(me);fe.href=N,fe.download="Tan_one_"+["Field","Slice","Echo"][d]+"_Z45.png",fe.click(),setTimeout(()=>URL.revokeObjectURL(N),6e3)},"image/png"),e.cue()}function ve(V=!1){Le(),r.hidden=!1,u=!0,ie.zoom=+V,F(+V),ie.z=.45,ie.beat=Dn.n,ee=D=ie.yaw=ie.pitch=0,x=-90,_=y=0,v=null,h.time=0,ie.neg=+m,p=1,P=!0,e.invert(m),t("toast").hidden=!0,l.focus({preventScroll:!0})}function Be(){t("license").open&&t("license").close(),clearTimeout(le),te=null,Me.clear(),u=!1,Oe(!1),r.hidden=!0,v=null,clearTimeout(b),Ae.release(),c?.sleep()}function Ee(V,me){if(!u||document.hidden||!c)return;g=V;let fe=innerWidth,N=innerHeight,_e=a(),Re=fe<=900||fe<N,J=performance.now(),Te=Pt.state[0],B=1-Pt.state[1],K=Pt.amount;!f&&!o&&(ie.beat=Dn.n);let ye=o?1:1-H0(-me*6.15),Y=.5+(Te-.5)*K*.278-(Re?0:(.181+.019*ie.zoom)*(1-K)*N/fe);U+=(Y-U)*ye,W+=((Re?.197:.146)+.042*(B-.5)*K+(o?0:.007*M4(V*1.43))-W)*ye,(A!==fe||C!==N)&&(A=fe,C=N,w=t("modes").offsetTop+t("modes").offsetHeight+qh(Re?37:36,N*.045+9)),e.gaze(fe*U,Gd(w,N*W),qh(Re?41:56,fe*.102,N*.06)*(1+.062*K+.059*(h.body.atlas?.pulse||0))),me>.038?_+=me:_=Gd(0,_-me*.28),me<.023?y+=me:y=0,_>1.15&&p>.677&&(p=Gd(.65,p*.831),_=y=0,P=!0),y>9&&p<1&&(p=qh(1,p+.088),y=0,P=!0);let ce=f&&Xs(j-ie.zoom)<5e-4&&K<.01&&V-Q>1&&!P?5:_e||c.name==="2d"?30:60;if(!P&&V-x<1/ce-.002)return;let se=Yo(V-x,.001,.084);x=V,P=!1;let Pe=p*qh(devicePixelRatio,_e?1.33:1.15,Math.sqrt((_e?415e3:149e4)/(fe*N)),2050/Gd(fe,N)),be=Jo(fe*Pe),pe=Jo(N*Pe);(l.width!==be||l.height!==pe)&&(l.width=be,l.height=pe),h.resize(fe,N,_e),h.update(se,f,o);let oe=o?1:1-H0(-se*10.5);ie.z=.45,ie.slice+=((d===1?1:0)-ie.slice)*oe,ie.echo+=((d===2?1:0)-ie.echo)*oe,ie.neg+=(+m-ie.neg)*oe,ie.rx+=((Te-.5)*2*K*.78-ie.rx)*oe,ie.ry+=((.5-B)*2*K*.78-ie.ry)*oe,ie.yaw+=(ee-ie.yaw)*oe,ie.pitch+=(D-ie.pitch)*oe,ie.zoom+=(j-ie.zoom)*(o?1:1-H0(-se*6.91)),Xs(ie.zoom-j)<4e-4&&(ie.zoom=j),h.body.build(h,ie),h.body.atlas&&X!==h.body.atlas.lod&&(X=h.body.atlas.lod,r.dataset.lod=X),c.draw(h,ie),ue(h.body,fe,N,K);let ge=K,xe=h.body.X+(Te-h.body.X)*ge,ze=h.body.Y+(B-h.body.Y)*ge;if(s.style.opacity=K,M+=(xe-M)*oe,R+=(ze-R)*oe,s.style.transform="translate3d("+Jo(fe*M)+"px,"+Jo(N*R)+"px,0)",s.classList.toggle("left24",M>.73),V-z>.067||V<z){let Ne=Ue(M,R),We=Ne<.005?"––":String(Jo(Ne*99)).padStart(2,"0");We!==S&&(s.lastElementChild.textContent=S=We),z=V}}function Ye(){F(0),ee=D=0,Pt.reset(),e.cue()}t("source").onclick=()=>t("license").showModal(),t("license").onclick=V=>{V.target===t("license")&&t("license").close()};function Fe(V){if(t("license").open)return V.key==="Escape"&&(V.preventDefault(),t("license").close()),!0;let me=V.key.toLowerCase();if(V.target===$&&["arrowleft","arrowright","home","end"].includes(me)||(me===" "||me==="enter")&&V.target?.closest("button"))return!0;if(me==="arrowleft"||me==="arrowright")Je(d+(me==="arrowleft"?-1:1));else if(me==="-"||me==="_")F(.219,!0);else if(me==="+"||me==="=")F(-.219,!0);else if(me===" ")I();else if(me==="r")Ye();else if(me==="s")he();else if(["arrowup","arrowdown","pageup","pagedown"].includes(me))V.repeat||Ie(me.endsWith("down")?120:-120,!0);else return!1;return V.preventDefault(),!0}return n.forEach((V,me)=>V.onclick=()=>Je(me)),i.onclick=I,t("save").onclick=he,t("reset").onclick=Ye,r.addEventListener("pointerdown",V=>{if(!(V.target!==l||V.button!==0)){if(V.pointerType==="touch"&&(Me.set(V.pointerId,{x:V.clientX,y:V.clientY}),l.setPointerCapture(V.pointerId),Me.size===2)){te={d:L(),base:j},v=null,clearTimeout(le),Pt.cancel();return}V.isPrimary!==!1&&(clearTimeout(le),v={x:V.clientX,y:V.clientY,start:performance.now(),id:V.pointerId,yaw:ee,pitch:D},l.setPointerCapture(V.pointerId),P=!0)}}),r.addEventListener("pointermove",V=>{if(Me.has(V.pointerId)&&Me.set(V.pointerId,{x:V.clientX,y:V.clientY}),te&&Me.size>=2){F(te.base+Math.log(te.d/L())*.92),Pt.cancel();return}if(!v||V.pointerId!==v.id)return;if(V.pointerType==="touch"&&Xs(V.clientY-v.y)>Xs(V.clientX-v.x)*1.6&&Xs(V.clientY-v.y)>9){v.swipe=!0,v.moved=!0;return}if(Pt.held||v.swipe||Math.hypot(V.clientX-v.x,V.clientY-v.y)<6&&!v.moved)return;v.moved=!0;let me=qh(innerWidth,innerHeight);ee=Yo(v.yaw+2.16*(V.clientX-v.x)/me,-2.86,2.86),D=Yo(v.pitch+1.86*(V.clientY-v.y)/me,-1.34,1.34)}),r.addEventListener("pointerup",V=>{if(Me.delete(V.pointerId),Me.size<2&&(te=null),!v||V.pointerId!==v.id)return;let me=V.clientX,fe=V.clientY,N=v;v=null,N.swipe&&Xs(N.y-fe)>33?Ie(Math.sign(N.y-fe)*126,!0):!N.moved&&performance.now()-N.start<300&&e.cue()}),r.addEventListener("dblclick",()=>clearTimeout(le)),r.addEventListener("pointercancel",()=>{Me.clear(),te=v=null}),{open:ve,close:Be,key:Fe,frame:Ee,invert:E,zoom:F,stop(){return!1},get model(){return h.body},get state(){return ie},get dark(){return m}}}var{sin:qx,cos:T4,PI:Yx,min:Zx,max:A4,floor:E4}=Math,qs=(r,e,t)=>r+(e-r)*t,X0=r=>A4(0,Zx(1,r)),Hd=r=>X0(r)**2*(3-2*X0(r)),C4=`attribute vec4 region;
varying vec2 V,faceUv;
varying vec3 N;
varying float seed;
void main(){
  V=region.xy+position.xy*region.zw;faceUv=uv;
  N=normalize(mat3(instanceMatrix)*normal);
  seed=fract(131.985*region.x+33.41*region.y);
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}`,R4=`
uniform sampler2D src;
uniform float t,shade;
varying vec2 V,faceUv;
varying vec3 N;
varying float seed;
void main(){
  vec3 n=normalize(N);
  vec4 original=texture2D(src,V);
  vec2 d=min(faceUv,1.-faceUv)/max(.001*vec2(1.),fwidth(faceUv));
  float edge=1.-smoothstep(.0,.98,min(d.x,d.y));
  float r=smoothstep(.07,.48,t);
  float key=dot(n,vec3(-.34,.78,.51));
  float spec=pow(max(0.,dot(n,normalize(vec3(.37,-.135,.87)))),9.);
  float l=.32+.42*key+.41*seed+.47*spec;
  l=mix(l,.053,edge*.73);
  vec3 silver=vec3(l,l,l+.025);
  silver=mix(silver,vec3(.72,.014,.028),step(.957,seed)*.81);
  vec3 base=mix(original.rgb,silver,r);
  gl_FragColor=vec4(base,shade*mix(original.a,.49+.27*step(.392,seed)+.22*edge,r));
}`;function Jx(r,e,t,n,i){let s=i?21:19,o=i?8:24,a=3*s*o,l=new Float32Array(a*4),c=new kn(e||document.createElement("canvas"));c.minFilter=Xt,c.generateMipmaps=!1;let h=new tn(1,1,1),u={t:{value:0},shade:{value:1},src:{value:c}};h.setAttribute("region",new Yi(l,4));let f=new Xn(h,new Ct({vertexShader:C4,fragmentShader:R4,uniforms:u,transparent:!0}),a);f.instanceMatrix.setUsage(id),f.frustumCulled=!1,r.add(f);let d=new zt,m=[],g=0,x=83151,p=()=>(x=Math.imul(1664525,x)+1013904223>>>0)/4294967296;for(let y=0;y<3;y++){let v=ks[y],b=Math.hypot(v[2]-v[0],v[3]-v[1])/t/s,S=Math.hypot(v[4]-v[0],v[5]-v[1])/n/o,A=Math.atan2(v[3]-v[1],v[2]-v[0]);for(let C=0;C<o;C++)for(let w=0;w<s;w++){let M=(w+.5)/s,R=(C+.5)/o,U=D=>qs(qs(v[D],v[D+2],M),qs(v[D+4],v[D+6],M),R),W=U(0)/t,P=U(1)/n,z=p(),Q=p(),ee=p();l.set([W,1-P,b,S],4*g++),m.push({x:W,y:P,wd:b,ht:S,angle:A,r:z,q:Q,v:ee,card:y,lag:.17*R+.09*M+.11*p()+.026*y,theta:p()*Yx*2})}}let _=[];return{draw(y,v,b,S){let A=Zx(b,S);if(v&&!_.length)for(let C=0;C<v.count;C++){let w=v.xyz[16*C+3];(w===8||w===11)&&v.xyz[C*16+13]>.035&&_.push(C)}u.t.value=y,u.shade.value=Hd(y/.058)*(1-Hd((y-.804)/.171));for(let C=0;C<a;C++){let w=m[C],M=X0((y-.47*w.lag)/(.75+.19*w.r)),R=Hd(M),U=qx(Yx*R),W=_.length?_[E4(w.q*_.length)]:-1,P=.5,z=.5,Q=0;W>=0&&W<v.count&&(P=v.pos[4*W],z=v.pos[4*W+1],Q=v.pos[4*W+2]);let ee=w.theta+R*2.21,D=U*(.071+w.v*.271)*(1-R*.4),le=U*(.58*w.q-.197)+R*Q*.7,j=qs(w.x-.5,P-.5,R)*b+A*D*T4(ee),te=qs(.5-w.y,.5-z,R)*S+A*D*qx(ee)-U*A*.04;d.position.set(j,te,le*A);let de=Hd(M*4.9);d.rotation.set(R*(w.q*8.2-4),R*w.v*5.67,-w.angle+U*1.23+R*(w.r-.5)*5);let $=A*(.0038+w.r*w.r*.031)*(1-.59*R)*(1+.093*Dn.kick);d.scale.set(qs(w.wd*b,$,de),qs(w.ht*S,$,de),qs(1,$,de)),d.updateMatrix(),f.setMatrixAt(C,d.matrix)}f.instanceMatrix.needsUpdate=!0},destroy(){r.remove(f),c.dispose(),f.dispose(),h.dispose(),f.material.dispose()}}}Dn.lookup=Ed;var{sin:fi,cos:Yh,PI:Ys,min:jo,max:Zs,exp:lr,sqrt:Wd}=Math,on=(r,e,t)=>{let n=jo(1,Zs(0,(t-r)/(e-r)));return n*n*(3-2*n)},Nr=(r,e,t)=>r+(e-r)*t;function q0(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296}function I4(){let r=document.createElement("canvas"),e=r.width=r.height=1280,t=r.getContext("2d"),n=q0(21576);t.fillStyle="black",t.fillRect(0,0,e,e),t.translate(e*.5,e*.5),t.scale(e*.5,e*.5),t.lineCap="round",t.globalCompositeOperation="lighter";function i(o,a,l,c,h,u,f){let d=0;for(let m=0;m<22;m++){let g=c/22*(.68+n()*.64),x=1-m/26;d=d*.63+(n()-.5)*.79,t.beginPath(),t.moveTo(o,a);let p=l+d;o+=g*Yh(p),a+=g*fi(p),t.lineWidth=Zs(82e-5,h*x),t.strokeStyle=f,t.lineTo(o,a),t.stroke(),u>0&&m>2&&m<18&&n()<.106&&i(o,a,l+(n()>.5?1:-1)*(.43+n()*.87),c*x*.57,h*.58,u-1,f)}}for(let o=0;o<226;o++){let a=n()*Ys*2,l=.9+.105*n();i(Yh(a)*l,fi(a)*l,a+Ys+.73*(n()-.5),.186+.48*n(),.001+n()**4*.0041,o<81?3:1,o<81?"#cc0000":"#009000")}let s=new kn(r);return s.anisotropy=2,s}function P4(){let r=document.createElement("canvas");r.width=512,r.height=40;let e=r.getContext("2d");return e.textAlign="center",e.textBaseline="middle",e.font="bold 35px Consolas,monospace",e.fillStyle="#fff",Array.from("01/.+;:#@%*8=|-?").forEach((t,n)=>e.fillText(t,16+32*n,20)),new kn(r)}var U4=`
uniform vec2 extent;
varying vec2 p;
void main(){
 p=position.xy*extent;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,D4=`
varying vec2 p;
uniform sampler2D vessels;
uniform float time,beat,accent,dark,dye,blacken,appear,stretch,projectR;
uniform vec2 axis,lookL,lookR,diameter;
uniform float weave;
uniform vec2 rack,nearFocus;
const float PI=3.14159265359;
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);}
float band(float x,float y,float k){return 1.-smoothstep(0.,k,abs(x-y));}
float sq(vec2 p,vec2 b,float r){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float peak(float x){return exp(-x*x);}
vec3 ocular(vec2 u,vec2 aim){
 // Rotate the surface back into the polar frame of this eye's optical axis.
 float z=sqrt(max(0.,1.-dot(u,u)));
 float az=sqrt(max(.01,1.-dot(aim,aim)));
 float t=dot(u,aim);
 return vec3(u-aim*(z+t/(1.+az)),z*az+t);
}
vec3 lens(vec3 n,float pupil,float id,float lightness,float signal,float defocus,float attention){
 vec2 xy=n.xy;
 float h=length(xy);
 float b=h/(.531+.009*attention-.003*accent);
 float theta=atan(xy.y,xy.x);

 float f=clamp((b-pupil)/max(.15,1.-pupil),0.,1.);
 f+=.012*attention*sin(f*PI)*sin(theta*31.);
 float a=theta+.005*sin(13.*theta+3.7*f)+.01*sin(5.*theta-2.*f)+id;
 float x=(a+PI)*40.74;
 float cr=noise(vec2(x*.83,f*4.+.4*id));
 float corona=.246+.052*sin(9.*a)+.061*(noise(vec2(x*.24,1.))-.5);
 float wide=noise(vec2(x*.46+.38*sin(15.*f),f*2.2));
 float stria=noise(vec2(x*2.2+.96*cr,f*4.3))*.54+noise(vec2(x*4.3,f*6.))*.27+.19*noise(vec2(x*6.,f*5.));
 float groove=band(f,corona+.065*(cr-.5),.062);
 float iris=.084+.286*wide+.528*stria+.15*cr;
 iris+=.232*groove*(.09+.91*wide)+.27*pow(stria,3.);
 iris+=.084*sin(6.283*f*17.+cr*5.+wide)*smoothstep(.47,.82,f);
 iris-=.386*smoothstep(.64,.93,wide)*band(f,corona+.086,.151);
 iris*=.396+.604*smoothstep(.0,.147,f);
 iris*=1.-.85*smoothstep(.799,.99,b+.026*cr);
 iris+=.105*band(b,.964,.013);
 float caustic=pow(max(0.,.47-.53*dot(xy,vec2(-1.08,1.45))),3.);
 vec3 pupilCol=vec3(.005,.007,.011)+.014*pow(b,2.);
 // The collarette and outer radial folds draw in at different rates.
 float wisp=noise(vec2(2.93*x+.927*cr,f*1.61));
 iris+=.149*(wisp-.5)*smoothstep(.02,.312,f)*(1.-smoothstep(.771,.902,f));
 iris+=.115*band(f,corona+.043*(cr-.5),.014)*(.43+.54*wisp);
 iris-=.082*band(f,.552+.077*wide,.022)*wide;
 vec3 fibre=vec3(.797,.883,.972)*iris*(.613+.48*lightness+.16*caustic);
 fibre+=vec3(.166,.11,.052)*groove*cr;
 float lock=1.-defocus;
 float acuity=.011+.127*defocus;
 fibre=mix(fibre,vec3(.363,.39,.441)*(.711+.482*wide),defocus*.821);
 fibre+=vec3(.156,.11,.067)*band(f,.076+.04*attention,.015)*lock*(.67+.29*sin(a*86.));
 float opening=smoothstep(-acuity,acuity,b-pupil-.016*(cr-.5)*lock);
 vec3 pigment=mix(pupilCol,fibre,opening);
 pigment+=vec3(.27,.044,.03)*band(b,pupil+.021,.012)*(.47+.53*signal)*lock;
 pigment+=vec3(.092,.114,.153)*caustic*band(b,.719,.259)*(.36+wide)*lock;
 return pigment;
}

float veins(vec3 n,float wave,float offset){
 vec2 coord=n.xy;
 coord.x*=1.-2.*offset;
 vec2 uv=coord*(.5+.00073*wave)+.5;
 vec2 v=texture2D(vessels,uv).rg;
 float r=length(coord);
 float secondary=peak(10.1*(fract(beat-.16-.816*(r-.44)+.24)-.24));
 float tissue=v.r*(.183+.822*wave)+v.g*(.075+.439*secondary+.118*wave);
 return clamp(tissue,0.,1.)*smoothstep(.502,.712,r)*smoothstep(-.16,.36,n.z);
}
vec4 exposure37(vec2 q,vec2 gaze,float pupil,float defocus,float attention,float id,vec3 dyeColor){
 float r=length(q);
 float aa=max(.001,fwidth(r));
 float haze=(.144+.663*stretch*(1.-dye)+.019*dye)*(1.-blacken);
 float coverage=1.-smoothstep(1.-aa*.61,1.+aa*.61,r);
 if(coverage<.0001)return vec4(0.);
 vec3 N=vec3(q,sqrt(max(.000001,1.-dot(q,q))));
 float nd=N.z,rim=1.-nd;
 vec3 L=normalize(vec3(-.53,.72,.46));
 float sh=clamp(.484+.516*dot(L,N),0.,1.);
 vec3 n=ocular(q,gaze);
 float r1=length(n.xy);
 float t=beat-.858*max(0.,r1-.43)-.042*noise(n.xy*9.);
 float delta=fract(t+.19)-.19;
 float flash=(peak(delta*(delta<0.?17.1:6.58))+.237*peak((delta-.246)*11.6))*(.767+.233*cos(t*PI));
 float tissue=veins(n,flash,id==1.?1.:0.);
 float cloud=noise(8.*n.xy)+.37*noise(38.*n.xy);
 vec3 silver=vec3(.561,.572,.6)+.499*sh+.047*(cloud-.75)-.218*pow(rim,1.47);
 silver+=.037*band(N.y+.24*N.x,.54,.26);
 silver=mix(silver,vec3(.62+.163*flash,.048,.061),tissue);
 float m=(1.-smoothstep(.514-.037*defocus,.552+.042*defocus,r1))*smoothstep(.44,.69,n.z);
 vec3 pigment=vec3(0.);
 if(m>.0001)pigment=lens(n,pupil,id*.046,sh,flash,defocus,attention);
 vec3 base=mix(silver,pigment,m)*(1.-.132*band(r1,.551,.018));
 float luminance=dot(base,vec3(.262,.572,.166));
 vec3 dyed=dyeColor*(.087+.904*luminance+.073*sh)*(.785+.215*nd);
 dyed*=1.-.091*m;
 dyed+=dyeColor*.098*(1.-m)*pow(sh,3.);
 dyed+=.113*(1.-m)*vec3(.838,.927,1.)*(.132+.87*sh);
 dyed+=.091*dyeColor*band(nd,.299,.19)*sh;
 vec3 graphite=mix(vec3(.066,.078,.116)+.206*sh+.074*rim+.034*cloud,vec3(.583,.201,.112),tissue);
 vec3 silverEye=base*vec3(1.16,1.18,1.204);
 base=mix(base,mix(graphite,silverEye,m),dark);
 float film=nd*nd;
 vec3 tint=exp(-vec3(.28,.206,.207)*(.31+.82*film));
 dyed*=tint*(.99+.155*sh);
 dyed+=.132*vec3(.853,.941,1.)*pow(sh,4.)*(1.-m);
 dyed+=.137*dyeColor*(1.-m)*band(nd,.494,.39);
 dyed+=.18*dyeColor*band(nd,.17,.11)*(1.-m);
 dyed+=(.252+.071*sh)*m*pigment*vec3(.746,.816,.926);
 dyed+=.104*(1.-m)*band(nd,.838,.063)*pow(max(0.,-N.x),2.);
 dyed=mix(dyed,dyed*(.386+.36*dyeColor),.71*tissue);
 base=mix(base,dyed,dye);
 vec3 dome=normalize(N+vec3(q-gaze,.06)*m*(.166+.105*attention));
 vec3 R=reflect(vec3(0.,0.,-1.),dome);
 vec2 s=R.xy-.166*gaze;
 s.x+=.143*R.y;s.y+=.096*s.x;
 float panel=sq(s-vec2(-.35,.389),vec2(.119,.033)*(1.-.27*attention),.024+.011*defocus);
 float glint=(1.-smoothstep(-.008,.009,panel))*(.86-.57*band(s.x,-.35,.013));
 glint+=.85*band(length(s-vec2(-.149,.322)),0.,.036);
 glint+=.112*band(s.y+.113*sin(s.x*3.),-.63,.028)*smoothstep(.39,.77,s.x);
 glint+=.29*band(s.x,.843,.056)*band(s.y,-.1,.52);
 glint+=.134*exp(-6.*length(s-vec2(-.35,.42)));
 vec3 reflectance=vec3(.97,.986,1.)*glint*smoothstep(-.4,.65,R.z);
 reflectance+=vec3(.88,.92,1.)*.132*pow(rim,3.);
 reflectance+=.154*pow(sh,5.)*band(nd,.42,.27);
 reflectance+=(.192+.122*dye)*band(rim,.683,.029)*pow(sh,4.);
 reflectance+=vec3(.138,.156,.204)*pow(max(0.,N.x*.68-N.y*.7),8.)*band(nd,.446,.223);

 reflectance+=vec3(.161,.2,.253)*(.28+.72*attention)*band(length(n.xy+vec2(.055,.037)),.29-.036*attention,.017+.044*defocus)*smoothstep(.0,.3,n.x-n.y);
 base+=reflectance*(1.-.48*dark);
 float fog=.45*(.034+pow(rim,2.3)*(1.237-.81*dye));
 base=mix(base,mix(vec3(.921,.929,.948),vec3(.083,.086,.11),dark),fog);
 base=mix(base,mix(vec3(.008,.01,.014),vec3(.985),dark),blacken);
 float alpha=coverage*(1.-smoothstep(.0,max(.001,haze),r-1.+haze)*min(1.,haze*8.));
 return vec4(max(vec3(0.),base),alpha);
}
void main(){
 vec4 A=exposure37((p+axis),lookL,diameter.x,rack.x,nearFocus.x,0.,vec3(.933,.027,.045));
 vec4 B=vec4(0.);
 if(projectR>.0001)B=exposure37((p-axis),lookR,diameter.y,rack.y,nearFocus.y,1.,vec3(.014,.146,.953));
 B.a*=projectR;
 float trans=(1.-A.a)*(1.-B.a);
 if(trans>.9999)discard;
 // The same pixel can receive several projected spectra. Keep dark pupil
 // detail as the exposures cross, and let reflected lights add optically.
 float sum=A.a+B.a;
 vec3 energy=(A.rgb*A.rgb*A.a+B.rgb*B.rgb*B.a)/sum;
 vec3 density=log(max(A.rgb,vec3(.001)))*A.a+log(max(B.rgb,vec3(.001)))*B.a;
 float crossLight=smoothstep(1.,1.84,sum);
 vec3 color=mix(sqrt(energy),exp(density/sum),crossLight*(.74-.48*dye));
 color+=crossLight*dye*energy*.149;
 float grain=hash(gl_FragCoord.xy)-.5;
 color+=grain*.038*(1.-blacken);
 // Complementary glyphs replace the same surface from rim to iris.
 float rho=min(length(p+axis),length(p-axis));
 float cut=smoothstep(-.18,.22,weave*1.45+rho-1.22+.112*grain)*smoothstep(.0,.35,weave);
 gl_FragColor=vec4(color,appear*(1.-trans)*(1.-.972*cut));
}`,L4=`
 attribute vec2 seed;
 uniform vec3 dyeCode;
 uniform float time,beat,opacity,size,pupil,night,heat,hand,bindPower,weave;
 varying float letter,op,glow;
 varying vec3 tint;
 void main(){
    vec3 local=position;

    float r=length(local.xy);
    float iris=(1.-smoothstep(.501,.55,r))*step(.0,local.z);
    float lensP=.52*pupil;
    float pupilShade=1.-smoothstep(lensP-.018-.048*heat,lensP+.014+.06*heat,r);
    float activePupil=pupilShade*iris;
    float phase=fract(.5*beat-r*.2+.2)-.2;
    float wave=exp(-phase*phase*171.);
    float strand=sin(28.*atan(local.y,local.x)+.6*sin(36.*r));
    float flow=hand*(time*.21+.054*wave)*(1.-iris*.89)+.029*sin(time*.76+12.*r);
    float s=sin(flow),c=cos(flow);
    local.xy=mat2(c,-s,s,c)*local.xy;
    vec3 n=normalize(normalMatrix*local);
    float front=smoothstep(-.12,.85,n.z);
    float shake=sin(dot(local.xy,vec2(15.4,21.7))+time*2.+seed.x*2.);
    float lift=.012*wave+(.014+.013*heat)*shake*(1.-iris);
    vec4 p=modelViewMatrix*vec4(local*(1.+lift),1.);
    gl_Position=projectionMatrix*p;
    float cover=.572+.435*front+.2*iris+.155*activePupil;
    gl_PointSize=max(1.,size*(.61+.58*fract(seed.y))*cover*(1.+.099*wave));
    letter=mod(floor(seed.x*73.+floor(.64*beat+seed.y+hand*r*2.)),16.);
    float limbus=smoothstep(.425,.514,r)*iris;
    float crypt=.41+.24*strand+.23*seed.x+.12*wave;
   
    vec3 shell=mix(dyeCode*.73,dyeCode,.16+.84*front);
    vec3 ink=mix(vec3(.012,.019,.035),vec3(.947,.961,1.),night);
    vec3 textureCol=mix(ink,dyeCode,.26+.71*crypt);
    textureCol=mix(textureCol,ink,.78*max(limbus,pupilShade));
    textureCol=mix(textureCol,ink,activePupil);
    tint=mix(shell,textureCol,iris);
    float shine=length((n.xy-vec2(-.174,.18))*vec2(.74,1.41));
    float flare=1.-smoothstep(.033,.086,shine);
    tint=mix(tint,vec3(.98),flare);
    tint=mix(tint,ink,bindPower*(.53+.47*seed.x));
    float arrive=smoothstep(-.25,.186,weave*1.53+length(n.xy)-1.134+.28*(seed.x-.5));
    op=opacity*arrive*(.118+.872*front)*(.651+.37*fract(seed.y)+.27*iris);
    glow=.061+.146*iris+.315*activePupil+.42*flare;
 }`,F4=`
 varying float letter,op,glow;
 varying vec3 tint;
 uniform sampler2D letters;
 void main(){
    vec2 xy=gl_PointCoord-.5;
    float glyph=texture2D(letters,vec2((letter+gl_PointCoord.x)/16.,1.-gl_PointCoord.y)).a;
    float alpha=max(glyph,glow*(1.-smoothstep(.0,.5,length(xy))));
    if(alpha*op<.014)discard;
    gl_FragColor=vec4(tint,min(1.,alpha*op));
 }`;function N4(r){let e=q0(117),t=r?1784:3564,n=r?670:1340,i=t+n,s=new dt,o=new Float32Array(3*i),a=new Float32Array(2*i);for(let l=0;l<i;l++){let c=l<t,h=c?(l+.5)*2/t-1:Wd(1-.533**2*((l-t+.5)/n)**1.23),u=Wd(1-h*h),f=l*2.39996323,d=1+(e()-.5)*(c?.058:.011);o.set([d*u*Yh(f),d*u*fi(f),d*h],3*l),a.set([e(),e()+(c?0:2)],2*l)}return s.setAttribute("position",new kt(o,3)),s.setAttribute("seed",new kt(a,2)),s}function B4(){return{x:0,y:0,dx:0,dy:0,focus:.36,v:0,rack:0,near:0}}function k4(r,e,t,n,i,s,o,a,l){let h=.487/Wd(t*t+n*n+i*i),u=t*h,f=n*h,d=jo(1,Math.hypot(u-r.x,f-r.y)*3.35+a*.28);r.rack+=(d-r.rack)*(1-lr(-o*(d>r.rack?29:11))),r.near+=(l*(1-r.rack)-r.near)*(1-lr(-o*8.4));let m=s+.071*r.rack-.196*r.near,g=Zs(1,Math.ceil(o*167)),x=o/g,p=25.2-e*1.52+a*4.3;for(let _=0;_<g;_++)r.dx+=((u-r.x)*p*p-1.553*p*r.dx)*x,r.dy+=((f-r.y)*p*p-1.57*p*r.dy)*x,r.x+=r.dx*x,r.y+=r.dy*x,r.v+=((m-r.focus)*187-19*r.v)*x,r.focus+=r.v*x;return r}function jx(r,e){let t=I4(),n=P4(),i=N4(e),s={vessels:{value:t}};s.rack={value:new Ge},s.nearFocus={value:new Ge};for(let W of"time beat accent dark dye blacken appear stretch projectR weave".split(" "))s[W]={value:0};for(let W of"extent axis lookL lookR diameter".split(" "))s[W]={value:new Ge};let o=new bt(new Jt(2,2),new Ct({vertexShader:U4,fragmentShader:D4,uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1}));o.frustumCulled=!1,o.renderOrder=1,r.add(o);let a=[[.009,.698,.812],[.98,.682,.019]].map((W,P)=>{let z={dyeCode:{value:new k(...W)},letters:{value:n}};for(let ee of"time beat opacity size pupil night heat hand bindPower weave".split(" "))z[ee]={value:0};let Q=new Ji(i,new Ct({vertexShader:L4,fragmentShader:F4,uniforms:z,transparent:!0,depthWrite:!1,depthTest:!1}));return Q.renderOrder=2+P,Q.frustumCulled=!1,r.add(Q),{ascii:Q,U:z}}),l=Array.from({length:2},B4),c=new k(0,0,1),h=new k,u=0,f=0,d=0,m=0,g=0,x=0,p=0,_=0,y=!1,v=-9,b=0,S=0,A=0,C=0,w=0,M=0,R=0,U=q0(8171);return function(P,z,Q,ee,D,le,j,te=!1){let de=jo(z,Q),$=Pt.state,Me=Pt.amount,G=on(.513,.65,P)*(1-on(.687,.793,P)),F=on(.714,.835,P),H=on(.84,.991,P),ne=Dn.hit||0,Se=.75*Dn.strong+.38*ne,ae=.68*Dn.kick+.48*ne;P<.015&&R>.39&&(S=0,y=!1),R=P,y!==te&&(v=D,y=te),b+=(+te-b)*(1-lr(-ee*13.1));let ke=lr(-(((D-v-.094)/.118)**2)),Ie=($[0]-.5)*z/de,L=($[1]-.5)*Q/de,ie=jo(1,Math.hypot(Ie-d,L-m)*.195/Zs(ee,.001))*Me;g+=(ie-g)*(1-lr(-ee*(ie>g?32:6.2))),d=Ie,m=L,x+=(Zs(ke,g)-x)*(1-lr(-ee*12.37)),D>S&&(S=D+.37+U()*1.04,A=(U()-.5)*.56,C=(U()-.5)*.32),w+=(A-w)*(1-lr(-ee*17)),M+=(C-M)*(1-lr(-ee*16));let Ae=1-.939*Me;u=Ie*Me+Ae*w+.0027*fi(D*9.04),f=L*Me+Ae*M+.0022*Yh(D*10.16),p+=(Math.tanh(1.87*u)-p)*(1-lr(-ee*5.7)),_+=(Math.tanh(1.87*f)-_)*(1-lr(-ee*5.9));let X=1-on(.8,1.612,z/Q),ue=on(.274,.618,P),we=on(.317,.605,P),Ue=fi(Ys*on(.528,.67,P)),Le=fi(Ys*on(.316,.761,P)),Je=fi(Ys*on(.256,.372,P)),Oe=fi(Ys*on(.673,.813,P)),I=Nr(.44+.336*on(0,.203,P)-.348*on(.209,.368,P),Nr(.231,.179,X),ue);I+=.018*Je-.007*Ue+.012*Oe,I=Nr(I,.109,F)*(1+.007*Se+.008*x),I=Nr(I,jo(12,z*.022)/de,H);let E=I*de,he=Nr(1.326,1.225,X)*we+.075*Ue-.036*Oe;he=Nr(he,1.294,F);let ve=E*he,Be=.119*fi(Ys*on(.333,.62,P))-.102*fi(Ys*on(.508,.752,P))+.114*p*(.15+.85*F)+.017*fi(D*1.57),Ee=ve*Be,Ye=1-H,Fe=Nr(.023,.059,F)*Ye+.008*H,V=de*(p*Fe+.011*Le*fi(4.3+we*5)+.009*fi(D*.861)*Ye),me=Q*H*.355+de*(_*Fe-.009*Le+.0065*Ye*fi(D*1.13)),fe=[[V-ve,me-Ee],[V+ve,me+Ee]],N=1-.831*lr(-(((P-.838)/.011)**2))*(1-b),_e=(1+.084*F-.035*x-.023*Le)*N,Re=.415-.032*ae+.014*fi(D*1.43)+.007*Yh(D*3.6)+.066*ke,J=on(.335,.506,P);for(let Pe=0;Pe<2;Pe++){let be=fe[Pe],pe=Nr(.207,.964,Me),oe=Math.hypot(Ie*de-be[0],L*de-be[1])/Zs(1,E);k4(l[Pe],Pe,u-be[0]/de*pe,f-be[1]/de*pe,.316+I*.314,Re,ee,x,Me*(1-on(.145,1.443,oe)))}let[Te,B]=l,K=jo(Te.focus,B.focus)*.79+.105*(Te.focus+B.focus);s.lookL.value.set(Te.x,Te.y),s.lookR.value.set(Nr(Te.x,B.x,J),Nr(Te.y,B.y,J)),s.rack.value.set(Te.rack,B.rack),s.nearFocus.value.set(Te.near,B.near),s.diameter.value.set(K,K),s.weave.value=G;for(let Pe=0;Pe<2;Pe++){let{ascii:be,U:pe}=a[Pe],oe=fe[Pe],ge=l[Pe];if(be.visible=G>.001,!be.visible)continue;be.position.set(oe[0],oe[1],0),be.scale.setScalar(E);let xe=ge.x,ze=ge.y;be.quaternion.setFromUnitVectors(c,h.set(xe,ze,Wd(Zs(.01,1-xe*xe-ze*ze))).normalize()),pe.opacity.value=on(.005,.32,G),pe.time.value=D,pe.beat.value=Dn.n,pe.size.value=jo(20.1,Zs(6.2,E*(e?.141:.084)))*j,pe.weave.value=G,pe.hand.value=Pe?1:-1,pe.pupil.value=K,pe.heat.value=.3*x+.7*ge.rack,pe.night.value=le,pe.bindPower.value=on(.689,.77,P)}let ye=ve/E,Y=Ee/E;s.axis.value.set(ye,Y);let ce=1.106+ye,se=1.113+Math.abs(Y);return s.extent.value.set(ce,se),o.position.set(V,me,0),o.scale.set(E*ce,E*se*_e,1),s.appear.value=on(.005,.135,P),o.visible=P<.839,s.dye.value=on(.327,.547,P),s.stretch.value=on(.291,.433,P),s.projectR.value=on(.283,.372,P),s.blacken.value=on(.675,.798,P),s.time.value=D,s.beat.value=Dn.n,s.dark.value=le,s.accent.value=ae,[V-ve+E*Te.x,me-Ee+E*_e*Te.y,V,me,ve,Ee,E,_e,0]}}var{sin:Kx,cos:z4,PI:Y0,exp:Z0,min:Qx,max:O4,abs:gA}=Math,V4=["p_sky","p_arena","p_slash","p_fog","p_down","p_city","p_sorry","p_thread","p_air"],ev=[[0,0],[0,1],[0,2],[1,0],[1,6],[1,7],[2,0],[2,1],[2,2]],$x=`
 varying vec2 v;
 void main(){
   v=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,G4=`
 uniform sampler2D picture;
 uniform float aspect,frame,night,focus,lit,ready,fade,kick;
 uniform vec2 walk;
 varying vec2 v;
 void main(){
   vec2 p=v;
   if(fade>.5)p.y=1.-p.y;
   p=(p-.5)*vec2(min(1.,frame/aspect),min(1.,aspect/frame))*.94+.5+walk;
   vec3 bg=mix(vec3(.922,.923,.94),vec3(.069,.072,.081),night);
   vec3 c=texture2D(picture,p).rgb;
   float y=dot(c,vec3(.25,.63,.12));
   vec3 silver=mix(vec3(.036,.04,.058),vec3(.961,.955,.942),y);
   vec3 col=mix(silver,c,.05+.95*lit);
   col+=.04*pow(max(0.,1.-abs(v.x-.48+v.y*.39+walk.x*4.)),14.);
   col=mix(bg,col,(.47+.53*focus)*ready);
   vec2 r=min(v,1.-v)*vec2(frame,1.);
   float d=min(r.x,r.y);
   col=mix(vec3(.95),col,smoothstep(.0004,.0018,d));
   float a=1.;
   if(fade>.5){
      a=.292*pow(v.y,4.62);
      col=mix(vec3(y),col,.41);
   }
   gl_FragColor=vec4(col,a);
 }`,H4=`
 varying vec2 v;uniform float night,tick,phase,heading,pan;
 void main(){
   vec2 p=(v-.5)*24.;
   float r=length(p),alpha=atan(p.x,p.y);
   float js=.5+.5*cos(9.*alpha+heading);
   float f=exp(-.55*abs(r-3.5))*pow(js,4.);
   vec3 paper=mix(vec3(.922,.923,.94),vec3(.069,.072,.081),night);
   vec3 ink=mix(vec3(.07,.075,.086),vec3(.9),night);
   float b=exp(-.074*dot(p,p));
   vec3 c=mix(paper,ink,.055*b+.072*f);
   float ticks=pow(.5+.5*cos(540.*alpha+heading*60.),8.);
   float d=min(abs(r-4.36),abs(r-4.43));
   float pen=max(fwidth(d),.001);
   float l=1.-smoothstep(0.,pen+.002,d);
   l=max(l,ticks*smoothstep(4.36,4.37,r)*(1.-smoothstep(4.42,4.43,r)));
   c=mix(c,ink,l*.29);
   float band=abs(r-4.36-.19*phase);
   c=mix(c,mix(vec3(.7,.05,.04),vec3(.92,.14,.1),night),.59*pow(js,38.)*(1.-smoothstep(.0,.009+pen,band)));
   c=mix(c,paper,smoothstep(.28,1.116,p.y-2.4)*(.97-.53*smoothstep(.41,1.26,abs(p.x))));
   c+=.047*exp(-.44*abs(p.x-pan))*smoothstep(2.,6.,p.y)*(1.-night);
   gl_FragColor=vec4(c,1.);
 }`;function tv(r){let e=new gn,t=new Wt(43,1,.065,55),n=new Jt(1,1),i=new bt(new Jt(24,24),new Ct({vertexShader:$x,fragmentShader:H4,uniforms:{night:{value:0},heading:{value:0},phase:{value:0},pan:{value:0}}}));i.rotation.x=-Y0*.5,e.add(i);let s=new _r,o=new tn,a=new bo(o),l=new xn({color:1644833,transparent:!0,opacity:.54}),c=new xn({color:4605528,transparent:!0,opacity:.22}),h=new en({color:11776955,transparent:!0,opacity:.39,depthWrite:!1});function u(S,A){return S.add(A),A}let f=V4.map((S,A)=>{let C=new Cn;e.add(C);let w={picture:{value:null},aspect:{value:1.78},frame:{value:1.62},focus:{value:0},lit:{value:0},ready:{value:0},night:{value:0},kick:{value:0},walk:{value:new Ge}},M=le=>new Ct({vertexShader:$x,fragmentShader:G4,uniforms:{...w,fade:{value:le}},transparent:le>0,depthWrite:!le,depthTest:!le}),R=u(C,new bt(n,M(0))),U=u(C,new bt(n,M(1)));R.userData.slot=A;let W=s.load(r(S),le=>{w.aspect.value=le.image.width/le.image.height,w.ready.value=.01});w.picture.value=W;let P=u(C,new qn(a,l)),z=u(C,new bt(o,h)),Q=u(C,new qn(a,c)),ee=u(C,new qn(a,c)),D=u(C,new bt(o,new en({color:11080202})));return{g:C,front:R,mir:U,un:w,rim:P,core:z,pin:Q,wire:ee,tab:D}}),d=0,m=0,g=0,x=-1,p=0,_=new Sr,y=new Ge,v=f.map(S=>S.front);function b(S,A){return _.setFromCamera(y.set(2*S-1,1-2*A),t),_.intersectObjects(v,!1).find(C=>C.object.parent.visible)?.object.userData.slot??-1}return{pick:b,draw(S,A,C,w,M,R,U,W,P){let z=A/C,Q=z<.94,ee=Qx(1,z*.83),D=3.92*ee,le=Qx(2.43,1.945*z),j=le/(Q?1.045:1.715),te=-j*.5-.077,de=1-Z0(-M*7.8);m+=((Pt.state[0]-.5)*Pt.amount-m)*de,g+=((Pt.state[1]-.5)*Pt.amount-g)*de,d+=(U-d)*(P?1:1-Z0(-M*7.37));let $=1-W;t.aspect=z,t.position.set(m*.49*ee+$*1.24,.032+g*.247+$*.84,D+3.28+$*3.53),t.lookAt(0,-.04+$*.76,D-.5),t.updateProjectionMatrix(),i.position.y=te;let Me=i.material.uniforms;Me.night.value=R,Me.phase.value=1-Dn.kick,Me.pan.value=m*3,Me.heading.value=(d+$*1.1)*2*Y0,l.color.setHex(R?15395578:1381658),c.color.copy(l.color);for(let G=0;G<9;G++){let{g:F,front:H,mir:ne,un:Se,rim:ae,core:ke,pin:Ie,wire:L,tab:ie}=f[G],Ae=(G-d-$*1.1)*Y0*2/9,X=z4(Ae),ue=Z0(-16*(1-X)),we=Kx(Ae);if(F.visible=X>-.05,!F.visible)continue;let Ue=.013*Kx(w*.81+G*.54)+.008*ue*Dn.strong;F.position.set(D*we,Ue,D*X+ue*.037),F.rotation.y=-.81*Math.atan2(we,X)+m*ue*.057,F.rotation.x=-.014-g*.045*ue;let Le=le*(.915+.085*ue),Je=j*(.915+.085*ue),Oe=.065*ee;H.scale.set(Le,Je,1),H.position.z=Oe*.55,ne.scale.set(Le,Je*.421,1),ne.position.set(0,2*te+.2895*Je-2*Ue,Oe*.55),ae.scale.set(Le+.012,Je+.012,Oe),ke.scale.set(Le+.009,Je+.009,Oe*.89),Ie.scale.set(Le+.066,Je+.066,Oe*.37),Ie.position.z=-.109,L.scale.set(Le*.82,3.37,Oe*.01),L.position.set(0,Je/2+1.685,-.012),ie.scale.set(.061*ee,.013,.011),ie.position.set(-Le/2+.036*ee,Je/2+.022,Oe*.5),ie.visible=ue>.42,ne.visible=ue>.169,Se.frame.value=Le/Je,Se.focus.value=ue,Se.night.value=R,Se.kick.value=Dn.kick,Se.lit.value+=(O4(.934*ue,+(x===G))-Se.lit.value)*de,Se.ready.value&&(Se.ready.value+=(1-Se.ready.value)*de),Se.walk.value.set(m*.043*ue,g*.033*ue)}return S.render(e,t),x=Pt.amount>.23?b(Pt.state[0],1-Pt.state[1]):-1,x}}}var{min:J0,max:W4,PI:X4}=Math,Zh=(r,e,t)=>{let n=J0(1,W4(0,(t-r)/(e-r)));return n*n*(3-2*n)},q4=Qo+ea+`
 varying vec2 V;
 uniform sampler2D tex;
 uniform vec2 size;
 uniform vec3 orb;
 uniform float progress,neg,mixEye;
 void main(){
  vec2 pos=(V-.5)*size/min(size.x,size.y);
  float r=length(pos);
  float rr=length(pos-orb.xy)/max(.014,orb.z);
  float veil=1.-smoothstep(.148,.348,progress);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  // The corneal apex reaches the screen ahead of the outline. Optical path
  // length in the moving volume changes while the density stays locked at 45.
  float pathZ=0.;
  if(veil>.001){
     vec3 drift=vec3(.0079,.0132,-.0041)*clock23;
     float cloud=texture(cloud23,vec3(pos*.12,.22)+drift).r-.5;
     float rr2=min(1.23,rr*rr);
     pathZ=max(0.,2.76*(1.-smoothstep(.021,.213,progress))+rr2*1.96+cloud*(.551+rr2*.838))*veil;
  }
  float blur=.09+min(6.,2.28*pathZ)+1.2*smoothstep(.613,1.04,rr)*veil;
  blur+=.43*smoothstep(.39,.61,r)*(1.-smoothstep(.246,.539,progress));
  blur*=1.-smoothstep(.453,.617,progress);
  blur*=1.-.621*(1.-smoothstep(.49,.666,rr))*smoothstep(.113,.201,progress);
  vec3 surface=textureLod(tex,V,blur).rgb;
  vec3 c=optical37(tex,V,size,surface,0.,0.,1.,smoothstep(.249,.465,progress));
  if(veil>.001){
     vec4 air=air23(pos,pathZ,.45,grain);
     vec3 fogColor=mix(air.rgb,air.rgb*vec3(.113,.118,.147),neg);
     c=mix(c,c*air.a+fogColor,veil);
  }
  c+=grain*.034*(1.-smoothstep(.445,.618,progress));
  c+=(1.-2.*neg)*(.025-.029*r)*(1.-smoothstep(.404,.607,progress));
  gl_FragColor=vec4(c,mixEye);
 }`;function nv(r,e){let t;try{t=new ci({canvas:r,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return null}t.autoClear=!1,t.outputColorSpace=dr;let n=0,i=0,s=1,o,a,l,c,h,u,f,d=innerWidth<=780||matchMedia("(pointer:coarse)").matches,m=new gn,g=new gn,x=new $i(-1,1,1,-1,.1,3e4);x.position.z=5e3;let p=new Wt(31,1,1,5e4),_=new nt,y=new Ft(.5,.5,.5,.5);function v(A,C){A===n&&C===i||(n=A,i=C,s=J0(devicePixelRatio,d?1.48:1.55,Math.sqrt((d?8e5:225e4)/(n*i))),t.setPixelRatio(s),t.setSize(n,i,!1),x.left=-n/2,x.right=n/2,x.top=i/2,x.bottom=-i/2,x.updateProjectionMatrix(),p.aspect=n/i,p.position.z=i/2/Math.tan(X4*31/360),p.updateProjectionMatrix(),h?.setSize(r.width,r.height))}function b(){if(a)return;a=new gn,c=jx(a,d),h=new Wn(r.width,r.height,{minFilter:li,generateMipmaps:!0});let A=new qi($o(),32,32,32);A.format=rs,A.type=ti,A.wrapS=A.wrapT=A.wrapR=fr,A.minFilter=A.magFilter=Xt,A.unpackAlignment=1,A.needsUpdate=!0,u={cloud23:{value:A},clock23:{value:0},orb:{value:new k},mixEye:{value:1},beam:{value:new Ft},impulse:{value:new Ft},energy:{value:0},size:{value:new Ge},progress:{value:0},neg:{value:0},tex:{value:h.texture}},f=new bt(new Jt(2,2),new Ct({transparent:!0,uniforms:u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 V; void main(){V=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:q4})),f.frustumCulled=!1,m.add(f)}function S(){o?.destroy(),o=null}return{resize:v,finish:S,start(A){S(),o=Jx(g,A,n,i,d)},fly(A,C){t.setClearColor(0,0),t.clear(),o.draw(A,C,n,i),t.render(g,p)},warm(){b()},pick(A,C){return l?.pick(A/n,C/i)??-1},paint(A,C,w,M,R,U=!1,W=!1){let P=-1,z=[0,0],Q=Zh(.828,1,A);if(A<1&&(b(),z=c(A,n,i,C,w,M,s,W)),A>.415&&!l&&(l=tv(e)),_.setRGB(M?.069:.922,M?.072:.923,M?.081:.94),A<.618){t.setRenderTarget(h),t.setClearColor(_,1),t.clear(),t.render(a,x);let ee=Zh(.248,.43,A),D=Pt.state,le=Pt.motion;u.beam.value.fromArray(D).lerp(y,ee),u.impulse.value.set(le[0]*(1-ee)+ee*.58,Math.min(4.18,.896+(le[1]-.9)*(1-ee)+ee*3.19),1+(le[2]-1)*(1-ee)+2.68*ee,le[3]*(1-ee)),u.energy.value=Math.max(.158*Pt.amount,Zh(.204,.338,A))*(1-Zh(.374,.512,A)),u.clock23.value=w,u.orb.value.set(z[2],z[3],z[6]).multiplyScalar(1/J0(n,i)),u.mixEye.value=1,u.neg.value=M,u.size.value.set(r.width,r.height),u.progress.value=A,t.setRenderTarget(null),t.clear(),t.render(m,x)}else t.setClearColor(_,1),t.clear(),Q>0&&(P=l.draw(t,n,i,w,C,M,R,Q,U),Q<1&&(t.setRenderTarget(h),t.setClearColor(_,1),t.clear(),t.setRenderTarget(null),u.energy.value=0,u.progress.value=A,u.neg.value=M,u.size.value.set(r.width,r.height),f.material.transparent=!0,f.material.uniforms.mixEye.value=1-Zh(.826,.942,A),t.render(m,x))),A<1&&(t.clearDepth(),t.render(a,x));return[z,P]}}}window.linkViews42({glassLight24:Pt,visual22:z2,boot:g0,fit:q2,animateTags:Y2,names:_d,en:bd,makeLoft:$2,makeDisplay:cx,makeLab24:Xx,lenses36:nv,take36:H2,cards36:ev,TT:{WebGLRenderer:ci,PerspectiveCamera:Wt,Scene:gn,TorusKnotGeometry:ts,Vector3:k,ShaderMaterial:Ct,Color:nt,Mesh:bt}});})();
