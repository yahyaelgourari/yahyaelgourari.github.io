var ng=Object.create;var Ku=Object.defineProperty;var ig=Object.getOwnPropertyDescriptor;var sg=Object.getOwnPropertyNames;var rg=Object.getPrototypeOf,og=Object.prototype.hasOwnProperty;var Un=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports);var ag=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of sg(e))!og.call(i,s)&&s!==t&&Ku(i,s,{get:()=>e[s],enumerable:!(n=ig(e,s))||n.enumerable});return i};var bn=(i,e,t)=>(t=i!=null?ng(rg(i)):{},ag(e||!i||!i.__esModule?Ku(t,"default",{value:i,enumerable:!0}):t,i));var ed=Un((L1,Qu)=>{var jo=i=>Math.min(1,Math.max(0,i));function Jo(i,e,t){let n=jo((i-e)/(t-e));return n*n*(3-2*n)}function Ko(i){return i>=31?i-31:i}function lg(i){let e=Ko(i);return jo(Math.min(e-2,22-e)/5)}function cg(i){let e=jo((Ko(i)-2)/20)*20;return e<5?1.2*e*e:e<15?30+12*(e-5):180-1.2*(20-e)**2}function hg(i){return Jo(Math.min(i,180-i),34,13)}function ug(i){return Jo(i,22.1,23.1)-Jo(i,30.9,32.1)}function dg(i){return i<6?0:i<19?11:i<23?21:i<26?25:i<28?27:i<30?29:i<37?32:i<50?42:54}function fg(i){if(i<2)return"On the platform \xB7 air escapes";if(i>=22&&i<33)return i<24?"Doors slide open \xB7 a bag lifts":i<26.5?"Heels on the floor \xB7 the woman steps out":i<28?"An empty seat":i<31?"Footsteps return \xB7 a man takes the seat":"The doors close";let e=Ko(i);return e<7?"Leaving the station \xB7 motors rise":e<12?"In the tunnel \xB7 wheels over rail joints":e<14?"A newspaper rustles":e<17?"In the tunnel \xB7 steel echoes":e<22?"Braking \xB7 the pitch falls":"At rest \xB7 the carriage quiets"}Qu.exports={duration:55,distance:cg,station:hg,caption:fg,clamp:jo,ease:Jo,doors:ug,leg:Ko,speed:lg,stillTime:dg}});var tu=Un((Vw,up)=>{var rs=Math.PI,eu=(i,e,t)=>Math.max(e,Math.min(t,i)),Kh=class{constructor(e=!1){this.theta=0,this.phi=.3*rs,this.bounds=e?[.25*rs,.5*rs]:[.2*rs,.3*rs],this.residual=[0,0]}input(e,t){this.residual[0]+=2*rs*.1*e,this.residual[1]+=2*rs*.1*t}tick(){this.theta+=this.residual[0],this.phi=eu(this.phi+this.residual[1],...this.bounds),this.residual=this.residual.map(e=>e*.75)}clear(){this.residual=[0,0]}};function Mb(i){return i<.5?2*i*i:-1+(4-2*i)*i}function Sb(i){return Math.sin(i*rs/2)}function wb(i){return Math.min(i/2.1,3.5)}var Qh=class{constructor(e=0){this.value=e,this.target=e,this.from=e,this.elapsed=0,this.duration=0}set(e){e!==this.target&&(this.duration=.5*Math.abs(this.target-e),this.from=this.value,this.target=e,this.elapsed=0)}tick(e=1/60){this.elapsed+=e;let t=this.duration?Math.min(1,(this.elapsed+1e-10)/this.duration):1,n=t===1?1:1-Math.pow(2,-10*t);return this.value=this.from+(this.target-this.from)*n,this.value}};function Tb(i,e,t,n,s=12.8,r=16){let o=eu((Math.hypot(i-t,e-n)-s)/(r-s),0,1);return o*o*(3-2*o)}up.exports={LookState:Kh,CursorTween:Qh,quad:Mb,sineOut:Sb,travelDuration:wb,radialFog:Tb,clamp:eu}});var su=Un((Hw,pp)=>{var xr=(i,e,t)=>Math.max(e,Math.min(t,i)),nu=(i,e,t)=>{let n=xr((t-i)/(e-i),0,1);return n*n*(3-2*n)};function Ab(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Eb(i,e,t){let n=!1;for(let s=0,r=t.length-1;s<t.length;r=s++)t[s][1]>e!=t[r][1]>e&&i<(t[r][0]-t[s][0])*(e-t[s][1])/(t[r][1]-t[s][1])+t[s][0]&&(n=!n);return n}function dp(i,e=.16,t=!1){let n=[],s=i.length,r=o=>i[t?(o+s)%s:xr(o,0,s-1)];for(let o=0;o<(t?s:s-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2),d=Math.max(2,Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/e));for(let u=0;u<d;u++){let f=u/d,g=f*f,v=g*f;n.push([0,1].map(p=>.5*(2*c[p]+(-a[p]+l[p])*f+(2*a[p]-5*c[p]+4*l[p]-h[p])*g+(-a[p]+3*c[p]-3*l[p]+h[p])*v)))}}return t||n.push(i.at(-1).slice()),n}function Cb(i){let e=[0];for(let t=1;t<i.length;t++)e.push(e[t-1]+Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]));return{points:i,distances:e,length:e.at(-1)}}function Rb(i,e){e=xr(e,0,i.length);let t=0,n=i.distances.length-1;for(;t+1<n;){let a=t+n>>1;i.distances[a]<e?t=a:n=a}let s=i.points[t],r=i.points[n],o=(e-i.distances[t])/(i.distances[n]-i.distances[t]||1);return{x:s[0]+(r[0]-s[0])*o,z:s[1]+(r[1]-s[1])*o,dx:r[0]-s[0],dz:r[1]-s[1]}}function Pb(i,e,t){let n=1/0;for(let s=1;s<i.length;s++){let r=i[s-1],o=i[s],a=o[0]-r[0],c=o[1]-r[1],l=xr(((e-r[0])*a+(t-r[1])*c)/(a*a+c*c||1),0,1);n=Math.min(n,Math.hypot(e-r[0]-l*a,t-r[1]-l*c))}return n}function Ib(i,e){return i.map((t,n)=>{let s=i[Math.max(0,n-1)],r=i[Math.min(i.length-1,n+1)],o=r[0]-s[0],a=r[1]-s[1],c=Math.hypot(o,a)||1;return[t[0]-a/c*e,t[1]+o/c*e]})}function Lb(i){let e=dp(i.river,.15),t=[],n=[];for(let s=0;s<e.length;s++){let r=e[s],o=e[Math.max(0,s-1)],a=e[Math.min(e.length-1,s+1)],c=a[0]-o[0],l=a[1]-o[1],h=Math.hypot(c,l)||1,d=0;for(;d<i.river.length-2&&r[1]>i.river[d+1][1];)d++;let u=xr((r[1]-i.river[d][1])/(i.river[d+1][1]-i.river[d][1]),0,1),f=(i.riverWidths[d]*(1-u)+i.riverWidths[d+1]*u)/2;t.push([r[0]-l/h*f,r[1]+c/h*f]),n.push([r[0]+l/h*f,r[1]-c/h*f])}return{line:e,left:t,right:n,polygon:[...t,...n.slice().reverse()]}}function iu(i,e){return .38+.075*Math.sin(i*.115)*Math.cos(e*.13)+.51*Math.exp(-((i-85)**2/120+(e-52)**2/100))+.32*Math.exp(-((i-35)**2/110+(e-70)**2/90))}function fp(i){let e=nu(56.8,58,i),t=1-nu(68.6,70,i);return .72*Math.min(e,t)+iu(i,65.35)*(1-Math.min(e,t))}function Nb(i,e,t){let n=i.bridge.walkBounds;return e>=56.8&&e<=70&&t>=n[1]&&t<=n[3]?fp(e):iu(e,t)}function Db(i,e,t,n,s=0){return[[-t/2,-n/2],[t/2,-n/2],[t/2,n/2],[-t/2,n/2]].map(([r,o])=>[i+r*Math.cos(s)-o*Math.sin(s),e+r*Math.sin(s)+o*Math.cos(s)])}pp.exports={clamp:xr,smooth:nu,random:Ab,inside:Eb,sampleCurve:dp,arc:Cb,atDistance:Rb,distanceTo:Pb,offset:Ib,riverPolygon:Lb,terrain:iu,surfaceHeight:Nb,bridgeHeight:fp,rect:Db}});var vp=Un((Ww,gp)=>{var{inside:Fb}=su(),ic=class{constructor(){this.a=[]}push(e){let t=this.a;t.push(e);let n=t.length-1;for(;n;){let s=n-1>>1;if(t[s].f<=e.f)break;t[n]=t[s],n=s}t[n]=e}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){let s=0;for(;s*2+1<e.length;){let r=s*2+1;if(r+1<e.length&&e[r+1].f<e[r].f&&r++,e[r].f>=n.f)break;e[s]=e[r],s=r}e[s]=n}return t}get length(){return this.a.length}};function mp(i,e,t){let[n,s,r]=t,o=(s[2]-r[2])*(n[0]-r[0])+(r[0]-s[0])*(n[2]-r[2]);if(Math.abs(o)<1e-10)return null;let a=((s[2]-r[2])*(i-r[0])+(r[0]-s[0])*(e-r[2]))/o,c=((r[2]-n[2])*(i-r[0])+(n[0]-r[0])*(e-r[2]))/o,l=1-a-c;return a>=-1e-5&&c>=-1e-5&&l>=-1e-5?[a,c,l]:null}var ru=class{constructor(e,t){this.data=e,this.layout=t,this.grid=new Map,this.centers=e.triangles.map((n,s)=>{let r=n.reduce((c,l)=>c+l[0],0)/3,o=n.reduce((c,l)=>c+l[2],0)/3,a=`${Math.floor(r)},${Math.floor(o)}`;return this.grid.has(a)||this.grid.set(a,[]),this.grid.get(a).push(s),[r,o]})}sample(e,t){if(!Number.isFinite(e+t))return null;for(let n of this.grid.get(`${Math.floor(e)},${Math.floor(t)}`)||[]){let s=this.data.triangles[n],r=mp(e,t,s);if(r)return{height:s.reduce((o,a,c)=>o+a[1]*r[c],0),triangle:n,component:this.data.components[n],surfaceId:Fb(e,t,[[57.4,64.9],[69.2,64.9],[69.2,65.78],[57.4,65.78]])?this.layout.bridge.id:"cg/bracken-quay/floodline/terrain"}}return null}clear(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1]),s=Math.ceil(n/.08);for(let r=0;r<=s;r++){let o=r/(s||1);if(!this.sample(e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o))return!1}return!0}route(e,t){let n=this.sample(...e),s=this.sample(...t);if(!n||!s||n.component!==s.component)return null;if(this.clear(e,t))return[e,t];let r=new ic,o=new Map([[n.triangle,0]]),a=new Map,c=h=>Math.hypot(this.centers[h][0]-t[0],this.centers[h][1]-t[1]);r.push({i:n.triangle,f:c(n.triangle),g:0});let l=0;for(;r.length&&l++<2e4;){let h=r.pop(),d=h.i;if(h.g===o.get(d)){if(d===s.triangle){let u=[t],f=d;for(;f!==n.triangle;)u.unshift(this.centers[f]),f=a.get(f);u.unshift(e);let g=[e];for(let v=0;v<u.length-1;){let p=u.length-1;for(;p>v+1&&!this.clear(u[v],u[p]);)p--;g.push(u[p]),v=p}return g}for(let u of this.data.adjacency[d]){let f=h.g+Math.hypot(this.centers[d][0]-this.centers[u][0],this.centers[d][1]-this.centers[u][1]);f<(o.get(u)??1/0)&&(o.set(u,f),a.set(u,d),r.push({i:u,g:f,f:f+c(u)}))}}}return null}};gp.exports={Navigation:ru,Heap:ic,barycentric:mp}});var bp=Un((Xw,_p)=>{var{Heap:Ub,barycentric:Ob}=vp(),sc=i=>Array.isArray(i)&&i.length>=2&&Number.isFinite(i[0])&&Number.isFinite(i[1]),yp=1e6,Bb=1e5,kb=65536,xp=1e6,ou=class{constructor(e,t){this.reset(e,t)}reset(e,t={}){if(!e||!Array.isArray(e.triangles)||!Array.isArray(e.adjacency)||!Array.isArray(e.components))throw Error("Invalid navigation data");let n=e.triangles.length;if(n>Bb||e.adjacency.length!==n||e.components.length!==n)throw Error("Invalid navigation count (maximum 100000 triangles)");let s=t.builtBounds??e.bounds;if(s!==void 0&&(!Array.isArray(s)||s.length!==4||!s.every(u=>Number.isFinite(u)&&Math.abs(u)<=yp)||s[0]>s[2]||s[1]>s[3]))throw Error("Invalid navigation bounds");let r=[],o=0,a=0;for(let u=0;u<n;u++){let f=e.triangles[u];if(!Array.isArray(f)||f.length!==3)throw Error("Invalid navigation triangle");for(let b=0;b<3;b++){let _=f[b];if(!Array.isArray(_)||_.length!==3)throw Error("Invalid navigation triangle");for(let S=0;S<3;S++)if(!Number.isFinite(_[S])||Math.abs(_[S])>yp)throw Error("Invalid navigation triangle coordinate (absolute maximum 1000000)");if(s&&(_[0]<s[0]||_[2]<s[1]||_[0]>s[2]||_[2]>s[3]))throw Error("Navigation triangle outside bounds")}let g=Math.floor(Math.min(f[0][0],f[1][0],f[2][0])),v=Math.floor(Math.max(f[0][0],f[1][0],f[2][0])),p=Math.floor(Math.min(f[0][2],f[1][2],f[2][2])),m=Math.floor(Math.max(f[0][2],f[1][2],f[2][2]));if(![g,v,p,m].every(Number.isSafeInteger))throw Error("Unsafe navigation grid bounds");let x=(v-g+1)*(m-p+1);if(!Number.isSafeInteger(x)||x>kb)throw Error("Navigation triangle grid budget exceeds 65536");if(o+=x,o>xp)throw Error("Navigation global grid budget exceeds 1000000");if(r.push([g,v,p,m]),!Array.isArray(e.adjacency[u])||!Number.isSafeInteger(e.components[u])||e.components[u]<0)throw Error("Invalid navigation adjacency or component");if(a+=e.adjacency[u].length,a>xp)throw Error("Navigation adjacency budget exceeds 1000000");for(let b of e.adjacency[u])if(!Number.isInteger(b)||b<0||b>=n)throw Error("Invalid navigation adjacency")}let c=new Map,l=[],h=new Map,d=u=>`${Math.round(u[0]*1e4)},${Math.round(u[2]*1e4)}`;return e.triangles.forEach((u,f)=>{l.push([u.reduce((x,b)=>x+b[0],0)/3,u.reduce((x,b)=>x+b[2],0)/3]);let[g,v,p,m]=r[f];for(let x=p;x<=m;x++)for(let b=g;b<=v;b++){let _=`${b},${x}`;c.has(_)||c.set(_,[]),c.get(_).push(f)}for(let x of e.adjacency[f]||[]){if(!Number.isInteger(x)||x<0||x>=e.triangles.length)throw Error("Invalid navigation adjacency");let b=u.filter(_=>e.triangles[x].some(S=>d(_)===d(S)));b.length===2&&h.set(`${f},${x}`,[(b[0][0]+b[1][0])/2,(b[0][2]+b[1][2])/2])}}),this.data=e,this.layout=t,this.grid=c,this.centers=l,this.portals=h,this}sample(e,t){if(!Number.isFinite(e)||!Number.isFinite(t))return null;for(let n of this.grid.get(`${Math.floor(e)},${Math.floor(t)}`)||[]){let s=this.data.triangles[n],r=Ob(e,t,s);if(r)return{height:s[0][1]===s[1][1]&&s[1][1]===s[2][1]?s[0][1]:s.reduce((o,a,c)=>o+a[1]*r[c],0),triangle:n,component:this.data.components[n],surfaceId:this.data.surfaceIds?.[n]||this.data.surfaceId||`${this.layout.regionId||"world"}/terrain`}}return null}clear(e,t){if(!sc(e)||!sc(t))return!1;let n=Math.ceil(Math.hypot(t[0]-e[0],t[1]-e[1])/.08);for(let o=0;o<=n;o++){let a=o/(n||1);if(!this.sample(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a))return!1}let s=[];for(let o of this.data.triangles){let a=(o[1][0]-o[0][0])*(o[2][2]-o[0][2])-(o[1][2]-o[0][2])*(o[2][0]-o[0][0]);if(Math.abs(a)<1e-12)continue;let c=Math.sign(a),l=0,h=1;for(let d=0;d<3;d++){let u=o[d],f=o[(d+1)%3],g=c*((f[0]-u[0])*(e[1]-u[2])-(f[2]-u[2])*(e[0]-u[0])),v=c*((f[0]-u[0])*(t[1]-e[1])-(f[2]-u[2])*(t[0]-e[0]));if(Math.abs(v)<1e-14){if(g<-1e-10){h=-1;break}}else v>0?l=Math.max(l,-g/v):h=Math.min(h,-g/v)}l<=h+1e-10&&s.push([l,h])}s.sort((o,a)=>o[0]-a[0]);let r=0;for(let[o,a]of s){if(o>r+1e-9)return!1;if(r=Math.max(r,a),r>=1-1e-9)return!0}return!1}route(e,t){if(!sc(e)||!sc(t))return null;let n=this.sample(...e),s=this.sample(...t);if(!n||!s||n.component!==s.component)return null;if(this.clear(e,t))return[e,t];let r=new Ub,o=new Map([[n.triangle,0]]),a=new Map,c=new Set,l=(d,u)=>Math.hypot(d[0]-u[0],d[1]-u[1]),h=d=>l(this.centers[d],this.centers[s.triangle]);for(r.push({i:n.triangle,g:0,f:h(n.triangle)});r.length&&c.size<this.data.triangles.length;){let d=r.pop(),u=d.i;if(!(c.has(u)||d.g!==o.get(u))){if(c.add(u),u===s.triangle){let f=[u];for(;f[0]!==n.triangle;)f.unshift(a.get(f[0]));let g=[e,this.centers[f[0]]];for(let p=1;p<f.length;p++)g.push(this.portals.get(`${f[p-1]},${f[p]}`),this.centers[f[p]]);g.push(t);let v=[e];for(let p=0;p<g.length-1;){let m=g.length-1;for(;m>p&&!this.clear(g[p],g[m]);)m--;if(m===p)return null;v.push(g[m]),p=m}return v}for(let f of this.data.adjacency[u]||[]){if(c.has(f)||!this.portals.has(`${u},${f}`)||this.data.components[f]!==n.component)continue;let g=d.g+l(this.centers[u],this.centers[f]);g<(o.get(f)??1/0)&&(o.set(f,g),a.set(f,u),r.push({i:f,g,f:g+h(f)}))}}}return null}};_p.exports={Navigation:ou}});var cu=Un((jw,Tp)=>{"use strict";var zb=()=>new DOMException("Marks window cancelled","AbortError");function Gb(i){return Array.isArray(i)&&i.length===4&&i.every(Number.isFinite)&&i[0]<i[2]&&i[1]<i[3]}function Vb(i,e,t=[0,0]){if(!Number.isFinite(i)||!Number.isFinite(e))throw Error("Invalid marks position");return[i,e].map((n,s)=>n>=t[s]+(t[s]===0?0:32)&&n<=t[s]+96?t[s]:Math.floor((n-48)/32)*32)}function Hb(i,{load:e,signal:t}={}){if(i?.format!=="tiled-marks-v2"||i.type!=="u8"||i.size!==4||i.tileWorldSize!==32||i.texelsPerUnit!==8||i.tilePixels!==256||i.windowWorldSize!==128||!Gb(i.bounds)||!Array.isArray(i.tiles))throw Error("Invalid tiled marks schema");let n=new Map,s=new Map,r=!1,o=Promise.resolve(),a=0,c=0;for(let v of i.tiles){if(!Number.isSafeInteger(v.x)||!Number.isSafeInteger(v.z)||v.key!==`${v.x}_${v.z}`||n.has(v.key)||String(v.bounds)!==String([v.x*32,v.z*32,(v.x+1)*32,(v.z+1)*32])||v.file!==`marks/${v.key}.bin`||v.bytes!==262144||!/^[a-f0-9]{64}$/.test(v.sha256))throw Error("Invalid marks tile descriptor");n.set(v.key,v)}function l(v){if(r||t?.aborted||v?.aborted)throw zb()}function h(v,p){let m=o.then(()=>(l(p),v()));return o=m.catch(()=>{}),m}async function d(v,p,m){l(m);let x=`${v}_${p}`;if(s.has(x)){let S=s.get(x);return s.delete(x),s.set(x,S),S}let b=n.get(x);if(!b)throw Error(`Missing marks tile: ${x}`);let _=new Uint8Array(await e(b,m));if(l(m),_.byteLength!==262144)throw Error(`Marks tile byte length mismatch: ${x}`);return s.size===32&&(s.delete(s.keys().next().value),c++),s.set(x,_),a++,_}function u(v,p){let m=i.bounds;return v*32<m[2]&&(v+1)*32>m[0]&&p*32<m[3]&&(p+1)*32>m[1]}function f(v,{signal:p}={}){return h(async()=>{if(!Array.isArray(v)||v.length!==2||v.some(_=>!Number.isFinite(_)||_%32))throw Error("Marks origin must be tile aligned");let m=new Uint8Array(4194304),x=v[0]/32,b=v[1]/32;for(let _=0;_<4;_++)for(let S=0;S<4;S++)if(u(x+S,b+_)){let E=await d(x+S,b+_,p);for(let y=0;y<256;y++)m.set(E.subarray(y*1024,(y+1)*1024),((_*256+y)*1024+S*256)*4)}return l(p),{origin:Object.freeze([...v]),data:m}},p)}function g(v,{signal:p}={}){return h(async()=>{let m=i.bounds;for(let x=Math.floor(m[1]/32);x<Math.ceil(m[3]/32);x++)for(let b=Math.floor(m[0]/32);b<Math.ceil(m[2]/32);b++)v.some((S,E)=>{let y=v[Math.min(E+1,v.length-1)],T=0,U=1;for(let R=0;R<2;R++){let N=(R?x:b)*32-24,V=N+80,q=y[R]-S[R];if(q){let F=(N-S[R])/q,z=(V-S[R])/q;T=Math.max(T,Math.min(F,z)),U=Math.min(U,Math.max(F,z))}else if(S[R]<N||S[R]>V)return!1}return T<=U})&&await d(b,x,p);l(p)},p)}return{prepare:f,ensureRoute:g,snapshot:()=>Object.freeze({cached:s.size,maxTiles:32,loads:a,evictions:c,cacheBytes:s.size*262144}),dispose(){r=!0,s.clear()}}}Tp.exports={createMarksWindow:Hb,windowOrigin:Vb,PIXELS:1024,BYTES:4194304}});var bu=Un((ST,Bp)=>{function Qb(i,{signal:e,timeoutMs:t=15e3,cancel:n=()=>{},late:s=()=>{}}={}){return new Promise((r,o)=>{let a=!1,c,l=(d,u)=>{a||(a=!0,clearTimeout(c),e?.removeEventListener("abort",h),d?o(d):r(u))},h=()=>{try{n()}catch{}finally{l(new DOMException("Owner released","AbortError"))}};e?.aborted?h():(e?.addEventListener("abort",h,{once:!0}),c=setTimeout(()=>{try{n()}catch{}finally{let d=Error("Readiness deadline exceeded");d.name="TimeoutError",l(d)}},t)),Promise.resolve(i).then(d=>{if(a)try{s(d)}catch{}else l(null,d)},d=>l(d))})}Bp.exports={ownedWait:Qb}});var Qp=Un((GT,Kp)=>{var Su=class{constructor(e){if(!e?.topics||e.topics.length!==3||new Set(e.topics.map(t=>t.id)).size!==3||e.topics.some(t=>!t.question||t.segments?.length!==2||t.segments.some(n=>typeof n!="string"||n.length>600)))throw Error("Invalid documentary dialogue");this.character=e,this.topic=null,this.segment=0}choose(e){return this.character.topics.some(t=>t.id===e)?(this.topic=e,this.segment=0,!0):!1}next(){return this.topic?(this.segment===0?this.segment=1:this.home(),!0):!1}home(){this.topic=null,this.segment=0}back(){this.segment?this.segment=0:this.home()}snapshot(){let e=this.character.topics.find(t=>t.id===this.topic);return{topic:this.topic,segment:this.segment,text:e?e.segments[this.segment]:this.character.introduction,sources:e?.sources||[]}}};Kp.exports={DialogueState:Su}});var tm=Un((VT,em)=>{var wu=class{constructor({subjectIds:e,afterSeconds:t=60,reachRadius:n=1.05},s=null){if(!Array.isArray(e)||e.length!==3||new Set(e).size!==3||!e.every(r=>typeof r=="string")||!Number.isFinite(t)||t<=0||!Number.isFinite(n)||n<=0)throw Error("Invalid three-place guidance policy");this.ids=[...e],this.afterSeconds=t,this.radius=n,this.elapsed=Number.isFinite(s?.elapsed)?Math.max(0,Math.min(86400,s.elapsed)):0,this.visited=new Set(Array.isArray(s?.visited)?s.visited.filter(r=>this.ids.includes(r)):[]),this.armed=s?.armed===!0&&this.elapsed>=t}reach(e){if(!this.ids.includes(e))return!1;let t=!this.visited.has(e);return this.visited.add(e),t}tick(e,{active:t=!1,position:n,subjects:s=[]}={}){if(t){if(Array.isArray(n)&&n.length===2&&n.every(Number.isFinite))for(let r of s){let o=r.reachXZ||r.approachXZ||r.approach;Array.isArray(o)&&o.length===2&&o.every(Number.isFinite)&&Math.hypot(n[0]-o[0],n[1]-o[1])<=this.radius&&this.reach(r.id)}Number.isFinite(e)&&e>0&&(this.elapsed+=Math.min(e,1)),this.elapsed>=this.afterSeconds&&this.visited.size===0&&(this.armed=!0)}}visible(e=!1){return e||!this.armed?[]:this.ids.filter(t=>!this.visited.has(t))}snapshot(){return{elapsed:Math.round(this.elapsed*1e3)/1e3,armed:this.armed,visited:[...this.visited],remaining:this.visible()}}};em.exports={DiscoveryGuidance:wu}});var rm=Un((HT,sm)=>{var Tu=i=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite),Tr=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],Au=i=>Number.isSafeInteger(i)&&i>0;function Eu(i){if(!i||!["originXYZ","uUnit","vUnit","normalUnit"].every(o=>Tu(i[o])))return!1;let e=i.uUnit,t=i.vUnit,n=i.normalUnit;if([e,t,n].some(o=>Math.abs(Tr(o,o)-1)>1e-5)||Math.abs(Tr(e,t))>1e-5||Math.abs(Tr(e,n))>1e-5||Math.abs(Tr(t,n))>1e-5||Math.abs((e[1]*t[2]-e[2]*t[1])*n[0]+(e[2]*t[0]-e[0]*t[2])*n[1]+(e[0]*t[1]-e[1]*t[0])*n[2]-1)>1e-5)return!1;let s=i.visibleBounds,r=i.interactionBounds;return[s,r].every(o=>Array.isArray(o)&&o.length===4&&o.every(Number.isFinite)&&o[0]<o[2]&&o[1]<o[3])?r[0]<=s[0]&&r[1]<=s[1]&&r[2]>=s[2]&&r[3]>=s[3]&&s[0]-r[0]<=.25&&s[1]-r[1]<=.25&&r[2]-s[2]<=.25&&r[3]-s[3]<=.25:!1}function nm(i,e){return!i||typeof i.id!="string"||!Au(i.oid)||!Eu(i.feature)?!1:e.some(t=>t.oid===i.oid&&t.subjectId===i.id&&t.encounterId===i.id)}function l1(i,e,t){if(e===i.oid)return!0;if(!Au(i.hostOid)||e!==i.hostOid||typeof i.hostObjectId!="string")return!1;let n=t.find(r=>r.oid===e&&r.id===i.hostObjectId);if(!n||n.subjectId&&n.subjectId!==i.id||n.encounterId&&n.encounterId!==i.id)return!1;let s=[n.subjectIds,n.encounterIds].filter(Array.isArray);return s.length>0&&s.every(r=>r.includes(i.id))}function im(i,e,t,n,s=1/0){if(!Eu(i)||!Tu(e)||!Tu(t)||Math.abs(Tr(t,t)-1)>1e-5||!Number.isFinite(n)||n<0||!(s>0))return null;let r=i.normalUnit,o=Tr(t,r);if(o>=-1e-5)return null;let a=i.originXYZ,c=a[0]-e[0],l=a[1]-e[1],h=a[2]-e[2],d=(c*r[0]+l*r[1]+h*r[2])/o;if(!Number.isFinite(d)||d<0||d>s||d>n+.06)return null;let u=e[0]+d*t[0]-a[0],f=e[1]+d*t[1]-a[1],g=e[2]+d*t[2]-a[2],v=u*i.uUnit[0]+f*i.uUnit[1]+g*i.uUnit[2],p=u*i.vUnit[0]+f*i.vUnit[1]+g*i.vUnit[2],m=i.interactionBounds;return v>=m[0]&&v<=m[2]&&p>=m[1]&&p<=m[3]?d:null}function c1(i,e,t,n){let s=e?.object?.geometry?.attributes?.oid,r=e?.face?.a;if(!s||!Number.isInteger(r)||r<0||r>=s.count||!Number.isFinite(e.distance))return null;let o=s.getX(r);if(!Au(o))return null;let a=i?.ray;if(!a)return null;let c=[a.origin.x,a.origin.y,a.origin.z],l=[a.direction.x,a.direction.y,a.direction.z],h=null,d=1/0;for(let u of t){if(!nm(u,n)||!l1(u,o,n))continue;let f=e.normal||e.face.normal,g=u.feature.normalUnit;if(!f||![f.x,f.y,f.z].every(Number.isFinite)||f.x*g[0]+f.y*g[1]+f.z*g[2]<1-1e-5)continue;let v=im(u.feature,c,l,e.distance,i.far);if(!(v===null||Math.abs(v-e.distance)>.06)){if(h)return null;v<d&&(h=u,d=v)}}return h}sm.exports={validateFeature:Eu,boundFeature:nm,intersectFeature:im,pickFeature:c1,TOLERANCE:.06}});var am=Un((WT,om)=>{var Cu=class{constructor(){this.generation=0,this.active=null,this.history=[]}begin(e,t,n){this.cancel();let s={generation:this.generation,kind:e,time:t,intent:!!n,failed:!1};return this.active=s,this.record("begin",s),s}owns(e){return this.active===e&&e.generation===this.generation}fail(e){this.owns(e)&&(e.failed=!0,e.intent=!1,this.record("failed",e))}finish(e,{restore:t=!0,visible:n=!0,ended:s=!1}={}){if(!this.owns(e))return null;let r={time:e.time,resume:t&&n&&!s&&e.intent&&!e.failed};return this.record("finish",e),this.active=null,this.generation++,r}cancel(){this.active&&this.record("cancel",this.active),this.active=null,this.generation++}record(e,t){this.history.push({event:e,kind:t.kind,generation:t.generation,time:t.time}),this.history.length>40&&this.history.shift()}snapshot(){return{generation:this.generation,active:this.active?{...this.active}:null,history:[...this.history]}}};om.exports={DetourState:Cu}});var cm=Un((XT,lm)=>{var Ru=class{constructor(){this.controller=new AbortController,this.closed=!1,this.pending=0,this.resources=new Set,this.cleanupErrors=[]}release(e){try{e?.dispose?.()}catch(t){this.cleanupErrors.length<8&&this.cleanupErrors.push(String(t.message||t))}}async acquire(e,t){if(this.closed)return!1;this.pending++;let n;try{if(n=await e(this.controller.signal),this.closed)return this.release(n),!1;if(!n||typeof n.dispose!="function")throw Error("A scoped resource requires dispose()");this.resources.add(n);try{t(n)}catch(s){throw this.resources.delete(n),this.release(n),s}return!0}catch(s){if(this.closed||s.name==="AbortError")return!1;throw s}finally{this.pending--}}dispose(){if(!this.closed){this.closed=!0,this.controller.abort();for(let e of this.resources)this.release(e);this.resources.clear()}}snapshot(){return{closed:this.closed,pending:this.pending,resources:this.resources.size}}};lm.exports={ResourceScope:Ru}});var um=Un((qT,hm)=>{var Pu=class{constructor({visibilityTarget:e,pageTarget:t}={}){this.current=null,this.disposed=!1,this.claims=0,this.releases=0,this.reasons=[],this.events=new AbortController,e?.addEventListener("visibilitychange",()=>{e.hidden&&this.current?.pause("background")},{signal:this.events.signal}),t?.addEventListener("pagehide",()=>this.current?.pause("pagehide"),{signal:this.events.signal})}claim(e){if(this.disposed)throw Error("Foreground coordinator disposed");return this.current?.dispose("replaced"),this.current=e,this.claims++,e.isOwner=()=>!this.disposed&&this.current===e,e.onReleased=t=>{this.current===e&&(this.current=null),this.releases++,this.reasons.push(t),this.reasons.length>32&&this.reasons.shift()},()=>e.dispose("view-released")}snapshot(){return{disposed:this.disposed,claims:this.claims,releases:this.releases,active:this.current?.snapshot()||null,reasons:[...this.reasons]}}dispose(){this.disposed||(this.current?.dispose("application-disposed"),this.current=null,this.disposed=!0,this.events.abort())}};hm.exports={ForegroundCoordinator:Pu}});var Tm=Un((tA,wm)=>{var Fu=["bus-route-corner","transit-passage","institutional-wall","cornbread-conversation","painting"];function m1(i,e){let t={version:2,done:[],presented:!1,generation:0};return i?.version===2&&Array.isArray(i.done)&&(t.done=Fu.slice(0,4).filter(n=>i.done.includes(n)),t.generation=Number.isSafeInteger(i.generation)?i.generation:0),e?.progress===1&&e.target===11447&&e.coverage===e.target&&t.done.push("painting"),t.presented=t.done.length===5&&i?.presented===!0,t}function g1(i,e){return!Fu.slice(0,4).includes(e)||i.done.includes(e)?!1:(i.done.push(e),!0)}wm.exports={journey:m1,credit:g1,ids:Fu}});var Ur=bn(ed());function td(i){i.replaceChildren();let e=[];for(let t=0;t<9;t++){let n=document.createElement("div");n.className="impression",n.innerHTML="<span>NEW YORK</span><em>SUBWAY</em>",n.style.clipPath=`inset(0 ${100-(t+1)*100/9-.09}% 0 ${t*100/9}%)`,i.append(n),e.push(n)}return(t,n)=>{i.style.opacity=n?+(t>26&&t<30):(0,Ur.ease)(t,25.35,26)*(1-(0,Ur.ease)(t,30,31.35)),!(t<25.3||t>31.4)&&e.forEach((s,r)=>{let o=Math.abs(r-4),a=r%2?1:-1,c=n?0:1-(0,Ur.ease)(t,25.4+.11*o,26.8+.09*o)+(0,Ur.ease)(t,29.8+.11*(4-o),31.3);s.style.transform=`translate(${(r-4)*9*c}%,${a*52*c}%) skewY(${a*c*12}deg) scale(${1-.68*c})`,s.style.setProperty("--offset",`${2+Math.round(c*14)}px`)})}}var kd=0,ah=1,zd=2;var yo=1,Gd=2,fr=3,Si=0,$t=1,wt=2,Wi=0,pr=1,lh=2,ch=3,hh=4,Vd=5;var ws=100,Hd=101,Wd=102,Xd=103,qd=104,Yd=200,$d=201,Zd=202,Jd=203,uh=204,dh=205,jd=206,Kd=207,Qd=208,ef=209,tf=210,nf=211,sf=212,rf=213,of=214,Ia=0,La=1,Na=2,js=3,Da=4,Fa=5,Ua=6,Oa=7,fh=0,af=1,lf=2,Qn=0,ph=1,mh=2,gh=3,vh=4,yh=5,xh=6,_h=7;var bh=300,Ts=301,mr=302,dl=303,fl=304,Ba=1e3,vi=1001,ka=1002,Ot=1003,cf=1004;var xo=1005;var Xt=1006,pl=1007;var ei=1008;var Yn=1009,Mh=1010,Sh=1011,gr=1012,ml=1013,ui=1014,di=1015,fi=1016,gl=1017,vl=1018,As=1020,wh=35902,Th=35899,Ah=1021,Eh=1022,Kt=1023,Bi=1026,Xi=1027,_o=1028,yl=1029,ss=1030,xl=1031;var _l=1033,bo=33776,Mo=33777,So=33778,wo=33779,bl=35840,Ml=35841,Sl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Cl=37488,Rl=37489,To=37490,Pl=37491,Il=37808,Ll=37809,Nl=37810,Dl=37811,Fl=37812,Ul=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Gl=37818,Vl=37819,Hl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,$l=36283,Zl=36284,Ao=36285,Jl=36286;var Yr=2300,za=2301,Ca=2302,Zc=2303,Jc=2400,jc=2401,Kc=2402;var hf=3200;var Ch=0,uf=1,Qt="",Yt="srgb",vs="srgb-linear",$r="linear",Dt="srgb";var Ra=7680;var df=519,ff=512,pf=513,mf=514,Rh=515,gf=516,vf=517,Ph=518,Ih=519,yf=35044,Eo=35048;var Lh="300 es",Jn=2e3,Zr=2001;function pg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Ks("canvas");return i.style.display="block",i}var nd={},Qs=null;function Nh(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=_f(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=_f(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Hr(...i){let e=i.join(" ");e in nd||(nd[e]=!0,at(...i))}function bf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mf={[Ia]:Ia,[Na]:Ua,[Da]:Da,[js]:Fa,[La]:La,[Ua]:Na,[Oa]:Oa,[Fa]:js},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],id=1234567,Zs=Math.PI/180,er=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function gg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function vg(i,e,t){return i!==e?(t-i)/(e-i):0}function Wr(i,e,t){return(1-t)*i+t*e}function yg(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))}function xg(i,e=1){return e-Math.abs(Dh(i,e*2)-e)}function _g(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Mg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Sg(i,e){return i+Math.random()*(e-i)}function wg(i){return i*(.5-Math.random())}function Tg(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(i){return i*Zs}function Eg(i){return i*er}function Cg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Rg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:at("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wf(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Co={DEG2RAD:Zs,RAD2DEG:er,generateUUID:Es,clamp:xt,euclideanModulo:Dh,mapLinear:gg,inverseLerp:vg,lerp:Wr,damp:yg,pingpong:xg,smoothstep:_g,smootherstep:bg,randInt:Mg,randFloat:Sg,randFloatSpread:wg,seededRandom:Tg,degToRad:Ag,radToDeg:Eg,isPowerOfTwo:Cg,ceilPowerOfTwo:Rg,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:Pg,normalize:wf,denormalize:Sf},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||c!==u||l!==f||h!==g){let p=c*u+l*f+h*g+d*v;p<0&&(u=-u,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);m=Math.sin(m*x)/b,a=Math.sin(a*x)/b,c=c*m+u*a,l=l*m+f*a,h=h*m+g*a,d=d*m+v*a}else{c=c*m+u*a,l=l*m+f*a,h=h*m+g*a,d=d*m+v*a;let x=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=x,l*=x,h*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+c*f-l*u,e[t+1]=c*g+h*u+l*d-a*f,e[t+2]=l*g+h*f+a*u-c*d,e[t+3]=h*g-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new B,sd=new wn,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],b=s[4],_=s[7],S=s[2],E=s[5],y=s[8];return r[0]=o*v+a*x+c*S,r[3]=o*p+a*b+c*E,r[6]=o*m+a*_+c*y,r[1]=l*v+h*x+d*S,r[4]=l*p+h*b+d*E,r[7]=l*m+h*_+d*y,r[2]=u*v+f*x+g*S,r[5]=u*p+f*b+g*E,r[8]=u*m+f*_+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(e,t)),this}rotate(e){return Hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-e)),this}translate(e,t){return Hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new ft,rd=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:$r,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var St=Ig();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=Ks("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Lg=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Ng=0,Cc=new B,Tn=class i extends xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=Xt,o=ei,a=Kt,c=Yn,l=i.DEFAULT_ANISOTROPY,h=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Es(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=bh;Tn.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(f+1)/2,S=(m+1)/2,E=(h+u)/4,y=(d+v)/4,T=(g+p)/4;return b>_&&b>S?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=y/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=T/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,d,u,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,u,f,g,v,p)}set(e,t,n,s,r,o,a,c,l,h,d,u,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,g=l*h,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,v=a*d;t[0]=c*h,t[4]=g*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dg,e,Fg)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Zi.crossVectors(n,Vn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Zi.crossVectors(n,Vn)),Zi.normalize(),Qo.crossVectors(Vn,Zi),s[0]=Zi.x,s[4]=Qo.x,s[8]=Vn.x,s[1]=Zi.y,s[5]=Qo.y,s[9]=Vn.y,s[2]=Zi.z,s[6]=Qo.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],b=n[7],_=n[11],S=n[15],E=s[0],y=s[4],T=s[8],U=s[12],R=s[1],N=s[5],V=s[9],q=s[13],F=s[2],z=s[6],G=s[10],W=s[14],j=s[3],O=s[7],Y=s[11],$=s[15];return r[0]=o*E+a*R+c*F+l*j,r[4]=o*y+a*N+c*z+l*O,r[8]=o*T+a*V+c*G+l*Y,r[12]=o*U+a*q+c*W+l*$,r[1]=h*E+d*R+u*F+f*j,r[5]=h*y+d*N+u*z+f*O,r[9]=h*T+d*V+u*G+f*Y,r[13]=h*U+d*q+u*W+f*$,r[2]=g*E+v*R+p*F+m*j,r[6]=g*y+v*N+p*z+m*O,r[10]=g*T+v*V+p*G+m*Y,r[14]=g*U+v*q+p*W+m*$,r[3]=x*E+b*R+_*F+S*j,r[7]=x*y+b*N+_*z+S*O,r[11]=x*T+b*V+_*G+S*Y,r[15]=x*U+b*q+_*W+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],x=c*f-l*u,b=a*f-l*d,_=a*u-c*d,S=o*f-l*h,E=o*u-c*h,y=o*d-a*h;return t*(v*x-p*b+m*_)-n*(g*x-p*S+m*E)+s*(g*b-v*S+m*y)-r*(g*_-v*E+p*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],x=t*a-n*o,b=t*c-s*o,_=t*l-r*o,S=n*c-s*a,E=n*l-r*a,y=s*l-r*c,T=h*v-d*g,U=h*p-u*g,R=h*m-f*g,N=d*p-u*v,V=d*m-f*v,q=u*m-f*p,F=x*q-b*V+_*N+S*R-E*U+y*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/F;return e[0]=(a*q-c*V+l*N)*z,e[1]=(s*V-n*q-r*N)*z,e[2]=(v*y-p*E+m*S)*z,e[3]=(u*E-d*y-f*S)*z,e[4]=(c*R-o*q-l*U)*z,e[5]=(t*q-s*R+r*U)*z,e[6]=(p*_-g*y-m*b)*z,e[7]=(h*y-u*_+f*b)*z,e[8]=(o*V-a*R+l*T)*z,e[9]=(n*R-t*V-r*T)*z,e[10]=(g*E-v*_+m*x)*z,e[11]=(d*_-h*E-f*x)*z,e[12]=(a*U-o*N-c*T)*z,e[13]=(t*N-n*U+s*T)*z,e[14]=(v*b-g*S-p*x)*z,e[15]=(h*S-d*b+u*x)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,v=o*h,p=o*d,m=a*d,x=c*l,b=c*h,_=c*d,S=n.x,E=n.y,y=n.z;return s[0]=(1-(v+m))*S,s[1]=(f+_)*S,s[2]=(g-b)*S,s[3]=0,s[4]=(f-_)*E,s[5]=(1-(u+m))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(g+b)*y,s[9]=(p-x)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),c=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let l=1/o,h=1/a,d=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=d,ri.elements[9]*=d,ri.elements[10]*=d,t.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Zr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Jn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Zr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Us=new B,ri=new Rt,Dg=new B(0,0,0),Fg=new B(1,1,1),Zi=new B,Qo=new B,Vn=new B,ad=new Rt,ld=new wn,es=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ug=0,cd=new B,Os=new wn,Li=new Rt,ea=new B,Or=new B,Og=new B,Bg=new wn,hd=new B(1,0,0),ud=new B(0,1,0),dd=new B(0,0,1),fd={type:"added"},kg={type:"removed"},Bs={type:"childadded",child:null},Rc={type:"childremoved",child:null},gn=class i extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new es,n=new wn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new ft}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Or,ea,this.up):Li.lookAt(ea,Or,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Li),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kg),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fd),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gn.DEFAULT_UP=new B(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ta={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Dh(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pc(o,r,e+1/3),this.g=Pc(o,r,e),this.b=Pc(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return St.workingToColorSpace(Sn.copy(this),e),Math.round(xt(Sn.r*255,0,255))*65536+Math.round(xt(Sn.g*255,0,255))*256+Math.round(xt(Sn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Yt){St.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ta);let n=Wr(Ji.h,ta.h,t),s=Wr(Ji.s,ta.s,t),r=Wr(Ji.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new mt;mt.NAMES=Tf;var _i=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new B,Ni=new B,Ic=new B,Di=new B,ks=new B,zs=new B,pd=new B,Lc=new B,Nc=new B,Dc=new B,Fc=new qt,Uc=new qt,Oc=new qt,li=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Ni.subVectors(n,t),Ic.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ni),c=oi.dot(Ic),l=Ni.dot(Ni),h=Ni.dot(Ic),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fc.setScalar(0),Uc.setScalar(0),Oc.setScalar(0),Fc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Oc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Ni.subVectors(e,t),oi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),zs.subVectors(r,n),Lc.subVectors(e,n);let c=ks.dot(Lc),l=zs.dot(Lc);if(c<=0&&l<=0)return t.copy(n);Nc.subVectors(e,s);let h=ks.dot(Nc),d=zs.dot(Nc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(ks,o);Dc.subVectors(e,r);let f=ks.dot(Dc),g=zs.dot(Dc);if(g>=0&&f<=g)return t.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(zs,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return pd.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(pd,a);let m=1/(p+v+u);return o=v*m,a=u*m,t.copy(n).addScaledVector(ks,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),ia.subVectors(this.max,Br),Gs.subVectors(e.a,Br),Vs.subVectors(e.b,Br),Hs.subVectors(e.c,Br),ji.subVectors(Vs,Gs),Ki.subVectors(Hs,Vs),fs.subVectors(Gs,Hs);let t=[0,-ji.z,ji.y,0,-Ki.z,Ki.y,0,-fs.z,fs.y,ji.z,0,-ji.x,Ki.z,0,-Ki.x,fs.z,0,-fs.x,-ji.y,ji.x,0,-Ki.y,Ki.x,0,-fs.y,fs.x,0];return!Bc(t,Gs,Vs,Hs,ia)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Gs,Vs,Hs,ia))?!1:(sa.crossVectors(ji,Ki),t=[sa.x,sa.y,sa.z],Bc(t,Gs,Vs,Hs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new B,new B,new B,new B,new B,new B,new B,new B],ai=new B,na=new Bn,Gs=new B,Vs=new B,Hs=new B,ji=new B,Ki=new B,fs=new B,Br=new B,ia=new B,sa=new B,ps=new B;function Bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Jt=new B,ra=new Ee,Gg=0,jt=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wf(e,this.array)}};var jr=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Kr=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vg=new Bn,kr=new B,kc=new B,ci=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(kc)),this.expandByPoint(kr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hg=0,Zn=new Rt,zc=new gn,Ws=new B,Hn=new Bn,zr=new Bn,dn=new B,vt=class i extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pg(e)?Kr:jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Hn.min,zr.min),Hn.expandByPoint(dn),dn.addVectors(Hn.max,zr.max),Hn.expandByPoint(dn)):(Hn.expandByPoint(zr.min),Hn.expandByPoint(zr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(Ws.fromBufferAttribute(e,l),dn.add(Ws)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new jt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new B,c[U]=new B;let h=new B,d=new B,u=new B,f=new Ee,g=new Ee,v=new Ee,p=new B,m=new B;function x(U,R,N){l[U]=l[R]=l[N]=1,h.fromBufferAttribute(n,U),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),v.fromBufferAttribute(r,N),d.sub(h),u.sub(h),g.sub(f),v.sub(f);let V=1/(g.x*v.y-v.x*g.y);isFinite(V)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(V),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(V),a[U].add(p),a[R].add(p),a[N].add(p),c[U].add(m),c[R].add(m),c[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,R=b.length;U<R;++U){let N=b[U],V=N.start,q=N.count;for(let F=V,z=V+q;F<z;F+=3)x(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let _=new B,S=new B,E=new B,y=new B;function T(U){E.fromBufferAttribute(s,U),y.copy(E);let R=a[U];_.copy(R),_.sub(E.multiplyScalar(E.dot(R))).normalize(),S.crossVectors(y,R);let V=S.dot(c[U])<0?-1:1;o.setXYZW(U,_.x,_.y,_.z,V)}for(let U=0,R=n.count;U<R;++U)l[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,d=new B;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let m=0;m<h;m++)u[g++]=l[f++]}return new jt(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gc=new B,Wg=new B,Xg=new ft,On=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gc.subVectors(n,t).cross(Wg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xg.getNormalMatrix(e),s=this.coplanarPoint(Gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qg=0,ki=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=pr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=dh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new B,Vc=new B,oa=new B,aa=new B,zi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vc.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),aa.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=aa.dot(this.direction),c=-aa.dot(oa),l=aa.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vc).addScaledVector(oa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,x=n.y-o.y,b=n.z-o.z,_=Math.abs(c),S=Math.abs(l),E=Math.abs(h),y,T,U,R,N,V,q,F,z,G,W,j;if(_>=S&&_>=E?(U=c,V=d,z=g,j=m,c>=0?(y=l,T=h,R=u,N=f,q=v,F=p,G=x,W=b):(y=h,T=l,R=f,N=u,q=p,F=v,G=b,W=x)):S>=E?(U=l,V=u,z=v,j=x,l>=0?(y=h,T=c,R=f,N=d,q=p,F=g,G=b,W=m):(y=c,T=h,R=d,N=f,q=g,F=p,G=m,W=b)):(U=h,V=f,z=p,j=b,h>=0?(y=c,T=l,R=d,N=u,q=g,F=v,G=m,W=x):(y=l,T=c,R=u,N=d,q=v,F=g,G=x,W=m)),U===0)return null;let O=y/U,Y=T/U,$=1/U,ve=R-O*V,ce=N-Y*V,K=q-O*z,ye=F-Y*z,Se=G-O*j,Re=W-Y*j,xe=Se*ye-Re*K,Ce=ve*Re-ce*Se,it=K*ce-ye*ve;if(s){if(xe<0||Ce<0||it<0)return null}else if((xe<0||Ce<0||it<0)&&(xe>0||Ce>0||it>0))return null;let Ne=xe+Ce+it;if(Ne===0)return null;let tt=$*(xe*V+Ce*z+it*j);return(Ne>0?tt<0:tt>0)?null:this.at(tt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},md=new Rt,ms=new zi,la=new ci,gd=new B,ca=new B,ha=new B,ua=new B,Hc=new B,da=new B,vd=new B,fa=new B,nt=class extends gn{constructor(e=new vt,t=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){da.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Hc.fromBufferAttribute(d,e),o?da.addScaledVector(Hc,h):da.addScaledVector(Hc.sub(t),h))}t.add(da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(la.containsPoint(ms.origin)===!1&&(ms.intersectSphere(la,gd)===null||ms.origin.distanceToSquared(gd)>(e.far-e.near)**2))&&(md.copy(r).invert(),ms.copy(e.ray).applyMatrix4(md),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,S=b;_<S;_+=3){let E=a.getX(_),y=a.getX(_+1),T=a.getX(_+2);s=pa(this,m,e,n,l,h,d,E,y,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=a.getX(p),b=a.getX(p+1),_=a.getX(p+2);s=pa(this,o,e,n,l,h,d,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=x,S=b;_<S;_+=3){let E=_,y=_+1,T=_+2;s=pa(this,m,e,n,l,h,d,E,y,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let x=p,b=p+1,_=p+2;s=pa(this,o,e,n,l,h,d,x,b,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Si,a),c===null)return null;fa.copy(a),fa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fa);return l<t.near||l>t.far?null:{distance:l,point:fa.clone(),object:i}}function pa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ca),i.getVertexPosition(c,ha),i.getVertexPosition(l,ua);let h=Yg(i,e,t,n,ca,ha,ua,vd);if(h){let d=new B;li.getBarycoord(vd,ca,ha,ua,d),s&&(h.uv=li.getInterpolatedAttribute(s,a,c,l,d,new Ee)),r&&(h.uv1=li.getInterpolatedAttribute(r,a,c,l,d,new Ee)),o&&(h.normal=li.getInterpolatedAttribute(o,a,c,l,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new B,materialIndex:0};li.getNormal(ca,ha,ua,u.normal),h.face=u,h.barycoord=d}return h}var bi=class extends Tn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ot,h=Ot,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mi=class extends jt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var gs=new ci,$g=new Ee(.5,.5),ma=new B,ys=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],b=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-o,f-h,m-g,S-x).normalize(),s[1].setComponents(l+o,f+h,m+g,S+x).normalize(),s[2].setComponents(l+a,f+d,m+v,S+b).normalize(),s[3].setComponents(l-a,f-d,m-v,S-b).normalize(),n)s[4].setComponents(c,u,p,_).normalize(),s[5].setComponents(l-c,f-u,m-p,S-_).normalize();else if(s[4].setComponents(l-c,f-u,m-p,S-_).normalize(),t===Jn)s[5].setComponents(l+c,f+u,m+p,S+_).normalize();else if(t===Zr)s[5].setComponents(c,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=$g.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yd=new Rt,Wa=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(yd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new B,qa=new B,xd=new Rt,Gr=new zi,ga=new ci,Wc=new B,_d=new B,Ya=class extends gn{constructor(e=new vt,t=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new $e(n,1))}else at("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;xd.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let m=h.getX(v),x=h.getX(v+1),b=va(this,e,Gr,c,m,x,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(f),m=va(this,e,Gr,c,v,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,p=g-1;v<p;v+=l){let m=va(this,e,Gr,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=va(this,e,Gr,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function va(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,qa,Wc,_d)>n)return;Wc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wc);if(!(l<e.near||l>e.far))return{distance:l,point:_d.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var bd=new B,Md=new B,hi=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)bd.fromBufferAttribute(t,s),Md.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bd.distanceTo(Md);e.setAttribute("lineDistance",new $e(n,1))}else at("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rr=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Sd=new Rt,Qc=new zi,ya=new ci,xa=new B,jn=class extends gn{constructor(e=new vt,t=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Sd.copy(s).invert(),Qc.copy(e.ray).applyMatrix4(Sd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){let p=l.getX(g);xa.fromBufferAttribute(d,p),wd(xa,p,c,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)xa.fromBufferAttribute(d,g),wd(xa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wd(i,e,t,n,s,r,o){let a=Qc.distanceSqToPoint(i);if(a<t){let c=new B;Qc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qr=class extends Tn{constructor(e=[],t=Ts,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},on=class extends Tn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends Tn{constructor(e,t,n=ui,s,r,o,a=Ot,c=Ot,l,h=Bi,d=1){if(h!==Bi&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eo=class extends Gi{constructor(e,t=ui,n=Ts,s,r,o=Ot,a=Ot,c,l=Bi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kn=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(d,2));function g(v,p,m,x,b,_,S,E,y,T,U){let R=_/y,N=S/T,V=_/2,q=S/2,F=E/2,z=y+1,G=T+1,W=0,j=0,O=new B;for(let Y=0;Y<G;Y++){let $=Y*N-q;for(let ve=0;ve<z;ve++){let ce=ve*R-V;O[v]=ce*x,O[p]=$*b,O[m]=F,l.push(O.x,O.y,O.z),O[v]=0,O[p]=0,O[m]=E>0?1:-1,h.push(O.x,O.y,O.z),d.push(ve/y),d.push(1-Y/T),W+=1}}for(let Y=0;Y<T;Y++)for(let $=0;$<y;$++){let ve=u+$+z*Y,ce=u+$+z*(Y+1),K=u+($+1)+z*(Y+1),ye=u+($+1)+z*Y;c.push(ve,ce,ye),c.push(ce,K,ye),j+=6}a.addGroup(f,j,U),f+=j,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var no=class i extends vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xs=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,v=[],p=n/2,m=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function x(){let _=new B,S=new B,E=0,y=(t-e)/n;for(let T=0;T<=r;T++){let U=[],R=T/r,N=R*(t-e)+e;for(let V=0;V<=s;V++){let q=V/s,F=q*c+a,z=Math.sin(F),G=Math.cos(F);S.x=N*z,S.y=-R*n+p,S.z=N*G,d.push(S.x,S.y,S.z),_.set(z,y,G).normalize(),u.push(_.x,_.y,_.z),f.push(q,1-R),U.push(g++)}v.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let R=v[U][T],N=v[U+1][T],V=v[U+1][T+1],q=v[U][T+1];(e>0||U!==0)&&(h.push(R,N,q),E+=3),(t>0||U!==r-1)&&(h.push(N,V,q),E+=3)}l.addGroup(m,E,0),m+=E}function b(_){let S=g,E=new Ee,y=new B,T=0,U=_===!0?e:t,R=_===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let N=g;for(let V=0;V<=s;V++){let F=V/s*c+a,z=Math.cos(F),G=Math.sin(F);y.x=U*G,y.y=p*R,y.z=U*z,d.push(y.x,y.y,y.z),u.push(0,R,0),E.x=z*.5+.5,E.y=G*.5*R+.5,f.push(E.x,E.y),g++}for(let V=0;V<s;V++){let q=S+V,F=N+V;_===!0?h.push(F,F+1,q):h.push(F+1,F,q),T+=3}l.addGroup(m,T,_===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _a=new B,ba=new B,Xc=new B,Ma=new li,io=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Zs*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:v,b:p,c:m}=Ma;if(v.fromBufferAttribute(a,l[0]),p.fromBufferAttribute(a,l[1]),m.fromBufferAttribute(a,l[2]),Ma.getNormal(Xc),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){let b=(x+1)%3,_=d[x],S=d[b],E=Ma[h[x]],y=Ma[h[b]],T=`${_}_${S}`,U=`${S}_${_}`,R=u.get(U);R?(Xc.dot(R.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(y.x,y.y,y.z)),u.set(U,null)):u.has(T)||u.set(T,{index0:l[x],index1:l[b],normal:Xc.clone()})}}for(let g of u.values())if(g){let{index0:v,index1:p}=g;_a.fromBufferAttribute(a,v),ba.fromBufferAttribute(a,p),f.push(_a.x,_a.y,_a.z),f.push(ba.x,ba.y,ba.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new Rt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends or{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Td=new B,Ad=new B,qc=new Oh,Yc=new Oh,$c=new Oh,ar=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ad.subVectors(s[0],s[1]).add(s[0]),l=Ad);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Td),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),qc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,p),Yc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,p),$c.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Yc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),$c.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(qc.calc(c),Yc.calc(c),$c.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ed(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Zg(i,e){let t=1-i;return t*t*e}function Jg(i,e){return 2*(1-i)*i*e}function jg(i,e){return i*i*e}function Xr(i,e,t,n){return Zg(i,e)+Jg(i,t)+jg(i,n)}function Kg(i,e){let t=1-i;return t*t*t*e}function Qg(i,e){let t=1-i;return 3*t*t*i*e}function e0(i,e){return 3*(1-i)*i*i*e}function t0(i,e){return i*i*i*e}function qr(i,e,t,n,s){return Kg(i,e)+Qg(i,t)+e0(i,n)+t0(i,s)}var so=class extends Xn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(e,s.x,r.x,o.x,a.x),qr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Xn{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qr(e,s.x,r.x,o.x,a.x),qr(e,s.y,r.y,o.y,a.y),qr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ro=class extends Xn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Xn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Xn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(e,s.x,r.x,o.x),Xr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Xn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(e,s.x,r.x,o.x),Xr(e,s.y,r.y,o.y),Xr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ed(a,c.x,l.x,h.x,d.x),Ed(a,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},eh=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:ar,CubicBezierCurve:so,CubicBezierCurve3:Za,EllipseCurve:or,LineCurve:ro,LineCurve3:Ja,QuadraticBezierCurve:oo,QuadraticBezierCurve3:ja,SplineCurve:ao}),Ka=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new eh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lo=class extends Ka{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ro(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new oo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new so(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new or(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends lo{constructor(e){super(e),this.uuid=Es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}};function n0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Af(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=a0(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,d=c;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return co(r,o,t,a,c,l,0),o}function Af(i,e,t,n,s){let r;if(s===y0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Cd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Cd(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(uo(r),r=r.next),r}function _s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||Wt(t.prev,t,t.next)===0)){if(uo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function co(i,e,t,n,s,r,o){if(!i)return;!o&&r&&d0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?s0(i,n,s,r):i0(i)){e.push(c.i,i.i,l.i),uo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=r0(_s(i),e),co(i,e,t,n,s,r,2)):o===2&&o0(i,e,t,n,s,r):co(_s(i),e,t,n,s,r,1);break}}}function i0(i){let e=i.prev,t=i,n=i.next;if(Wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Vr(s,a,r,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function s0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Wt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),g=Math.min(h,d,u),v=Math.max(a,c,l),p=Math.max(h,d,u),m=th(f,g,e,t,n),x=th(v,p,e,t,n),b=i.prevZ,_=i.nextZ;for(;b&&b.z>=m&&_&&_.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Vr(a,h,c,d,l,u,b.x,b.y)&&Wt(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Vr(a,h,c,d,l,u,_.x,_.y)&&Wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==o&&Vr(a,h,c,d,l,u,b.x,b.y)&&Wt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Vr(a,h,c,d,l,u,_.x,_.y)&&Wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function r0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&Cf(n,t,t.next,s)&&ho(n,s)&&ho(s,n)&&(e.push(n.i,t.i,s.i),uo(t),uo(t.next),t=i=s),t=t.next}while(t!==i);return _s(t)}function o0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&m0(o,a)){let c=Rf(o,a);o=_s(o,o.next),c=_s(c,c.next),co(o,e,t,n,s,r,0),co(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function a0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Af(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(p0(l))}s.sort(l0);for(let r=0;r<s.length;r++)t=c0(s[r],t);return t}function l0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function c0(i,e){let t=h0(i,e);if(!t)return e;let n=Rf(t,i);return _s(n,n.next),_s(t,t.next)}function h0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ef(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ho(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&u0(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function u0(i,e){return Wt(i.prev,i,e.prev)<0&&Wt(e.next,i,i.next)<0}function d0(i,e,t,n){let s=i;do s.z===0&&(s.z=th(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,f0(s)}function f0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function th(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function p0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ef(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ef(i,e,t,n,s,r,o,a)}function m0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!g0(i,e)&&(ho(i,e)&&ho(e,i)&&v0(i,e)&&(Wt(i.prev,i,e.prev)||Wt(i,e.prev,e))||lr(i,e)&&Wt(i.prev,i,i.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let s=wa(Wt(i,e,t)),r=wa(Wt(i,e,n)),o=wa(Wt(t,n,i)),a=wa(Wt(t,n,e));return!!(s!==r&&o!==a||s===0&&Sa(i,t,e)||r===0&&Sa(i,n,e)||o===0&&Sa(t,i,n)||a===0&&Sa(t,e,n))}function Sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wa(i){return i>0?1:i<0?-1:0}function g0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ho(i,e){return Wt(i.prev,i,i.next)<0?Wt(i,e,i.next)>=0&&Wt(i,i.prev,e)>=0:Wt(i,e,i.prev)<0||Wt(i,i.next,e)<0}function v0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rf(i,e){let t=nh(i.i,i.x,i.y),n=nh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Cd(i,e,t,n){let s=nh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ih=class{static triangulate(e,t,n=2){return n0(e,t,n)}},yi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Rd(e),Pd(n,e);let o=e.length;t.forEach(Rd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Pd(n,t[c]);let a=ih.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Rd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fo=class i extends vt{constructor(e=new Vi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:x0,b,_=!1,S,E,y,T;if(m){b=m.getSpacedPoints(h),_=!0,u=!1;let ue=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ue),E=new B,y=new B,T=new B}u||(p=0,f=0,g=0,v=0);let U=a.extractPoints(l),R=U.shape,N=U.holes;if(!yi.isClockWise(R)){R=R.reverse();for(let ue=0,be=N.length;ue<be;ue++){let _e=N[ue];yi.isClockWise(_e)&&(N[ue]=_e.reverse())}}function q(ue){let _e=10000000000000001e-36,we=ue[0];for(let Te=1;Te<=ue.length;Te++){let Je=Te%ue.length,Fe=ue[Je],st=Fe.x-we.x,ze=Fe.y-we.y,rt=st*st+ze*ze,C=Math.max(Math.abs(Fe.x),Math.abs(Fe.y),Math.abs(we.x),Math.abs(we.y)),de=_e*C*C;if(rt<=de){ue.splice(Je,1),Te--;continue}we=Fe}}q(R),N.forEach(q);let F=N.length,z=R;for(let ue=0;ue<F;ue++){let be=N[ue];R=R.concat(be)}function G(ue,be,_e){return be||ht("ExtrudeGeometry: vec does not exist"),ue.clone().addScaledVector(be,_e)}let W=R.length;function j(ue,be,_e){let we,Te,Je,Fe=ue.x-be.x,st=ue.y-be.y,ze=_e.x-ue.x,rt=_e.y-ue.y,C=Fe*Fe+st*st,de=Fe*rt-st*ze;if(Math.abs(de)>Number.EPSILON){let Le=Math.sqrt(C),He=Math.sqrt(ze*ze+rt*rt),re=be.x-st/Le,Ye=be.y+Fe/Le,Ae=_e.x-rt/He,We=_e.y+ze/He,P=((Ae-re)*rt-(We-Ye)*ze)/(Fe*rt-st*ze);we=re+Fe*P-ue.x,Te=Ye+st*P-ue.y;let M=we*we+Te*Te;if(M<=2)return new Ee(we,Te);Je=Math.sqrt(M/2)}else{let Le=!1;Fe>Number.EPSILON?ze>Number.EPSILON&&(Le=!0):Fe<-Number.EPSILON?ze<-Number.EPSILON&&(Le=!0):Math.sign(st)===Math.sign(rt)&&(Le=!0),Le?(we=-st,Te=Fe,Je=Math.sqrt(C)):(we=Fe,Te=st,Je=Math.sqrt(C/2))}return new Ee(we/Je,Te/Je)}let O=[];for(let ue=0,be=z.length,_e=be-1,we=ue+1;ue<be;ue++,_e++,we++)_e===be&&(_e=0),we===be&&(we=0),O[ue]=j(z[ue],z[_e],z[we]);let Y=[],$,ve=O.concat();for(let ue=0,be=F;ue<be;ue++){let _e=N[ue];$=[];for(let we=0,Te=_e.length,Je=Te-1,Fe=we+1;we<Te;we++,Je++,Fe++)Je===Te&&(Je=0),Fe===Te&&(Fe=0),$[we]=j(_e[we],_e[Je],_e[Fe]);Y.push($),ve=ve.concat($)}let ce;if(p===0)ce=yi.triangulateShape(z,N);else{let ue=[],be=[];for(let _e=0;_e<p;_e++){let we=_e/p,Te=f*Math.cos(we*Math.PI/2),Je=g*Math.sin(we*Math.PI/2)+v;for(let Fe=0,st=z.length;Fe<st;Fe++){let ze=G(z[Fe],O[Fe],Je);Ce(ze.x,ze.y,-Te),we===0&&ue.push(ze)}for(let Fe=0,st=F;Fe<st;Fe++){let ze=N[Fe];$=Y[Fe];let rt=[];for(let C=0,de=ze.length;C<de;C++){let Le=G(ze[C],$[C],Je);Ce(Le.x,Le.y,-Te),we===0&&rt.push(Le)}we===0&&be.push(rt)}}ce=yi.triangulateShape(ue,be)}let K=ce.length,ye=g+v;for(let ue=0;ue<W;ue++){let be=u?G(R[ue],ve[ue],ye):R[ue];_?(y.copy(S.normals[0]).multiplyScalar(be.x),E.copy(S.binormals[0]).multiplyScalar(be.y),T.copy(b[0]).add(y).add(E),Ce(T.x,T.y,T.z)):Ce(be.x,be.y,0)}for(let ue=1;ue<=h;ue++)for(let be=0;be<W;be++){let _e=u?G(R[be],ve[be],ye):R[be];_?(y.copy(S.normals[ue]).multiplyScalar(_e.x),E.copy(S.binormals[ue]).multiplyScalar(_e.y),T.copy(b[ue]).add(y).add(E),Ce(T.x,T.y,T.z)):Ce(_e.x,_e.y,d/h*ue)}for(let ue=p-1;ue>=0;ue--){let be=ue/p,_e=f*Math.cos(be*Math.PI/2),we=g*Math.sin(be*Math.PI/2)+v;for(let Te=0,Je=z.length;Te<Je;Te++){let Fe=G(z[Te],O[Te],we);Ce(Fe.x,Fe.y,d+_e)}for(let Te=0,Je=N.length;Te<Je;Te++){let Fe=N[Te];$=Y[Te];for(let st=0,ze=Fe.length;st<ze;st++){let rt=G(Fe[st],$[st],we);_?Ce(rt.x,rt.y+b[h-1].y,b[h-1].x+_e):Ce(rt.x,rt.y,d+_e)}}}Se(),Re();function Se(){let ue=s.length/3;if(u){let be=0,_e=W*be;for(let we=0;we<K;we++){let Te=ce[we];it(Te[2]+_e,Te[1]+_e,Te[0]+_e)}be=h+p*2,_e=W*be;for(let we=0;we<K;we++){let Te=ce[we];it(Te[0]+_e,Te[1]+_e,Te[2]+_e)}}else{for(let be=0;be<K;be++){let _e=ce[be];it(_e[2],_e[1],_e[0])}for(let be=0;be<K;be++){let _e=ce[be];it(_e[0]+W*h,_e[1]+W*h,_e[2]+W*h)}}n.addGroup(ue,s.length/3-ue,0)}function Re(){let ue=s.length/3,be=0;xe(z,be),be+=z.length;for(let _e=0,we=N.length;_e<we;_e++){let Te=N[_e];xe(Te,be),be+=Te.length}n.addGroup(ue,s.length/3-ue,1)}function xe(ue,be){let _e=ue.length;for(;--_e>=0;){let we=_e,Te=_e-1;Te<0&&(Te=ue.length-1);for(let Je=0,Fe=h+p*2;Je<Fe;Je++){let st=W*Je,ze=W*(Je+1),rt=be+we+st,C=be+Te+st,de=be+Te+ze,Le=be+we+ze;Ne(rt,C,de,Le)}}}function Ce(ue,be,_e){c.push(ue),c.push(be),c.push(_e)}function it(ue,be,_e){tt(ue),tt(be),tt(_e);let we=s.length/3,Te=x.generateTopUV(n,s,we-3,we-2,we-1);qe(Te[0]),qe(Te[1]),qe(Te[2])}function Ne(ue,be,_e,we){tt(ue),tt(be),tt(we),tt(be),tt(_e),tt(we);let Te=s.length/3,Je=x.generateSideWallUV(n,s,Te-6,Te-3,Te-2,Te-1);qe(Je[0]),qe(Je[1]),qe(Je[3]),qe(Je[1]),qe(Je[2]),qe(Je[3])}function tt(ue){s.push(c[ue*3+0]),s.push(c[ue*3+1]),s.push(c[ue*3+2])}function qe(ue){r.push(ue.x),r.push(ue.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eh[s.type]().fromJSON(s)),new i(n,e.options)}},x0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-d),new Ee(u,1-g),new Ee(v,1-m)]:[new Ee(a,1-c),new Ee(h,1-d),new Ee(f,1-g),new Ee(p,1-m)]}};function _0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Gt=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,u=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let b=0;b<l;b++){let _=b*d-r;g.push(_,-x,0),v.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let b=x+l*m,_=x+l*(m+1),S=x+1+l*(m+1),E=x+1+l*m;f.push(b,_,E),f.push(_,S,E)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},po=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new B,g=new Ee;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let m=0;m<n;m++){let x=m+p,b=x,_=x+n+1,S=x+n+2,E=x+1;a.push(b,_,E),a.push(_,S,E)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},mo=class i extends vt{constructor(e=new Vi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function l(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;yi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];yi.isClockWise(x)===!0&&(g[p]=x.reverse())}let v=yi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];f=f.concat(x)}for(let p=0,m=f.length;p<m;p++){let x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){let x=v[p],b=x[0]+d,_=x[1]+d,S=x[2]+d;n.push(b,_,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return b0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function b0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var bs=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new B,u=new B,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let x=[],b=m/n,_=o+b*a,S=e*Math.cos(_),E=Math.sqrt(e*e-S*S),y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let U=T/t,R=s+U*r;d.x=-E*Math.cos(R),d.y=S,d.z=E*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(U+y,1-b),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let b=h[m][x+1],_=h[m][x],S=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&f.push(b,_,E),(m!==n-1||c<Math.PI)&&f.push(_,S,E)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Id(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function M0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Pf={clone:Cs,merge:An},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cr=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:r=e,a=2*t-n;break;case Kc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jc:o=e,c=2*n-t;break;case Kc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,b=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+x*o[l+S]+b*o[c+S]+_*o[d+S];return r}},nl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},il=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=f*u+g*2,x=d[m],b=d[m+1],_=e*u+g*2,S=h[_],E=h[_+1],y=A0(n,t,x,S,s);r[g]=If(y,v,b,E,p)}return r}};function If(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function T0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function A0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=If(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=T0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break;case Zc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(Ld(this.settings.inTangents,e),Ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ht("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ht("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&mg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ht("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=za;var ns=class extends qn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Yr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};rl.prototype.ValueTypeName="color";var ol=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ol.prototype.ValueTypeName="number";var al=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)wn.slerpFlat(r,0,o,l-a,o,l,c);return r}},go=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Yr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Dd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lf=new cl,hr=class{constructor(e){this.manager=e!==void 0?e:Lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=new WeakMap,hl=class extends hr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=qs.get(o);d===void 0&&(d=[],qs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Ks("img");function c(){h(),t&&t(this);let d=qs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Pa.remove(`image:${e}`);let u=qs.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var vo=class extends hr{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,o=new hl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Aa=new B,Ea=new wn,gi=new B,Ms=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Aa,Ea,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new B,Fd=new Ee,Ud=new Ee,Nn=class extends Ms{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Ud),t.subVectors(Ud,Fd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ur=class extends Ms{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hi=class extends vt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ys=-90,$s=1,dr=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Ys,$s,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Ys,$s,e,t);r.layers=this.layers,this.add(r);let o=new Nn(Ys,$s,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Ys,$s,e,t);a.layers=this.layers,this.add(a);let c=new Nn(Ys,$s,e,t);c.layers=this.layers,this.add(c);let l=new Nn(Ys,$s,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ul=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",E0=new RegExp("["+kh+"]","g"),zh="[^"+kh+"]",C0="[^"+kh.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",zh),P0=/(WCOD+)?/.source.replace("WCOD",C0),I0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zh),L0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zh),N0=new RegExp("^"+R0+P0+I0+L0+"$"),D0=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=N0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=sh;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D1=new Float32Array(1);var Od=new Rt,Ss=class{constructor(e,t,n=0,s=1/0){this.ray=new zi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ht("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort(Bd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rh(e[s],this,n,t);return n.sort(Bd),n}};function Bd(i,e){return i.distance-e.distance}function rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],e,t,!0)}}var oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Gh(i,e,t,n){let s=F0(n);switch(t){case Ah:return i*e;case _o:return i*e/s.components*s.byteLength;case yl:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case Eh:return i*e*3/s.components*s.byteLength;case Kt:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(e,8)/4;case bl:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Tl:case Al:case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case To:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $l:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ao:case Jl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F0(i){switch(i){case Yn:case Mh:return{byteLength:1,components:1};case gr:case Sh:case fi:return{byteLength:2,components:1};case gl:case vl:return{byteLength:2,components:4};case ui:case ml:case di:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ep(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function O0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var B0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,av=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,lv=`vec3 transformedNormal = objectNormal;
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
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Rv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Fv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Uv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,fy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,My=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Oy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,Wy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,qy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,ex=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ux=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:B0,alphahash_pars_fragment:k0,alphamap_fragment:z0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:H0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:q0,batching_vertex:Y0,begin_vertex:$0,beginnormal_vertex:Z0,bsdfs:J0,iridescence_fragment:j0,bumpmap_pars_fragment:K0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:tv,clipping_planes_vertex:nv,color_fragment:iv,color_pars_fragment:sv,color_pars_vertex:rv,color_vertex:ov,common:av,defaultnormal_vertex:lv,displacementmap_pars_vertex:cv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:dv,colorspace_fragment:fv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:vv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Rv,envmap_vertex:xv,fog_vertex:_v,fog_pars_vertex:bv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Ev,lights_pars_begin:Cv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Fv,lights_fragment_begin:Uv,lights_fragment_maps:Ov,lights_fragment_end:Bv,lightprobes_pars_fragment:kv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Hv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:qv,map_particle_pars_fragment:Yv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Zv,morphinstance_vertex:Jv,morphcolor_vertex:jv,morphnormal_vertex:Kv,morphtarget_pars_vertex:Qv,morphtarget_vertex:ey,normal_fragment_begin:ty,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:sy,normal_vertex:ry,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ay,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:hy,opaque_fragment:uy,packing:dy,premultiplied_alpha_fragment:fy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:vy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:_y,shadowmap_vertex:by,shadowmask_pars_fragment:My,skinbase_vertex:Sy,skinning_pars_vertex:wy,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ey,specularmap_pars_fragment:Cy,tonemapping_fragment:Ry,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Ly,uv_pars_fragment:Ny,uv_pars_vertex:Dy,uv_vertex:Fy,worldpos_vertex:Uy,background_vert:Oy,background_frag:By,backgroundCube_vert:ky,backgroundCube_frag:zy,cube_vert:Gy,cube_frag:Vy,depth_vert:Hy,depth_frag:Wy,distance_vert:Xy,distance_frag:qy,equirect_vert:Yy,equirect_frag:$y,linedashed_vert:Zy,linedashed_frag:Jy,meshbasic_vert:jy,meshbasic_frag:Ky,meshlambert_vert:Qy,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:dx,shadow_vert:fx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Ge={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ti={basic:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:An([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:An([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:An([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new mt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:An([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:An([Ge.points,Ge.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:An([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:An([Ge.common,Ge.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:An([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:An([Ge.sprite,Ge.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:An([Ge.common,Ge.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:An([Ge.lights,Ge.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ti.physical={uniforms:An([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var jl={r:0,b:0,g:0},vx=new Rt,tp=new ft;tp.set(-1,0,0,0,1,0,0,0,1);function yx(i,e,t,n,s,r){let o=new mt(0),a=s===!0?0:1,c,l,h=null,d=0,u=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let _=x.backgroundBlurriness>0;b=e.get(b,_)}return b}function g(x){let b=!1,_=f(x);_===null?p(o,a):_&&_.isColor&&(p(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,b){let _=f(b);_&&_.isCubeTexture?(l===void 0&&(l=new nt(new Kn(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:Cs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vx.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tp),l.material.toneMapped=St.getTransfer(_.colorSpace)!==Dt,(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new nt(new Gt(2,2),new ut({name:"BackgroundMaterial",uniforms:Cs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=St.getTransfer(_.colorSpace)!==Dt,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(jl,Bh(i)),t.buffers.color.setClear(jl.r,jl.g,jl.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,b=1){o.set(x),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:v,dispose:m}}function xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(N,V,q,F,z){let G=!1,W=d(N,F,q,V);r!==W&&(r=W,l(r.object)),G=f(N,F,q,z),G&&g(N,F,q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(N,V,q,F),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,V,q,F){let z=F.wireframe===!0,G=n[V.id];G===void 0&&(G={},n[V.id]=G);let W=N.isInstancedMesh===!0?N.id:0,j=G[W];j===void 0&&(j={},G[W]=j);let O=j[q.id];O===void 0&&(O={},j[q.id]=O);let Y=O[z];return Y===void 0&&(Y=u(c()),O[z]=Y),Y}function u(N){let V=[],q=[],F=[];for(let z=0;z<t;z++)V[z]=0,q[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:q,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,V,q,F){let z=r.attributes,G=V.attributes,W=0,j=q.getAttributes();for(let O in j)if(j[O].location>=0){let $=z[O],ve=G[O];if(ve===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),$===void 0||$.attribute!==ve||ve&&$.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function g(N,V,q,F){let z={},G=V.attributes,W=0,j=q.getAttributes();for(let O in j)if(j[O].location>=0){let $=G[O];$===void 0&&(O==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),O==="instanceColor"&&N.instanceColor&&($=N.instanceColor));let ve={};ve.attribute=$,$&&$.data&&(ve.data=$.data),z[O]=ve,W++}r.attributes=z,r.attributesNum=W,r.index=F}function v(){let N=r.newAttributes;for(let V=0,q=N.length;V<q;V++)N[V]=0}function p(N){m(N,0)}function m(N,V){let q=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;q[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),z[N]!==V&&(i.vertexAttribDivisor(N,V),z[N]=V)}function x(){let N=r.newAttributes,V=r.enabledAttributes;for(let q=0,F=V.length;q<F;q++)V[q]!==N[q]&&(i.disableVertexAttribArray(q),V[q]=0)}function b(N,V,q,F,z,G,W){W===!0?i.vertexAttribIPointer(N,V,q,z,G):i.vertexAttribPointer(N,V,q,F,z,G)}function _(N,V,q,F){v();let z=F.attributes,G=q.getAttributes(),W=V.defaultAttributeValues;for(let j in G){let O=G[j];if(O.location>=0){let Y=z[j];if(Y===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let $=Y.normalized,ve=Y.itemSize,ce=e.get(Y);if(ce===void 0)continue;let K=ce.buffer,ye=ce.type,Se=ce.bytesPerElement,Re=ye===i.INT||ye===i.UNSIGNED_INT||Y.gpuType===ml;if(Y.isInterleavedBufferAttribute){let xe=Y.data,Ce=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,it=Y.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ne=0;Ne<O.locationSize;Ne++)m(O.location+Ne,xe.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ne=0;Ne<O.locationSize;Ne++)p(O.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ne=0;Ne<O.locationSize;Ne++)b(O.location+Ne,ve/O.locationSize,ye,$,Ce*Se,(it+ve/O.locationSize*Ne)*Se,Re)}else{if(Y.isInstancedBufferAttribute){for(let xe=0;xe<O.locationSize;xe++)m(O.location+xe,Y.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let xe=0;xe<O.locationSize;xe++)p(O.location+xe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let xe=0;xe<O.locationSize;xe++)b(O.location+xe,ve/O.locationSize,ye,$,ve*Se,ve/O.locationSize*xe*Se,Re)}}else if(W!==void 0){let $=W[j];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(O.location,$);break;case 3:i.vertexAttrib3fv(O.location,$);break;case 4:i.vertexAttrib4fv(O.location,$);break;default:i.vertexAttrib1fv(O.location,$)}}}}x()}function S(){U();for(let N in n){let V=n[N];for(let q in V){let F=V[q];for(let z in F){let G=F[z];for(let W in G)h(G[W].object),delete G[W];delete F[z]}}delete n[N]}}function E(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let q in V){let F=V[q];for(let z in F){let G=F[z];for(let W in G)h(G[W].object),delete G[W];delete F[z]}}delete n[N.id]}function y(N){for(let V in n){let q=n[V];for(let F in q){let z=q[F];if(z[N.id]===void 0)continue;let G=z[N.id];for(let W in G)h(G[W].object),delete G[W];delete z[N.id]}}}function T(N){for(let V in n){let q=n[V],F=N.isInstancedMesh===!0?N.id:0,z=q[F];if(z!==void 0){for(let G in z){let W=z[G];for(let j in W)h(W[j].object),delete W[j];delete z[G]}delete q[F],Object.keys(q).length===0&&delete n[V]}}}function U(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function _x(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function bx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Kt&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let T=y===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Yn&&y!==di&&!T&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(at("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:S,samples:E}}function Mx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new On,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let x=r?0:n,b=x*4,_=m.clippingState||null;c.value=_,_=h(g,u,b,f);for(let S=0;S!==b;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=f+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,_=f;b!==v;++b,_+=4)o.copy(d[b]).applyMatrix4(x,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Io=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Wi});r.uniforms.tEquirect.value=t;let o=new nt(s,r),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=Xt),new dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Nf=256,Sx=3,wx=20,np=256,ip=16,Tx=3,Ax=new B,Ex=new mt,Ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new nt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ax}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Ex));let p=new dr(n,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nf,Fh(e))}_fromTexture(e,t){e.mapping===Ts||e.mapping===mr?this._setSize(e.image.length===0?Nf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Df(e,!1,!1),n=Math.log2(e)-Sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Df(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ts||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Rx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ip);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Tx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(np*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Px());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Df(i,e,t){return new Io(i,{minFilter:ei,generateMipmaps:e,type:fi,colorSpace:vs,depthBuffer:t})}function Lo(i,e,t){return new ut({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:$t,blending:Wi,depthTest:!1,depthWrite:!1})}function Cx(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rx(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ip}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Px(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ff(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uf(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===dl||f===fl)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new Io(g.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===dl||f===fl,v=f===Ts||f===mr;if(g||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ql(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Ql(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===dl?u.mapping=Ts:f===fl&&(u.mapping=mr),u}function c(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Hr("WebGLRenderer: "+n+" extension not supported."),s}}}function Nx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?Kr:jr,_=new b(Math.ceil(x/3)*6,1),S=_.array;if(v!==null){let y=v.array;m=v.version;for(let T=0,U=0;T<x;T+=3){let R=y[T+0],N=y[T+1],V=y[T+2];S[U++]=R,S[U++]=N,S[U++]=N,S[U++]=V,S[U++]=V,S[U++]=R}}else{m=p.version;for(let y=0,T=0;y<x;y+=3){let U=y+0,R=y+1,N=y+2;S[T++]=U,S[T++]=R,S[T++]=R,S[T++]=N,S[T++]=N,S[T++]=U}}_.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,_)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Dx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,e,t){let n=new WeakMap,s=new qt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let U=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let _=a.attributes.position.count*b,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*S*4*d),y=new Jr(E,_,S,d);y.type=di,y.needsUpdate=!0;let T=b*4;for(let R=0;R<d;R++){let N=p[R],V=m[R],q=x[R],F=_*S*4*R;for(let z=0;z<N.count;z++){let G=z*T;f===!0&&(s.fromBufferAttribute(N,z),E[F+G+0]=s.x,E[F+G+1]=s.y,E[F+G+2]=s.z,E[F+G+3]=0),g===!0&&(s.fromBufferAttribute(V,z),E[F+G+4]=s.x,E[F+G+5]=s.y,E[F+G+6]=s.z,E[F+G+7]=0),v===!0&&(s.fromBufferAttribute(q,z),E[F+G+8]=s.x,E[F+G+9]=s.y,E[F+G+10]=s.z,E[F+G+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Ee(_,S)},n.set(a,u),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ox(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Bx={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[yh]:"CUSTOM_TONE_MAPPING"};function kx(i,e,t,n,s,r){let o=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new vt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));let d=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new nt(h,d),f=new ur(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,x=null,b=[],_=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),c!==null&&c.setSize(S,E);for(let y=0;y<b.length;y++){let T=b[y];T.setSize&&T.setSize(S,E)}},this.setEffects=function(S){b=S,_=b.length>0&&b[0].isRenderPass===!0;let E=o.width,y=o.height;b.length>0&&a===null&&(a=new mn(E,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}),c=new mn(E,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(U=>U.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Gi(E,y),r===!0&&(l.format=Xi,l.type=As)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let U=0;U<b.length;U++){let R=b[U];R.setSize&&R.setSize(E,y),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(S,E){if(p||S.toneMapping===Qn&&b.length===0)return!1;if(x=E,E!==null){let y=E.width,T=E.height;(o.width!==y||o.height!==T)&&this.setSize(y,T)}return _===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Qn,!0},this.hasRenderPass=function(){return _},this.end=function(S,E){S.toneMapping=m,p=!0;let y=o,T=a;for(let U=0;U<b.length;U++){let R=b[U];R.enabled!==!1&&(R.render(S,T,y,E),R.needsSwap!==!1&&(y=T,T=T===a?c:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,d.defines={},St.getTransfer(g)===Dt&&(d.defines.SRGB_TRANSFER="");let U=Bx[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(x),S.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var sp=new Tn,rp=new Gi(1,1),op=new eo(1),ap=new Jr,lp=new Ha,cp=new Qr,Of=[],Bf=[],kf=new Float32Array(16),zf=new Float32Array(9),Gf=new Float32Array(4);function yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=Bf[e];t===void 0&&(t=new Int32Array(e),Bf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Gf.set(n),i.uniformMatrix2fv(this.addr,!1,Gf),ln(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),ln(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),ln(t,n)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function e_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function t_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=nc(rp):r=sp,t.setTexture2D(e||r,s)}function n_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lp,s)}function i_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=nc(op):r=cp,t.setTextureCube(e||r,s)}function s_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ap,s)}function r_(i){switch(i){case 5126:return zx;case 35664:return Gx;case 35665:return Vx;case 35666:return Hx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return $x;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Kx;case 36295:return Qx;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}function o_(i,e){i.uniform1fv(this.addr,e)}function a_(i,e){let t=yr(e,this.size,2);i.uniform2fv(this.addr,t)}function l_(i,e){let t=yr(e,this.size,3);i.uniform3fv(this.addr,t)}function c_(i,e){let t=yr(e,this.size,4);i.uniform4fv(this.addr,t)}function h_(i,e){let t=yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u_(i,e){let t=yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d_(i,e){let t=yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f_(i,e){i.uniform1iv(this.addr,e)}function p_(i,e){i.uniform2iv(this.addr,e)}function m_(i,e){i.uniform3iv(this.addr,e)}function g_(i,e){i.uniform4iv(this.addr,e)}function v_(i,e){i.uniform1uiv(this.addr,e)}function y_(i,e){i.uniform2uiv(this.addr,e)}function x_(i,e){i.uniform3uiv(this.addr,e)}function __(i,e){i.uniform4uiv(this.addr,e)}function b_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(rp):o=sp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function M_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lp,r[o])}function S_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(op):o=cp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function w_(i,e,t){let n=this.cache,s=e.length,r=tc(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ap,r[o])}function T_(i){switch(i){case 5126:return o_;case 35664:return a_;case 35665:return l_;case 35666:return c_;case 35674:return h_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return v_;case 36294:return y_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return M_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return w_}}var Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r_(t.type)}},Xh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T_(t.type)}},qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function A_(i,e,t){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),o=Vh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vf(t,l===void 0?new Wh(a,i,e):new Xh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new qh(a),Vf(t,d)),t=d}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);A_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var E_=37297,C_=0;function R_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wf=new ft;function P_(i){St._getMatrix(Wf,St.workingColorSpace,i);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case $r:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+R_(i.getShaderSource(e),a)}else return r}function I_(i,e){let t=P_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L_={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[vh]:"ACESFilmic",[xh]:"AgX",[_h]:"Neutral",[yh]:"Custom"};function N_(i,e){let t=L_[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new B;function D_(){St.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function U_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Po(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(B_,k_)}function k_(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(t)}var z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(z_,G_)}function G_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var V_={[yo]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function H_(i){return V_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[mr]:"ENVMAP_MODE_REFRACTION"};function X_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q_={[fh]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function Y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q_[i.combine]||"ENVMAP_BLENDING_NONE"}function $_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=H_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X_(t),d=Y_(t),u=F_(t),f=U_(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(v=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?yt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?N_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Po).join(`
`)),o=Yh(o),o=qf(o,t),o=Yf(o,t),a=Yh(a),a=qf(a,t),a=Yf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+o,b=m+p+a,_=Hf(s,s.VERTEX_SHADER,x),S=Hf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,_),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(_)||"",q=s.getShaderInfoLog(S)||"",F=N.trim(),z=V.trim(),G=q.trim(),W=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let O=Xf(s,_,"vertex"),Y=Xf(s,S,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+O+`
`+Y)}else F!==""?at("WebGLProgram: Program Info Log:",F):(z===""||G==="")&&(j=!1);j&&(R.diagnostics={runnable:W,programLog:F,vertexShader:{log:z,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(_),s.deleteShader(S),y=new vr(s,g),T=O_(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,E_)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Z_=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zh(e),t.set(e,n)),n}},Zh=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function J_(i){return i===ss||i===To||i===Ao}function j_(i,e,t,n,s,r){let o=new nr,a=new $h,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,T,U,R,N,V){let q=R.fog,F=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||z,G),j=u[y.type],O=n.precision;y.precision!==null&&(O=n.getMaxPrecision(y.precision),O!==y.precision&&at("WebGLProgram.getParameters:",y.precision,"not supported, using",O,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=Y!==void 0?Y.length:0,ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let ce,K,ye,Se;if(j){let fe=Ti[j];ce=fe.vertexShader,K=fe.fragmentShader}else{ce=y.vertexShader,K=y.fragmentShader;let fe=a.getVertexShaderStage(y),ke=a.getFragmentShaderStage(y);a.update(y,fe,ke),ye=fe.id,Se=ke.id}let Re=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,it=N.isBatchedMesh===!0,Ne=!!y.map,tt=!!y.matcap,qe=!!W,ue=qe&&W.isPMREMTexture===!0,be=!!y.aoMap,_e=!!y.lightMap,we=!!y.bumpMap&&y.wireframe===!1,Te=!!y.normalMap,Je=!!y.displacementMap,Fe=!!y.emissiveMap,st=!!y.metalnessMap,ze=!!y.roughnessMap,rt=y.anisotropy>0,C=y.clearcoat>0,de=y.diffuseRoughness>0,Le=y.dispersion>0,He=y.retroreflectivity>0,re=y.iridescence>0,Ye=y.sheen>0,Ae=y.transmission>0,We=rt&&!!y.anisotropyMap,P=C&&!!y.clearcoatMap,M=C&&!!y.clearcoatNormalMap,J=C&&!!y.clearcoatRoughnessMap,Me=de&&!!y.diffuseRoughnessMap,he=re&&!!y.iridescenceMap,Ie=re&&!!y.iridescenceThicknessMap,w=Ye&&!!y.sheenColorMap,k=Ye&&!!y.sheenRoughnessMap,D=!!y.specularMap,Z=!!y.specularColorMap,I=!!y.specularIntensityMap,H=Ae&&!!y.transmissionMap,L=Ae&&!!y.thicknessMap,te=!!y.gradientMap,ae=!!y.alphaMap,le=y.alphaTest>0,ge=!!y.alphaHash,Be=!!y.extensions,se=Qn;y.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(se=i.toneMapping);let me=ue?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Xe={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:K,defines:y.defines,customVertexShaderID:ye,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:O,batching:it,batchingColor:it&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:tt,envMap:qe,envMapMode:qe&&W.mapping,envMapPMREM:ue,envMapMaxLod:ue?me.length-1:null,envMapSize:ue?me[0].width:null,aoMap:be,lightMap:_e,bumpMap:we,normalMap:Te,displacementMap:Je,emissiveMap:Fe,normalMapObjectSpace:Te&&y.normalMapType===uf,normalMapTangentSpace:Te&&y.normalMapType===Ch,packedNormalMap:Te&&y.normalMapType===Ch&&J_(y.normalMap.format),metalnessMap:st,roughnessMap:ze,anisotropy:rt,anisotropyMap:We,clearcoat:C,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:de,diffuseRoughnessMap:Me,dispersion:Le,retroreflection:He,iridescence:re,iridescenceMap:he,iridescenceThicknessMap:Ie,sheen:Ye,sheenColorMap:w,sheenRoughnessMap:k,specularMap:D,specularColorMap:Z,specularIntensityMap:I,transmission:Ae,transmissionMap:H,thicknessMap:L,gradientMap:te,opaque:y.transparent===!1&&y.blending===pr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:le,alphaHash:ge,combine:y.combine,mapUv:Ne&&f(y.map.channel),aoMapUv:be&&f(y.aoMap.channel),lightMapUv:_e&&f(y.lightMap.channel),bumpMapUv:we&&f(y.bumpMap.channel),normalMapUv:Te&&f(y.normalMap.channel),displacementMapUv:Je&&f(y.displacementMap.channel),emissiveMapUv:Fe&&f(y.emissiveMap.channel),metalnessMapUv:st&&f(y.metalnessMap.channel),roughnessMapUv:ze&&f(y.roughnessMap.channel),anisotropyMapUv:We&&f(y.anisotropyMap.channel),clearcoatMapUv:P&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:w&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:k&&f(y.sheenRoughnessMap.channel),specularMapUv:D&&f(y.specularMap.channel),specularColorMapUv:Z&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:H&&f(y.transmissionMap.channel),thicknessMapUv:L&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Te||rt),vertexNormals:!!F.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(Ne||ae),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||F.attributes.normal===void 0&&Te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Dt,decodeVideoTextureEmissive:Fe&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wt,flipSided:y.side===$t,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Be&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&y.extensions.multiDraw===!0||it)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)T.push(U),T.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(p(T,y),m(T,y),T.push(i.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function x(y){let T=u[y.type],U;if(T){let R=Ti[T];U=Pf.clone(R.uniforms)}else U=y.uniforms;return U}function b(y,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new $_(i,T,y,s),l.push(U),h.set(T,U)),U}function _(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:E}}function K_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,p,m){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=g,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=p,x.group=m),e++,x}function c(u,f,g,v,p,m,x){x.reversedDepth===!0&&(p=-p);let b=a(u,f,g,v,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(u,f,g,v,p,m){let x=a(u,f,g,v,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||Q_),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function eb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jf,i.set(n,[o])):s>=r.length?(o=new jf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new mt};break;case"SpotLight":t={position:new B,direction:new B,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ib=0;function sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rb(i){let e=new tb,t=nb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new Rt,o=new Rt;function a(l){let h=0,d=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,b=0,_=0,S=0,E=0,y=0,T=0,U=0,R=0;l.sort(sb);for(let V=0,q=l.length;V<q;V++){let F=l[V],z=F.color,G=F.intensity,W=F.distance,j=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ss?j=F.shadow.map.texture:j=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*G,d+=z.g*G,u+=z.b*G;else if(F.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(F.sh.coefficients[O],G);R++}else if(F.isSunLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,$=t.get(F);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=j;let ve=Y.getViewportCount();for(let ce=0;ce<ve;ce++)n.sunShadowMatrix[v+ce]=Y.getMatrix(ce),n.sunShadowCascade[v+ce]=Y._cascadeData[ce];v+=ve,g++}n.sun[f]=O,f++}else if(F.isDirectionalLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,$=t.get(F);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=F.shadow.matrix,S++}n.directional[p]=O,p++}else if(F.isSpotLight){let O=e.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(z).multiplyScalar(G),O.distance=W,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,n.spot[x]=O;let Y=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,Y.updateMatrices(F),F.castShadow&&U++),n.spotLightMatrix[x]=Y.matrix,F.castShadow){let $=t.get(F);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=j,y++}x++}else if(F.isRectAreaLight){let O=e.get(F);O.color.copy(z).multiplyScalar(G),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=O,b++}else if(F.isPointLight){let O=e.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let Y=F.shadow,$=t.get(F);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,n.pointShadow[m]=$,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=F.shadow.matrix,E++}n.point[m]=O,m++}else if(F.isHemisphereLight){let O=e.get(F);O.skyColor.copy(F.color).multiplyScalar(G),O.groundColor.copy(F.groundColor).multiplyScalar(G),n.hemi[_]=O,_++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.sunLength!==f||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==b||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==S||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,N.sunLength=f,N.directionalLength=p,N.pointLength=m,N.spotLength=x,N.rectAreaLength=b,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=S,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=R,n.version=ib++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){let _=l[x];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function Kf(i){let e=new rb(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function ob(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kf(i),e.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],hb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Qf=new Rt,Ro=new B,Hh=new B;function ub(i,e,t){let n=new ys,s=new Ee,r=new Ee,o=new qt,a=new cr,c=new el,l={},h=t.maxTextureSize,d={[Si]:$t,[$t]:Si,[wt]:wt},u=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:ab,fragmentShader:lb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yo;let m=this.type;this.render=function(E,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Gd&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yo);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Wi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let q=m!==this.type;q&&y.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(z=>z.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,z=E.length;F<z;F++){let G=E[F],W=G.shadow;if(W===void 0){at("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=O,W.map===null||q===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===fr){if(G.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new mn(s.x,s.y,{format:ss,type:fi,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new Gi(s.x,s.y,di),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=Bi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ot,W.map.depthTexture.magFilter=Ot}else G.isPointLight?(W.map=new Io(s.x),W.map.depthTexture=new eo(s.x,ui)):(W.map=new mn(s.x,s.y),W.map.depthTexture=new Gi(s.x,s.y,ui)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=Bi,this.type===yo?(W.map.depthTexture.compareFunction=O?Ph:Rh,W.map.depthTexture.minFilter=Xt,W.map.depthTexture.magFilter=Xt):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ot,W.map.depthTexture.magFilter=Ot);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,T);let $=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let ve=0;ve<Y;ve++){let ce=W.getCamera(ve);if(G.isPointLight){let K=W.camera,ye=W.matrix,Se=G.distance||K.far;Se!==K.far&&(K.far=Se,K.updateProjectionMatrix()),Ro.setFromMatrixPosition(G.matrixWorld),K.position.copy(Ro),Hh.copy(K.position),Hh.add(cb[ve]),K.up.copy(hb[ve]),K.lookAt(Hh),K.updateMatrixWorld(),ye.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Qf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Qf,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(W.map),i.clear());let K=W.getViewport(ve);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),V.viewport(o)}n=W.getFrustum(ve),_(y,T,ce,G,$,this.type)}W.isPointLightShadow!==!0&&this.type===fr&&x(W,T),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,R,N)};function x(E,y){let T=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new mn(s.x,s.y,{format:ss,type:fi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(y,null,T,u,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(y,null,T,f,v,null)}function b(E,y,T,U){let R=null,N=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let V=R.uuid,q=y.uuid,F=l[V];F===void 0&&(F={},l[V]=F);let z=F[q];z===void 0&&(z=R.clone(),F[q]=z,y.addEventListener("dispose",S)),R=z}if(R.visible=y.visible,R.wireframe=y.wireframe,U===fr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let V=i.properties.get(R);V.light=T}return R}function _(E,y,T,U,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===fr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let F=e.update(E),z=E.material;if(Array.isArray(z)){let G=F.groups;for(let W=0,j=G.length;W<j;W++){let O=G[W],Y=z[O.materialIndex];if(Y&&Y.visible){let $=b(E,Y,U,N);E.onBeforeShadow(i,E,y,T,F,$,O),i.renderBufferDirect(T,null,F,$,E,O),E.onAfterShadow(i,E,y,T,F,$,O)}}}else if(z.visible){let G=b(E,z,U,N);E.onBeforeShadow(i,E,y,T,F,G,null),i.renderBufferDirect(T,null,F,G,E,null),E.onAfterShadow(i,E,y,T,F,G,null)}}let q=E.children;for(let F=0,z=q.length;F<z;F++)_(q[F],y,T,U,R,N)}function S(E){E.target.removeEventListener("dispose",S);for(let T in l){let U=l[T],R=E.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function db(i,e){function t(){let I=!1,H=new qt,L=null,te=new qt(0,0,0,0);return{setMask:function(ae){L!==ae&&!I&&(i.colorMask(ae,ae,ae,ae),L=ae)},setLocked:function(ae){I=ae},setClear:function(ae,le,ge,Be,se){se===!0&&(ae*=Be,le*=Be,ge*=Be),H.set(ae,le,ge,Be),te.equals(H)===!1&&(i.clearColor(ae,le,ge,Be),te.copy(H))},reset:function(){I=!1,L=null,te.set(-1,0,0,0)}}}function n(){let I=!1,H=!1,L=null,te=null,ae=null;return{setReversed:function(le){if(H!==le){let ge=e.get("EXT_clip_control");le?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),H=le;let Be=ae;ae=null,this.setClear(Be)}},getReversed:function(){return H},setTest:function(le){le?xe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(le){L!==le&&!I&&(i.depthMask(le),L=le)},setFunc:function(le){if(H&&(le=Mf[le]),te!==le){switch(le){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=le}},setLocked:function(le){I=le},setClear:function(le){ae!==le&&(ae=le,H&&(le=1-le),i.clearDepth(le))},reset:function(){I=!1,L=null,te=null,ae=null,H=!1}}}function s(){let I=!1,H=null,L=null,te=null,ae=null,le=null,ge=null,Be=null,se=null;return{setTest:function(me){I||(me?xe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(me){H!==me&&!I&&(i.stencilMask(me),H=me)},setFunc:function(me,Xe,fe){(L!==me||te!==Xe||ae!==fe)&&(i.stencilFunc(me,Xe,fe),L=me,te=Xe,ae=fe)},setOp:function(me,Xe,fe){(le!==me||ge!==Xe||Be!==fe)&&(i.stencilOp(me,Xe,fe),le=me,ge=Xe,Be=fe)},setLocked:function(me){I=me},setClear:function(me){se!==me&&(i.clearStencil(me),se=me)},reset:function(){I=!1,H=null,L=null,te=null,ae=null,le=null,ge=null,Be=null,se=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,b=null,_=null,S=null,E=null,y=null,T=new mt(0,0,0),U=0,R=!1,N=null,V=null,q=null,F=null,z=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=j>=1):O.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=j>=2);let Y=null,$={},ve=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),K=new qt().fromArray(ve),ye=new qt().fromArray(ce);function Se(I,H,L,te){let ae=new Uint8Array(4),le=i.createTexture();i.bindTexture(I,le),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<L;ge++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(H,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(H+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return le}let Re={};Re[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(i.DEPTH_TEST),o.setFunc(js),we(!1),Te(ah),xe(i.CULL_FACE),be(Wi);function xe(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function it(I,H){return u[I]!==H?(i.bindFramebuffer(I,H),u[I]=H,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=H),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=H),!0):!1}function Ne(I,H){let L=g,te=!1;if(I){L=f.get(H),L===void 0&&(L=[],f.set(H,L));let ae=I.textures;if(L.length!==ae.length||L[0]!==i.COLOR_ATTACHMENT0){for(let le=0,ge=ae.length;le<ge;le++)L[le]=i.COLOR_ATTACHMENT0+le;L.length=ae.length,te=!0}}else L[0]!==i.BACK&&(L[0]=i.BACK,te=!0);te&&i.drawBuffers(L)}function tt(I){return v!==I?(i.useProgram(I),v=I,!0):!1}let qe={[ws]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};qe[Xd]=i.MIN,qe[qd]=i.MAX;let ue={[Yd]:i.ZERO,[$d]:i.ONE,[Zd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[dh]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Kd]:i.ONE_MINUS_DST_ALPHA,[nf]:i.CONSTANT_COLOR,[sf]:i.ONE_MINUS_CONSTANT_COLOR,[rf]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function be(I,H,L,te,ae,le,ge,Be,se,me){if(I===Wi){p===!0&&(Ce(i.BLEND),p=!1);return}if(p===!1&&(xe(i.BLEND),p=!0),I!==Vd){if(I!==m||me!==R){if((x!==ws||S!==ws)&&(i.blendEquation(i.FUNC_ADD),x=ws,S=ws),me)switch(I){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",I);break}else switch(I){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",I);break}b=null,_=null,E=null,y=null,T.set(0,0,0),U=0,m=I,R=me}return}ae=ae||H,le=le||L,ge=ge||te,(H!==x||ae!==S)&&(i.blendEquationSeparate(qe[H],qe[ae]),x=H,S=ae),(L!==b||te!==_||le!==E||ge!==y)&&(i.blendFuncSeparate(ue[L],ue[te],ue[le],ue[ge]),b=L,_=te,E=le,y=ge),(Be.equals(T)===!1||se!==U)&&(i.blendColor(Be.r,Be.g,Be.b,se),T.copy(Be),U=se),m=I,R=!1}function _e(I,H){I.side===wt?Ce(i.CULL_FACE):xe(i.CULL_FACE);let L=I.side===$t;H&&(L=!L),we(L),I.blending===pr&&I.transparent===!1?be(Wi):be(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let te=I.stencilWrite;a.setTest(te),te&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Fe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function Te(I){I!==kd?(xe(i.CULL_FACE),I!==V&&(I===ah?i.cullFace(i.BACK):I===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),V=I}function Je(I){I!==q&&(W&&i.lineWidth(I),q=I)}function Fe(I,H,L){I?(xe(i.POLYGON_OFFSET_FILL),(F!==H||z!==L)&&(F=H,z=L,o.getReversed()&&(H=-H,L=-L),i.polygonOffset(H,L))):Ce(i.POLYGON_OFFSET_FILL)}function st(I){I?xe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function ze(I){I===void 0&&(I=i.TEXTURE0+G-1),Y!==I&&(i.activeTexture(I),Y=I)}function rt(I,H,L){L===void 0&&(Y===null?L=i.TEXTURE0+G-1:L=Y);let te=$[L];te===void 0&&(te={type:void 0,texture:void 0},$[L]=te),(te.type!==I||te.texture!==H)&&(Y!==L&&(i.activeTexture(L),Y=L),i.bindTexture(I,H||Re[I]),te.type=I,te.texture=H)}function C(){let I=$[Y];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function He(){try{i.texSubImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function re(){try{i.texSubImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function We(){try{i.texStorage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function P(){try{i.texStorage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function M(){try{i.texImage2D(...arguments)}catch(I){ht("WebGLState:",I)}}function J(){try{i.texImage3D(...arguments)}catch(I){ht("WebGLState:",I)}}function Me(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function he(I,H){d[I]!==H&&(i.pixelStorei(I,H),d[I]=H)}function Ie(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function w(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function k(I,H){let L=l.get(H);L===void 0&&(L=new WeakMap,l.set(H,L));let te=L.get(I);te===void 0&&(te=i.getUniformBlockIndex(H,I.name),i.uniformBlockBinding(H,te,te),L.set(I,te))}function D(I,H,L){let ae=l.get(H).get(I);c[ae]!==L&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,L),c[ae]=L)}function Z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Y=null,$={},u={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,x=null,b=null,_=null,S=null,E=null,y=null,T=new mt(0,0,0),U=0,R=!1,N=null,V=null,q=null,F=null,z=null,K.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:Ce,bindFramebuffer:it,drawBuffers:Ne,useProgram:tt,setBlending:be,setMaterial:_e,setFlipSided:we,setCullFace:Te,setLineWidth:Je,setPolygonOffset:Fe,setScissorTest:st,activeTexture:ze,bindTexture:rt,unbindTexture:C,compressedTexImage2D:de,compressedTexImage3D:Le,texImage2D:M,texImage3D:J,pixelStorei:he,getParameter:Me,updateUBOMapping:k,uniformBlockBinding:D,texStorage2D:We,texStorage3D:P,texSubImage2D:He,texSubImage3D:re,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ae,scissor:Ie,viewport:w,reset:Z}}function fb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(P=>g.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,M){return p?new OffscreenCanvas(P,M):Ks("canvas")}function x(P,M,J){let Me=1,he=We(P);if((he.width>J||he.height>J)&&(Me=J/Math.max(he.width,he.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ie=Math.floor(Me*he.width),w=Math.floor(Me*he.height);u===void 0&&(u=m(Ie,w));let k=M?m(Ie,w):u;return k.width=Ie,k.height=w,k.getContext("2d").drawImage(P,0,0,Ie,w),at("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ie+"x"+w+")."),k}else return"data"in P&&at("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),P;return P}function b(P){return P.generateMipmaps}function _(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,M,J,Me,he,Ie=!1){if(P!==null){if(i[P]!==void 0)return i[P];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let w;Me&&(w=e.get("EXT_texture_norm16"),w||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=M;if(M===i.RED&&(J===i.FLOAT&&(k=i.R32F),J===i.HALF_FLOAT&&(k=i.R16F),J===i.UNSIGNED_BYTE&&(k=i.R8),J===i.UNSIGNED_SHORT&&w&&(k=w.R16_EXT),J===i.SHORT&&w&&(k=w.R16_SNORM_EXT)),M===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(k=i.R8UI),J===i.UNSIGNED_SHORT&&(k=i.R16UI),J===i.UNSIGNED_INT&&(k=i.R32UI),J===i.BYTE&&(k=i.R8I),J===i.SHORT&&(k=i.R16I),J===i.INT&&(k=i.R32I)),M===i.RG&&(J===i.FLOAT&&(k=i.RG32F),J===i.HALF_FLOAT&&(k=i.RG16F),J===i.UNSIGNED_BYTE&&(k=i.RG8),J===i.UNSIGNED_SHORT&&w&&(k=w.RG16_EXT),J===i.SHORT&&w&&(k=w.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(k=i.RG8UI),J===i.UNSIGNED_SHORT&&(k=i.RG16UI),J===i.UNSIGNED_INT&&(k=i.RG32UI),J===i.BYTE&&(k=i.RG8I),J===i.SHORT&&(k=i.RG16I),J===i.INT&&(k=i.RG32I)),M===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(k=i.RGB8UI),J===i.UNSIGNED_SHORT&&(k=i.RGB16UI),J===i.UNSIGNED_INT&&(k=i.RGB32UI),J===i.BYTE&&(k=i.RGB8I),J===i.SHORT&&(k=i.RGB16I),J===i.INT&&(k=i.RGB32I)),M===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(k=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(k=i.RGBA16UI),J===i.UNSIGNED_INT&&(k=i.RGBA32UI),J===i.BYTE&&(k=i.RGBA8I),J===i.SHORT&&(k=i.RGBA16I),J===i.INT&&(k=i.RGBA32I)),M===i.RGB&&(J===i.UNSIGNED_SHORT&&w&&(k=w.RGB16_EXT),J===i.SHORT&&w&&(k=w.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(k=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(k=i.R11F_G11F_B10F)),M===i.RGBA){let D=Ie?$r:St.getTransfer(he);J===i.FLOAT&&(k=i.RGBA32F),J===i.HALF_FLOAT&&(k=i.RGBA16F),J===i.UNSIGNED_BYTE&&(k=D===Dt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&w&&(k=w.RGBA16_EXT),J===i.SHORT&&w&&(k=w.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(k=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(k=i.RGB5_A1)}return(k===i.R16F||k===i.R32F||k===i.RG16F||k===i.RG32F||k===i.RGBA16F||k===i.RGBA32F)&&e.get("EXT_color_buffer_float"),k}function y(P,M){let J;return P?M===null||M===ui||M===As?J=i.DEPTH24_STENCIL8:M===di?J=i.DEPTH32F_STENCIL8:M===gr&&(J=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===As?J=i.DEPTH_COMPONENT24:M===di?J=i.DEPTH_COMPONENT32F:M===gr&&(J=i.DEPTH_COMPONENT16),J}function T(P,M){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ot&&P.minFilter!==Xt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function U(P){let M=new WeakRef(P);n.get(P).__ref=M,g.add(M),v.register(P,M,M)}function R(P){let M=n.get(P).__ref;M!==void 0&&(g.delete(M),v.unregister(M))}function N(P){q(P.target)}function V(P){F(P.target)}function q(P){P.removeEventListener("dispose",N),R(P),G(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function F(P){P.removeEventListener("dispose",V),R(P),j(P)}function z(){for(let P of g){let M=P.deref();M!==void 0&&(M.isRenderTarget===!0?F(M):q(M))}g.clear(),d.clear()}function G(P){let M=n.get(P);if(M.__webglInit===void 0)return;let J=P.source,Me=f.get(J);if(Me){let he=Me[M.__cacheKey];he.usedTimes--,he.usedTimes===0&&W(P),Object.keys(Me).length===0&&f.delete(J)}n.remove(P)}function W(P){let M=n.get(P);i.deleteTexture(M.__webglTexture);let J=P.source,Me=f.get(J);delete Me[M.__cacheKey],o.memory.textures--}function j(P){let M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=P.depthTexture;if(J&&J.renderTarget===P&&q(J),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(M.__webglFramebuffer[he]))for(let Ie=0;Ie<M.__webglFramebuffer[he].length;Ie++)i.deleteFramebuffer(M.__webglFramebuffer[he][Ie]);else i.deleteFramebuffer(M.__webglFramebuffer[he]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[he])}else{if(Array.isArray(M.__webglFramebuffer))for(let he=0;he<M.__webglFramebuffer.length;he++)i.deleteFramebuffer(M.__webglFramebuffer[he]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let he=0;he<M.__webglColorRenderbuffer.length;he++)M.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[he]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Me=P.textures;for(let he=0,Ie=Me.length;he<Ie;he++){let w=n.get(Me[he]);w.__webglTexture&&(i.deleteTexture(w.__webglTexture),o.memory.textures--),n.remove(Me[he])}n.remove(P)}let O=0;function Y(){O=0}function $(){return O}function ve(P){O=P}function ce(){let P=O;return P>=s.maxTextures&&at("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,P}function K(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function ye(P,M){let J=n.get(P);if(P.isVideoTexture&&Ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){let Me=P.image;if(Me===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(J,P,M);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+M)}function Se(P,M){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_e(J,P,M);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+M)}function Re(P,M){let J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){_e(J,P,M);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+M)}function xe(P,M){let J=n.get(P);if(P.version>0&&J.__version!==P.version){we(J,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+M)}let Ce={[Ba]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},it={[Ot]:i.NEAREST,[cf]:i.NEAREST_MIPMAP_NEAREST,[xo]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},Ne={[ff]:i.NEVER,[Ih]:i.ALWAYS,[pf]:i.LESS,[Rh]:i.LEQUAL,[mf]:i.EQUAL,[Ph]:i.GEQUAL,[gf]:i.GREATER,[vf]:i.NOTEQUAL};function tt(P,M){if(M.type===di&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Xt||M.magFilter===pl||M.magFilter===xo||M.magFilter===ei||M.minFilter===Xt||M.minFilter===pl||M.minFilter===xo||M.minFilter===ei)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ce[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ce[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ce[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ne[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==xo&&M.minFilter!==ei||M.type===di&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function qe(P,M){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",N),U(M));let Me=M.source,he=f.get(Me);he===void 0&&(he={},f.set(Me,he));let Ie=K(M);if(Ie!==P.__cacheKey){he[Ie]===void 0&&(he[Ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),he[Ie].usedTimes++;let w=he[P.__cacheKey];w!==void 0&&(he[P.__cacheKey].usedTimes--,w.usedTimes===0&&W(M)),P.__cacheKey=Ie,P.__webglTexture=he[Ie].texture}return J}function ue(P,M,J){return Math.floor(Math.floor(P/J)/M)}function be(P,M,J,Me){let Ie=P.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,J,Me,M.data);else{Ie.sort((I,H)=>I.start-H.start);let w=0;for(let I=1;I<Ie.length;I++){let H=Ie[w],L=Ie[I],te=H.start+H.count,ae=ue(L.start,M.width,4),le=ue(H.start,M.width,4);L.start<=te+1&&ae===le&&ue(L.start+L.count-1,M.width,4)===ae?H.count=Math.max(H.count,L.start+L.count-H.start):(++w,Ie[w]=L)}Ie.length=w+1;let k=t.getParameter(i.UNPACK_ROW_LENGTH),D=t.getParameter(i.UNPACK_SKIP_PIXELS),Z=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let I=0,H=Ie.length;I<H;I++){let L=Ie[I],te=Math.floor(L.start/4),ae=Math.ceil(L.count/4),le=te%M.width,ge=Math.floor(te/M.width),Be=ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,le,ge,Be,se,J,Me,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,k),t.pixelStorei(i.UNPACK_SKIP_PIXELS,D),t.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function _e(P,M,J){let Me=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Me=i.TEXTURE_3D);let he=qe(P,M),Ie=M.source;t.bindTexture(Me,P.__webglTexture,i.TEXTURE0+J);let w=n.get(Ie);if(Ie.version!==w.__version||he===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let se=St.getPrimaries(St.workingColorSpace),me=M.colorSpace===Qt?null:St.getPrimaries(M.colorSpace),Xe=M.colorSpace===Qt||se===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let D=x(M.image,!1,s.maxTextureSize);D=Ae(M,D);let Z=r.convert(M.format,M.colorSpace),I=r.convert(M.type),H=E(M.internalFormat,Z,I,M.normalized,M.colorSpace,M.isVideoTexture);tt(Me,M);let L,te=M.mipmaps,ae=M.isVideoTexture!==!0,le=w.__version===void 0||he===!0,ge=Ie.dataReady,Be=T(M,D);if(M.isDepthTexture)H=y(M.format===Xi,M.type),le&&(ae?t.texStorage2D(i.TEXTURE_2D,1,H,D.width,D.height):t.texImage2D(i.TEXTURE_2D,0,H,D.width,D.height,0,Z,I,null));else if(M.isDataTexture)if(te.length>0){ae&&le&&t.texStorage2D(i.TEXTURE_2D,Be,H,te[0].width,te[0].height);for(let se=0,me=te.length;se<me;se++)L=te[se],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,L.width,L.height,Z,I,L.data):t.texImage2D(i.TEXTURE_2D,se,H,L.width,L.height,0,Z,I,L.data);M.generateMipmaps=!1}else ae?(le&&t.texStorage2D(i.TEXTURE_2D,Be,H,D.width,D.height),ge&&be(M,D,Z,I)):t.texImage2D(i.TEXTURE_2D,0,H,D.width,D.height,0,Z,I,D.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,H,te[0].width,te[0].height,D.depth);for(let se=0,me=te.length;se<me;se++)if(L=te[se],M.format!==Kt)if(Z!==null)if(ae){if(ge)if(M.layerUpdates.size>0){let Xe=Gh(L.width,L.height,M.format,M.type);for(let fe of M.layerUpdates){let ke=L.data.subarray(fe*Xe/L.data.BYTES_PER_ELEMENT,(fe+1)*Xe/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,fe,L.width,L.height,1,Z,ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,L.width,L.height,D.depth,Z,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,H,L.width,L.height,D.depth,0,L.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,L.width,L.height,D.depth,Z,I,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,H,L.width,L.height,D.depth,0,Z,I,L.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&le&&t.texStorage2D(i.TEXTURE_2D,Be,H,te[0].width,te[0].height);for(let se=0,me=te.length;se<me;se++)L=te[se],M.format!==Kt?Z!==null?ae?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,L.width,L.height,Z,L.data):t.compressedTexImage2D(i.TEXTURE_2D,se,H,L.width,L.height,0,L.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,L.width,L.height,Z,I,L.data):t.texImage2D(i.TEXTURE_2D,se,H,L.width,L.height,0,Z,I,L.data)}else if(M.isDataArrayTexture)if(ae){if(le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,H,D.width,D.height,D.depth),ge)if(M.layerUpdates.size>0){let se=Gh(D.width,D.height,M.format,M.type);for(let me of M.layerUpdates){let Xe=D.data.subarray(me*se/D.data.BYTES_PER_ELEMENT,(me+1)*se/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,D.width,D.height,1,Z,I,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,Z,I,D.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,H,D.width,D.height,D.depth,0,Z,I,D.data);else if(M.isData3DTexture)ae?(le&&t.texStorage3D(i.TEXTURE_3D,Be,H,D.width,D.height,D.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,Z,I,D.data)):t.texImage3D(i.TEXTURE_3D,0,H,D.width,D.height,D.depth,0,Z,I,D.data);else if(M.isFramebufferTexture){if(le)if(ae)t.texStorage2D(i.TEXTURE_2D,Be,H,D.width,D.height);else{let se=D.width,me=D.height;for(let Xe=0;Xe<Be;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,H,se,me,0,Z,I,null),se>>=1,me>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),D.parentNode!==se){se.appendChild(D),d.add(M),se.onpaint=me=>{let Xe=me.changedElements;for(let fe of d)Xe.includes(fe.image)&&(fe.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,D);else{let Xe=i.RGBA,fe=i.RGBA,ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,fe,ke,D)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ae&&le){let se=We(te[0]);t.texStorage2D(i.TEXTURE_2D,Be,H,se.width,se.height)}for(let se=0,me=te.length;se<me;se++)L=te[se],ae?ge&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Z,I,L):t.texImage2D(i.TEXTURE_2D,se,H,Z,I,L);M.generateMipmaps=!1}else if(ae){if(le){let se=We(D);t.texStorage2D(i.TEXTURE_2D,Be,H,se.width,se.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,I,D)}else t.texImage2D(i.TEXTURE_2D,0,H,Z,I,D);b(M)&&M.mipmapsAutoUpdate===!0&&_(Me),w.__version=Ie.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function we(P,M,J){if(M.image.length!==6)return;let Me=qe(P,M),he=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let Ie=n.get(he);if(he.version!==Ie.__version||Me===!0){t.activeTexture(i.TEXTURE0+J);let w=St.getPrimaries(St.workingColorSpace),k=M.colorSpace===Qt?null:St.getPrimaries(M.colorSpace),D=M.colorSpace===Qt||w===k?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let Z=M.isCompressedTexture||M.image[0].isCompressedTexture,I=M.image[0]&&M.image[0].isDataTexture,H=[];for(let fe=0;fe<6;fe++)!Z&&!I?H[fe]=x(M.image[fe],!0,s.maxCubemapSize):H[fe]=I?M.image[fe].image:M.image[fe],H[fe]=Ae(M,H[fe]);let L=H[0],te=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),le=E(M.internalFormat,te,ae,M.normalized,M.colorSpace),ge=M.isVideoTexture!==!0,Be=Ie.__version===void 0||Me===!0,se=he.dataReady,me=T(M,L);tt(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(le=y(M.format===Xi,M.type),Be)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,le,L.width,L.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,L.width,L.height,0,te,ae,null)}else if(Z){ge&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,le,L.width,L.height);for(let fe=0;fe<6;fe++){Xe=H[fe].mipmaps;for(let ke=0;ke<Xe.length;ke++){let et=Xe[ke];M.format!==Kt?te!==null?ge?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,et.width,et.height,te,et.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,le,et.width,et.height,0,et.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,0,0,et.width,et.height,te,ae,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke,le,et.width,et.height,0,te,ae,et.data)}}}else{if(Xe=M.mipmaps,ge&&Be){Xe.length>0&&me++;let fe=We(H[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(I){ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,H[fe].width,H[fe].height,te,ae,H[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,H[fe].width,H[fe].height,0,te,ae,H[fe].data);for(let ke=0;ke<Xe.length;ke++){let Tt=Xe[ke].image[fe].image;ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,Tt.width,Tt.height,te,ae,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,le,Tt.width,Tt.height,0,te,ae,Tt.data)}}else{ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,te,ae,H[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,te,ae,H[fe]);for(let ke=0;ke<Xe.length;ke++){let et=Xe[ke];ge?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,0,0,te,ae,et.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ke+1,le,te,ae,et.image[fe])}}}b(M)&&M.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Ie.__version=he.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function Te(P,M,J,Me,he,Ie){let w=r.convert(J.format,J.colorSpace),k=r.convert(J.type),D=E(J.internalFormat,w,k,J.normalized,J.colorSpace),Z=n.get(M),I=n.get(J);if(I.__renderTarget=M,!Z.__hasExternalTextures){let H=Math.max(1,M.width>>Ie),L=Math.max(1,M.height>>Ie);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ie,D,H,L,M.depth,0,w,k,null):t.texImage2D(he,Ie,D,H,L,0,w,k,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,he,I.__webglTexture,0,He(M)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,he,I.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(P,M,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){let Me=M.depthTexture,he=Me&&Me.isDepthTexture?Me.type:null,Ie=y(M.stencilBuffer,he),w=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(M),Ie,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(M),Ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,P)}else{let Me=M.textures;for(let he=0;he<Me.length;he++){let Ie=Me[he],w=r.convert(Ie.format,Ie.colorSpace),k=r.convert(Ie.type),D=E(Ie.internalFormat,w,k,Ie.normalized,Ie.colorSpace);re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(M),D,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(M),D,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,D,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(P,M,J){let Me=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(M.depthTexture);he.__renderTarget=M;let Ie=Me?M.depthTexture.image[0]:M.depthTexture.image;(!he.__webglTexture||Ie.width!==M.width||Ie.height!==M.height)&&(Ie.width=M.width,Ie.height=M.height,M.depthTexture.needsUpdate=!0),Me?xe(M.depthTexture,0):ye(M.depthTexture,0);let w=he.__webglTexture,k=He(M),D=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Z=M.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Bi)re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,D,w,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,Z,D,w,0);else if(M.depthTexture.format===Xi)re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,D,w,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,Z,D,w,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(P){let M=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Me){let he=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Me.removeEventListener("dispose",he)};Me.addEventListener("dispose",he),M.__depthDisposeCallback=he}M.__boundDepthTexture=Me}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let Me=0;Me<6;Me++)Fe(M.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?Fe(M.__webglFramebuffer[0],P,0):Fe(M.__webglFramebuffer,P,0);else if(J){M.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Me]),M.__webglDepthbuffer[Me]===void 0)M.__webglDepthbuffer[Me]=i.createRenderbuffer(),Je(M.__webglDepthbuffer[Me],P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=M.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ie)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Je(M.__webglDepthbuffer,P,!1);else{let he=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(P,M,J){let Me=n.get(P);M!==void 0&&Te(Me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&st(P)}function rt(P){let M=P.texture,J=n.get(P),Me=n.get(M);P.addEventListener("dispose",V),U(P);let he=P.textures,Ie=P.isWebGLCubeRenderTarget===!0,w=he.length>1;if(w||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=M.version,o.memory.textures++),Ie){J.__webglFramebuffer=[];for(let k=0;k<6;k++)if(M.mipmaps.length>0){J.__webglFramebuffer[k]=[];for(let D=0;D<M.mipmaps.length;D++)J.__webglFramebuffer[k][D]=i.createFramebuffer()}else J.__webglFramebuffer[k]=i.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let k=0;k<M.mipmaps.length;k++)J.__webglFramebuffer[k]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(w)for(let k=0,D=he.length;k<D;k++){let Z=n.get(he[k]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&re(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let k=0;k<he.length;k++){let D=he[k];J.__webglColorRenderbuffer[k]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[k]);let Z=r.convert(D.format,D.colorSpace),I=r.convert(D.type),H=E(D.internalFormat,Z,I,D.normalized,D.colorSpace,P.isXRRenderTarget===!0),L=He(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,H,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,J.__webglColorRenderbuffer[k])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let k=0;k<6;k++)if(M.mipmaps.length>0)for(let D=0;D<M.mipmaps.length;D++)Te(J.__webglFramebuffer[k][D],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,D);else Te(J.__webglFramebuffer[k],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);b(M)?_(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(w){for(let k=0,D=he.length;k<D;k++){let Z=he[k],I=n.get(Z),H=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(H=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,I.__webglTexture),tt(H,Z),Te(J.__webglFramebuffer,P,Z,i.COLOR_ATTACHMENT0+k,H,0),b(Z)&&_(H)}t.unbindTexture()}else{let k=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(k=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Me.__webglTexture),tt(k,M),M.mipmaps.length>0)for(let D=0;D<M.mipmaps.length;D++)Te(J.__webglFramebuffer[D],P,M,i.COLOR_ATTACHMENT0,k,D);else Te(J.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,k,0);b(M)?_(k):M.mipmaps.length>0&&i.texParameteri(k,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&st(P)}function C(P){let M=P.textures;for(let J=0,Me=M.length;J<Me;J++){let he=M[J];if(b(he)&&he.mipmapsAutoUpdate===!0){let Ie=S(P),w=n.get(he).__webglTexture;t.bindTexture(Ie,w),_(Ie),t.unbindTexture()}}}let de=[];function Le(P){if(P.samples>0){if(re(P)===!1){let M=P.textures,J=P.width,Me=P.height,he=i.COLOR_BUFFER_BIT,Ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,w=n.get(P),k=M.length>1;if(k)for(let Z=0;Z<M.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let Z=0;Z<M.length;Z++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),k){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,w.__webglColorRenderbuffer[Z]);let I=n.get(M[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,J,Me,0,0,J,Me,he,i.NEAREST),c===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+Z),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&de.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),k)for(let Z=0;Z<M.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,w.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,w.__webglColorRenderbuffer[Z]);let I=n.get(M[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function He(P){return Math.min(s.maxSamples,P.samples)}function re(P){let M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ye(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function Ae(P,M){let J=P.colorSpace,Me=P.format,he=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==vs&&J!==Qt&&(St.getTransfer(J)===Dt?(Me!==Kt||he!==Yn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",J)),M}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=ce,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=ye,this.setTexture2DArray=Se,this.setTexture3D=Re,this.setTextureCube=xe,this.rebindTextures=ze,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=re,this.dispose=z}function pb(i,e){function t(n,s=Qt){let r,o=St.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Kt)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===_o)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===bo||n===Mo||n===So||n===wo)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Ml||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===El||n===Cl||n===Rl||n===To||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cl)return r.COMPRESSED_R11_EAC;if(n===Rl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===To)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ll||n===Nl||n===Dl||n===Fl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===Zl||n===Ao||n===Jl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,Jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new Jh,m={},x=t.getContextAttributes(),b=null,_=null,S=[],E=[],y=new Ee,T=null,U=null,R=new Nn;R.viewport=new qt;let N=new Nn;N.viewport=new qt;let V=[R,N],q=new ul,F=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ye=S[K];return ye===void 0&&(ye=new ir,S[K]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(K){let ye=S[K];return ye===void 0&&(ye=new ir,S[K]=ye),ye.getGripSpace()},this.getHand=function(K){let ye=S[K];return ye===void 0&&(ye=new ir,S[K]=ye),ye.getHandSpace()};function G(K){let ye=E.indexOf(K.inputSource);if(ye===-1)return;let Se=S[ye];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let K=0;K<S.length;K++){let ye=E[K];ye!==null&&(E[K]=null,S[K].disconnect(ye))}F=null,z=null,p.reset();for(let K in m)delete m[K];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),U!==null){let K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Re=null,xe=null;x.depth&&(xe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?Xi:Bi,Re=x.stencil?As:ui);let Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new mn(u.textureWidth,u.textureHeight,{format:Kt,type:Yn,depthTexture:new Gi(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new mn(f.framebufferWidth,f.framebufferHeight,{format:Kt,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(K){for(let ye=0;ye<K.removed.length;ye++){let Se=K.removed[ye],Re=E.indexOf(Se);Re>=0&&(E[Re]=null,S[Re].disconnect(Se))}for(let ye=0;ye<K.added.length;ye++){let Se=K.added[ye],Re=E.indexOf(Se);if(Re===-1){for(let Ce=0;Ce<S.length;Ce++)if(Ce>=E.length){E.push(Se),Re=Ce;break}else if(E[Ce]===null){E[Ce]=Se,Re=Ce;break}if(Re===-1)break}let xe=S[Re];xe&&xe.connect(Se)}}function O(K,ye){ye===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ye.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ye=K.near,Se=K.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),q.near=N.near=R.near=ye,q.far=N.far=R.far=Se,(F!==q.near||z!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),F=q.near,z=q.far),q.layers.mask=K.layers.mask|6,R.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;let Re=K.parent,xe=q.cameras;O(q,Re);for(let Ce=0;Ce<xe.length;Ce++)O(xe[Ce],Re);q.projectionMatrix.copy(R.projectionMatrix),q.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,q,Re)};function Y(K,ye,Se){Se===null?K.matrix.copy(ye.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ye.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ye.projectionMatrix),K.projectionMatrixInverse.copy(ye.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=er*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(K){return m[K]};let $=null;function ve(K,ye){if(h=ye.getViewerPose(l||o),g=ye,h!==null){let Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Re=!1;Se.length!==q.cameras.length&&(q.cameras.length=0,Re=!0);for(let Ne=0;Ne<Se.length;Ne++){let tt=Se[Ne],qe=null;if(f!==null)qe=f.getViewport(tt);else{let be=d.getViewSubImage(u,tt);qe=be.viewport,Ne===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let ue=V[Ne];ue===void 0&&(ue=new Nn,ue.layers.enable(Ne),ue.viewport=new qt,V[Ne]=ue),ue.matrix.fromArray(tt.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(tt.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(qe.x,qe.y,qe.width,qe.height),Ne===0&&(q.matrix.copy(ue.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Re===!0&&q.cameras.push(ue)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Ne=d.getDepthInformation(Se[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Ne=0;Ne<Se.length;Ne++){let tt=Se[Ne].camera;if(tt){let qe=m[tt];qe||(qe=new to,m[tt]=qe);let ue=d.getCameraImage(tt);qe.sourceTexture=ue}}}}for(let Se=0;Se<S.length;Se++){let Re=E[Se],xe=S[Se];Re!==null&&xe!==void 0&&xe.update(Re,ye,l||o)}$&&$(K,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),g=null}let ce=new ep;ce.setAnimationLoop(ve),this.setAnimationLoop=function(K){$=K},this.dispose=function(){}}},vb=new Rt,hp=new ft;hp.set(-1,0,0,0,1,0,0,0,1);function yb(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Bh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$t&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$t&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),b=x.envMap,_=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$t&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xb(i,e,t,n){let s={},r={};function o(x,b){let _=b.program;n.uniformBlockBinding(x,_,s[x.id])}function a(x,b){let _=s[x.id];_===void 0&&(g(x),_=c(x),s[x.id]=_,x.addEventListener("dispose",p));let S=b.program;n.updateUBOMapping(x,S);let E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){let b=i.createBuffer(),_=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){let b=s[x.id],_=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,y=_.length;E<y;E++){let T=_[E];if(Array.isArray(T))for(let U=0,R=T.length;U<R;U++)h(T[U],E,U,S);else h(T,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,_,S){if(u(x,b,_,S)===!0){let E=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let U=0;U<y.length;U++){let R=y[U],N=v(R,!0);d(R,x.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function d(x,b,_){typeof x=="number"||typeof x=="boolean"?b[_]=x:x.isMatrix3?(b[_]=x.elements[0],b[_+1]=x.elements[1],b[_+2]=x.elements[2],b[_+3]=0,b[_+4]=x.elements[3],b[_+5]=x.elements[4],b[_+6]=x.elements[5],b[_+7]=0,b[_+8]=x.elements[6],b[_+9]=x.elements[7],b[_+10]=x.elements[8],b[_+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-_),_):x.toArray(b,_)}function u(x,b,_,S){let E=x.value,y=b+"_"+_;if(Array.isArray(E)){S[y]===void 0&&(S[y]=[]);let T=S[y],U=!1;for(let R=0;R<E.length;R++)f(E[R],T,R)===!0&&(U=!0);return U}return f(E,S,y)}function f(x,b,_){if(b[_]===void 0)return typeof x=="number"||typeof x=="boolean"?b[_]=x:ArrayBuffer.isView(x)?b[_]=x.slice():b[_]=x.clone(),!0;{let S=b[_];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return b[_]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let b=x.uniforms,_=0,S=16;for(let y=0,T=b.length;y<T;y++){let U=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,N=U.length;R<N;R++){let V=U[R],q=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(b[y])||Array.isArray(V.value),z=_;for(let W=0,j=q.length;W<j;W++){let O=q[W],Y=v(O,F),$=_%S,ve=$%Y.boundary,ce=$+ve;_+=ve,ce!==0&&S-ce<Y.storage&&(_+=S-ce),W===0&&(z=_),_+=Y.storage}let G=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new G((_-z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=z}}let E=_%S;return E>0&&(_+=S-E),x.__size=_,x.__cache={},this}function v(x,b){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=16,_.storage=48):x.isMatrix4?(_.boundary=16,_.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(_.boundary=16,_.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(x){let b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function bb(){return wi===null&&(wi=new bi(_b,16,16,ss,fi),wi.name="DFG_LUT",wi.minFilter=Xt,wi.magFilter=Xt,wi.wrapS=vi,wi.wrapT=vi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var ec=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Yn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([_l,xl,yl]),m=new Set([Yn,ui,gr,As,gl,vl]),x=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},S=null,E=null,y=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,V=null,q=null,F=null,z=null;this._outputColorSpace=Yt;let G=0,W=0,j=null,O=-1,Y=null,$=new qt,ve=new qt,ce=null,K=new mt(0),ye=0,Se=t.width,Re=t.height,xe=1,Ce=null,it=null,Ne=new qt(0,0,Se,Re),tt=new qt(0,0,Se,Re),qe=!1,ue=new ys,be=new Wa,_e=!1,we=!1,Te=new Rt,Je=new B,Fe=new qt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function rt(){return j===null?xe:1}let C=n;function de(A,X){return t.getContext(A,X)}let Le,He,re,Ye,Ae,We,P,M,J,Me,he,Ie,w,k,D,Z,I,H,L,te,ae,le,ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),C===null){let X="webgl2";if(C=de(X,A),C===null)throw de(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(A){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ht("WebGLRenderer: "+A.message),A}function Be(){Le=new Lx(C),Le.init(),ae=new pb(C,Le),He=new bx(C,Le,e,ae),re=new db(C,Le),He.reversedDepthBuffer&&u&&re.buffers.depth.setReversed(!0),q=C.createFramebuffer(),F=C.createFramebuffer(),z=C.createFramebuffer(),Ye=new Fx(C),Ae=new K_,We=new fb(C,Le,re,Ae,He,ae,Ye),P=new Ix(R),M=new O0(C),le=new xx(C,M),J=new Nx(C,M,Ye,le),Me=new Ox(C,J,M,le,Ye),H=new Ux(C,He,We),D=new Mx(Ae),he=new j_(R,P,Le,He,le,D),Ie=new yb(R,Ae),w=new eb,k=new ob(Le),I=new yx(R,P,re,Me,g,c),Z=new ub(R,Me,He),ge=new xb(C,Ye,He,re),L=new _x(C,Le,Ye),te=new Dx(C,Le,Ye),Ye.programs=he.programs,R.capabilities=He,R.extensions=Le,R.properties=Ae,R.renderLists=w,R.shadowMap=Z,R.state=re,R.info=Ye}v!==Yn&&(U=new kx(v,t.width,t.height,a,s,r));let se=new jh(R,C);this.xr=se,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(Se,Re,!1))},this.getSize=function(A){return A.set(Se,Re)},this.setSize=function(A,X,oe=!0){if(se.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,Re=X,t.width=Math.floor(A*xe),t.height=Math.floor(X*xe),oe===!0&&(t.style.width=A+"px",t.style.height=X+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(Se*xe,Re*xe).floor()},this.setDrawingBufferSize=function(A,X,oe){Se=A,Re=X,xe=oe,t.width=Math.floor(A*oe),t.height=Math.floor(X*oe),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===Yn){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(Ne)},this.setViewport=function(A,X,oe,Q){A.isVector4?Ne.set(A.x,A.y,A.z,A.w):Ne.set(A,X,oe,Q),re.viewport($.copy(Ne).multiplyScalar(rt()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,X,oe,Q){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,X,oe,Q),re.scissor(ve.copy(tt).multiplyScalar(rt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){re.setScissorTest(qe=A)},this.setOpaqueSort=function(A){Ce=A},this.setTransparentSort=function(A){it=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,oe=!0){let Q=0;if(A){let ee=!1;if(j!==null){let Oe=j.texture.format;ee=p.has(Oe)}if(ee){let Oe=j.texture.type,Ze=m.has(Oe),De=I.getClearColor(),Ve=I.getClearAlpha(),Qe=De.r,pt=De.g,bt=De.b;Ze?(x[0]=Qe,x[1]=pt,x[2]=bt,x[3]=Ve,C.clearBufferuiv(C.COLOR,0,x)):(b[0]=Qe,b[1]=pt,b[2]=bt,b[3]=Ve,C.clearBufferiv(C.COLOR,0,b))}else Q|=C.COLOR_BUFFER_BIT}X&&(Q|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(Q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&C.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),I.dispose(),w.dispose(),k.dispose(),We.dispose(),Ae.dispose(),P.dispose(),Me.dispose(),J.dispose(),le.dispose(),ge.dispose(),he.dispose(),se.dispose(),se.removeEventListener("sessionstart",mi),se.removeEventListener("sessionend",Gn),ne.stop()};function me(A){A.preventDefault(),Nh("WebGLRenderer: Context Lost."),N=!0}function Xe(){Nh("WebGLRenderer: Context Restored."),N=!1;let A=Ye.autoReset,X=Z.enabled,oe=Z.autoUpdate,Q=Z.needsUpdate,ee=Z.type;Be(),Ye.autoReset=A,Z.enabled=X,Z.autoUpdate=oe,Z.needsUpdate=Q,Z.type=ee}function fe(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ke(A){let X=A.target;X.removeEventListener("dispose",ke),et(X)}function et(A){Tt(A),Ae.remove(A)}function Tt(A){let X=Ae.get(A).programs;X!==void 0&&(X.forEach(function(oe){he.releaseProgram(oe)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,oe,Q,ee,Oe){X===null&&(X=st);let Ze=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=ii(A,X,oe,Q,ee);re.setMaterial(Q,Ze);let Ve=oe.index,Qe=1;if(Q.wireframe===!0){if(Ve=J.getWireframeAttribute(oe),Ve===void 0)return;Qe=2}let pt=oe.drawRange,bt=oe.attributes.position,je=pt.start*Qe,Mt=(pt.start+pt.count)*Qe;Oe!==null&&(je=Math.max(je,Oe.start*Qe),Mt=Math.min(Mt,(Oe.start+Oe.count)*Qe)),Ve!==null?(je=Math.max(je,0),Mt=Math.min(Mt,Ve.count)):bt!=null&&(je=Math.max(je,0),Mt=Math.min(Mt,bt.count));let Zt=Mt-je;if(Zt<0||Zt===1/0)return;le.setup(ee,Q,De,oe,Ve);let Bt,Ut=L;if(Ve!==null&&(Bt=M.get(Ve),Ut=te,Ut.setIndex(Bt)),ee.isMesh)Q.wireframe===!0?(re.setLineWidth(Q.wireframeLinewidth*rt()),Ut.setMode(C.LINES)):Ut.setMode(C.TRIANGLES);else if(ee.isLine){let xn=Q.linewidth;xn===void 0&&(xn=1),re.setLineWidth(xn*rt()),ee.isLineSegments?Ut.setMode(C.LINES):ee.isLineLoop?Ut.setMode(C.LINE_LOOP):Ut.setMode(C.LINE_STRIP)}else ee.isPoints?Ut.setMode(C.POINTS):ee.isSprite&&Ut.setMode(C.TRIANGLES);if(ee.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Ut.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let xn=ee._multiDrawStarts,Ke=ee._multiDrawCounts,Ln=ee._multiDrawCount,It=Ve?M.get(Ve).bytesPerElement:1,us=Ae.get(Q).currentProgram.getUniforms();for(let _n=0;_n<Ln;_n++)us.setValue(C,"_gl_DrawID",_n),Ut.render(xn[_n]/It,Ke[_n])}else if(ee.isInstancedMesh)Ut.renderInstances(je,Zt,ee.count);else if(oe.isInstancedBufferGeometry){let xn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ke=Math.min(oe.instanceCount,xn);Ut.renderInstances(je,Zt,Ke)}else Ut.render(je,Zt)};function sn(A,X,oe,Q){V!==null&&A.isNodeMaterial&&V.setObject(Q,A),_e===!0&&D.setState(A,oe,!1),A.transparent===!0&&A.side===wt&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,Lt(A,X,Q),A.side=Si,A.needsUpdate=!0,Lt(A,X,Q),A.side=wt):Lt(A,X,Q)}this.compile=function(A,X,oe=null){oe===null&&(oe=A),V!==null&&V.renderStart(A,X,oe),E=k.get(oe),E.init(X),T.push(E),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),A!==oe&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),we=this.localClippingEnabled,_e=D.init(this.clippingPlanes,we),_e===!0&&D.setGlobalState(this.clippingPlanes,X),V!==null&&Z.render(E.state.shadowsArray,oe,X);let Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let Ze=0;Ze<Oe.length;Ze++){let De=Oe[Ze];sn(De,oe,X,ee),Q.add(De)}else sn(Oe,oe,X,ee),Q.add(Oe)}),E=T.pop(),V!==null&&V.renderEnd(),Q},this.compileAsync=function(A,X,oe=null){let Q=this.compile(A,X,oe);return new Promise(ee=>{function Oe(){if(Q.forEach(function(Ze){let Ve=Ae.get(Ze).currentProgram;(Ve===void 0||Ve.isReady())&&Q.delete(Ze)}),Q.size===0){ee(A);return}setTimeout(Oe,10)}Le.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let kt=null;function Fn(A){kt&&kt(A)}function mi(){ne.stop()}function Gn(){ne.start()}let ne=new ep;ne.setAnimationLoop(Fn),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(A){kt=A,se.setAnimationLoop(A),A===null?ne.stop():ne.start()},se.addEventListener("sessionstart",mi),se.addEventListener("sessionend",Gn),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(A,X);let oe=se.enabled===!0&&se.isPresenting===!0,Q=U!==null&&(j===null||oe)&&U.begin(R,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,X,j),E=k.get(A,T.length),E.init(X),E.state.textureUnits=We.getTextureUnits(),T.push(E),Te.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?be.setFromArrayCamera(X):ue.setFromProjectionMatrix(Te,Jn,X.reversedDepth),we=this.localClippingEnabled,_e=D.init(this.clippingPlanes,we),S=w.get(A,y.length),S.init(),y.push(S),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ze=R.xr.getDepthSensingMesh();Ze!==null&&pe(Ze,X,-1/0,R.sortObjects)}pe(A,X,0,R.sortObjects),S.finish(),V!==null&&V.updateLights(E.state.lightsArray),R.sortObjects===!0&&S.sort(Ce,it),ze=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ze&&I.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&D.beginShadows();let ee=E.state.shadowsArray;if(Z.render(ee,A,X),_e===!0&&D.endShadows(),(Q&&U.hasRenderPass())===!1){let Ze=S.opaque,De=S.transmissive;if(E.setupLights(),X.isArrayCamera){let Ve=X.cameras;if(De.length>0)for(let Qe=0,pt=Ve.length;Qe<pt;Qe++){let bt=Ve[Qe];ot(Ze,De,A,bt)}ze&&I.render(A);for(let Qe=0,pt=Ve.length;Qe<pt;Qe++){let bt=Ve[Qe];Ue(S,A,bt,bt.viewport)}}else De.length>0&&ot(Ze,De,A,X),ze&&I.render(A),Ue(S,A,X)}j!==null&&W===0&&(We.updateMultisampleRenderTarget(j),We.updateRenderTargetMipmap(j)),Q&&U.end(R),A.isScene===!0&&A.onAfterRender(R,A,X),le.resetDefaultState(),O=-1,Y=null,T.pop(),T.length>0?(E=T[T.length-1],We.setTextureUnits(E.state.textureUnits),_e===!0&&D.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,V!==null&&V.renderEnd()};function pe(A,X,oe,Q){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Ze=X.isArrayCamera?be:ue;if(!A.frustumCulled||A.intersectsFrustum(Ze)){Q&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);let De=Me.update(A),Ve=A.material;Ve.visible&&S.push(A,De,Ve,oe,Fe.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Ze=X.isArrayCamera?be:ue;if(!A.frustumCulled||A.intersectsFrustum(Ze)){let De=Me.update(A),Ve=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Fe.copy(De.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(Ve)){let Qe=De.groups;for(let pt=0,bt=Qe.length;pt<bt;pt++){let je=Qe[pt],Mt=Ve[je.materialIndex];Mt&&Mt.visible&&S.push(A,De,Mt,oe,Fe.z,je,X)}}else Ve.visible&&S.push(A,De,Ve,oe,Fe.z,null,X)}}}let Oe=A.children;for(let Ze=0,De=Oe.length;Ze<De;Ze++)pe(Oe[Ze],X,oe,Q)}function Ue(A,X,oe,Q){let{opaque:ee,transmissive:Oe,transparent:Ze}=A;E.setupLightsView(oe),_e===!0&&D.setGlobalState(R.clippingPlanes,oe),Q&&re.viewport($.copy(Q)),ee.length>0&&gt(ee,X,oe),Oe.length>0&&gt(Oe,X,oe),Ze.length>0&&gt(Ze,X,oe),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function ot(A,X,oe,Q){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let je=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new mn(1,1,{generateMipmaps:!0,type:je?fi:Yn,minFilter:ei,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Oe=E.state.transmissionRenderTarget[Q.id],Ze=Q.viewport||$;Oe.setSize(Ze.z*R.transmissionResolutionScale,Ze.w*R.transmissionResolutionScale);let De=R.getRenderTarget(),Ve=R.getActiveCubeFace(),Qe=R.getActiveMipmapLevel();R.setRenderTarget(Oe),R.getClearColor(K),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),ze&&I.render(oe);let pt=R.toneMapping;R.toneMapping=Qn;let bt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),_e===!0&&D.setGlobalState(R.clippingPlanes,Q),gt(A,oe,Q),We.updateMultisampleRenderTarget(Oe),We.updateRenderTargetMipmap(Oe),Le.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Mt=0,Zt=X.length;Mt<Zt;Mt++){let Bt=X[Mt],{object:Ut,geometry:xn,material:Ke,group:Ln}=Bt;if(Ke.side===wt&&Ut.layers.test(Q.layers)){let It=Ke.side;Ke.side=$t,Ke.needsUpdate=!0,_t(Ut,oe,Q,xn,Ke,Ln),Ke.side=It,Ke.needsUpdate=!0,je=!0}}je===!0&&(We.updateMultisampleRenderTarget(Oe),We.updateRenderTargetMipmap(Oe))}R.setRenderTarget(De,Ve,Qe),R.setClearColor(K,ye),bt!==void 0&&(Q.viewport=bt),R.toneMapping=pt}function gt(A,X,oe){let Q=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Oe=A.length;ee<Oe;ee++){let Ze=A[ee],{object:De,geometry:Ve,group:Qe}=Ze,pt=Ze.material;pt.allowOverride===!0&&Q!==null&&(pt=Q),De.layers.test(oe.layers)&&_t(De,X,oe,Ve,pt,Qe)}}function _t(A,X,oe,Q,ee,Oe){V!==null&&ee.isNodeMaterial&&V.setObject(A,ee),A.onBeforeRender(R,X,oe,Q,ee,Oe),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(R,X,oe,Q,A,Oe),ee.transparent===!0&&ee.side===wt&&ee.forceSinglePass===!1?(ee.side=$t,ee.needsUpdate=!0,R.renderBufferDirect(oe,X,Q,ee,A,Oe),ee.side=Si,ee.needsUpdate=!0,R.renderBufferDirect(oe,X,Q,ee,A,Oe),ee.side=wt):R.renderBufferDirect(oe,X,Q,ee,A,Oe),A.onAfterRender(R,X,oe,Q,ee,Oe)}function At(A){let X=0;for(let oe of A)oe.texture!==null&&X++;return X}function Lt(A,X,oe){X.isScene!==!0&&(X=st);let Q=Ae.get(A),ee=E.state.lights,Oe=E.state.shadowsArray,Ze=ee.state.version,De=he.getParameters(A,ee.state,Oe,X,oe,E.state.lightProbeGridArray),Ve=he.getProgramCacheKey(De),Qe=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;let pt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=P.get(A.envMap||Q.environment,pt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",ke),Qe=new Map,Q.programs=Qe,Q.programVariants=new Map);let bt=Qe.get(Ve);if(bt!==void 0){if(Q.currentProgram===bt&&Q.lightsStateVersion===Ze)return rn(A,De),bt}else De.uniforms=he.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,oe,De),A.onBeforeCompile(De,R),bt=he.acquireProgram(De,Ve),Qe.set(Ve,bt),Q.uniforms=De.uniforms;let je=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(je.clippingPlanes=D.uniform),rn(A,De),Q.needsLights=$o(A),Q.lightsStateVersion=Ze,Q.needsLights&&(je.ambientLightColor.value=ee.state.ambient,je.lightProbe.value=ee.state.probe,je.sunLights.value=ee.state.sun,je.sunLightShadows.value=ee.state.sunShadow,je.directionalLights.value=ee.state.directional,je.directionalLightShadows.value=ee.state.directionalShadow,je.spotLights.value=ee.state.spot,je.spotLightShadows.value=ee.state.spotShadow,je.rectAreaLights.value=ee.state.rectArea,je.ltc_1.value=ee.state.rectAreaLTC1,je.ltc_2.value=ee.state.rectAreaLTC2,je.pointLights.value=ee.state.point,je.pointLightShadows.value=ee.state.pointShadow,je.hemisphereLights.value=ee.state.hemi,je.sunShadowMatrix.value=ee.state.sunShadowMatrix,je.sunShadowCascade.value=ee.state.sunShadowCascade,je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,je.spotLightMatrix.value=ee.state.spotLightMatrix,je.spotLightMap.value=ee.state.spotLightMap,je.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=At(E.state.lightProbeGridArray),Q.currentProgram=bt,Q.uniformsList=null,bt}function In(A,X,oe,Q,ee){let Oe=Ae.get(A),Ze=Oe.currentProgram.id+","+Q+","+ee,De=Oe.programVariants.get(Ze);return De===void 0?(De=Lt(A,X,oe),Oe.programVariants.set(Ze,De)):(Oe.currentProgram=De,Oe.uniformsList=null,Oe.outputColorSpace=Q,Oe.toneMapping=ee),De}function fn(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=vr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function rn(A,X){let oe=Ae.get(A);oe.outputColorSpace=X.outputColorSpace,oe.batching=X.batching,oe.batchingColor=X.batchingColor,oe.instancing=X.instancing,oe.instancingColor=X.instancingColor,oe.instancingMorph=X.instancingMorph,oe.skinning=X.skinning,oe.morphTargets=X.morphTargets,oe.morphNormals=X.morphNormals,oe.morphColors=X.morphColors,oe.morphTargetsCount=X.morphTargetsCount,oe.numClippingPlanes=X.numClippingPlanes,oe.numIntersection=X.numClipIntersection,oe.vertexAlphas=X.vertexAlphas,oe.vertexTangents=X.vertexTangents,oe.toneMapping=X.toneMapping}function ii(A,X,oe,Q,ee){X.isScene!==!0&&(X=st),We.resetTextureUnits();let Oe=X.fog,Ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,De=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:St.workingColorSpace,Ve=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Qe=P.get(Q.envMap||Ze,Ve),pt=Q.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,bt=!!oe.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),je=!!oe.morphAttributes.position,Mt=!!oe.morphAttributes.normal,Zt=!!oe.morphAttributes.color,Bt=Qn;Q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Bt=R.toneMapping);let Ut=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,xn=Ut!==void 0?Ut.length:0,Ke=Ae.get(Q),Ln=E.state.lights;if(_e===!0&&(we===!0||A!==Y)){let Ht=A===Y&&Q.id===O;D.setState(Q,A,Ht)}let It=!1,us=!1;Q.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Ln.state.version||ee.isBatchedMesh&&Ke.batching===!1||!ee.isBatchedMesh&&Ke.batching===!0||ee.isBatchedMesh&&Ke.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ke.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ke.instancing===!1||!ee.isInstancedMesh&&Ke.instancing===!0||ee.isSkinnedMesh&&Ke.skinning===!1||!ee.isSkinnedMesh&&Ke.skinning===!0||ee.isInstancedMesh&&Ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ke.instancingMorph===!1&&ee.morphTexture!==null||Ke.envMap!==Qe||Q.fog===!0&&Ke.fog!==Oe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==D.numPlanes||Ke.numIntersection!==D.numIntersection)||Ke.vertexAlphas!==pt||Ke.vertexTangents!==bt||Ke.morphTargets!==je||Ke.morphNormals!==Mt||Ke.morphColors!==Zt||Ke.morphTargetsCount!==xn||Ke.numLightProbeGrids!==At(E.state.lightProbeGridArray)?It=!0:(Ke.outputColorSpace!==De||Ke.toneMapping!==Bt)&&(us=!0):(It=!0,Ke.__version=Q.version);let _n=Ke.currentProgram;(It===!0||us===!0)&&(_n=us===!0?In(Q,X,ee,De,Bt):Lt(Q,X,ee),V&&Q.isNodeMaterial&&V.onUpdateProgram(Q,_n,Ke));let Zo=!1,$i=!1,ds=!1,Ct=_n.getUniforms(),pn=Ke.uniforms;if(re.useProgram(_n.program)&&(Zo=!0,$i=!0,ds=!0),Q.id!==O&&(O=Q.id,$i=!0),Zo||Y!==A){re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ct.setValue(C,"projectionMatrix",A.projectionMatrix),Ct.setValue(C,"viewMatrix",A.matrixWorldInverse);let un=Ct.map.cameraPosition;un!==void 0&&un.setValue(C,Je.setFromMatrixPosition(A.matrixWorld)),He.logarithmicDepthBuffer&&Ct.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ct.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,$i=!0,ds=!0)}if(Ke.needsLights&&(Ln.state.sunShadowMap.length>0&&Ct.setValue(C,"sunShadowMap",Ln.state.sunShadowMap,We),Ln.state.directionalShadowMap.length>0&&Ct.setValue(C,"directionalShadowMap",Ln.state.directionalShadowMap,We),Ln.state.spotShadowMap.length>0&&Ct.setValue(C,"spotShadowMap",Ln.state.spotShadowMap,We),Ln.state.pointShadowMap.length>0&&Ct.setValue(C,"pointShadowMap",Ln.state.pointShadowMap,We)),ee.isSkinnedMesh){Ct.setOptional(C,ee,"bindMatrix"),Ct.setOptional(C,ee,"bindMatrixInverse");let Ht=ee.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Ct.setValue(C,"boneTexture",Ht.boneTexture,We))}ee.isBatchedMesh&&(Ct.setOptional(C,ee,"batchingTexture"),Ct.setValue(C,"batchingTexture",ee._matricesTexture,We),Ct.setOptional(C,ee,"batchingIdTexture"),Ct.setValue(C,"batchingIdTexture",ee._indirectTexture,We),Ct.setOptional(C,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ct.setValue(C,"batchingColorTexture",ee._colorsTexture,We));let si=oe.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&H.update(ee,oe,_n),($i||Ke.receiveShadow!==ee.receiveShadow)&&(Ke.receiveShadow=ee.receiveShadow,Ct.setValue(C,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(pn.envMapIntensity.value=X.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=bb()),$i){if(Ct.setValue(C,"toneMappingExposure",R.toneMappingExposure),Ke.needsLights&&Yi(pn,ds),Oe&&Q.fog===!0&&Ie.refreshFogUniforms(pn,Oe),Ie.refreshMaterialUniforms(pn,Q,xe,Re,E.state.transmissionRenderTarget[A.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Ht=_,un=0;for(let Ii of E.state.lightProbeGridArray)Ii.texture!==null&&(Ht.textures[un]=Ii.texture,Ht.min[un]=Ii.boundingBox.min,Ht.max[un]=Ii.boundingBox.max,Ht.resolution[un]=Ii.resolution,un++);for(let Ii in Ht)Ht[Ii].length=un;pn.probesSH.value=Ht.textures,pn.probesMin.value=Ht.min,pn.probesMax.value=Ht.max,pn.probesResolution.value=Ht.resolution}vr.upload(C,fn(Ke),pn,We)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(vr.upload(C,fn(Ke),pn,We),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ct.setValue(C,"center",ee.center),Ct.setValue(C,"modelViewMatrix",ee.modelViewMatrix),Ct.setValue(C,"normalMatrix",ee.normalMatrix),Ct.setValue(C,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Ht=Q.uniformsGroups;for(let un=0,Ii=Ht.length;un<Ii;un++){let ju=Ht[un];ge.update(ju,_n),ge.bind(ju,_n)}}return _n}function Yi(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function $o(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,X,oe){let Q=Ae.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ae.get(A.texture).__webglTexture=X,Ae.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:oe,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let oe=Ae.get(A);oe.__webglFramebuffer=X,oe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,oe=0){j=A,G=X,W=oe;let Q=null,ee=!1,Oe=!1;if(A){let De=Ae.get(A);if(De.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(C.FRAMEBUFFER,De.__webglFramebuffer),$.copy(A.viewport),ve.copy(A.scissor),ce=A.scissorTest,re.viewport($),re.scissor(ve),re.setScissorTest(ce),O=-1;return}else if(De.__webglFramebuffer===void 0)We.setupRenderTarget(A);else if(De.__hasExternalTextures)We.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let pt=A.depthTexture;if(De.__boundDepthTexture!==pt){if(pt!==null&&Ae.has(pt)&&(A.width!==pt.image.width||A.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);let Qe=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[X])?Q=Qe[X][oe]:Q=Qe[X],ee=!0):A.samples>0&&We.useMultisampledRTT(A)===!1?Q=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?Q=Qe[oe]:Q=Qe,$.copy(A.viewport),ve.copy(A.scissor),ce=A.scissorTest}else $.copy(Ne).multiplyScalar(xe).floor(),ve.copy(tt).multiplyScalar(xe).floor(),ce=qe;if(oe!==0&&(Q=q),re.bindFramebuffer(C.FRAMEBUFFER,Q)&&re.drawBuffers(A,Q),re.viewport($),re.scissor(ve),re.setScissorTest(ce),ee){let De=Ae.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+X,De.__webglTexture,oe)}else if(Oe){let De=X;for(let Ve=0;Ve<A.textures.length;Ve++){let Qe=Ae.get(A.textures[Ve]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ve,Qe.__webglTexture,oe,De)}}else if(A!==null&&oe!==0){let De=Ae.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,De.__webglTexture,oe)}O=-1};function Fr(A){let X=Ae.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=He.textureFormatReadable(A.format),X.__typeReadable=He.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,oe,Q,ee,Oe,Ze,De=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){re.bindFramebuffer(C.FRAMEBUFFER,Ve);try{let Qe=A.textures[De],pt=Qe.format,bt=Qe.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De);let je=Fr(Qe);if(je.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Q&&oe>=0&&oe<=A.height-ee&&C.readPixels(X,oe,Q,ee,ae.convert(pt),ae.convert(bt),Oe)}finally{let Qe=j!==null?Ae.get(j).__webglFramebuffer:null;re.bindFramebuffer(C.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,X,oe,Q,ee,Oe,Ze,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(Ve=Ve[Ze],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(X>=0&&X<=A.width-Q&&oe>=0&&oe<=A.height-ee){re.bindFramebuffer(C.FRAMEBUFFER,Ve);let Qe=A.textures[De],pt=Qe.format,bt=Qe.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+De);let je=Fr(Qe);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Mt),C.bufferData(C.PIXEL_PACK_BUFFER,Oe.byteLength,C.STREAM_READ),C.readPixels(X,oe,Q,ee,ae.convert(pt),ae.convert(bt),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let Zt=j!==null?Ae.get(j).__webglFramebuffer:null;re.bindFramebuffer(C.FRAMEBUFFER,Zt);let Bt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await bf(C,Bt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Mt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Oe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Mt),C.deleteSync(Bt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,oe=0){let Q=Math.pow(2,-oe),ee=Math.floor(A.image.width*Q),Oe=Math.floor(A.image.height*Q),Ze=X!==null?X.x:0,De=X!==null?X.y:0;We.setTexture2D(A,0),C.copyTexSubImage2D(C.TEXTURE_2D,oe,0,0,Ze,De,ee,Oe),re.unbindTexture()},this.copyTextureToTexture=function(A,X,oe=null,Q=null,ee=0,Oe=0){let Ze,De,Ve,Qe,pt,bt,je,Mt,Zt,Bt=A.isCompressedTexture?A.mipmaps[Oe]:A.image;if(oe!==null)Ze=oe.max.x-oe.min.x,De=oe.max.y-oe.min.y,Ve=oe.isBox3?oe.max.z-oe.min.z:1,Qe=oe.min.x,pt=oe.min.y,bt=oe.isBox3?oe.min.z:0;else{let Ct=Math.pow(2,-ee);Ze=Math.floor(Bt.width*Ct),De=Math.floor(Bt.height*Ct),A.isDataArrayTexture?Ve=Bt.depth:A.isData3DTexture?Ve=Math.floor(Bt.depth*Ct):Ve=1,Qe=0,pt=0,bt=0}Q!==null?(je=Q.x,Mt=Q.y,Zt=Q.z):(je=0,Mt=0,Zt=0);let Ut=ae.convert(X.format),xn=ae.convert(X.type),Ke;X.isData3DTexture?(We.setTexture3D(X,0),Ke=C.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(We.setTexture2DArray(X,0),Ke=C.TEXTURE_2D_ARRAY):(We.setTexture2D(X,0),Ke=C.TEXTURE_2D),re.activeTexture(C.TEXTURE0),re.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,X.flipY),re.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),re.pixelStorei(C.UNPACK_ALIGNMENT,X.unpackAlignment);let Ln=re.getParameter(C.UNPACK_ROW_LENGTH),It=re.getParameter(C.UNPACK_IMAGE_HEIGHT),us=re.getParameter(C.UNPACK_SKIP_PIXELS),_n=re.getParameter(C.UNPACK_SKIP_ROWS),Zo=re.getParameter(C.UNPACK_SKIP_IMAGES);re.pixelStorei(C.UNPACK_ROW_LENGTH,Bt.width),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bt.height),re.pixelStorei(C.UNPACK_SKIP_PIXELS,Qe),re.pixelStorei(C.UNPACK_SKIP_ROWS,pt),re.pixelStorei(C.UNPACK_SKIP_IMAGES,bt);let $i=A.isDataArrayTexture||A.isData3DTexture,ds=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Ct=Ae.get(A),pn=Ae.get(X),si=Ae.get(Ct.__renderTarget),Ht=Ae.get(pn.__renderTarget);re.bindFramebuffer(C.READ_FRAMEBUFFER,si.__webglFramebuffer),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let un=0;un<Ve;un++)$i&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,ee,bt+un),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(X).__webglTexture,Oe,Zt+un)),C.blitFramebuffer(Qe,pt,Qe+Ze,pt+De,je,Mt,je+Ze,Mt+De,C.DEPTH_BUFFER_BIT,C.NEAREST);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Ae.has(A)){let Ct=Ae.get(A),pn=Ae.get(X);re.bindFramebuffer(C.READ_FRAMEBUFFER,F),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let si=0;si<Ve;si++)$i?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ct.__webglTexture,ee,bt+si):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ct.__webglTexture,ee),ds?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,Oe,Zt+si):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,Oe),ee!==0?C.blitFramebuffer(Qe,pt,Qe+Ze,pt+De,je,Mt,je+Ze,Mt+De,C.COLOR_BUFFER_BIT,C.NEAREST):ds?C.copyTexSubImage3D(Ke,Oe,je,Mt,Zt+si,Qe,pt,Ze,De):C.copyTexSubImage2D(Ke,Oe,je,Mt,Qe,pt,Ze,De);re.bindFramebuffer(C.READ_FRAMEBUFFER,null),re.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ds?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Ke,Oe,je,Mt,Zt,Ze,De,Ve,Ut,xn,Bt.data):X.isCompressedArrayTexture?C.compressedTexSubImage3D(Ke,Oe,je,Mt,Zt,Ze,De,Ve,Ut,Bt.data):C.texSubImage3D(Ke,Oe,je,Mt,Zt,Ze,De,Ve,Ut,xn,Bt):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Oe,je,Mt,Ze,De,Ut,xn,Bt.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Oe,je,Mt,Bt.width,Bt.height,Ut,Bt.data):C.texSubImage2D(C.TEXTURE_2D,Oe,je,Mt,Ze,De,Ut,xn,Bt);re.pixelStorei(C.UNPACK_ROW_LENGTH,Ln),re.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It),re.pixelStorei(C.UNPACK_SKIP_PIXELS,us),re.pixelStorei(C.UNPACK_SKIP_ROWS,_n),re.pixelStorei(C.UNPACK_SKIP_IMAGES,Zo),Oe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&C.generateMipmap(Ke),re.unbindTexture()},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&We.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?We.setTextureCube(A,0):A.isData3DTexture?We.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?We.setTexture2DArray(A,0):We.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){G=0,W=0,j=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Op=bn(tu()),dc=bn(su()),xu=bn(bp());var cn=i=>new mt(...[1,3,5].map(e=>parseInt(i.slice(e,e+2),16)/255)),Pt="uniform float fogNear,fogFar;uniform vec3 fogColor;float fogAt(vec3 p){return smoothstep(fogNear,fogFar,length(p.xz-cameraPosition.xz));}",au="uniform float time,motion;vec3 windPosition(vec3 p,vec4 wind){float w=pow(clamp((p.y-wind.z)*wind.w,0.,1.),2.);p.x+=wind.x*w*sin(time*.72+wind.y)*motion;p.z+=wind.x*w*.4*sin(time*.51+wind.y+1.)*motion;return p;}";function rc(){return{night:{value:0},time:{value:0},motion:{value:1},fogNear:{value:12.8},fogFar:{value:16},fogColor:{value:cn("#eef0db")},ink:{value:cn("#173b3a")},resolution:{value:new Ee(1280,800)},viewMode:{value:0},focusOid:{value:-1},screenOid:{value:-1}}}function Mp(i){return new ut({uniforms:i,side:wt,vertexShader:`attribute vec3 day,nightColor;attribute vec4 wind;attribute float oid;uniform float focusOid;varying vec3 vDay,vNight,vWorld;${au}void main(){vDay=day;vNight=nightColor;vWorld=windPosition(position,wind);gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);if(focusOid>0.&&abs(oid-focusOid)>.5)gl_Position=vec4(3.,3.,3.,1.);}`,fragmentShader:`uniform float night,viewMode;varying vec3 vDay,vNight,vWorld;${Pt}void main(){vec3 c=mix(vDay,vNight,night);if(viewMode>1.5)c=mix(vec3(.94,.94,.86),fogColor,night);gl_FragColor=vec4(mix(c,fogColor,fogAt(vWorld)),1.);}`})}function Sp(i){return new ut({uniforms:i,depthWrite:!1,transparent:!0,side:wt,forceSinglePass:!0,vertexShader:`attribute vec2 corner,edgeStyle;attribute vec3 edgeA,edgeB,normalA,normalB;attribute vec4 edgeWind;attribute float edgeOid;uniform vec2 resolution;uniform float viewMode,focusOid,screenOid;varying vec3 vWorld;varying float vAcross,vAlong,vLength,vWidth;${au}
 void main(){vec3 a=windPosition(edgeA,edgeWind),b=windPosition(edgeB,edgeWind),eye=cameraPosition-a;float facingA=dot(normalA,eye),facingB=dot(normalB,eye),silhouette=step(0.,-facingA*facingB);float show=max(edgeStyle.y,silhouette);if(focusOid>0.&&abs(edgeOid-focusOid)>.5)show=0.;if(abs(edgeOid-screenOid)<.5&&silhouette>.5)show=0.;vec4 av=viewMatrix*vec4(a,1.),bv=viewMatrix*vec4(b,1.);float plane=-.021;if(av.z>plane&&bv.z>plane)show=0.;if(av.z>plane){float t=(plane-bv.z)/(av.z-bv.z);av=mix(bv,av,t);a=mix(b,a,t);}if(bv.z>plane){float t=(plane-av.z)/(bv.z-av.z);bv=mix(av,bv,t);b=mix(a,b,t);}vec4 p=projectionMatrix*av,q=projectionMatrix*bv;vec2 dir=(q.xy/q.w-p.xy/p.w)*resolution*.5;float len=length(dir);dir/=max(len,.001);vec2 n=vec2(-dir.y,dir.x);float dist=length(a.xz-cameraPosition.xz);float width=edgeStyle.x;float detail=step(2.,len)* (1.-smoothstep(9.,13.,dist));if(silhouette<.5&&edgeStyle.y>.5)show*=detail;float halfW=(width+1.)*.5;vec4 c=mix(p,q,corner.x);c.xy+=(n*corner.y*halfW+dir*(corner.x*2.-1.)*.55)*2./resolution*c.w;c.z-=.0000015*c.w;if(show<.01||len<.2||viewMode>.5&&viewMode<1.5)c=vec4(3.,3.,3.,1.);gl_Position=c;vWorld=mix(a,b,corner.x);vAcross=corner.y*halfW;vAlong=mix(-.55,len+.55,corner.x);vLength=len;vWidth=width;}`,fragmentShader:`uniform vec3 ink;varying vec3 vWorld;varying float vAcross,vAlong,vLength,vWidth;${Pt}void main(){float along=max(-vAlong,vAlong-vLength);float d=length(vec2(max(along,0.),vAcross));float aa=max(fwidth(d),.5);float alpha=1.-smoothstep(vWidth*.5-aa*.6,vWidth*.5+aa*.6,d);if(alpha<.01)discard;gl_FragColor=vec4(mix(ink,fogColor,fogAt(vWorld)),alpha);}`})}function _r(i,e,t,{transparent:n=!1,depthWrite:s=!0}={}){return new ut({uniforms:{...i,dayColor:{value:cn(e)},nightColor:{value:cn(t)}},transparent:n,depthWrite:s,side:wt,forceSinglePass:!0,vertexShader:`varying vec3 vWorld;void main(){vec3 p=position;
 #ifdef USE_INSTANCING
 p=(instanceMatrix*vec4(p,1.)).xyz;
 #endif
 vWorld=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:`uniform vec3 dayColor,nightColor;uniform float night;varying vec3 vWorld;${Pt}void main(){gl_FragColor=vec4(mix(mix(dayColor,nightColor,night),fogColor,fogAt(vWorld)),1.);}`})}function wp(i,e){for(let[t,n]of e){if(i.split(t).length!==2)throw Error("Quality shader anchor ambiguous: "+t);i=i.replace(t,n)}return i}function lu(i){let e=Sp(i);return e.vertexShader=wp(e.vertexShader,[["varying vec3 vWorld;","varying float vWeight,vClass;varying vec3 vWorld;"],["float show=max(edgeStyle.y,silhouette);","float cls=edgeStyle.y;float isFeature=step(.5,abs(cls))*(1.-step(9.5,cls));float show=max(isFeature,silhouette);"],["float detail=step(2.,len)* (1.-smoothstep(9.,13.,dist));if(silhouette<.5&&edgeStyle.y>.5)show*=detail;","float detail=smoothstep(1.8,3.8,len)*(1.-smoothstep(9.,13.,dist));if(cls<-.5&&silhouette<.5)show*=step(2.,len)*(1.-smoothstep(9.,13.,dist));vWeight=cls<-.5?step(.01,show):show;if(cls>=1.5&&cls<9.5)vWeight*=detail;vClass=cls;"],["dir*(corner.x*2.-1.)*.55","dir*(corner.x*2.-1.)*(cls<=0.? .55:width*.5+.6)"],["float width=edgeStyle.x;","float width=edgeStyle.x*(cls>10.5?.62:1.);"],["vAlong=mix(-.55,len+.55,corner.x);","float cap=cls<=0.?.55:width*.5+.6;vAlong=mix(-cap,len+cap,corner.x);"]]),e.fragmentShader=wp(e.fragmentShader,[["uniform vec3 ink;","uniform vec3 ink;uniform float night;varying float vWeight,vClass;"],["if(alpha<.01)discard;","alpha*=vWeight*(vClass>10.5?.7:1.);if(alpha<.01)discard;"],["mix(ink,fogColor,fogAt(vWorld))","mix(vClass>10.5?mix(ink,mix(vec3(.2,.38,.28),vec3(.1,.22,.18),night),.55):ink,fogColor,fogAt(vWorld))"]]),e}var ni=bn(cu()),No=1024*1024,ti=24,oc=40,ac=17.2,br=.08,Ap={position:3,day:3,night:3,oid:1,wind:4},Ep={edgeA:3,edgeB:3,normalA:3,normalB:3,edgeStyle:2,edgeWind:4,edgeOid:1},kn=()=>new DOMException("Streamed world cancelled","AbortError");function lc(i,e,t){let n=Math.max(i[0]-e,0,e-i[3]),s=Math.max(i[2]-t,0,t-i[5]);return n*n+s*s}function cc(i,e){if(typeof i!="string"||!i||/^[a-z][a-z\d+.-]*:|^[\\/]|[\\?#]/i.test(i))throw Error(`Unsafe world resource URL: ${i}`);let t;try{t=decodeURIComponent(i)}catch{throw Error("Invalid resource URL encoding")}if(t.split("/").some(s=>s===".."||s===".")||/[\\?#\x00-\x20]/.test(t))throw Error(`Unsafe world resource URL: ${i}`);let n=new URL(i,e);if(n.origin!==e.origin||!n.pathname.startsWith(new URL(".",e).pathname))throw Error("World resource escapes manifest directory");return n}async function Ip(i,e){let t=await fetch(i,{signal:e,credentials:"same-origin",redirect:"error"});if(!t.ok)throw Error(`World HTTP ${t.status}: ${i}`);return t}async function hu(i,e,t){let n=await(await Ip(i,t)).arrayBuffer();if(n.byteLength!==e.bytes)throw Error(`World integrity byte length mismatch: ${i}`);let s=await crypto.subtle.digest("SHA-256",n);if(Array.from(new Uint8Array(s),o=>o.toString(16).padStart(2,"0")).join("")!==e.sha256)throw Error(`World integrity SHA-256 mismatch: ${i}`);if(t.aborted)throw kn();return n}function Cp(i,e){i.boundingBox=new Bn(new B(e[0]-br,e[1]-br,e[2]-br),new B(e[3]+br,e[4]+br,e[5]+br)),i.boundingSphere=i.boundingBox.getBoundingSphere(new ci)}function Rp(i){return Array.isArray(i)&&i.length===6&&i.every(Number.isFinite)&&i[0]<=i[3]&&i[1]<=i[4]&&i[2]<=i[5]}function Pp(i,e,t,n){if(!i||i.type!=="f32"||i.size!==e||!Number.isSafeInteger(i.byteOffset)||i.byteOffset<0||i.byteOffset%4||i.byteLength!==t*e*4||i.byteOffset+i.byteLength>n)throw Error("Invalid cell attribute descriptor")}var uu=Wb;async function Wb(i,e,{manifestUrl:t="world/world.json",signal:n}={}){let s=new AbortController,r=()=>s.abort();if(n?.aborted)throw kn();n?.addEventListener("abort",r,{once:!0});let o,a;try{let Se=function(C,de){return!f||String((0,ni.windowOrigin)(C,de,[q.x,q.y]))===String([q.x,q.y])},Re=function(C,de,{signal:Le}={}){if(z||Le?.aborted)return Promise.reject(kn());let He=f?(0,ni.windowOrigin)(C,de,[q.x,q.y]):[0,0],re=String(He);if(ye?.key===re)return ye.promise;let Ye=++K;if(Se(C,de))return ye=null,Promise.resolve(q);let Ae=a.prepare(He,{signal:Le}).then(We=>{if(z||Le?.aborted||Ye!==K)throw kn();return F.image.data=We.data,q.set(...We.origin),F.needsUpdate=!0,q}).finally(()=>{ye?.promise===Ae&&(ye=null)});return ye={key:re,promise:Ae},Ae},it=function(){let C=0,de=0,Le=0;for(let re of g)re.state==="loaded"?C++:re.state==="queued"||re.state==="loading"?de++:re.state==="failed"&&Le++;let He=z?0:(a?.snapshot().cacheBytes||0)+(ye?ni.BYTES:0);O=Math.max(O,W+j+He),xe.loaded=C,xe.pending=de,xe.failed=Le,xe.bytes=W+j+He,xe.cpuBytes=W+He,xe.gpuBytes=j,xe.peak=O,xe.loads=Y,xe.evictions=$},Ne=function(C){E.push(C),E.length>32&&E.splice(0,E.length-32)},tt=function(C,de){Ne(Object.assign(new Error(`Cell ${C.cell.key}: ${de.message}`,{cause:de}),{cell:C.cell.key}))},qe=function(C,de){let Le=C.indexOf(de);Le>=0&&C.splice(Le,1)},ue=function(C){C.group?.removeFromParent(),C.group?.clear(),C.group=null;for(let de of C.fills)qe(b,de),qe(y,de);for(let de of C.strokes)qe(_,de);for(let de of C.geometries)qe(S,de),de.dispose();C.fills.length=C.strokes.length=C.geometries.length=0},be=function(C){C.state==="loaded"&&(ue(C),W-=C.cpu,j-=C.gpu,C.state="idle",C.promise=null,$++)},_e=function(C){for(let de of C.fills)de.visible=lc(de.userData.batch.bounds,ve,ce)<=ac*ac;for(let de of C.strokes)de.visible=lc(de.userData.batch.bounds,ve,ce)<=ac*ac},we=function(C,de){let Le=new Nt;C.group=Le,Le.name=C.cell.id;let He=re=>new Float32Array(de,re.byteOffset,re.byteLength/4);for(let re of C.cell.batches){if(re.vertices){let Ye=new vt;C.geometries.push(Ye);for(let We of Object.keys(Ap))Ye.setAttribute(We==="night"?"nightColor":We,new jt(He(re[We]),re[We].size));Cp(Ye,re.bounds);let Ae=new nt(Ye,U);Ae.customDepthMaterial=N,Ae.name=re.key,Ae.userData.batch=re,Le.add(Ae),C.fills.push(Ae)}if(re.edges){let Ye=new Hi;C.geometries.push(Ye),Ye.setAttribute("position",new $e(new Float32Array(18),3)),Ye.setAttribute("corner",new $e([0,-1,1,-1,0,1,0,1,1,-1,1,1],2));for(let We of Object.keys(Ep))Ye.setAttribute(We,new Mi(He(re[We]),re[We].size));Ye.instanceCount=re.edges,Cp(Ye,re.bounds);let Ae=new nt(Ye,R);Ae.name=`ink:${re.key}`,Ae.renderOrder=10,Ae.userData.batch=re,Le.add(Ae),C.strokes.push(Ae)}}b.push(...C.fills),_.push(...C.strokes),S.push(...C.geometries),x.add(Le),_e(C)},Te=function(){if(!z){for(;G<2;){let C=null;for(let He of g)He.state==="queued"&&(!C||He.pins>0&&C.pins===0||He.pins>0==C.pins>0&&He.distance<C.distance)&&(C=He);if(!C)break;let de=C,Le=f?12*No:0;if(W+de.cpu+Le>128*No||j+de.gpu>64*No||W+j+de.cpu+de.gpu+Le>128*No){let He=null;for(let Ye of g)Ye.state==="loaded"&&!Ye.pins&&Ye.distance>oc*oc&&(!He||Ye.distance>He.distance)&&(He=Ye);if(He){be(He);continue}let re=new Error("128 MiB total / 64 MiB GPU memory admission exhausted");de.state="failed",tt(de,re),de.reject(re);continue}de.state="loading",de.controller=new AbortController,G++,Y++,W+=de.cpu,j+=de.gpu,O=Math.max(O,W+j),(async()=>{let He;try{let re=await hu(de.url,de.cell.binary,de.controller.signal);if(z||de.controller.signal.aborted)throw kn();we(de,re),de.state="loaded"}catch(re){He=re,ue(de),W-=de.cpu,j-=de.gpu,re.name==="AbortError"?(de.state="idle",de.promise=null):(de.state="failed",tt(de,re))}finally{G--,de.controller=null;let re=de.resolve,Ye=de.reject;de.resolve=de.reject=null,it(),He?Ye(He):re(),He?.name==="AbortError"&&!z&&(de.pins>0||de.distance<=ti*ti)&&Je(de),Te()}})()}it()}},Je=function(C){return z?Promise.reject(kn()):C.state==="loaded"?Promise.resolve():(C.promise||(C.promise=new Promise((de,Le)=>{C.resolve=de,C.reject=Le}),C.promise.catch(()=>{}),C.state="queued"),C.promise)},Fe=function(C){C.state==="loading"?C.controller.abort():C.state==="queued"&&(C.state="idle",C.reject(kn()),C.promise=null,C.resolve=C.reject=null)},st=function(){for(let C of g)C.distance=lc(C.cell.bounds,ve,ce),!C.pins&&C.distance>oc*oc&&(be(C),Fe(C)),C.distance<=ti*ti&&C.state==="idle"&&Je(C),C.state==="loaded"&&_e(C);Te()},rt=function(){o.dispose()},c=new URL(t,globalThis.location?.href||"http://localhost/");if(!/^https?:$/.test(c.protocol)||c.username||c.password||globalThis.location&&c.origin!==location.origin)throw Error("Manifest must be same-origin HTTP(S)");let l=await(await Ip(c,s.signal)).json();if(l.schemaVersion!==1||l.format!=="philadelphia-spatial-drawing-v1"||!Array.isArray(l.cells))throw Error("Unsupported streamed world manifest");let h=l.layout?.builtBounds,d=l.layout?.entry;if(!Array.isArray(l.objects)||!Array.isArray(d)||d.length!==4||!d.every(Number.isFinite))throw Error("Invalid world layout or objects");let u=l.markMap,f=u?.format==="tiled-marks-v2";if(!Array.isArray(h)||h.length!==4||!h.every(Number.isFinite)||h[0]>=h[2]||h[1]>=h[3])throw Error("Invalid built bounds");if(!f&&(h[0]<0||h[1]<0||h[2]>128||h[3]>128))throw Error("Built area must fit the fixed 128 mark domain; future mark paging is not implemented without tiled-marks-v2");if(f){if(a=(0,ni.createMarksWindow)(u,{signal:s.signal,load:(C,de)=>hu(cc(C.file,c),C,de?AbortSignal.any([s.signal,de]):s.signal)}),String(u.bounds)!==String(l.layout.bounds)||h[0]<u.bounds[0]||h[1]<u.bounds[1]||h[2]>u.bounds[2]||h[3]>u.bounds[3])throw Error("Marks bounds do not cover layout");for(let C of u.tiles)cc(C.file,c)}else if(!u||u.type!=="u8"||u.size!==4||u.width!==1024||u.height!==1024||u.byteOffset!==0||u.bytes!==4194304||u.byteLength!==u.bytes||String(u.bounds)!=="0,0,128,128")throw Error("Unsupported mark domain");let g=[],v=new Set;for(let C of l.cells){if(v.has(C.key)||!Rp(C.bounds)||!Array.isArray(C.batches)||!Number.isSafeInteger(C.binary?.bytes)||C.binary.bytes<0||!/^[a-f0-9]{64}$/.test(C.binary.sha256))throw Error("Invalid cell record");v.add(C.key);let de=0,Le=0;for(let re of C.batches){if(!Rp(re.bounds)||!Number.isSafeInteger(re.vertices)||re.vertices<0||re.vertices%3||!Number.isSafeInteger(re.edges)||re.edges<0)throw Error("Invalid cell batch");for(let[Ye,Ae]of Object.entries(Ap))Pp(re[Ye],Ae,re.vertices,C.binary.bytes),de+=re[Ye].byteLength;for(let[Ye,Ae]of Object.entries(Ep))Pp(re[Ye],Ae,re.edges,C.binary.bytes),de+=re[Ye].byteLength;re.edges&&(Le+=120)}let He=C.binary.bytes+Le;if(de+=Le,He+de>64*No)throw Error(`Cell exceeds 64 MiB CPU+GPU admission: ${C.key}`);g.push({cell:C,url:cc(C.binary.file,c),cpu:He,gpu:de,state:"idle",pins:0,promise:null,controller:null,group:null,fills:[],strokes:[],geometries:[],distance:1/0})}let p=f?(0,ni.windowOrigin)(d[0],d[1]):[0,0],m=f?(await a.prepare(p)).data:await hu(cc(u.file,c),u,s.signal),x=new Nt,b=[],_=[],S=[],E=[],y=[],T=new B;x.name=l.regionId;let U=Mp(e),R=lu(e),N=new cr({side:wt}),V=Object.freeze([U,R,N]),q=new Ee(...p),F=new bi(m instanceof Uint8Array?m:new Uint8Array(m),1024,1024,Kt);F.colorSpace=Qt,F.minFilter=F.magFilter=Ot,F.generateMipmaps=!1,F.flipY=!1,F.needsUpdate=!0;let z=!1,G=0,W=ni.BYTES,j=ni.BYTES,O=W+j,Y=0,$=0,ve=l.layout.entry[0],ce=l.layout.entry[1],K=0,ye=null,xe={loaded:0,pending:0,failed:0,bytes:W+j,cpuBytes:W,gpuBytes:j,peak:O,loads:Y,evictions:$},Ce=new Set;async function ze(C,{signal:de}={}){if(z||de?.aborted)throw kn();if(!Array.isArray(C)||!C.length||C.some(P=>!Array.isArray(P)||P.length!==2||!P.every(Number.isFinite)))throw Error("Route points must be [x,z] pairs");let Le=[];for(let P of g){let M=P.cell.bounds,J=!1;for(let Me=0;Me<C.length;Me++){let he=C[Me],Ie=C[Math.min(Me+1,C.length-1)],w=0,k=1;for(let D=0;D<2;D++){let Z=M[D===0?0:2]-ti,I=M[D===0?3:5]+ti,H=Ie[D]-he[D];if(!H)(he[D]<Z||he[D]>I)&&(k=-1);else{let L=(Z-he[D])/H,te=(I-he[D])/H;w=Math.max(w,Math.min(L,te)),k=Math.min(k,Math.max(L,te))}}if(w<=k){J=!0;break}}J&&(P.pins++,Le.push(P))}let He=!1,re,Ye=new Promise((P,M)=>{re=M}),Ae=()=>{if(!He){He=!0,Ce.delete(Ae),de?.removeEventListener("abort",We);for(let P of Le)P.pins--,!P.pins&&P.distance>ti*ti&&Fe(P);z?re(kn()):st()}},We=()=>{Ae(),re(kn())};Ae.release=Ae,Ce.add(Ae),de?.addEventListener("abort",We,{once:!0});try{let P=Le.map(async M=>{for(;;){if(z||He||de?.aborted)throw kn();try{await Je(M);return}catch(J){if(J.name!=="AbortError"||z||He||de?.aborted)throw J}}});if(f&&P.push(a.ensureRoute(C,{signal:de}).catch(M=>{throw M.name!=="AbortError"&&Ne(M),M})),Te(),await Promise.race([Promise.all(P),Ye]),z||de?.aborted)throw kn();return Ae}catch(P){throw Ae(),P}}return o={manifest:l,root:x,fills:b,strokes:_,objects:new Map(l.objects.map(C=>[C.oid,C])),markTexture:F,markOrigin:q,markReadyAt:Se,prepareFieldAt:Re,material:U,ink:R,materials:V,bytes:new ArrayBuffer(0),geometries:S,errors:E,residentAt(C,de){return!z&&g.some(Le=>Le.state==="loaded"&&C>=Le.cell.ownershipBounds[0]&&de>=Le.cell.ownershipBounds[1]&&C<Le.cell.ownershipBounds[2]&&de<Le.cell.ownershipBounds[3])},coverage:Object.freeze({markDomain:Object.freeze([...u.bounds]),markPaging:f,builtBounds:Object.freeze([...l.layout.builtBounds]),reservedIsBuilt:!1}),ensureRoute:ze,readyAt(C,de){if(z||!Number.isFinite(C)||!Number.isFinite(de)||!Se(C,de))return!1;for(let Le of g)if(lc(Le.cell.bounds,C,de)<=ti*ti&&Le.state!=="loaded")return!1;return!0},visibility(C,de){z||!Number.isFinite(C)||!Number.isFinite(de)||C===ve&&de===ce||(ve=C,ce=de,st())},pickCandidates(C){if(y.length=0,z)return y;let de=C.ray||C,Le=C.far??1/0;for(let He of b){let re=He.geometry.boundingBox;(re.containsPoint(de.origin)||de.intersectBox(re,T)&&T.distanceToSquared(de.origin)<=Le*Le)&&y.push(He)}return y},snapshot(){return it(),a&&(xe.marks=a.snapshot()),xe},dispose(){if(!z){z=!0,s.abort(),n?.removeEventListener("abort",r),s.signal.removeEventListener("abort",rt);for(let C of Ce)C();for(let C of g)Fe(C),be(C),C.state!=="loading"&&(C.promise=null);x.removeFromParent(),x.clear(),y.length=0,o.objects.clear();for(let C of V)C.dispose();a?.dispose(),F.dispose(),F.image.data=null,W-=ni.BYTES,j-=ni.BYTES,it()}}},s.signal.addEventListener("abort",rt,{once:!0}),i.add(x),st(),o.ready=(async()=>{let C=[];for(let de of g)de.distance<=ti*ti&&C.push(Je(de));if(Te(),await Promise.all(C),z)throw kn();return o})(),await o.ready,o}catch(c){throw s.abort(),a?.dispose(),o?.dispose(),n?.removeEventListener("abort",r),c}}async function Lp(i,e,t,n,s){let r=await new vo().loadAsync("/assets/runtime/ripple-normals.png");r.colorSpace=Qt;let o=new mn(1024,1024,{minFilter:Ot,magFilter:Ot,depthBuffer:!1,stencilBuffer:!1,format:Kt});o.texture.generateMipmaps=!1;let a=new _i,c=new ur(0,128,128,0,32,-32),l=new vt,h=new Float32Array(120),d=new Float32Array(40),u=new Float32Array(40);l.setAttribute("position",new jt(h,3)),l.setAttribute("size",new jt(d,1)),l.setAttribute("strength2",new jt(u,1));let f=new ut({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{kernel:{value:r},strength:{value:.5}},vertexShader:"attribute float size,strength2;varying float vStrength;void main(){vStrength=strength2;gl_Position=projectionMatrix*vec4(position.xzy,1.);gl_PointSize=8.*size;}",fragmentShader:"uniform sampler2D kernel;uniform float strength;varying float vStrength;void main(){gl_FragColor=texture2D(kernel,gl_PointCoord);gl_FragColor.a*=strength*vStrength;}"}),g=new jn(l,f);g.frustumCulled=!1,a.add(g);let v=new nt(new Gt(128,128),new ut({transparent:!0,side:wt,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.5,.5,.5,.05);}"}));v.position.set(64,64,6),a.add(v);let p=new mt,m=()=>{i.getClearColor(p);let N=i.getClearAlpha();i.setClearColor(new mt(127/255,127/255,127/255),1),i.setRenderTarget(o),i.clear(),i.setRenderTarget(null),i.setClearColor(p,N)};m();let x=document.createElement("canvas");x.width=512,x.height=64;let b=x.getContext("2d");for(let N=1;N<8;N++)b.save(),b.translate(N*64+32,32),b.strokeStyle=N===5?"#687d70":"#365e4a",b.fillStyle=N===5?"#687d70":"#527e4c",b.lineWidth=3,b.lineCap="round",N===1&&(b.beginPath(),b.moveTo(-12,15),b.bezierCurveTo(-22,-9,-5,-22,13,-20),b.bezierCurveTo(22,-2,11,15,-12,15),b.fill(),b.stroke(),b.beginPath(),b.moveTo(-13,16),b.lineTo(8,-13),b.stroke()),N===2&&(b.beginPath(),b.ellipse(0,0,10,5,-.3,0,Math.PI*2),b.fill(),b.beginPath(),b.moveTo(11,11),b.lineTo(19,8),b.stroke()),N===3&&(b.beginPath(),b.moveTo(-14,15),b.lineTo(7,-16),b.moveTo(-6,18),b.lineTo(14,-9),b.moveTo(-18,4),b.lineTo(-1,-17),b.stroke()),N===4&&(b.beginPath(),b.moveTo(0,23),b.lineTo(0,-22),b.moveTo(0,7),b.quadraticCurveTo(-20,-11,-14,-16),b.moveTo(0,0),b.quadraticCurveTo(18,-9,16,-18),b.stroke()),N===5&&(b.beginPath(),b.moveTo(-16,-8),b.lineTo(7,-8),b.lineTo(13,8),b.moveTo(-3,-17),b.lineTo(-3,-10),b.stroke()),N===6&&(b.beginPath(),b.ellipse(0,0,14,9,.3,0,Math.PI*2),b.fill(),b.stroke()),N===7&&(b.beginPath(),b.moveTo(-16,2),b.lineTo(0,-8),b.lineTo(17,2),b.stroke()),b.restore();let _=new on(x);_.colorSpace=Qt,_.minFilter=Xt,_.magFilter=Xt,_.generateMipmaps=!1;let S=new vt,E=[];for(let N=-128;N<128;N++)for(let V=-128;V<128;V++)E.push(V/8,N/8,0);S.setAttribute("position",new $e(E,3));let y={...s,marks:{value:n.markTexture},ripples:{value:o.texture},atlas:{value:_},origin:{value:new Ee},pixelHeight:{value:800}},T=new ut({uniforms:y,transparent:!0,depthTest:!0,depthWrite:!1,vertexShader:"uniform sampler2D marks,ripples;uniform vec2 origin;uniform float pixelHeight,night,fogNear,fogFar;varying float vGlyph,vFog,vAngle,vEnabled;void main(){vec2 w=position.xy+origin;vec4 m=texture2D(marks,w/128.),r=texture2D(ripples,w/128.);vec3 p=vec3(w.x,m.r*5.,w.y);p.xz+=(r.rg-.5)*.25*4.;p.y+=(r.b-.5)*.25*5.;vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;float enabled=step(m.a,m.b*.7);gl_PointSize=pixelHeight*projectionMatrix[1][1]/max(-eye.z,.1)*.042*mix(1.,.9,night);vGlyph=floor(m.g*255.+.5);vFog=smoothstep(fogNear,fogFar,length(w-cameraPosition.xz));vAngle=m.a*6.28318;vEnabled=enabled;}",fragmentShader:"uniform sampler2D atlas;uniform vec3 fogColor;uniform float night;varying float vGlyph,vFog,vAngle,vEnabled;void main(){if(vEnabled<.5||vGlyph<.5||vFog>.999)discard;vec2 p=gl_PointCoord-.5;float cs=cos(vAngle),sn=sin(vAngle);p=mat2(cs,-sn,sn,cs)*p+.5;if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)discard;vec4 c=texture2D(atlas,vec2((vGlyph+p.x)/8.,1.-p.y));if(c.a<.25)discard;c.rgb=mix(c.rgb,vec3(.65,.75,.56),night);c.rgb=mix(c.rgb,fogColor,vFog);gl_FragColor=c;}"}),U=new jn(S,T);return U.frustumCulled=!1,U.renderOrder=12,e.add(U),{field:U,target:o,paused:!1,emitting:!0,reset:m,tick(N,V=[]){d.fill(0),u.fill(0),this.emitting&&N.visible!==!1&&(h.set([N.position.x,N.position.y,N.position.z]),d[0]=1,u[0]=.25),V.slice(0,3).forEach((F,z)=>{h.set([F.x,F.y,F.z],(z+1)*3),d[z+1]=F.size||.4,u[z+1]=F.strength||.08});for(let F of Object.values(l.attributes))F.needsUpdate=!0;let q=i.autoClear;i.autoClear=!1,i.setRenderTarget(o),i.render(a,c),i.setRenderTarget(null),i.autoClear=q},update(N){y.origin.value.set(Math.round(N.position.x*8)/8,Math.round(N.position.z*8)/8),y.pixelHeight.value=innerHeight*i.getPixelRatio()},energy(){let N=new Uint8Array(4194304);i.readRenderTargetPixels(o,0,0,1024,1024,N);let V=0,q=0,F=2166136261;for(let z=0;z<N.length;z+=4)for(let G=0;G<3;G++){let W=N[z+G];V+=Math.abs(W-128),q=Math.max(q,Math.abs(W-128)),F=Math.imul(F^W,16777619)}return{energy:V,peak:q,rgbHash:F>>>0}},dispose(){e.remove(U);for(let N of[l,S,v.geometry])N.dispose();for(let N of[f,T,v.material])N.dispose();r.dispose(),_.dispose(),o.dispose()}}}var Np=bn(cu());async function du(i,e,t,n,s){let r=await Lp(i,e,t,n,s),o=r.dispose.bind(r),a=r.tick,c=r.update,l=!1,h=0,d=0,u=0,f=null,g=0,v=null,p=null,m=null,x=new AbortController,b=new Ee,_=n.markOrigin||new Ee,S=r.field.material,E=S.vertexShader,y="texture2D(marks,w/128.),r=texture2D(ripples,w/128.)";if(!E.includes(y))throw r.field.removeFromParent(),o(),Error("Approved field sampling shader changed");S.uniforms.markOrigin={value:_},S.uniforms.rippleOrigin={value:b},S.vertexShader=`uniform vec2 markOrigin,rippleOrigin;
`+E.replace(y,"texture2D(marks,(w-markOrigin)/128.),r=texture2D(ripples,(w-rippleOrigin)/128.)"),S.needsUpdate=!0;let T=new mn(1024,1024,{minFilter:Ot,magFilter:Ot,depthBuffer:!1,stencilBuffer:!1,format:Kt});T.texture.generateMipmaps=!1;let U=new ut({depthTest:!1,depthWrite:!1,blending:Wi,toneMapped:!1,uniforms:{source:{value:null},offset:{value:new Ee}},vertexShader:"varying vec2 uvCopy;void main(){uvCopy=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D source;uniform vec2 offset;varying vec2 uvCopy;void main(){vec2 p=uvCopy+offset;if(p.x<0.||p.y<0.||p.x>=1.||p.y>=1.)gl_FragColor=vec4(vec3(127./255.),1.);else gl_FragColor=texture2D(source,p);}"}),R=new _i,N=new Gt(2,2),V=new nt(N,U),q=new Ms;V.frustumCulled=!1,R.add(V);function F(){let W=Array.isArray(_)?_[0]:_.x,j=Array.isArray(_)?_[1]:_.y;if(W===b.x&&j===b.y)return;let O=i.getRenderTarget(),Y=i.autoClear;try{i.autoClear=!1,U.uniforms.source.value=r.target.texture,U.uniforms.offset.value.set((W-b.x)/128,(j-b.y)/128),i.setRenderTarget(T),i.render(R,q),d++,U.uniforms.source.value=T.texture,U.uniforms.offset.value.set(0,0),i.setRenderTarget(r.target),i.render(R,q),d++,b.set(W,j),h++}finally{i.setRenderTarget(O),i.autoClear=Y}}let z={visible:!0,position:new B},G=Array.from({length:3},()=>({}));return r.tick=function(W,j=[]){if(l)return;F(),z.visible=W.visible,z.position.set(W.position.x-b.x,W.position.y,W.position.z-b.y);let O=G.slice(0,Math.min(j.length,3));for(let Y=0;Y<O.length;Y++)Object.assign(O[Y],j[Y]),O[Y].x-=b.x,O[Y].z-=b.y;return a.call(this,z,O)},r.prepareFieldAt=async(W,j,O)=>{if(l)throw new DOMException("Field disposed","AbortError");let Y=O?.signal?AbortSignal.any([x.signal,O.signal]):x.signal;if(await n.prepareFieldAt?.(W,j,{...O,signal:Y}),l)throw new DOMException("Field disposed","AbortError");return F(),r},r.update=function(W){if(l||(c.call(this,W),F(),!n.prepareFieldAt))return;let j=W.position.x,O=W.position.z,Y=String((0,Np.windowOrigin)(j,O,Array.isArray(_)?_:_.toArray()));if(n.markReadyAt?.(j,O)&&!f){m!==null&&(r.field.visible=m,m=null);return}if(f?.key===Y||p===Y)return;p=null;let $=++g;m===null&&(m=r.field.visible),r.field.visible=!1;let ve=r.prepareFieldAt(j,O).then(()=>{!l&&$===g&&(r.field.visible=m,m=null,v=null,p=null)},ce=>{!l&&$===g&&ce.name!=="AbortError"&&(p=Y,v=ce,n.errors&&(n.errors.push(ce),n.errors.length>32&&n.errors.splice(0,n.errors.length-32)))}).finally(()=>{f?.promise===ve&&(f=null)});f={key:Y,promise:ve}},r.retryPages=()=>{l||(p=null,v=null)},r.metrics=()=>Object.freeze({origin:Object.freeze(b.toArray()),markOrigin:Object.freeze(Array.isArray(_)?[..._]:_.toArray()),shifts:h,copies:d,probes:u,pending:!!f,failedWindow:p,error:v?.message||null}),r.probe=W=>{if(l)throw Error("Field disposed");return u++,W.map(([j,O])=>{let Y=Math.floor((j-b.x)*8),$=Math.floor((O-b.y)*8);if(Y<0||$<0||Y>=1024||$>=1024)return null;let ve=new Uint8Array(4);return i.readRenderTargetPixels(r.target,Y,$,1,1,ve),Array.from(ve)})},r.dispose=()=>{l||(l=!0,x.abort(),g++,r.field.removeFromParent(),T.dispose(),N.dispose(),U.dispose(),R.clear(),o())},r}var hc=bn(tu());function Dp(i,e,t,n){let s=new Nt,r=new Nt,o=new Nt;s.add(r),r.add(o),i.add(s),s.renderOrder=100;let a=new Wn({color:cn("#595959"),depthTest:!1,depthWrite:!1,side:wt});o.add(new nt(new po(.15,.12,6).rotateX(-Math.PI/2),a));let c=[];for(let x of[-1,1]){let b=new Vi;b.moveTo(x*.11,-.1),b.lineTo(x*.15,-.055),b.lineTo(x*.15,.055),b.lineTo(x*.11,.1),b.closePath();let _=new nt(new mo(b).rotateX(-Math.PI/2),a);o.add(_),c.push(_)}let l=new Wn({color:cn("#595959"),opacity:0,transparent:!0,depthTest:!1,depthWrite:!1,side:wt,forceSinglePass:!0});o.add(new nt(new no(.12,6).rotateX(-Math.PI/2),l));let h=new Wn({color:cn("#555555"),depthTest:!1,depthWrite:!1}),d=new nt(new xs(.0525,0,.175,6),h);s.add(d),s.traverse(x=>{x.renderOrder=100});let u=new hc.default.CursorTween,f=new hc.default.CursorTween,g=new hc.default.CursorTween,v=new B,p=new B,m=new wn;return{object:s,hideGeometry:!1,tick(x,b,_,S,E,y,T,U){let R=x?.point||b.at(n?11:16,p);s.position.lerp(R,.5),s.position.y+=.003,u.set(_?1:0),f.set(S?1:0),g.set(E?1:0);let N=u.tick(),V=f.tick(),q=g.tick(),F=x?.normal||x?.face?.normal||new B(0,1,0);m.setFromUnitVectors(new B(0,1,0),F),r.quaternion.slerp(m,.15),o.rotation.y=1.5*Math.PI-Math.atan2(t.position.z-s.position.z,t.position.x-s.position.x),c.forEach((z,G)=>z.position.x=(G?1:-1)*N*.075),l.opacity=.2*Math.max(N,V),r.scale.setScalar(y?0:(1+V)*(.35+.65*q)),d.visible=E&&!y,d.position.y=.15*(1-N)+(.5*Math.sin(T*3)+.5)*.2*(1-N),d.scale.setScalar(Math.min(q,1-V)),a.color.copy(cn(S?"#b24f77":_?"#222222":U>.5?"#b7c6a8":"#595959")),e.getWorldPosition(v),s.scale.setScalar(3.5*(.1+.9*v.distanceTo(s.position)/(n?11:16))),s.visible=!y&&(!n||_),r.visible=!this.hideGeometry,this.hideGeometry&&(d.visible=!1)},snapshot(){return{position:s.position.toArray(),visible:s.visible,wings:c.map(x=>x.position.x),press:u.value,cone:d.visible}},dispose(){s.removeFromParent(),s.traverse(x=>x.geometry?.dispose()),a.dispose(),l.dispose(),h.dispose()}}}async function fu(){let i=new vt,e=new Wn,t=new nt(i,e);return t.visible=!1,{mesh:t,painted:()=>!1,dispose(){i.dispose(),e.dispose()}}}function pu(i,e,t){let n=new Nt,s=[];n.name="Contemporary documentary typography",(t?.root||i).add(n);for(let r of t?.manifest.editorialLabels||[]){let o=document.createElement("canvas");o.width=1024,o.height=160;let a=o.getContext("2d");a.fillStyle="#eee9d5",a.fillRect(0,0,1024,160),a.fillStyle="#173b3a",a.textAlign="center",a.textBaseline="middle",a.font="500 64px sans-serif",a.fillText(r.text,512,82,970);let c=new on(o);c.colorSpace=Yt;let l=new Wn({map:c,side:wt}),h=new Gt(r.width,r.width*160/1024),d=new nt(h,l);d.position.set(...r.at),d.rotation.y=r.facing,n.add(d),s.push(c,l,h)}return{dispose(){n.removeFromParent(),s.forEach(r=>r.dispose())},visible(r){n.visible=r}}}function mu(i,e,t){return{set(n){if(n==="selective")throw Error("Selective capture is not enabled for streamed locations")},render(){i.setRenderTarget(null),i.render(e,t)},snapshot(){return{enabled:!1,allocated:!1}},dispose(){}}}var wr=Math.PI*2,Mr=(i,e)=>(i%e+e)%e,os=i=>Array.isArray(i)&&i.length===2&&i.every(Number.isFinite);function Xb(i=!1){if(i)return qb();let e=document.createElement("canvas");e.width=e.height=1024;let t=e.getContext("2d"),n=["#696b58","#82634f","#4d6364","#796959"],s=["#c69a73","#967051","#b7825e","#d0aa82"];for(let o=0;o<4;o++)for(let a=0;a<8;a++)for(let c=0;c<8;c++){let l=o*64+a*8+c,h=Math.abs(Math.sin(a*wr/8)),d=c>=4?0:[-1,0,1,0][c],u=8-h*2;t.save(),t.translate(l%16*64+32,Math.floor(l/16)*64+59),t.strokeStyle="#173b3a",t.lineWidth=1.5,t.lineJoin="round",t.lineCap="round";let f=(v,p)=>{t.fillStyle=p,t.beginPath(),v.forEach(([m,x],b)=>b?t.lineTo(m,x):t.moveTo(m,x)),t.closePath(),t.fill(),t.stroke()};f([[-5,-19],[5,-19],[6-d*2,-2],[2-d*2,-1],[0,-13],[-2+d*2,-1],[-7+d*2,-2]],"#424e49"),c===7&&(t.translate(0,10),t.transform(1,0,.32,.74,0,0));let g=o===1?-6:o===3?-15:-21;f([[-u+2,-39],[u-2,-39],[u+1,g],[-u-2,g]],n[o]),t.beginPath(),t.moveTo(-u+1,-36),t.lineTo(-u-3,-25+d*2),t.lineTo(-u-1,-21+d*2),t.moveTo(u-1,-36),t.lineTo(u+3,c===5?-37:c===6?-29:-25-d*2),t.lineTo(c===5?u+13:u+1,c===5?-42:c===6?-31:-21-d*2),t.stroke(),c===6&&f([[-7,-32],[9,-32],[9,-21],[-7,-21]],"#a58a60"),t.fillStyle=s[o],t.beginPath(),t.ellipse(h,-45,4-h,5,0,0,wr),t.fill(),t.stroke(),f([[-5,-48],[-3,-53],[3,-53],[5,-48]],o===1?"#665a4b":"#3f504c"),t.beginPath(),t.moveTo(-6,-48),t.lineTo(6,-48),t.stroke(),Math.cos(a*wr/8)>-.4&&(t.beginPath(),t.moveTo(-2,-37),t.lineTo(1,-32),t.lineTo(3,-37),t.stroke()),t.restore()}let r=new on(e);return r.colorSpace=Qt,r.minFilter=ei,r.magFilter=Xt,r}function qb(){let i=document.createElement("canvas");i.width=1536,i.height=3072;let e=i.getContext("2d"),t=["#8b6955","#7c795a","#4e6b6b","#9a7766"],n=["#ae7959","#c69975","#805a45","#b68260"];for(let r=0;r<4;r++)for(let o=0;o<8;o++)for(let a=0;a<16;a++){let c=r*128+o*16+a,l=Math.abs(Math.sin(o*Math.PI/4)),h=a<8?Math.sin(a*Math.PI/4):0,d=l<.6?4:2.5;e.save(),e.scale(1.5,1.5),e.translate(c%16*64+32,Math.floor(c/16)*64+59),e.strokeStyle="#173b3a",e.lineWidth=1.15,e.lineCap="round",e.lineJoin="round";let u=(v,p)=>{e.fillStyle=p,e.beginPath(),v.forEach(([m,x],b)=>b?e.lineTo(m,x):e.moveTo(m,x)),e.closePath(),e.fill(),e.stroke()};for(let v of[-1,1]){let p=h*v*4,m=h*v*6;u([[v*d,-23],[v*d+3,-22],[v*d+3+p,-10],[v*d+3+m,-2],[v*d-2+m,-2],[v*d-1+p,-11]],r===3?"#4f5551":"#3d5654"),u([[v*d-2+m,-3],[v*d+4+m,-3],[v*d+6+m,0],[v*d-2+m,0]],"#273f3c")}let f=r===3?"#987260":t[r],g=7-l*2;u([[-g,-39],[g,-39],[g+1,-21],[-g-1,-21]],f),u([[-g,-38],[0,-33],[g,-38],[2,-32],[0,-26],[-2,-32]],r===1?"#d6d0ae":"#b8bbaa"),e.strokeStyle="#173b3a",e.beginPath(),e.moveTo(0,-31),e.lineTo(0,-22),e.stroke();for(let v of[-29,-25])e.fillStyle="#d6c18d",e.fillRect(1,v,1.3,1.3);for(let v of[-1,1]){let p=a===9?v*8:a===10?v*4:a===11?v*1:h*v*4,m=[v*(g+2),-30+p*.3],x=a===9?[v*(g+10),-30-p*.5]:a===10?[v*5,-27]:[v*(g+1)+p,-20];e.strokeStyle=f,e.lineWidth=4,e.beginPath(),e.moveTo(v*(g-1),-36),e.lineTo(...m),e.lineTo(...x),e.stroke(),e.strokeStyle="#173b3a",e.lineWidth=1,e.beginPath(),e.moveTo(v*(g+1),-36),e.lineTo(...m),e.lineTo(...x),e.stroke(),e.fillStyle=n[r],e.beginPath(),e.ellipse(x[0],x[1],1.9,2.1,0,0,Math.PI*2),e.fill()}a===10&&u([[-9,-30],[9,-30],[9,-19],[-9,-19]],"#b2a58a"),e.fillStyle=n[r],e.beginPath(),e.ellipse(l*1.2,-45,4-l,5,0,0,Math.PI*2),e.fill(),e.strokeStyle="#173b3a",e.stroke(),u([[-4,-48],[-3,-51],[2,-52],[5,-48],[3,-47]],r===0?"#4b4d3e":r===3?"#2e3733":"#3f4940"),r===0&&(u([[-5,-48],[-3,-54],[3,-54],[5,-48]],"#655948"),e.beginPath(),e.moveTo(-6,-48),e.lineTo(7,-48),e.stroke()),(o<3||o>5)&&(e.beginPath(),e.moveTo(l?3:1,-45),e.lineTo(l?5:2,-44),e.stroke()),e.restore()}let s=new on(i);return s.colorSpace=Qt,s.minFilter=ei,s.magFilter=Xt,s}function Sr(i,e,t,n){if(!Array.isArray(i)||i.length<2||i.some(a=>!os(a)))return null;let s=[],r=[],o=0;for(let a=1;a<i.length;a++){let c=i[a-1],l=i[a],h=Math.max(1,Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/.1));if(!e.clear(c,l))return null;for(let d=a===1?0:1;d<=h;d++){let u=d/h,f=c[0]+(l[0]-c[0])*u,g=c[1]+(l[1]-c[1])*u;if(!t(f,g)||!n(f,g))return null;let v=e.sample(f,g);if(!v||!Number.isFinite(v.height))return null;let p=s[s.length-1];p&&(o+=Math.hypot(f-p[0],g-p[2])),s.push([f,v.height+.012,g]),r.push(o)}}return o>.5?{points:new Float32Array(s.flat()),distances:new Float32Array(r),length:o}:null}function uc(i,e,t){e=Math.max(0,Math.min(i.length,e));let n=0,s=i.distances.length-1;for(;n+1<s;){let h=n+s>>1;i.distances[h]<=e?n=h:s=h}let r=n*3,o=s*3,a=i.points,c=i.distances[s]-i.distances[n],l=c?(e-i.distances[n])/c:0;t.x=a[r]+(a[o]-a[r])*l,t.y=a[r+1]+(a[o+1]-a[r+1])*l,t.z=a[r+2]+(a[o+2]-a[r+2])*l,t.heading=Math.atan2(a[o]-a[r],a[o+2]-a[r+2])}var gu=(i,e,t,n)=>i*n-e*t;function vu(i,e,t,n,s){let r=new Nt;r.name="Philadelphia / anonymous street life";let o=[],a=[],c=[],l=[],h=[],d=n.manifest,u=d.layout?.builtBounds,f=d.activity?.schemaVersion===2,g=d.activity?.production===!0,v=Array.isArray(u)&&u.length===4&&u.every(Number.isFinite)&&u[0]<u[2]&&u[1]<u[3],p=(w,k)=>v&&w>=u[0]+.65&&w<=u[2]-.65&&k>=u[1]+.65&&k<=u[3]-.65,m=[];for(let w of d.roads||[])if(!(!Number.isFinite(w.width)||w.width<1||!Array.isArray(w.line)))for(let k=1;k<w.line.length;k++){let D=w.line[k-1],Z=w.line[k];if(!os(D)||!os(Z))continue;let I=Math.hypot(Z[0]-D[0],Z[1]-D[1]);I<2||m.push({id:`${w.id||"road"}/${k-1}`,a:D,b:Z,length:I,width:w.width,dx:(Z[0]-D[0])/I,dz:(Z[1]-D[1])/I,crossings:[]})}for(let w=0;w<m.length;w++)for(let k=w+1;k<m.length;k++){let D=m[w],Z=m[k],I=gu(D.dx,D.dz,Z.dx,Z.dz);if(Math.abs(I)<1e-6)continue;let H=Z.a[0]-D.a[0],L=Z.a[1]-D.a[1],te=gu(H,L,Z.dx,Z.dz)/I,ae=gu(H,L,D.dx,D.dz)/I;te>=0&&te<=D.length&&ae>=0&&ae<=Z.length&&(D.crossings.push({d:te,width:Z.width}),Z.crossings.push({d:ae,width:D.width}))}for(let w of m)w.crossings.sort((k,D)=>k.d-D.d);let x=`${d.regionId||"philadelphia"}/ambient`,b=[],_=new Map,S=new Map;function E(w,k,D,Z,I=w){if(!os(D)||!p(...D)||!s.sample(...D))return null;let H={id:w,label:k,point:D,activity:Z,sourceId:I};return b.push(H),_.set(w,H),H}let y=d.activity?.destinations||[];for(let w of f?y.filter(k=>!k.door):y.slice(0,16))E(`approach/${w.id}`,w.id.includes("station")?"Station approach":"Public approach",w.approach,f?w.activity:w.id.includes("station")?"waiting-at-station":"pausing-at-public-approach",f&&w.sourceId||w.anchorId);for(let w of(d.layout?.anchors||[]).slice(0,32)){if(_.has(w.id)||w.id.startsWith("subject/")||w.id.startsWith("approach/"))continue;let k=w.position;Array.isArray(k)&&E(w.id,w.id==="shop-corner"?"Corner shop":w.id==="work-apron"?"Work court":w.id==="stoop-fronts"?"Front stoops":"Neighborhood corner",[k[0],k[2]],w.id==="shop-corner"?"shopping":w.id==="work-apron"?"work-break":w.id==="stoop-fronts"?"stoop-conversation":"waiting-at-corner")}let T=[];if(f)for(let w of d.activity.doorThresholds||[]){let k=E(`front/${w.id}`,w.kind==="stoop"?"House stoop":w.kind==="loading-door"?"Public loading door":"Shop front",w.point,w.kind==="stoop"?"stoop-conversation":w.kind==="loading-door"?"loading":"shopping",w.sourceId);k&&(k.doorId=w.id,k.normal=w.normal?.slice(),k.threshold=w.threshold?.slice(),T.push(k))}if(!f)for(let w of(d.buildings||[]).slice(0,256)){if(!Number.isFinite(w.x)||!Number.isFinite(w.z)||!Number.isFinite(w.d)||!/rowhouse|shop|workshop/.test(`${w.kind} ${w.family}`)&&!w.storefront)continue;let k=w.facing===1?1:-1,D=[w.x,w.z+k*(w.d/2+1.15)],Z=w.storefront||/shop/.test(w.family||""),I=E(`front/${w.id}`,Z?"Shop front":w.family==="workshop"?"Workshop front":"House stoop",D,Z?"shopping":w.family==="workshop"?"work-break":"stoop-conversation",w.id);I&&T.push(I)}function U(w,k){let D=`${w.id} -> ${k.id}`;if(!S.has(D)){let Z=Sr(s.route(w.point,k.point),s,p,()=>!0);Z&&(Z.id=D,Z.from=w.id,Z.to=k.id),S.set(D,Z)}return S.get(D)}let R=f&&d.activity.clusters;if(R&&(!Array.isArray(R)||!R.length||R.some(w=>!w||typeof w.id!="string"||!os(w.near)||!Number.isInteger(w.count)||w.count<1)||R.reduce((w,k)=>w+k.count,0)>28))throw Error("Invalid bounded activity clusters");let N=R||(f?[{id:"residential",count:7,near:[23,14.7]},{id:"commerce",count:7,near:[78,34]},{id:"transit",count:7,near:[140,26]},{id:"work-service",count:7,near:[80,99]}]:[{id:"arrival-stoops",count:6,near:[30,16],stops:["stoop-fronts","district-connection","service-passage"]},{id:"corner-commerce",count:6,near:[76,36],stops:["shop-corner","district-connection","work-apron"]},{id:"work-court",count:6,near:[88,76],stops:["work-apron","shop-corner","south-corner"]},{id:"station-approach",count:5,near:[124,29],stops:["approach/station-surface","approach/writer-document","approach/street-threshold"]},{id:"southern-stoops",count:5,near:_.get("south-corner")?.point||[34,84],stops:["south-corner","work-apron","stoop-fronts"]}]),V=N.reduce((w,k)=>w+k.count,0),q=d.activity?.vehicles===!1?0:3;for(let w of N){if(f){let D={residential:"rowhouse-blocks",commerce:"commerce-work-edge",transit:"transit-approach","work-service":"work-service"},Z=d.layout.districts?.find(L=>L.id===(w.districtId||D[w.id]))?.bounds,I=L=>!Z||L.point[0]>=Z[0]&&L.point[0]<=Z[2]&&L.point[1]>=Z[1]&&L.point[1]<=Z[3],H=b.filter(L=>I(L)&&(L.doorId||L.activity==="work-arrival"||L.activity==="waiting-at-station")).sort((L,te)=>Math.hypot(L.point[0]-w.near[0],L.point[1]-w.near[1])-Math.hypot(te.point[0]-w.near[0],te.point[1]-w.near[1]));for(let L=0;L<w.count;L++){let te=d.activity.actorAnchors?.filter(ke=>ke.id.startsWith(w.id+"/"))[L],ae=g&&te?.activity?te.activity:w.id==="station"?"waiting-at-station":w.id==="arrival"&&L===0?"shopping":"stoop-conversation",le=te&&E(`local/${te.id}`,w.id==="station"?"Station circulation":"Public threshold",[te.position[0],te.position[2]],ae,H[L%H.length]?.sourceId||w.id);le&&Number.isFinite(te.theta)&&(le.normal=[-Math.sin(te.theta),-Math.cos(te.theta)]);let ge=le||H[(w.id==="work-service"&&L<3?0:L)%H.length];if(!ge)continue;let Be=T.filter(ke=>ke!==ge&&I(ke)&&Math.hypot(ke.point[0]-ge.point[0],ke.point[1]-ge.point[1])<6).sort((ke,et)=>Math.hypot(ke.point[0]-ge.point[0],ke.point[1]-ge.point[1])-Math.hypot(et.point[0]-ge.point[0],et.point[1]-ge.point[1]));if(g&&os(te?.target)){let ke=E(`episode/${te.id}`,ae,te.target,ae,ge.sourceId);ke&&Be.unshift(ke)}for(let ke of[1,-1]){let et=ge.normal||[0,1],Tt=1.2+L%3*.25,sn=[ge.point[0]+et[1]*ke*Tt,ge.point[1]-et[0]*ke*Tt],kt=E(`pause/${w.id}/${L}/${ke}`,"Public front-walk pause",sn,ge.activity,ge.sourceId);kt&&I(kt)&&(kt.anchorId=ge.id,Be.push(kt))}let se=null,me=0,Xe=0;for(let ke of Be){let et=U(ge,ke),Tt=U(ke,ge);if(!et||!Tt||et.length>9||Tt.length>9)continue;let sn=g?te?.speed||.5:.42+L%3*.025,kt=g?te?.hold||6:4+L%4,Fn=et.length/sn,mi=5+L%3,Gn=Tt.length/sn;me=kt+Fn+mi+Gn,Xe=et.length+Tt.length,se=[{route:et,from:ge,to:ke,start:0,hold:kt,travel:Fn,end:kt+Fn},{route:Tt,from:ke,to:ge,start:kt+Fn,hold:mi,travel:Gn,end:me}];break}if(!se)continue;let fe=o.length;o.push({id:`${x}/person/${String(fe).padStart(2,"0")}`,kind:"anonymous-pedestrian",age:L===2&&w.id==="residential"?"child":"adult",clusterId:w.id,legs:se,period:me,cycleLength:Xe,phase:L*2.3,speed:g?te?.speed||.5:.42+L%3*.025,height:g?te?.height||d.activity.actorHeightWU||.8:L===2&&w.id==="residential"?.45:.62+fe%5*.02,type:g?te?.type??fe%4:fe%4,clock:0,x:0,y:0,z:0,heading:0,walking:!1,active:!1,activity:ge.activity,destinationId:ge.id,routeId:se[0].route.id})}continue}let k=T.slice().sort((D,Z)=>Math.hypot(D.point[0]-w.near[0],D.point[1]-w.near[1])-Math.hypot(Z.point[0]-w.near[0],Z.point[1]-w.near[1])).slice(0,w.count);for(let D=0;D<w.count;D++){let Z=_.get("approach/station-surface"),I=w.id==="station-approach"&&Z?E(`station-wait/${D}`,"Station forecourt",[Z.point[0]-1.5+D*.55,Z.point[1]-1+D%2*2],"waiting-at-station",Z.sourceId):k[D],H=[I,...w.stops.map(me=>_.get(me))];if(H.some(me=>!me)||new Set(H.map(me=>me.id)).size!==4)continue;let L=o.length,te=.24+L%4*.018,ae=[],le=0,ge=0;for(let me=0;me<H.length;me++){let Xe=H[me],fe=H[(me+1)%H.length],ke=U(Xe,fe);if(!ke)break;let et=me===0?12+D*5:28+(D*7+me*13)%37,Tt=ke.length/te;ae.push({route:ke,from:Xe,to:fe,start:le,hold:et,travel:Tt,end:le+et+Tt}),le+=et+Tt,ge+=ke.length}if(ae.length!==4||ge<45)continue;let Be=w.id==="arrival-stoops"&&D===2||w.id==="southern-stoops"&&D===3,se={id:`${x}/person/${String(L).padStart(2,"0")}`,kind:"anonymous-pedestrian",age:Be?"child":"adult",clusterId:w.id,legs:ae,period:le,cycleLength:ge,phase:0,speed:te,height:Be?.45:.62+L%5*.02,type:L%4,clock:0,x:0,y:0,z:0,heading:0,walking:!1,active:!1,activity:"stoop-conversation",destinationId:I.id,routeId:ae[0].route.id};o.push(se)}}let F=Xb(g);h.push(F);let z=new Hi;c.push(z),z.setAttribute("position",new $e([-.5,0,0,.5,0,0,-.5,1,0,-.5,1,0,.5,0,0,.5,1,0],3)),z.setAttribute("uv",new $e([0,0,1,0,0,1,0,1,1,0,1,1],2));let G=new Float32Array(o.length*3),W=new Float32Array(o.length),j=new Float32Array(o.length*2);z.setAttribute("iOffset",new Mi(G,3).setUsage(Eo)),z.setAttribute("iFrame",new Mi(W,1).setUsage(Eo)),z.setAttribute("iScale",new Mi(j,2).setUsage(Eo)),z.instanceCount=o.length;let O=new ut({uniforms:{...t,atlas:{value:F},atlasRows:{value:g?32:16}},side:wt,vertexShader:`attribute vec3 iOffset;attribute float iFrame;attribute vec2 iScale;uniform float atlasRows;varying vec2 vUv;varying vec3 vWorld;
      void main(){vec4 p=viewMatrix*vec4(iOffset,1.);p.xy+=position.xy*iScale;p.y-=iScale.y*5./64.;gl_Position=projectionMatrix*p;vWorld=iOffset;
      vUv=vec2((mod(iFrame,16.)+uv.x)/16.,1.-(floor(iFrame/16.)+1.-uv.y)/atlasRows);}`,fragmentShader:`uniform sampler2D atlas;uniform float night;varying vec2 vUv;varying vec3 vWorld;${Pt}
      void main(){vec4 p=texture2D(atlas,vUv);if(p.a<.45)discard;p.rgb=mix(p.rgb,p.rgb*.68,night);gl_FragColor=vec4(mix(p.rgb,fogColor,fogAt(vWorld)),1.);}`});l.push(O);let Y=new nt(z,O);if(Y.frustumCulled=!1,r.add(Y),g){let w=new Hi;w.setAttribute("position",new $e([-.14,.009,-.08,.14,.009,-.08,-.14,.009,.08,-.14,.009,.08,.14,.009,-.08,.14,.009,.08],3)),w.setAttribute("uv",new $e([0,0,1,0,0,1,0,1,1,0,1,1],2)),w.setAttribute("iOffset",z.attributes.iOffset),w.setAttribute("iScale",z.attributes.iScale),w.instanceCount=o.length;let k=new ut({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:"attribute vec3 iOffset;attribute vec2 iScale;varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=iOffset+position;if(iScale.y<.01)vWorld=vec3(1e5);gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){float d=length((vUv-.5)*2.);if(d>1.)discard;gl_FragColor=vec4(mix(vec3(.17,.28,.26),fogColor,fogAt(vWorld)),(1.-d)*.19);}`}),D=new nt(w,k);D.frustumCulled=!1,r.add(D),c.push(w),l.push(k)}let $=new Kn(1,1,1),ve=new io($),ce=new xs(1,1,1,10);ce.rotateZ(Math.PI/2),c.push($,ve,ce);let K=_r(t,"#746956","#50534c"),ye=_r(t,"#4e625d","#3b4b49"),Se=_r(t,"#173b3a","#132d38"),Re=_r(t,"#7c9a95","#5c716c"),xe=_r(t,"#b4b3a1","#727b75");l.push(K,ye,Se,Re,xe);function Ce(w,k,D,Z,I,H,L,te,ae=!0){let le=new nt($,te);if(le.position.set(k,D,Z),le.scale.set(I,H,L),w.add(le),ae){let ge=new hi(ve,Se);ge.position.copy(le.position),ge.scale.copy(le.scale),w.add(ge)}}let it=[],Ne=[],tt=(w,k,D)=>{for(let Z of[-.58,.58])for(let I of[-.27,.27]){let H=w+D.dx*Z-D.dz*I,L=k+D.dz*Z+D.dx*I;if(!p(H,L)||!s.sample(H,L))return!1}return!0};for(let w of m){let k=Math.min(.65,w.width*.2),D=1.4,Z=(se,me)=>[w.a[0]+w.dx*se-w.dz*k*me,w.a[1]+w.dz*se+w.dx*k*me],I=Z(D,1),H=Z(w.length-D,1),L=Z(w.length-D,-1),te=Z(D,-1),ae=(se,me)=>Math.abs((se-w.a[0])*-w.dz+(me-w.a[1])*w.dx)<w.width/2-.35&&tt(se,me,w),le=Sr([I,H],s,p,ae),ge=Sr([L,te],s,p,ae),Be=!!(le&&ge);if(Be)for(let[se,me]of[[I,H],[L,te]])for(let Xe of[-.58,.58])for(let fe of[-.27,.27]){let ke=w.dx*Xe-w.dz*fe,et=w.dz*Xe+w.dx*fe;s.clear([se[0]+ke,se[1]+et],[me[0]+ke,me[1]+et])||(Be=!1)}if(!Be){Ne.push({roadId:w.id,reason:"lane or swept vehicle footprint blocked by final NAV"});continue}it.push({r:w,lane:k,trim:D,p:Z,forward:le,backward:ge})}let qe=_.get("approach/station-surface"),ue=[];if(!f&&qe)for(let w of it){let{r:k,trim:D,p:Z,forward:I,backward:H}=w,L=(qe.point[0]-k.a[0])*k.dx+(qe.point[1]-k.a[1])*k.dz;if(L<D+2||L>k.length-D-2)continue;let ae=(qe.point[0]-k.a[0])*-k.dz+(qe.point[1]-k.a[1])*k.dx>=0?1:-1,le=Z(L,ae),ge=Math.hypot(le[0]-qe.point[0],le[1]-qe.point[1]);if(ge>12)continue;let Be=Sr(s.route(le,qe.point),s,p,()=>!0);if(!Be){Ne.push({roadId:k.id,reason:"station loading access path blocked by final NAV"});continue}let me={distance:ae===1?L-D:I.length+H.length-(L-D),duration:42,activity:"scheduled-loading-stop",destinationId:qe.id,point:le,accessLength:Be.length,validation:"road footprint and NAV access to station approach"};ue.push({candidate:w,loading:me,distanceToApproach:ge})}if(ue.sort((w,k)=>w.distanceToApproach-k.distanceToApproach||w.candidate.r.id.localeCompare(k.candidate.r.id)),f)for(let w of d.activity.loading?.courts||[]){let k=T.find(fe=>fe.sourceId===w.sourceId&&fe.activity==="loading");if(!k||!os(w.gate)||!os(w.point)||w.publicApproach!==!0)continue;let D=m.map(fe=>{let ke=Math.max(1.4,Math.min(fe.length-1.4,(w.gate[0]-fe.a[0])*fe.dx+(w.gate[1]-fe.a[1])*fe.dz)),et=[fe.a[0]+fe.dx*ke,fe.a[1]+fe.dz*ke];return{r:fe,point:et,distance:Math.hypot(et[0]-w.gate[0],et[1]-w.gate[1])}}).sort((fe,ke)=>fe.distance-ke.distance)[0];if(!D||D.distance>8)continue;let Z=[w.point[0],w.point[1]-1.9],I=D.point,H=[w.gate[0],w.gate[1]+1],L=(fe,ke)=>{let et=s.route(fe,ke);if(!et)return null;for(let Tt=1;Tt<et.length;Tt++)for(let sn=0;sn<16;sn++){let kt=.66*Math.sin(sn*wr/16),Fn=.66*Math.cos(sn*wr/16);if(!s.clear([et[Tt-1][0]+kt,et[Tt-1][1]+Fn],[et[Tt][0]+kt,et[Tt][1]+Fn]))return null}return Sr(et,s,p,()=>!0)},te=s.route(I,H),ae=s.route(H,Z);if(!te||!ae)continue;let le=L(I,Z),ge=L(Z,I),Be=[Z[0]+.8,Z[1]],se=Sr(s.route(k.point,Be),s,p,()=>!0);if(!le||!ge||!se||se.length>5)continue;se.id=`loading/${w.id}`,se.from=k.id,se.to=`van/${w.id}`,S.set(se.id,se),E(se.to,"Parked van side handoff",Be,"loading",k.sourceId);for(let[fe,ke,et,Tt]of[[le,"in",D.r.id,se.to],[ge,"out",se.to,D.r.id]])fe.id=`delivery/${w.id}/${ke}`,fe.from=et,fe.to=Tt,S.set(fe.id,fe);let me={id:D.r.id,crossings:[]},Xe={distance:le.length,duration:Math.max(18,7+se.length*4),activity:"scheduled-loading-stop",destinationId:k.id,point:Z,accessLength:se.length,validation:"final NAV swept circumscribed footprint; declared street to public receiving court; exterior door shuttle only",authority:"authored exterior choreography; no interior access or documented delivery claim",courtId:w.id,doorId:k.doorId,sourceId:k.sourceId,access:se,door:k};ue.push({candidate:{r:me,trim:0,forward:le,backward:ge},loading:Xe,distanceToApproach:0});break}let be=ue[0];be||Ne.push({kind:"delivery",reason:f?"no declared work street / public receiving court with clear swept footprint and exterior door shuttle":qe?"no clear road with validated station loading point and access":"station approach absent or outside final NAV"});let _e=["street-central/0","street-east/0"],we=it.filter(w=>w!==be?.candidate).sort((w,k)=>(_e.includes(w.r.id)?_e.indexOf(w.r.id):99)-(_e.includes(k.r.id)?_e.indexOf(k.r.id):99)||k.r.length-w.r.length||w.r.id.localeCompare(k.r.id)).slice(0,2),Te=q?we.map(w=>({...w,kind:"sedan",loading:null})):[];q&&be&&Te.push({...be.candidate,kind:"delivery",loading:be.loading});for(let{r:w,trim:k,forward:D,backward:Z,kind:I,loading:H}of Te){let L=new Nt,te=I==="delivery"?K:ye;if(Ce(L,0,.16,0,.43,.13,1.04,te),I==="delivery"){Ce(L,0,.34,-.18,.44,.4,.68,te),Ce(L,0,.315,.32,.43,.31,.32,te),Ce(L,0,.395,.486,.35,.13,.012,Re),Ce(L,0,.48,.32,.45,.025,.35,te),Ce(L,0,.548,-.18,.46,.025,.7,te);for(let me of[-.221,.221])Ce(L,me,.395,.32,.012,.13,.23,Re,!1)}else{Ce(L,0,.245,.32,.42,.07,.39,te),Ce(L,0,.23,-.39,.42,.06,.25,te),Ce(L,0,.305,-.04,.35,.17,.51,te),Ce(L,0,.325,.221,.31,.105,.012,Re),Ce(L,0,.325,-.301,.31,.105,.012,Re),Ce(L,0,.397,-.04,.37,.025,.53,te);for(let me of[-.181,.181])Ce(L,me,.325,-.04,.012,.105,.43,Re,!1),Ce(L,me,.325,-.08,.018,.11,.022,te,!1)}Ce(L,0,.19,.527,.26,.045,.012,Se,!1);for(let me of[-.54,.54])Ce(L,0,.135,me,.45,.035,.025,xe);for(let me of[-.175,.175])Ce(L,me,.205,.53,.055,.04,.012,xe,!1),Ce(L,me,.205,-.53,.045,.035,.012,xe,!1);for(let me of[-.215,.215])for(let Xe of[-.34,.34]){let fe=new nt(ce,Se);fe.position.set(me,.085,Xe),fe.scale.set(.045,.085,.085),L.add(fe)}let ae=.48,le=[];for(let me of w.crossings){let Xe=me.d-me.width/2-.7-k,fe=w.length-k-(me.d+me.width/2+.7);Xe>0&&Xe<D.length&&le.push({distance:Xe,duration:2.8,activity:"yielding-at-intersection",destinationId:null}),fe>0&&fe<Z.length&&le.push({distance:D.length+fe,duration:2.8,activity:"yielding-at-intersection",destinationId:null})}H&&le.push({...H}),(!f||!H)&&le.push({distance:D.length,duration:9,activity:"endpoint-dwell",destinationId:null}),le.push({distance:D.length+Z.length,duration:9,activity:"endpoint-dwell",destinationId:null}),le.sort((me,Xe)=>me.distance-Xe.distance);let ge=0;for(let me of le)me.start=me.distance/ae+ge,ge+=me.duration;let Be=le.find(me=>me.activity==="scheduled-loading-stop"),se={id:`${x}/vehicle/${I}/${a.length}`,kind:I,roadId:w.id,group:L,forward:D,backward:Z,speed:ae,events:le,destinationId:null,period:(D.length+Z.length)/ae+ge,phase:f&&H?0:Be?Be.start+6:a.length*47+11,clock:0,x:0,y:0,z:0,heading:0,active:!1,activity:"awaiting-residency"};uc(D,0,se),L.name=se.id,L.visible=!1,r.add(L),a.push(se)}let Je=a.find(w=>w.kind==="delivery"),Fe=f&&Je?o.find(w=>w.clusterId==="work-service"):null;Fe&&(Fe.loading=be.loading,Fe.loadingEvent=Je.events.find(w=>w.activity==="scheduled-loading-stop"),Fe.period=Je.period,Fe.phase=0,Fe.cycleLength=be.loading.access.length*2);let st=new B,ze={x:0,y:0,z:0,heading:0,walking:!1,activity:"",destinationId:null,routeId:null},rt=new B,C=new Rt,de=Array.from({length:512},()=>({sequence:0,time:0,actorId:null,activity:null,destinationId:null,episodePhase:null,sourceId:null,doorId:null,anchorId:null,routeId:null,x:0,y:0,z:0})),Le=0;function He(w,k){if(w.previousActivity===w.activity&&w.previousDestination===w.destinationId&&w.previousPhase===w.episodePhase)return;let D=de[Le%512];D.sequence=++Le,D.time=k,D.actorId=w.id,D.activity=w.activity,D.destinationId=w.destinationId,D.episodePhase=w.episodePhase;let Z=_.get(w.destinationId),I=_.get(Z?.anchorId)||Z;D.sourceId=w.loading?.sourceId||I?.sourceId||null,D.doorId=w.loading?.doorId||I?.doorId||null,D.anchorId=Z?.anchorId||Z?.id||null,D.routeId=w.routeId||null,D.x=w.x,D.y=w.y,D.z=w.z,w.previousActivity=w.activity,w.previousDestination=w.destinationId,w.previousPhase=w.episodePhase}let re=!1,Ye=0,Ae=null,We=-1,P=(w,k)=>p(w,k)&&(typeof n.residentAt=="function"?n.residentAt(w,k):typeof n.readyAt=="function"&&n.readyAt(w,k));function M(w,k,D){if(w.loading){let L=w.loading,te=w.loadingEvent,ae=Mr(Je.clock+Je.phase,Je.period),le=ae-te.start,ge=L.access.length/.5,Be=0;D.activity="work-break",D.walking=!1,D.episodePhase="awaiting-van",le>=0&&le<te.duration&&(le<2?(D.activity="loading",D.episodePhase="pickup"):le<2+ge?(Be=(le-2)*.5,D.walking=!0,D.activity="carrying-parcel",D.episodePhase="to-van"):le<5+ge?(Be=L.access.length,D.activity="loading",D.episodePhase="handoff"):le<5+ge*2?(Be=L.access.length-(le-5-ge)*.5,D.walking=!0,D.activity="returning-to-door",D.episodePhase="return"):(D.activity="work-break",D.episodePhase="complete")),uc(L.access,Be,D),D.episodePhase==="return"&&(D.heading+=Math.PI),!D.walking&&Be===0&&L.door.normal&&(D.heading=Math.atan2(-L.door.normal[0],-L.door.normal[1])),D.destinationId=Be>0?L.access.to:L.door.id,D.routeId=L.access.id;return}let Z=Mr(k+w.phase,w.period),I=w.legs[w.legs.length-1];for(let L of w.legs)if(Z<L.end){I=L;break}let H=Z-I.start;D.walking=H>=I.hold,uc(I.route,D.walking?(H-I.hold)*w.speed:0,D),D.activity=D.walking?"walking-to-destination":I.from.activity,D.destinationId=D.walking?I.to.id:I.from.id,D.routeId=I.route.id,D.episodePhase=D.walking?"travel":H<1?"arrive":H<I.hold-1?"pause":"depart",!D.walking&&I.from.normal&&(D.heading=Math.atan2(-I.from.normal[0],-I.from.normal[1])),f&&!D.walking&&w.clusterId==="transit"&&(D.activity="waiting-at-station"),f&&!D.walking&&w.clusterId==="work-service"&&D.activity!=="loading"&&(D.activity="working")}function J(w,k,D){let Z=Mr(k+w.phase,w.period),I=0,H=0,L=!1;D.activity="driving",D.destinationId=null;for(let ae of w.events){if(Z<ae.start)break;if(Z<ae.start+ae.duration){H=ae.distance,L=!0,D.activity=ae.activity,D.destinationId=ae.destinationId;break}I+=ae.duration}L||(H=(Z-I)*w.speed);let te=H<=w.forward.length;uc(te?w.forward:w.backward,te?H:H-w.forward.length,D)}function Me(w,k){if(re||!Number.isFinite(w))return;let D=Ae===null?0:Math.max(0,w-Ae);Ae=Ae===null?w:Math.max(Ae,w),Ye+=D;let Z=Math.floor(Ye*30+1e-7);if(Z===We)return;We=Z;let I=Z/30;e.getWorldPosition(st);for(let H of a){let L=Math.max(0,I-H.lastClock);H.lastClock=I,J(H,H.clock+L,ze);let te=Math.sin(ze.heading)*.58,ae=Math.cos(ze.heading)*.58,le=Math.cos(ze.heading)*.27,ge=-Math.sin(ze.heading)*.27;H.active=P(ze.x,ze.z)&&P(ze.x+te+le,ze.z+ae+ge)&&P(ze.x+te-le,ze.z+ae-ge)&&P(ze.x-te+le,ze.z-ae+ge)&&P(ze.x-te-le,ze.z-ae-ge);let Be=!1;if(H.active){for(let me of o)if(me.active){let Xe=me.x-ze.x,fe=me.z-ze.z,ke=Xe*Math.sin(ze.heading)+fe*Math.cos(ze.heading),et=Xe*Math.cos(ze.heading)-fe*Math.sin(ze.heading);if(me!==Fe&&ke>-.3&&ke<1.8&&Math.abs(et)<.6){Be=!0;break}}let se=k?.position;if(se&&Number.isFinite(se.x)&&Number.isFinite(se.z)){let me=se.x-ze.x,Xe=se.z-ze.z,fe=me*Math.sin(ze.heading)+Xe*Math.cos(ze.heading),ke=me*Math.cos(ze.heading)-Xe*Math.sin(ze.heading);fe>-.3&&fe<1.8&&Math.abs(ke)<.65&&(Be=!0)}}Be||(H.clock+=L,H.x=ze.x,H.y=ze.y,H.z=ze.z,H.heading=ze.heading,H.destinationId=ze.destinationId),H.activity=Be?"yielding-to-pedestrian":ze.activity,H.episodePhase=H.activity==="scheduled-loading-stop"?"hold":H.activity==="driving"?"travel":"pause",He(H,I),H.group.position.set(H.x,H.y,H.z),H.group.rotation.y=H.heading,H.group.visible=H.active&&Math.hypot(st.x-H.x,st.z-H.z)<17}C.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);for(let H=0;H<o.length;H++){let L=o[H];L.clock=I,M(L,I,L),L.active=P(L.x,L.z),He(L,I),G[H*3]=L.x,G[H*3+1]=L.y,G[H*3+2]=L.z;let te=Mr(Math.round((L.heading-Math.atan2(st.x-L.x,st.z-L.z))/wr*8),8),ae=Math.floor(I/2+L.phase)%3;L.pose=L.episodePhase==="pickup"?7:L.activity==="carrying-parcel"?6:L.walking?Math.floor(Mr(L.clock*5+L.phase,4)):L.activity==="loading"||L.activity==="working"?ae===0?7:6:L.activity==="shopping"?6:L.activity==="stoop-conversation"?ae===0?4:5:L.activity==="waiting-at-station"&&ae===0?5:4,g&&(L.pose=L.walking?Math.floor(Mr(L.clock*6+L.phase,8)):L.activity==="waiting-at-station"?11:L.activity==="shopping"?10:(L.activity==="student-waiting",ae===0?9:8)),L.frame=g?L.type*128+te*16+L.pose:L.type*64+te*8+L.pose,W[H]=L.frame,L.distance=Math.hypot(st.x-L.x,st.y-L.y,st.z-L.z),L.withinRenderDistance=L.distance<17,rt.set(L.x,L.y+L.height*.5,L.z).applyMatrix4(C),L.inFrustum=rt.x>=-1&&rt.x<=1&&rt.y>=-1&&rt.y<=1&&rt.z>=-1&&rt.z<=1,L.projectedX=rt.x,L.projectedY=rt.y,L.rendered=L.active&&L.withinRenderDistance,j[H*2]=L.rendered?L.height*64/53*.65:0,j[H*2+1]=L.rendered?L.height*64/53:0}z.attributes.iOffset.needsUpdate=!0,z.attributes.iFrame.needsUpdate=!0,z.attributes.iScale.needsUpdate=!0}let he=[],Ie=Object.freeze({population:"bounded anonymous period-informed ambient figures; no named portraits",routing:f?"two-stop local exterior episodes anchored to manifest thresholds and approaches; sampled cached NAV":"four-stop closed errands on sampled NAV routes and actual road lines",residency:"residentAt point-cell residency when available; readyAt fallback; no ambient cell loading",traffic:"intersection dwell and local pedestrian yielding; no physical collision simulation",units:g?"world units; visible production adult height 0.8; route length in world units; schedule seconds":"world units; visible adult height 0.62\u20130.70, child 0.45; route length in world units; schedule seconds",updateHz:30,periodInterpretation:"Original late-1960s/1970s-informed composite vehicle silhouettes, not verified models or an asserted snapshot year; no inferred bus service",documentarySubjects:!1,requestedPedestrians:V,requestedVehicles:q,activitySchemaVersion:f?2:1,eventAuthority:"observed state transitions at update samples; skipped time is not reconstructed",eventCapacity:512,poses:Object.freeze(["walk-left","walk-center","walk-right","walk-center","rest","raised-hand / conversation / lookout","parcel / browsing","bent work"])});for(let w of o)M(w,0,w);for(let w of a)w.lastClock=0,J(w,0,w);return i.add(r),Me(0),{root:r,actors:o,vehicles:a,update:Me,pick(){return null},getRipplers(){return he},snapshot(){return{time:Ye,disposed:re,activityScope:Ie,counts:{pedestrians:o.length,vehicles:a.length,activePedestrians:o.reduce((w,k)=>w+Number(k.active),0),routes:Array.from(S.values()).filter(Boolean).length,destinations:b.length},events:de.filter(w=>w.sequence>Math.max(0,Le-512)).sort((w,k)=>w.sequence-k.sequence).map(w=>({...w})),eventSequence:Le,destinations:b.map(({id:w,label:k,point:D,activity:Z,sourceId:I,doorId:H,normal:L,threshold:te,anchorId:ae})=>({id:w,label:k,point:D.slice(),activity:Z,sourceId:I,doorId:H||null,anchorId:ae||null,normal:L?.slice()||null,threshold:te?.slice()||null})),routes:Array.from(S.values()).filter(Boolean).map(w=>({id:w.id,from:w.from,to:w.to,length:w.length,samples:w.distances.length,storage:"shared Float32Array",validation:"NAV clear segments and sampled heights"})),actors:o.map(({id:w,age:k,clusterId:D,x:Z,y:I,z:H,heading:L,walking:te,active:ae,activity:le,destinationId:ge,routeId:Be,height:se,period:me,cycleLength:Xe,legs:fe,pose:ke,frame:et,episodePhase:Tt,distance:sn,withinRenderDistance:kt,inFrustum:Fn,rendered:mi,projectedX:Gn,projectedY:ne,loading:pe})=>({id:w,age:k,clusterId:D,x:Z,y:I,z:H,heading:L,walking:te,active:ae,activity:le,destinationId:ge,routeId:Be,height:se,period:me,cycleLength:Xe,pose:ke,frame:et,episodePhase:Tt,distance:sn,withinRenderDistance:kt,inFrustum:Fn,rendered:mi,projected:[Gn,ne],projectedVisible:mi&&Fn,occlusion:"not-tested; projectedVisible is a center projection, not an unobstructed-pixel claim",sourceId:pe?.sourceId||_.get(ge)?.sourceId||null,doorId:pe?.doorId||_.get(ge)?.doorId||null,schedule:pe?[{from:pe.door.id,to:pe.access.to,routeId:pe.access.id,holdSeconds:2,travelSeconds:pe.access.length/.5},{from:pe.access.to,to:pe.door.id,routeId:pe.access.id,holdSeconds:3,travelSeconds:pe.access.length/.5}]:fe.map(Ue=>({from:Ue.from.id,to:Ue.to.id,routeId:Ue.route.id,holdSeconds:Ue.hold,travelSeconds:Ue.travel}))})),vehicles:a.map(({id:w,kind:k,roadId:D,x:Z,y:I,z:H,heading:L,active:te,activity:ae,destinationId:le,period:ge,events:Be})=>({id:w,kind:k,roadId:D,x:Z,y:I,z:H,heading:L,active:te,activity:ae,destinationId:le,period:ge,stops:Be.map(se=>({distance:se.distance,duration:se.duration,activity:se.activity,destinationId:se.destinationId,point:se.point?.slice()||null,accessLength:se.accessLength??null,validation:se.validation||null,authority:se.authority||null,courtId:se.courtId||null,doorId:se.doorId||null,sourceId:se.sourceId||null,start:se.start}))})),vehicleSkipReasons:q?Ne.map(w=>({...w})):[],skippedPedestrians:V-o.length,skippedVehicles:q-a.length}},dispose(){if(!re){re=!0,r.removeFromParent(),r.clear(),j.fill(0),z.instanceCount=0,r.visible=!1;for(let w of o)w.active=!1,w.walking=!1,w.rendered=!1,w.inFrustum=!1,w.activity="disposed",w.episodePhase="disposed";for(let w of a)w.active=!1,w.group.visible=!1,w.activity="disposed",w.group.clear();for(let w of c)w.dispose();for(let w of l)w.dispose();for(let w of h)w.dispose()}}}}var Fp=`uniform vec3 colorSky;
uniform vec3 colorFog;

varying vec3 vAtmosphereColor;

void main() {
  
  float blend = 1.0 - clamp(position.y, 0.0, 1.0);

  vAtmosphereColor = mix(colorFog, colorSky, 1.0 - blend * blend);

  gl_Position = projectionMatrix *
                modelViewMatrix *
                vec4(position ,1.0);
}
`;var Up=`varying vec3 vAtmosphereColor;

void main() {
  gl_FragColor = vec4(vAtmosphereColor, 1.0);
}
`;var{LookState:Zb,quad:Jb,sineOut:jb,travelDuration:Kb,clamp:yu}=Op.default,vn=(i,e)=>{i.length>=7200&&i.splice(0,600),i.push(e)};async function _u(i,e={}){let t=new URLSearchParams(location.search),n=t.get("touch")==="1"||matchMedia("(pointer:coarse)").matches,s=new AbortController,r=rc(),o=(l,h,d)=>l.addEventListener(h,d,{signal:s.signal}),a=new ec({canvas:i,antialias:!0,alpha:!1,stencil:!1});a.outputColorSpace=vs,a.toneMapping=Qn,a.info.autoReset=!1;let c=[];try{let C=function(ne){if(rt||x||!_||U||Ae)throw Error("Camera busy");let pe=u.position.clone(),Ue=u.quaternion.clone(),ot={fov:u.fov,zoom:u.zoom,near:u.near,far:u.far},gt=f.theta,_t=f.phi,At=it.hideGeometry;return J(),he(),it.hideGeometry=!0,rt=ne,()=>{rt===ne&&(rt=null,u.position.copy(pe),u.quaternion.copy(Ue),Object.assign(u,ot),u.updateProjectionMatrix(),f.theta=gt,f.phi=_t,it.hideGeometry=At,he(),de())}},de=function(){rt?rt(u):u.rotation.set(f.phi-Math.PI/2,f.theta,0,"YXZ"),l.updateMatrixWorld(!0),Ce.position.copy(u.getWorldPosition(new B))},Le=function(ne,pe,Ue){let ot=new B(ne,pe,Ue).project(u);return[(ot.x+1)*innerWidth/2,(1-ot.y)*innerHeight/2]},He=function(){if(rt)return null;v.setFromCamera(g,u);let ne=v.intersectObjects([...ce.pickCandidates?ce.pickCandidates(v):ce.fills,tt.mesh],!1),pe=ce.firstHit?ce.firstHit(ne):ne[0]||null;if(pe){if(pe.object===tt.mesh)pe.kind="wall",pe.inspectable=tt.painted(pe.uv),pe.normal=new B(0,0,1);else{let ot=pe.object.geometry.attributes.oid.getX(pe.face.a);pe.record=ce.objects.get(Math.round(ot)),pe.kind=pe.record?.kind,pe.normal=pe.face.normal.clone()}pe.ground=(pe.kind==="ground"||pe.kind==="bridge")&&pe.normal.y>.35&&!!K.sample(pe.point.x,pe.point.z)}let Ue=qe.pick(v);return Ue&&(!pe||Ue.distance<pe.distance)&&(pe={...Ue,ground:!1,inspectable:!1}),pe=e.encounters?.pick(v,pe)||pe,V=pe,pe},J=function(){re++,Ae=!1,P?.abort(),P=null,Ye?.(),Ye=null,U=null},Me=function(ne,pe,Ue=!1){if(rt||q||!_||x||!Number.isFinite(ne+pe))return!1;if(!Ue){let At=new B;u.getWorldDirection(At);let Lt=Math.hypot(At.x,At.z)||1,In=!1;for(let fn=1.5;fn>=-.01;fn-=.1){let rn=ne-At.x/Lt*fn,ii=pe-At.z/Lt*fn;if(K.sample(rn,ii)){ne=rn,pe=ii,In=!0;break}}if(!In)return!1}let ot=K.route([h.position.x,h.position.z],[ne,pe]);if(!ot)return!1;let gt=U;J();let _t=re;return Ae=!0,P=new AbortController,ce.ensureRoute(ot,{signal:P.signal}).then(At=>{if(x||_t!==re||q||b){At(),_t===re&&(Ae=!1);return}Ye=At,Ae=!1,U=gt,Ie(ne,pe,!0),U||(At(),Ye=null)}).catch(At=>{_t===re&&(Ae=!1,At.name!=="AbortError"&&(vn(p.errors,At.message),e.onWorldError?.(At)))}),!0},he=function(){R&&i.hasPointerCapture(R.pointerId)&&i.releasePointerCapture(R.pointerId),R=null,N=!1,f.clear()},Ie=function(ne,pe,Ue=!1){if(q||!_||x||!Number.isFinite(ne+pe))return!1;let ot=performance.now();if(!Ue){let Lt=new B;u.getWorldDirection(Lt);let In=Math.hypot(Lt.x,Lt.z)||1,fn=!1;for(let rn=1.5;rn>=-.01;rn-=.1){let ii=ne-Lt.x/In*rn,Yi=pe-Lt.z/In*rn;if(K.sample(ii,Yi)){ne=ii,pe=Yi,fn=!0;break}}if(!fn)return!1}let gt=K.route([h.position.x,h.position.z],[ne,pe]);if(vn(p.routeMs,performance.now()-ot),!gt)return!1;let _t=dc.default.arc(gt),At=!!U;return U={..._t,start:y,duration:j?0:Kb(_t.length),blink:j,ease:At?"sine-out":"quad-in-out",destination:[ne,pe]},vn(p.travel,{path:gt,length:_t.length,duration:U.duration,ease:U.ease,interrupted:At,at:y}),document.getElementById("guidance").classList.add("quiet"),!0},w=function(){if(!U)return;if(U.blink){let gt=y-U.start;if(_e.style.opacity=String(gt<.12?gt/.12:Math.max(0,1-(gt-.12)/.16)),gt<.12)return;let _t=K.sample(...U.destination);h.position.set(U.destination[0],_t.height,U.destination[1]),gt>=.28&&(U=null,_e.style.opacity="0");return}let ne=U.duration?yu((y-U.start)/U.duration,0,1):1,pe=(U.ease==="sine-out"?jb:Jb)(ne),Ue=dc.default.atDistance(U,pe*U.length),ot=K.sample(Ue.x,Ue.z);if(!ot){vn(p.errors,"Route left compiled navigation"),U=null;return}h.position.set(Ue.x,ot.height,Ue.z),ne===1&&(U=null)},Z=function(ne){x||(J(),D=document.activeElement,U=null,_e.style.opacity="0",he(),q=!0,ne.showModal(),(ne.querySelector('[tabindex="-1"]')||ne.querySelector("button")).focus())},I=function(){return!1},H=function(){return!I()&&!V?.inspectable?!1:(e.onStoryOpen?.(),Z(k[0]),vn(p.events,{type:"story-open",at:y,body:h.position.toArray()}),!0)},L=function(){let ne=document.getElementById("place-list");ne.replaceChildren();for(let pe of ce.manifest.layout.anchors){let Ue={...pe,position:[pe.position[0],pe.position[2]]},ot=Math.hypot(Ue.position[0]-h.position.x,Ue.position[1]-h.position.z);if(ot<.5||ot>14)continue;let gt=K.route([h.position.x,h.position.z],Ue.position);if(!gt||dc.default.arc(gt).length>22)continue;let _t=document.createElement("button");_t.textContent=`${Ue.name}  \u2197`,_t.dataset.destination=Ue.id,ne.append(_t)}if(!ne.children.length){let pe=document.createElement("p");pe.textContent="Explore nearby open ground to find the next route opening.",ne.append(pe)}document.getElementById("near-story").hidden=!I()},te=function(ne){F=ne==="night"?1:0,document.getElementById("light").textContent=F?"Day plate \u2600":"Night plate \u25D0",document.getElementById("light").setAttribute("aria-label",`Switch to ${F?"day":"night"}`),document.body.classList.toggle("night",!!F)},ae=function(){let ne=O==="essential"?.85:O==="high"?Math.min(devicePixelRatio,2):Math.min(devicePixelRatio,1.25);a.setPixelRatio(Number(t.get("dpr"))||ne),a.setSize(innerWidth,innerHeight),u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),r.resolution.value.set(innerWidth,innerHeight)},le=function(ne){let pe=i.getBoundingClientRect();g.set((ne.clientX-pe.left)/pe.width*2-1,1-(ne.clientY-pe.top)/pe.height*2)},ke=function(){let ne=t.has("profile"),pe=ne?performance.now():0;y+=1/60,f.tick(),w(),!U&&Ye&&(Ye(),Ye=null),de(),et();let Ue=ne?performance.now():0,ot=He(),gt=ne?performance.now():0;it.tick(ot,v.ray,N,!!ot?.inspectable,!!ot?.ground,q,y,z);let _t=ne?performance.now():0;Ne.paused||Ne.tick(it.object,j?[]:qe.getRipplers()),ne&&vn(p.phases,{camera:Ue-pe,pick:gt-Ue,cursor:_t-gt,ripple:performance.now()-_t})},et=function(){let ne=e.atmosphere?.();ne!=null?z=ne:(z+=(F-z)*.12,Math.abs(F-z)<1e-4&&(z=F)),r.night.value=z,r.fogColor.value.copy(ge).lerp(Be,z),r.ink.value.copy(Xe).lerp(fe,z),xe.uniforms.colorSky.value.copy(se).lerp(me,z),e.sky?.(r.fogColor.value,xe.uniforms.colorSky.value),a.setClearColor(r.fogColor.value,1)},Tt=function(ne){if(x||b)return;m=requestAnimationFrame(Tt);let pe=Math.min((ne-S)/1e3,.25);T>30&&vn(p.frames,ne-S),S=ne,E+=pe;let Ue=performance.now();a.info.reset(),ze.begin();let ot=0;for(;E>=1/60&&ot++<15;)ke(),E-=1/60;G!==null&&(vn(p.input,performance.now()-G),G=null);let gt=t.has("profile"),_t=gt?performance.now():0;r.time.value=j?0:y,r.motion.value=j?0:1,ce.visibility(h.position.x,h.position.z);let At=gt?performance.now():0,Lt=!1;(y-Y>=1/30||j)&&(qe.update(j?0:y,h),Y=y,Lt=!0);let In=gt?performance.now():0;Ne.update(h);let fn=gt?performance.now():0;e.encounters?.update(ne),be.render(),st={frame:T,ticks:Math.min(ot,15),lifeUpdated:Lt,time:y,night:z},gt&&(vn(p.tickSamples,{frame:T,ticks:Math.min(ot,15)}),vn(p.phaseFrames,{...st,visibility:At-_t,life:In-At,field:fn-In,render:performance.now()-fn})),ze.end(),W={...a.info.render},vn(p.cpu,performance.now()-Ue),T++,T%60===0&&(vn(p.passes,{at:y,...W}),document.getElementById("location").textContent=ce.manifest.layout.districts.find(rn=>h.position.x>=rn.bounds[0]&&h.position.x<rn.bounds[2]&&h.position.z>=rn.bounds[1]&&h.position.z<=rn.bounds[3])?.name||"PHILADELPHIA / DEVELOPMENT")},sn=function(){x||(J(),b=!0,cancelAnimationFrame(m),m=0,he(),E=0)},kt=function(){x||e.blocked?.()||(b=!1,S=performance.now(),E=0,m||(m=requestAnimationFrame(Tt)))},l=new _i,h=new gn,d=new gn,u=new Nn(72,innerWidth/innerHeight,.02,100);h.name="body",d.name="footstool",u.name="camera",h.add(d),d.add(u),l.add(h),d.position.y=n?1.2:2.4,u.position.y=1.6;let f=new Zb(n),g=new Ee(0,-.25),v=new Ss;v.far=n?11:16;let p={frames:[],gpu:[],cpu:[],input:[],passes:[],travel:[],events:[],errors:[],uploads:[],compileMs:0,bootMs:0,routeMs:[],phases:[],tickSamples:[],phaseFrames:[],gpuFrames:[]},m=0,x=!1,b=!1,_=!1,S=performance.now(),E=0,y=0,T=0,U=null,R=null,N=!1,V=null,q=!1,F=0,z=0,G=null,W={},j=matchMedia("(prefers-reduced-motion:reduce)").matches,O="balanced",Y=0,$=[];if(t.has("profile")){let ne=a.getContext();for(let pe of["bufferData","bufferSubData","texImage2D"]){let Ue=ne[pe];ne[pe]=function(...ot){let gt=performance.now(),_t=Ue.apply(ne,ot);return p.uploads.length<4096&&p.uploads.push({method:pe,cpuMs:performance.now()-gt,bytes:ot.find(At=>ArrayBuffer.isView(At))?.byteLength??null}),_t},$.push(()=>ne[pe]=Ue)}}c.push(()=>$.forEach(ne=>ne()));let ve=performance.now(),ce=await uu(l,r,{manifestUrl:e.manifestUrl,signal:s.signal});c.push(()=>ce.dispose());let K=new xu.default.Navigation(ce.manifest.navigation,ce.manifest.layout),ye=ce.manifest.layout.entry,Se=K.sample(ye[0],ye[1]);if(!Se)throw Error("Authored entry has no connected navigation surface");h.position.set(ye[0],Se.height,ye[1]),f.theta=ye[2],f.phi=ye[3]*Math.PI/180;let Re=new bs(1,32,16,void 0,void 0,0,Math.PI*.75),xe=new ut({vertexShader:Fp,fragmentShader:Up,side:$t,depthTest:!1,depthWrite:!1,uniforms:{colorSky:{value:cn("#d6e6cb")},colorFog:r.fogColor}}),Ce=new nt(Re,xe);Ce.scale.setScalar(4),Ce.renderOrder=-1e5,l.add(Ce),c.push(()=>{Re.dispose(),xe.dispose()});let it=Dp(l,u,h,n);c.push(()=>it.dispose());let Ne=await du(a,l,u,ce,r);c.push(()=>Ne.dispose());let tt=await fu(l,r,ce.manifest.wall);c.push(()=>tt.dispose());let qe=vu(l,u,r,ce,K);c.push(()=>qe.dispose());let ue=pu(l,r,ce);c.push(()=>ue.dispose());let be=mu(a,l,u,ce,r,it.object);c.push(()=>be.dispose());let _e=document.getElementById("travel-veil"),we=a.getContext(),Te=[],Je=we.getExtension("EXT_disjoint_timer_query_webgl2"),Fe=null,st={},ze={begin(){Je&&T%19===0&&Te.length<8&&(Fe=we.createQuery(),we.beginQuery(Je.TIME_ELAPSED_EXT,Fe))},end(){if(Fe&&(we.endQuery(Je.TIME_ELAPSED_EXT),Fe.qualityFrame=st,Te.push(Fe),Fe=null),Te.length&&we.getQueryParameter(Te[0],we.QUERY_RESULT_AVAILABLE)){let ne=Te.shift();if(!we.getParameter(Je.GPU_DISJOINT_EXT)){let pe=we.getQueryParameter(ne,we.QUERY_RESULT)/1e6;vn(p.gpu,pe),vn(p.gpuFrames,{...ne.qualityFrame,ms:pe})}we.deleteQuery(ne)}},dispose(){Fe&&(we.endQuery(Je.TIME_ELAPSED_EXT),we.deleteQuery(Fe),Fe=null),Te.forEach(ne=>we.deleteQuery(ne)),Te.length=0}},rt=null,re=0,Ye=null,Ae=!1,We=0,P=null,M=null,k=["story","place-dialog","help-dialog"].map(ne=>document.getElementById(ne)),D=i;for(let ne of k)o(ne,"close",()=>{q=k.some(pe=>pe.open),he(),q||(D?.isConnected?D:i).focus()}),o(ne.querySelector("[data-close]"),"click",()=>ne.close());o(document,"keydown",ne=>{if(!q||ne.key!=="Tab")return;let pe=k.find(_t=>_t.open);if(!pe)return;let Ue=[...pe.querySelectorAll("button:not([disabled]),summary,a[href],input,select")].filter(_t=>!_t.hidden&&_t.getClientRects().length);if(!Ue.length)return;let ot=Ue.indexOf(document.activeElement),gt=(ot+(ne.shiftKey?-1:1)+Ue.length)%Ue.length;ne.preventDefault(),Ue[gt].focus()}),o(document.getElementById("place-list"),"click",ne=>{let pe=ne.target.closest("button")?.dataset.destination,Ue=ce.manifest.layout.anchors.find(ot=>ot.id===pe);Ue&&(k[1].close(),q=!1,Me(Ue.position[0],Ue.position[2],!0),i.focus())}),o(document.getElementById("places"),"click",()=>{L(),Z(k[1])}),o(document.getElementById("near-story"),"click",()=>{k[1].close(),H()}),o(document.getElementById("settings"),"click",()=>Z(k[2])),o(document.getElementById("light"),"click",()=>te(F?"day":"night")),document.getElementById("motion").checked=j,o(document.getElementById("motion"),"change",ne=>{j=ne.target.checked,r.motion.value=j?0:1}),o(document.getElementById("quality"),"change",ne=>{O=ne.target.value,ae()}),o(window,"resize",ae),o(i,"pointerdown",ne=>{q||!_||ne.button>0||(document.body.classList.add("pointer-input"),i.focus({preventScroll:!0}),i.setPointerCapture(ne.pointerId),N=!0,le(ne),R={pointerId:ne.pointerId,lastX:ne.clientX,lastY:ne.clientY,distance:0,time:performance.now()},vn(p.events,{type:"press",at:y}))}),o(document,"keydown",()=>document.body.classList.remove("pointer-input")),o(i,"pointermove",ne=>{if(!q){if(le(ne),R&&R.pointerId===ne.pointerId){let pe=ne.clientX-R.lastX,Ue=ne.clientY-R.lastY;f.input(pe/i.clientWidth,Ue/i.clientHeight),R.distance+=Math.hypot(pe,Ue),R.lastX=ne.clientX,R.lastY=ne.clientY,document.getElementById("guidance").classList.add("quiet")}G=performance.now()}}),o(i,"pointerup",ne=>{if(!R||R.pointerId!==ne.pointerId)return;le(ne);let pe=performance.now()-R.time<250&&R.distance<5;if(R=null,N=!1,i.hasPointerCapture(ne.pointerId)&&i.releasePointerCapture(ne.pointerId),pe&&!q){let Ue=He();Ue?.encounterId?e.encounters?.activate(Ue.encounterId):Ue?.inspectable?H():Ue?.ground&&Me(Ue.point.x,Ue.point.z)}}),o(i,"pointercancel",he),o(i,"lostpointercapture",()=>{R&&he()}),o(i,"keydown",ne=>{if(q)return;let pe={ArrowLeft:[-1/18,0],ArrowRight:[1/18,0],ArrowUp:[0,-1/18],ArrowDown:[0,1/18]};if(pe[ne.key]&&(ne.preventDefault(),f.input(...pe[ne.key])),ne.key==="Enter"){ne.preventDefault(),g.set(0,-.25);let Ue=He();Ue?.encounterId?e.encounters?.activate(Ue.encounterId):Ue?.inspectable?H():Ue?.ground&&Me(Ue.point.x,Ue.point.z)}}),n&&(document.getElementById("input-help").textContent="DRAG TO LOOK \xB7 TAP OPEN GROUND TO TRAVEL");let ge=cn("#eef0db"),Be=cn("#132d38"),se=cn("#d6e6cb"),me=cn("#071820"),Xe=cn("#173b3a"),fe=cn("#0d2028");o(document,"visibilitychange",()=>{document.hidden?sn():kt()}),o(i,"webglcontextlost",ne=>{ne.preventDefault(),sn(),Te.length=0,Fe=null,vn(p.events,{type:"context-lost",at:y})}),o(i,"webglcontextrestored",()=>{Je=we.getExtension("EXT_disjoint_timer_query_webgl2"),Ne.reset(),vn(p.events,{type:"context-restored",at:y}),kt()}),ae(),de(),qe.update(0,h);let Fn=performance.now();await a.compileAsync(l,u),p.compileMs=performance.now()-Fn,p.bootMs=performance.now()-ve,_=!0,t.has("clean")&&document.body.classList.add("clean"),t.get("light")==="night"&&(z=F=1,te("night")),r.viewMode.value=t.get("view")==="fill"?1:t.get("view")==="contour"?2:0;async function mi(ne,pe){if(x)throw Error("Location owner disposed");if(pe&&(!Array.isArray(pe)||pe.length!==4||!pe.every(Number.isFinite)))throw Error("Invalid location pose");let Ue=++We;M?.abort();let ot=new AbortController;M=ot;let gt=()=>ot.abort();s.signal.addEventListener("abort",gt,{once:!0});let _t=()=>{if(x||Ue!==We||ot.signal.aborted)throw new DOMException("Location request cancelled","AbortError")};J(),sn(),_=!1,e.onLocationChange?.("loading");let At=new _i,Lt,In,fn,rn,ii,Yi,$o,Fr=!1;try{Lt=await uu(At,r,{manifestUrl:ne,signal:ot.signal}),_t();let A=new xu.default.Navigation(Lt.manifest.navigation,Lt.manifest.layout),X=pe||Lt.manifest.layout.entry,oe=A.sample(X[0],X[1]);if(!oe)throw Error("Saved location has no navigation surface");return $o=await Lt.ensureRoute([[X[0],X[1]]],{signal:ot.signal}),_t(),In=await du(a,At,u,Lt,r),_t(),await In.prepareFieldAt?.(X[0],X[1],{signal:ot.signal}),_t(),fn=await fu(At,r,Lt.manifest.wall),_t(),rn=vu(At,u,r,Lt,A),ii=pu(At,r,Lt),Yi=mu(a,l,u,Lt,r,it.object),await a.compileAsync(At,u),_t(),qe.dispose(),Ne.dispose(),be.dispose(),tt.dispose(),ue.dispose(),ce.dispose(),ce=Lt,K=A,Ne=In,tt=fn,qe=rn,ue=ii,be=Yi,l.add(ce.root,Ne.field,qe.root),At.clear(),Fr=!0,h.position.set(X[0],oe.height,X[1]),f.theta=X[2],f.phi=yu(X[3]*Math.PI/180,...f.bounds),de(),qe.update(y,h),_=!0,Gn.ready=!0,e.onLocationChange?.("ready"),kt(),Gn.snapshot()}catch(A){throw!x&&Ue===We&&(_=!0,Gn.ready=!0,e.onLocationChange?.("failed"),kt()),A}finally{$o?.(),s.signal.removeEventListener("abort",gt),M===ot&&(M=null),Fr||(Yi?.dispose(),rn?.dispose(),In?.dispose(),fn?.dispose(),ii?.dispose(),Lt?.dispose(),At.clear())}}let Gn={cancelRoute:J,travelState:()=>({moving:!!U,routePending:Ae,reduced:j}),refreshPlate:et,borrow:C,replaceLocation:mi,openArchiveFocus(){Z(k[0])},ready:!0,get world(){return ce},get nav(){return K},body:h,camera:u,look:f,renderer:a,scene:l,get effects(){return Ne},get life(){return qe},cursor:it,metrics:p,moveTo:Me,light:te,openStory:H,screenPoint:Le,suspend:sn,activate:kt,get selective(){return be},setPose(ne,pe,Ue=f.theta,ot=.3*Math.PI){let gt=K.sample(ne,pe);if(!gt)throw Error(`No navigation surface at ${ne},${pe}`);J(),he(),h.position.set(ne,gt.height,pe),f.theta=Ue,f.phi=yu(ot,...f.bounds),de()},snapshot(){let ne=we.getExtension("WEBGL_debug_renderer_info");return{streaming:ce.snapshot(),field:Ne.metrics?.()||null,routePending:Ae,locationEpoch:We,ready:_,disposed:x,suspended:b,frames:T,time:y,fov:u.fov,body:h.position.toArray(),eye:u.getWorldPosition(new B).toArray(),phi:f.phi,theta:f.theta,bounds:f.bounds,hierarchy:u.parent===d&&d.parent===h,foot:d.position.y,fog:[r.fogNear.value,r.fogFar.value],night:z,quality:O,reduced:j,dpr:a.getPixelRatio(),viewport:[innerWidth,innerHeight],renderer:ne?we.getParameter(ne.UNMASKED_RENDERER_WEBGL):we.getParameter(we.RENDERER),webgl:we.getParameter(we.VERSION),samples:we.getParameter(we.SAMPLES),gpuQueries:!!Je,counts:W,memory:{...a.info.memory},cursor:it.snapshot(),moving:!!U,travel:U&&{duration:U.duration,ease:U.ease,destination:U.destination},modal:q,package:ce.manifest.binary,coverage:ce.manifest.coverage,resources:{bytes:ce.bytes.byteLength,geometryBytes:ce.geometries.reduce((pe,Ue)=>pe+Object.values(Ue.attributes).reduce((ot,gt)=>ot+gt.array.byteLength,0),0)}}},resetMetrics(){for(let ne of["frames","gpu","cpu","input","passes","routeMs","phases","tickSamples","phaseFrames","gpuFrames"])p[ne].length=0},freezeLife(ne){r.motion.value=ne?0:1,j=ne},freezeEffects(ne){Ne.paused=ne},hideCursorForCapture(ne){it.hideGeometry=ne},view(ne){r.viewMode.value=ne==="fill"?1:ne==="contour"?2:0},replayRipple(){Ne.paused=!0,Ne.reset(),Ne.emitting=!0;for(let ne=0;ne<40;ne++)Ne.tick({position:new B(63+ne*.025,.3,65),visible:!0});return Ne.emitting=!1,Ne.energy()},inkMode(ne,pe="cg/bracken-quay/floodline/open-gantry"){let Ue=ce.manifest.objects.find(ot=>ot.id===pe);if(!Ue)throw Error("Unknown ink owner "+pe);be.set(ne,Ue.oid)},study(ne){let pe=ne&&ce.manifest.objects.find(Ue=>Ue.id===ne);r.focusOid.value=pe?.oid||-1,Ne.field.visible=!pe,qe.root.visible=!pe,tt.mesh.visible=!pe,it.object.visible=!pe,it.hideGeometry=!!pe,Ne.paused=!!pe,ue.visible?.(!pe)},rigidDigest(){let ne=0;for(let pe of ce.fills){let Ue=pe.geometry.attributes.position.array;for(let ot=0;ot<Ue.length;ot++)ne=ne+Math.round(Ue[ot]*1e4)|0}return ne},dispose(){if(x)return{disposed:!0};x=!0,We++,M?.abort(),J(),_=!1,Gn.ready=!1,cancelAnimationFrame(m),m=0,he();for(let ne of k)ne.open&&ne.close();return s.abort(),ze.dispose(),be.dispose(),Ne.dispose(),qe.dispose(),tt.dispose(),ue.dispose(),it.dispose(),ce.dispose(),Re.dispose(),xe.dispose(),l.clear(),_e.style.opacity="0",document.getElementById("place-list").replaceChildren(),$.forEach(ne=>ne()),a.dispose(),{disposed:!0,pendingRAF:!1,listenersAborted:s.signal.aborted,frames:T,memory:{...a.info.memory}}}};return window.__mountFloodline=()=>_u(i,e),kt(),Gn}catch(l){s.abort();for(let h of c.reverse())try{h()}catch{}throw a.dispose(),l}}var Yp=bn(bu());var kp=i=>i*i*(3-2*i);function zp(i,e,t,n){let s=[],r=[],o=[],a=new Map,c=0,l=null,h=0,d=!1,u=new ut({uniforms:t,side:wt,vertexShader:"attribute vec3 day,nightColor;varying vec3 vWorld,vDay,vNight;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vDay=day;vNight=nightColor;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform float night;varying vec3 vWorld,vDay,vNight;${Pt}void main(){gl_FragColor=vec4(mix(mix(vDay,vNight,night),fogColor,fogAt(vWorld)),1.);}`}),f=new ut({uniforms:t,vertexShader:"varying vec3 vWorld;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform vec3 ink;varying vec3 vWorld;${Pt}void main(){gl_FragColor=vec4(mix(ink,fogColor,fogAt(vWorld)),1.);}`});r.push(u,f);for(let m of n.rigs){let x=a.get(m.kind);if(!x){let S=n.dynamicAssets[m.kind],E=new vt,y=new vt;E.setAttribute("position",new $e(S.position,3)),E.setAttribute("day",new $e(S.day,3)),E.setAttribute("nightColor",new $e(S.night,3)),y.setAttribute("position",new $e(S.edges,3)),E.computeBoundingSphere(),y.computeBoundingSphere(),x={g:E,e:y},a.set(m.kind,x),s.push(E,y)}let b=new Nt,_=new nt(x.g,u);b.add(_,new hi(x.e,f)),e.add(b),o.push({spec:m,group:b,mesh:_,activity:"stabling"})}let g=new ut({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(mix(vec3(.12,.22,.21),fogColor,fogAt(vWorld)),max(0.,1.-r)*.24);}`});r.push(g);for(let m of o){let x=m.spec.kind==="broad-street-car",b=new Gt(x?1.4:.9,x?9.4:2.5);b.rotateX(-Math.PI/2);let _=new nt(b,g);_.position.y=x?.025:.002,m.group.add(_),s.push(b)}function v(m,x){let b=0;for(let _=1;_<m.length;_++)b+=Math.hypot(m[_][0]-m[_-1][0],m[_][1]-m[_-1][1]);x=(x%b+b)%b;for(let _=1;_<m.length;_++){let S=m[_-1],E=m[_],y=Math.hypot(E[0]-S[0],E[1]-S[1]);if(x<=y){let T=x/y;return{x:S[0]+(E[0]-S[0])*T,z:S[1]+(E[1]-S[1])*T,heading:Math.atan2(E[0]-S[0],E[1]-S[1])}}x-=y}return{x:m[0][0],z:m[0][1],heading:0}}function p(m){if(d)return;let x=m/1e3,b=l===null?0:Math.min(.25,Math.max(0,x-l));l=x,t.motion.value&&(c+=b);for(let _ of o){let S=_.spec;if(S.kind==="broad-street-car"){let E=S.arrivalSeconds+S.dwellSeconds+S.departureSeconds+S.shedSeconds,y=c%E,T;y<S.arrivalSeconds?(T=S.shedZ+(S.stopZ-S.shedZ)*kp(y/S.arrivalSeconds),_.activity="arriving"):y<S.arrivalSeconds+S.dwellSeconds?(T=S.stopZ,_.activity="platform-dwell"):y<S.arrivalSeconds+S.dwellSeconds+S.departureSeconds?(T=S.stopZ+(S.shedZ-S.stopZ)*kp((y-S.arrivalSeconds-S.dwellSeconds)/S.departureSeconds),_.activity="departing"):(T=S.shedZ,_.activity="inside-shed"),_.group.position.set(S.x,S.railY,T),_.group.rotation.y=0}else{let E=v(S.path,h+(t.motion.value?b*S.speed:0)),y=i.body.position,T=i.life.actors,U=[y,...T.filter(R=>R.active).map(R=>({x:R.x,z:R.z}))].some(R=>{let N=R.x-E.x,V=R.z-E.z,q=N*Math.sin(E.heading)+V*Math.cos(E.heading),F=N*Math.cos(E.heading)-V*Math.sin(E.heading);return q>-.2&&q<1.65&&Math.abs(F)<.62});U||(t.motion.value&&(h+=b*S.speed),_.group.position.set(E.x,.11,E.z),_.group.rotation.y=E.heading),_.activity=U?"yielding":"driving"}_.group.updateMatrixWorld(!0)}}return{update:p,pick(m,x){let b=m.intersectObjects(o.map(_=>_.mesh),!1)[0];return b&&(!x||b.distance<x.distance-.001)?{...b,ground:!1,inspectable:!1,encounterId:null}:null},snapshot(){return{clock:c,rigs:o.map(m=>({kind:m.spec.kind,position:m.group.position.toArray(),activity:m.activity,visible:m.group.visible}))}},dispose(){if(!d){d=!0;for(let m of o)m.group.removeFromParent(),m.group.clear();for(let m of s)m.dispose();for(let m of r)m.dispose()}}}}function Gp(i,e){let t=i.getContext("2d"),n=i.width,s=i.height,r="#23433e",o="#e5dfc6";t.fillStyle=o,t.fillRect(0,0,n,s),t.strokeStyle=r,t.fillStyle=r,t.lineWidth=3,t.textAlign="left",t.font="500 30px sans-serif";let a=e==="bus-route-corner"?"01":e==="transit-passage"?"02":"03";if(t.fillText(a+" / THE PLACE & THE RECORD",48,64),t.beginPath(),t.moveTo(48,88),t.lineTo(976,88),t.stroke(),a==="01"){t.font="72px Georgia",t.fillText("Cornbread",48,185),t.font="32px sans-serif",t.fillText("A name returns. Others remove it.",48,240);for(let[c,l]of[[90,305],[350,280]])t.strokeRect(c,l,190,145),t.beginPath(),t.moveTo(c+20,l+110),t.lineTo(c+165,l+110),t.stroke();t.font="30px sans-serif",t.fillText("Held paper \u2260 this wall",590,350,360),t.font="25px sans-serif",t.fillText("Temple 76919 / exposure unresolved",590,400,360)}else if(a==="02"){t.font="65px Georgia",t.fillText("Below the street",48,180),t.font="32px sans-serif",t.fillText("North Philadelphia / cataloged 1970",48,235),t.lineWidth=7,t.beginPath(),t.moveTo(85,300);for(let c=0;c<6;c++)t.lineTo(85+c*70+70,300+c*24),t.lineTo(85+c*70+70,324+c*24);t.stroke(),t.lineWidth=3,t.font="29px sans-serif",t.fillText("Underground staircase record",565,340,400),t.fillText("Writers unknown",565,390),t.font="25px sans-serif",t.fillText("Temple 12899",565,433)}else{t.font="66px Georgia",t.fillText("The school wall",48,180),t.font="32px sans-serif",t.fillText("University City / West Philadelphia / 1972",48,238,920);for(let c of[290,355,420]){t.strokeRect(85,c,510,15);for(let l=100;l<580;l+=80)t.strokeRect(l,c+22,48,33)}t.font="72px Georgia",t.fillText("1972",690,365),t.font="25px sans-serif",t.fillText("Temple 55132",690,420)}t.font="25px sans-serif",t.fillText("Original interpretation \xB7 select for evidence, dates & limits",48,530,920),t.font="21px sans-serif",t.fillText("Historical photograph pending permission \u2014 no period inscription reproduced",48,572,920)}function Vp(i){let e=new Map,t=new B,n=new B(1/0,1/0,1/0),s=!1,r=0,o=0;function a(l){if(e.has(l))return;let h=l.geometry,d=h.attributes.position,u=Array.from({length:d.count/3},(R,N)=>N),f=u.map(R=>{let N=new Bn;for(let V=0;V<3;V++)N.expandByPoint(new B(d.getX(R*3+V),d.getY(R*3+V),d.getZ(R*3+V)));return N}),g=f.map(R=>R.getCenter(new B));function v(R){let N=new Bn;for(let z of R)N.union(f[z]);if(N.expandByScalar(1e-7),R.length<=16)return{box:N,ids:R};let V=N.getSize(new B),q=V.x>=V.y&&V.x>=V.z?"x":V.y>=V.z?"y":"z";R.sort((z,G)=>g[z][q]-g[G][q]||z-G);let F=R.length>>1;return{box:N,left:v(R.slice(0,F)),right:v(R.slice(F))}}let p={mesh:l,original:l.raycast,renderOrder:l.renderOrder,tree:u.length?v(u):null},m=new Rt,x=new zi,b=new B,_=new B,S=new B,E=new B,y=new B,T=new B,U=[];e.set(l,p),r++,o+=u.length,l.raycast=function(R,N){if(!p.tree)return;m.copy(this.matrixWorld).invert(),x.copy(R.ray).applyMatrix4(m);let V=_.copy(x.origin).add(x.direction).applyMatrix4(this.matrixWorld).distanceTo(R.ray.origin),q=(R.near/V)**2,F=(R.far/V)**2,z=1/0,G=-1,W=null;for(U.length=0,U.push(p.tree);U.length;){let Y=U.pop();if(x.intersectBox(Y.box,b)&&!(!Y.box.containsPoint(x.origin)&&b.distanceToSquared(x.origin)>z+1e-10))if(Y.ids)for(let $ of Y.ids){if(S.fromBufferAttribute(d,$*3),E.fromBufferAttribute(d,$*3+1),y.fromBufferAttribute(d,$*3+2),!(this.material.side===$t?x.intersectTriangle(y,E,S,!0,T):x.intersectTriangle(S,E,y,this.material.side!==wt,T)))continue;let ce=T.distanceToSquared(x.origin);ce<q||ce>F||(ce<z-1e-10||Math.abs(ce-z)<=1e-10&&(G<0||$<G))&&(z=ce,G=$,W=T.clone())}else U.push(Y.right,Y.left)}if(G<0)return;let j=W.applyMatrix4(this.matrixWorld),O=j.distanceTo(R.ray.origin);O<R.near||O>R.far||(S.fromBufferAttribute(d,G*3),E.fromBufferAttribute(d,G*3+1),y.fromBufferAttribute(d,G*3+2),N.push({distance:O,point:j,object:this,faceIndex:G,face:{a:G*3,b:G*3+1,c:G*3+2,normal:li.getNormal(S,E,y,new B),materialIndex:0}}))},p.release=()=>{l.raycast=p.original,l.renderOrder=p.renderOrder,p.tree=null,h.removeEventListener("dispose",p.release),e.delete(l)},h.addEventListener("dispose",p.release)}function c(l){if(s)return;let h=r;for(let d of i.fills)a(d);if(l&&(l.getWorldPosition(t),h!==r||t.distanceToSquared(n)>1e-4)){for(let d of i.fills)!d.material.transparent&&d.geometry.boundingBox&&(d.renderOrder=1+Math.floor(d.geometry.boundingBox.distanceToPoint(t)*2));n.copy(t)}}return c(),{refresh:c,snapshot(){return{activeBatches:e.size,builds:r,triangles:o,opaqueDepthOrdering:!0,method:"per-batch median BVH; original face indices; nearest opaque triangle"}},dispose(){if(!s){s=!0;for(let l of[...e.values()])l.release()}}}}function Hp(i,e){let t="vec3 windPosition(vec3 p,vec4 wind){",n=[i.material,i.ink].map(d=>{let u=d.vertexShader;if(u.split(t).length!==2)throw Error("City wind shader anchor changed");return{material:d,original:u,fast:u.replace(t,t+"if(wind.x==0.||motion==0.)return p;")}}),s=!1,r=!1,o=-1,a=!1,c=e?{...e.geometry.drawRange}:null;function l(){if(!(r||!e)){if(o!==i.markTexture.version){let d=i.markTexture.image.data;a=d instanceof Uint8Array;for(let u=1;a&&u<d.length;u+=4)d[u]!==0&&(a=!1);o=i.markTexture.version}e.geometry.setDrawRange(c.start,s&&a?0:c.count)}}function h(d){if(!r){s=!!d;for(let u of n){let f=s?u.fast:u.original;u.material.vertexShader!==f&&(u.material.vertexShader=f,u.material.needsUpdate=!0)}l()}}return h(!0),{setEnabled:h,refresh:l,snapshot(){return{enabled:s,scope:n.length+" city material instances plus empty-glyph draw culling",emptyGlyphWindow:a,fieldVisible:e?.visible,equivalence:"zero wind returns the unchanged vertex; a verified all-zero glyph window has no fragments to draw; field simulation, target and shader remain unchanged"}},dispose(){if(!r){r=!0;for(let d of n)d.material.vertexShader=d.original;e&&e.geometry.setDrawRange(c.start,c.count)}}}}var e1=`uniform float night;varying vec3 vDay,vNight,vWorld;${Pt}void main(){gl_FragColor=vec4(mix(mix(vDay,vNight,night),fogColor,fogAt(vWorld)),1.);}`;function Wp(i,e=!1){return new ut({uniforms:i,side:wt,vertexShader:`attribute vec3 day,nightColor;varying vec3 vDay,vNight,vWorld;void main(){vDay=day;vNight=nightColor;vWorld=${e?"(modelMatrix*vec4(position,1.)).xyz":"position"};gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,fragmentShader:e1})}var t1="uniform vec2 sectionOrigin,sectionForward;uniform float sectionWidth,sectionDepth;bool isCut(vec3 p){vec2 q=p.xz-sectionOrigin;float along=dot(q,sectionForward),side=dot(q,vec2(sectionForward.y,-sectionForward.x));return along>-3.&&along<sectionDepth&&abs(side)<sectionWidth;}";function Xp(i){let e=new vt;return e.setAttribute("position",new $e(i.position,3)),e.setAttribute("day",new $e(i.day,3)),e.setAttribute("nightColor",new $e(i.night,3)),e.computeBoundingSphere(),e}function n1(i,e){let t=[],n=i.slice(1).reduce((r,o,a)=>{let c=Math.hypot(o[0]-i[a][0],o[1]-i[a][1]);return t.push(c),r+c},0),s=(e%n+n)%n;for(let r=0;r<t.length;r++){if(s<=t[r]){let o=i[r],a=i[r+1],c=s/t[r];return{x:o[0]+(a[0]-o[0])*c,z:o[1]+(a[1]-o[1])*c,heading:Math.atan2(a[0]-o[0],a[1]-o[1])}}s-=t[r]}return{x:i[0][0],z:i[0][1],heading:0}}function qp(i,e){let t=i.approvedAsset(e),n=i.registry?.assets?.find(s=>s.id===e.assetId);return t&&n?.intendedUses?.includes("world-contextual-photograph")&&/^[a-f0-9]{64}$/.test(n.sha256)&&Number.isInteger(n.width)&&Number.isInteger(n.height)&&n.width>0&&n.height>0&&n.width*n.height<=8e6?{...t,sha256:n.sha256,width:n.width,height:n.height,mediaType:n.mediaType}:null}function $p(i,e){let t=i.world.manifest.production;if(!t)return null;let n=i.world,s=n.material.uniforms,r=new Nt;r.name="Authored Philadelphia / "+t.id,n.root.add(r);let o=[],a=[],c=[],l=[],h=[],d=new AbortController,u=[],f=t.city?zp(i,r,s,t):null,g=t.city?Vp(n):null,v=t.city?Hp(n,i.effects.field):null,p=!1,m=0,x=null,b=new Ee,_=new Ee(0,-1),S=t.roofProfile?.width||3,E=t.roofProfile?.depth||6,y={...s,sectionOrigin:{value:b},sectionForward:{value:_},sectionWidth:{value:S},sectionDepth:{value:E}};if(t.roofProfile?.interior){let O=new bs(40,16,12),Y=new Wn({color:1585202,side:$t,depthTest:!1,depthWrite:!1}),$=new nt(O,Y);$.name="Interior documentary plate",$.renderOrder=-99990,$.frustumCulled=!1,r.add($),o.push(O),a.push(Y);let ve=Wp(y);ve.fragmentShader=`uniform float night;varying vec3 vDay,vNight,vWorld;${Pt}${t1}void main(){if(isCut(vWorld))discard;gl_FragColor=vec4(mix(mix(vDay,vNight,night),fogColor,fogAt(vWorld)),1.);}`,a.push(ve);for(let Se of t.roofs||[]){let Re=Xp(Se),xe=new nt(Re,ve);xe.name=Se.id,r.add(xe),o.push(Re),l.push(xe)}r.userData.backdrop=$;let ce=[];for(let Se=0;Se<20;Se++)ce.push(i.body.position.x+Math.sin(Se*7.3)*.7,.4+Se%9*.08,i.body.position.z+1+Se%7*.8);let K=new vt;K.setAttribute("position",new $e(ce,3));let ye=new ut({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"uniform float time,motion;varying vec3 vWorld;void main(){vWorld=position+vec3(sin(time*.15+position.z)*.035,cos(time*.13+position.x)*.025,0.)*motion;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);gl_PointSize=1.4;}",fragmentShader:`varying vec3 vWorld;${Pt}void main(){vec2 p=gl_PointCoord-.5;if(dot(p,p)>.2)discard;gl_FragColor=vec4(mix(vec3(.75,.75,.6),fogColor,fogAt(vWorld)),.13);}`});r.add(new jn(K,ye)),o.push(K),a.push(ye)}if(t.dynamicAsset){let O=Xp(t.dynamicAsset),Y=Wp(s,!0),$=new vt;$.setAttribute("position",new $e(t.dynamicAsset.edges,3));let ve=new ut({uniforms:s,vertexShader:"varying vec3 vWorld;void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform vec3 ink;varying vec3 vWorld;${Pt}void main(){gl_FragColor=vec4(mix(ink,fogColor,fogAt(vWorld)),1.);}`});o.push(O,$),a.push(Y,ve);for(let ye=0;ye<(t.train?2:1);ye++){let Se=new Nt,Re=new nt(O,Y),xe=new hi($,ve);Se.add(Re,xe),r.add(Se),h.push({group:Se,mesh:Re,index:ye})}let ce=new Gt(t.train?1.2:.88,t.train?9:2.5);ce.rotateX(-Math.PI/2);let K=new ut({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){float r=length((vUv-.5)*2.);gl_FragColor=vec4(mix(vec3(.12,.22,.21),fogColor,fogAt(vWorld)),max(0.,1.-r)*.25);}`});o.push(ce),a.push(K);for(let ye of h){let Se=new nt(ce,K);Se.position.y=t.train?.005:-.001,Se.renderOrder=1,ye.group.add(Se)}}let T=document.createElement("canvas");T.width=T.height=128;let U=T.getContext("2d"),R=U.createRadialGradient(64,64,0,64,64,64);R.addColorStop(0,"rgba(231,185,111,.65)"),R.addColorStop(.4,"rgba(231,185,111,.25)"),R.addColorStop(1,"rgba(231,185,111,0)"),U.fillStyle=R,U.fillRect(0,0,128,128);let N=new on(T);c.push(N);let V=new Gt(1.8,1),q=new ut({uniforms:{...s,map:{value:N}},transparent:!0,depthTest:!0,depthWrite:!1,side:wt,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform sampler2D map;varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){vec4 c=texture2D(map,vUv);gl_FragColor=vec4(mix(c.rgb,fogColor,fogAt(vWorld)),c.a*.40*(1.-fogAt(vWorld)));}`});o.push(V),a.push(q);let F=[];for(let O of n.manifest.subjects||[]){let Y=O.feature,$=new nt(V,q);$.position.set(...Y.originXYZ.map((ve,ce)=>ve+Y.normalUnit[ce]*.045)),$.rotation.y=Math.atan2(Y.normalUnit[0],Y.normalUnit[2]),$.visible=!1,r.add($),F.push({id:O.id,mesh:$})}for(let O of n.manifest.portals||[]){if(!O.destinationId)continue;let Y=new nt(V,q);Y.position.set(O.point[0],.53,O.point[2]+.05),Y.scale.setScalar(.55),Y.visible=!1,r.add(Y),F.push({id:O.destinationId,mesh:Y})}let z={update(O){let Y=new Set(O);for(let $ of F)$.mesh.visible=Y.has($.id)},snapshot(){return{visible:[...new Set(F.filter(O=>O.mesh.visible).map(O=>O.id))]}},dispose(){}},G=O=>{let Y=O.x-b.x,$=O.z-b.y,ve=Y*_.x+$*_.y,ce=Y*_.y-$*_.x;return ve>-3&&ve<E&&Math.abs(ce)<S};for(let O of n.manifest.subjects||[]){let Y=e.registry?.records.find(Re=>Re.id===O.imageSlot?.recordId);if(Y&&qp(e,Y))continue;let $=document.createElement("canvas");if($.width=1024,$.height=600,t.city)Gp($,O.id);else{let Re=$.getContext("2d");Re.fillStyle="#e6e2cd",Re.fillRect(0,0,1024,600),Re.strokeStyle="#526e64",Re.lineWidth=3,Re.strokeRect(24,24,976,552),Re.textAlign="center",Re.fillStyle="#23433e",Re.font="500 38px sans-serif",Re.fillText("SOURCE / ORIGINAL INTERPRETATION",512,104),Re.font="54px Georgia",(O.id==="bus-route-corner"?["Cornbread","A recalled wall"]:O.id==="transit-passage"?["North Philadelphia","Writing in passage"]:["University City High School","West Philadelphia / 1972"]).forEach((Ce,it)=>Re.fillText(Ce,512,245+it*76,920)),Re.font="30px sans-serif",Re.fillText("Photograph pending permission",512,455),Re.fillText("Select to read the evidence",512,505)}let ve=new on($),ce=new Gt(1.62,.95),K=new ut({uniforms:{...s,map:{value:ve}},side:wt,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform sampler2D map;varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){gl_FragColor=vec4(mix(texture2D(map,vUv).rgb,fogColor,fogAt(vWorld)),1.);}`}),ye=new nt(ce,K),Se=O.feature;ye.name="Contemporary source aperture / "+O.id,ye.position.set(...Se.originXYZ.map((Re,xe)=>Re+Se.normalUnit[xe]*.009)),ye.rotation.y=Math.atan2(Se.normalUnit[0],Se.normalUnit[2]),r.add(ye),c.push(ve),o.push(ce),a.push(K)}function W(){b.set(i.body.position.x,i.body.position.z),_.set(-Math.sin(i.look.theta),-Math.cos(i.look.theta))}function j(O,Y){let $=f?.pick(O,Y);if($)return $;if(W(),l.length){let ce=O.intersectObjects(l,!1).find(K=>!G(K.point));if(ce&&(!Y||ce.distance<Y.distance-.001))return{...ce,ground:!1,inspectable:!1,encounterId:null,productionOccluder:!0}}let ve=O.intersectObjects(h.filter(ce=>ce.group.visible).map(ce=>ce.mesh),!1)[0];return ve&&(!Y||ve.distance<Y.distance-.001)?{...ve,ground:!1,inspectable:!1,encounterId:null,productionOccluder:!0}:null}for(let O of n.manifest.subjects||[]){let Y=e.registry?.records.find(ce=>ce.id===O.imageSlot?.recordId),$=Y&&qp(e,Y);if(!$)continue;let ve={subjectId:O.id,status:"loading"};u.push(ve),(async()=>{let ce=await fetch($.url,{signal:d.signal});if(!ce.ok)throw Error("Approved image unavailable");if((ce.headers.get("content-type")||"").split(";")[0]!==$.mediaType||Number(ce.headers.get("content-length"))>4*1024*1024)throw Error("Approved image MIME/size differs");let K=ce.body.getReader(),ye=[],Se=0;try{for(;;){let _e=await K.read();if(_e.done)break;if(Se+=_e.value.byteLength,Se>4*1024*1024)throw Error("Approved image exceeds limit");ye.push(_e.value)}}catch(_e){throw K.cancel().catch(()=>{}),_e}finally{K.releaseLock()}let Re=new Blob(ye,{type:$.mediaType}),xe=await Re.arrayBuffer();if(Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",xe)),_e=>_e.toString(16).padStart(2,"0")).join("")!==$.sha256)throw Error("Approved image integrity mismatch");let Ce=await Yp.default.ownedWait(createImageBitmap(Re,{imageOrientation:"flipY"}),{signal:d.signal,timeoutMs:2e4,late:_e=>_e.close()});if(p){Ce.close();return}if(Ce.width!==$.width||Ce.height!==$.height)throw Ce.close(),Error("Approved dimensions differ");let it=new on(Ce);it.colorSpace=Yt,c.push(it);let Ne=Math.min(O.imageSlot.width/Ce.width,O.imageSlot.height/Ce.height),tt=new Gt(Ce.width*Ne,Ce.height*Ne),qe=new ut({uniforms:{...s,map:{value:it}},side:wt,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform sampler2D map;varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){gl_FragColor=vec4(mix(texture2D(map,vUv).rgb,fogColor,fogAt(vWorld)),1.);}`}),ue=new nt(tt,qe),be=O.feature;ue.position.set(...be.originXYZ.map((_e,we)=>_e+be.normalUnit[we]*.006)),ue.rotation.y=Math.atan2(be.normalUnit[0],be.normalUnit[2]),r.add(ue),o.push(tt),a.push(qe),ve.status="ready",ve.bitmap=Ce})().catch(ce=>{p||(ve.status="unavailable",ve.error=ce.message)})}return{root:r,guidance:z,pick:j,update(O){if(p)return;g?.refresh(i.camera),v?.refresh(),f?.update(O);let Y=O/1e3;if(x!==null&&s.motion.value&&(m+=Math.min(.25,Math.max(0,Y-x))),x=Y,W(),t.roofProfile?.interior){let $=i.world.material.uniforms.fogColor.value;$.setRGB(.085,.15,.155),i.renderer.setClearColor($,1),i.camera.getWorldPosition(r.userData.backdrop.position)}for(let $ of h)if(t.train){let ve=m%t.train.period;$.group.visible=ve<27,$.group.position.set(t.train.x,t.train.railY,-13+ve*t.train.speed-$.index*9.65),$.group.rotation.y=0}else{let ve=n1(t.traffic.path,m*t.traffic.speed);$.group.position.set(ve.x,.11,ve.z),$.group.rotation.y=ve.heading,$.group.visible=!0}},setStaticWindFastPath(O){v?.setEnabled(O)},snapshot(){return{id:t.id,clock:m,picking:g?.snapshot()||null,staticWindFastPath:v?.snapshot()||null,roofCount:l.length,section:{origin:b.toArray(),forward:_.toArray(),width:S,depth:E},guidance:z.snapshot(),rigs:f?f.snapshot().rigs:h.map(O=>({kind:t.train?"period-subway-car":"period-street-vehicle",position:O.group.position.toArray(),visible:O.group.visible})),photos:u.map(({bitmap:O,...Y})=>Y)}},dispose(){if(!p){p=!0,g?.dispose(),f?.dispose(),v?.dispose(),d.abort(),r.removeFromParent(),r.clear();for(let O of o)O.dispose();for(let O of a)O.dispose();for(let O of c)O.dispose();for(let O of u)O.bitmap?.close()}}}}var Zp={court:"bus-route-corner",map:"transit-passage",postal:"institutional-wall"},i1=async i=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",i))].map(e=>e.toString(16).padStart(2,"0")).join(""),Mu="varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}";function s1(i){let e=i.manifest.subjects.map(n=>n.oid),t=[];for(let[n,s]of[[i.material,"oid"],[i.ink,"edgeOid"]]){let r=n.onBeforeCompile,o=n.customProgramCacheKey;n.onBeforeCompile=function(a,c){r.call(this,a,c);let l="void main(){";if(!a.vertexShader.includes(l))throw Error("Source presentation shader anchor unavailable");a.vertexShader=a.vertexShader.replace(l,l+`if(${e.map(h=>`abs(${s}-${h}.)<.5`).join("||")}){gl_Position=vec4(3.,3.,3.,1.);return;}`)},n.customProgramCacheKey=()=>o.call(n)+"cornbread-source-only-"+e.join("-"),n.needsUpdate=!0,t.push(()=>{n.onBeforeCompile=r,n.customProgramCacheKey=o,n.needsUpdate=!0})}return()=>t.forEach(n=>n())}var fc=class{constructor(e){this.owner=e,this.items=new Map,this.world=null,this.disposed=!1}async load(){let e=this.owner;if(!e.preview)return;let t="/__private/cornbread-production/decals/redesign/",n=await fetch(t+"manifest.json",{signal:e.scope.controller.signal});if(!n.ok)throw Error("Private ink unavailable");let s=await n.json();await Promise.all(s.assets.map(r=>e.scope.acquire(async o=>{if(!Zp[r.id]||!Number.isInteger(r.width)||!Number.isInteger(r.height)||r.width*r.height>2e6||!/^\w+-marks\.rgba\.png$/.test(r.output)||!/^\w+-halo\.png$/.test(r.halo.file))throw Error("Invalid source manifest");let a=async(h,d,u,f)=>{let g=await fetch(t+h,{signal:o});if(!g.ok)throw Error("Private pigment unavailable");let v=await g.blob();if(v.size>4e6||await i1(await v.arrayBuffer())!==d)throw Error("Pigment integrity mismatch");let p=await createImageBitmap(v);if(p.width!==u||p.height!==f)throw p.close(),Error("Pigment size mismatch");let m=document.createElement("canvas");return m.width=u,m.height=f,m.getContext("2d").drawImage(p,0,0),p.close(),m},c=await a(r.output,r.sha256,r.width,r.height),l;try{l=await a(r.halo.file,r.halo.sha256,r.halo.width,r.halo.height)}catch(h){throw c.width=c.height=1,h}return{canvas:c,haloCanvas:l,pixels:c.getContext("2d").getImageData(0,0,c.width,c.height).data,row:r,halo:r.halo,dispose(){c.width=c.height=l.width=l.height=1}}},o=>this.items.set(Zp[r.id],o)))),this.update()}solid(e){let t=new mt(e).convertLinearToSRGB(),n=new ut({uniforms:{...this.world.material.uniforms,pigment:{value:t}},vertexShader:Mu,fragmentShader:`uniform vec3 pigment;uniform float night;varying vec3 vWorld;${Pt}void main(){vec3 rgb=mix(pigment,pigment*.68+vec3(.025,.04,.035),night);gl_FragColor=vec4(mix(rgb,fogColor,fogAt(vWorld)),1.);}`});return this.resources.push(n),n}box(e,t,n,s,r,o,a,c){let l=new Kn(r,o,a),h=new nt(l,c);return h.position.set(t,n,s),e.add(h),this.resources.push(l),this.supports.push(h),h}batchSupports(){if(!this.supports.length)return;this.group.updateWorldMatrix(!0,!0);let e=this.group.matrixWorld.clone().invert(),t=[],n=[];for(let a of this.supports){let c=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();c.applyMatrix4(new Rt().multiplyMatrices(e,a.matrixWorld));let l=c.attributes.position.array,h=a.material.uniforms.pigment.value;t.push(...l);for(let d=0;d<l.length/3;d++)n.push(h.r,h.g,h.b);c.dispose(),a.removeFromParent()}let s=new vt;s.setAttribute("position",new $e(t,3)),s.setAttribute("pigmentColor",new $e(n,3)),s.computeBoundingSphere();let r=new ut({uniforms:this.world.material.uniforms,vertexShader:Mu.replace("varying vec2","attribute vec3 pigmentColor;varying vec3 vPigment;varying vec2").replace("void main(){","void main(){vPigment=pigmentColor;"),fragmentShader:`uniform float night;varying vec3 vPigment;varying vec3 vWorld;${Pt}void main(){vec3 rgb=mix(vPigment,vPigment*.68+vec3(.025,.04,.035),night);gl_FragColor=vec4(mix(rgb,fogColor,fogAt(vWorld)),1.);}`}),o=new nt(s,r);o.name="Cornbread / batched architectural supports",this.group.add(o),this.supports=[o],this.resources.push(s,r)}update(){if(this.disposed)return;let e=this.owner,t=e.p.engine.world;if(this.world!==t&&(this.release(),!(e.p.currentLocation!=="philadelphia"||this.items.size!==3))){this.world=t,this.releaseFilter=s1(t),this.hidden=[],this.resources=[],this.supports=[],this.group=new Nt,this.group.name="Cornbread / three private source-derived installations",t.root.add(this.group);for(let n of t.manifest.subjects){let s=this.items.get(n.id);if(!s)continue;let r=e.config.enhancement.display[n.id];if(!t.manifest.objects.some(_=>_.oid===r.wallOid&&_.id===r.wallObjectId))throw Error("Host association changed");let o=e.p.productionScene?.root.getObjectByName("Contemporary source aperture / "+n.id);o&&(this.hidden.push([o,o.visible]),o.visible=!1),s.spec=r,s.height=r.height,s.width=r.height*s.canvas.width/s.canvas.height,s.offsetV=r.offsetV||0;let a=n.feature,c=new B(...r.origin||a.originXYZ),l=new B(...a.uUnit),h=new B(...a.vUnit),d=new B(...a.normalUnit);r.origin||c.addScaledVector(l,r.offsetU||0).addScaledVector(h,s.offsetV),s.feature={...a,originXYZ:c.clone().addScaledVector(l,r.inkOffsetU||0).toArray(),visibleBounds:[-s.width/2,-s.height/2,s.width/2,s.height/2]};let u=new Nt;if(u.position.copy(c),u.quaternion.setFromRotationMatrix(new Rt().makeBasis(l,h,d)),this.group.add(u),s.local=u,n.id==="institutional-wall"){let _=this.solid("#c8b98f"),S=this.solid("#746c55"),E=this.solid("#d9c99c");this.box(u,0,.62,-.2,4.24,4.18,.36,_),this.box(u,0,-1.43,-.12,4.48,.12,.3,S),this.box(u,0,2.74,-.15,4.48,.12,.36,E);for(let y of[-2.12,2.12])this.box(u,y,.62,-.09,.14,4.18,.18,E)}if(n.id==="transit-passage"){let _=new Vi,S=s.width/2,E=S*(Math.SQRT2-1);[[-E,S],[E,S],[S,E],[S,-E],[E,-S],[-E,-S],[-S,-E],[-S,E]].forEach(([N,V],q)=>q?_.lineTo(N,V):_.moveTo(N,V)),_.closePath();let T=new fo(_,{depth:.055,bevelEnabled:!1}),U=new nt(T,this.solid("#999d8e"));U.position.z=-.065,u.add(U),this.resources.push(T),this.supports.push(U);let R=this.solid("#465b55");for(let N of[-.36,.36])this.box(u,0,N,-.085,.15,.07,.15,R);if(r.roadside){let N=.1-c.y,V=this.solid("#a3b8ac");this.box(u,0,(N+.48)/2,-.16,.085,.48-N,.09,R),this.box(u,.017,(N+.48)/2,-.111,.032,.48-N,.012,V),this.box(u,0,N+.055,-.16,.225,.11,.215,V),this.box(u,.09,N+.008,-.19,.5,.015,.29,this.solid("#687866"))}}let f=new on(s.canvas),g=new on(s.haloCanvas);f.colorSpace=Yt,g.colorSpace=Qt,f.anisotropy=g.anisotropy=Math.min(4,e.p.engine.renderer.capabilities.getMaxAnisotropy());let v=s.halo.padding/s.canvas.width,p=s.halo.padding/s.canvas.height,m=new Gt(s.width*(1+2*v),s.height*(1+2*p)),x=new ut({uniforms:{...t.material.uniforms,map:{value:f},halo:{value:g},padding:{value:new Ee(v,p)},emphasis:{value:.035}},transparent:!0,depthWrite:!1,depthTest:!0,side:Si,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:Mu,fragmentShader:`uniform sampler2D map,halo;uniform vec2 padding;uniform float emphasis;varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){vec2 uv=vUv*(1.+2.*padding)-padding;vec4 c=texture2D(map,clamp(uv,0.,1.));if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))c.a=0.;float h=texture2D(halo,vUv).r*emphasis*(1.-c.a);float a=c.a+h;if(a<.012)discard;vec3 rgb=(c.rgb*c.a+vec3(.80,.70,.51)*h)/max(a,.001);gl_FragColor=vec4(mix(rgb,fogColor,fogAt(vWorld)),a);}`}),b=new nt(m,x);b.name="Cornbread ink / "+n.id,b.position.set(r.inkOffsetU||0,0,.006),u.add(b),s.mesh=b,s.material=x,this.resources.push(f,g,m,x)}this.batchSupports(),this.group.updateMatrixWorld(!0)}}hit(e,t){if(!this.owner.preview)return!1;let n=this.items.get(e.id);if(!n?.width)return!1;let s=n.feature||e.feature,r=new B(...s.normalUnit),o=new B(...s.originXYZ),a=t.intersectPlane(new On().setFromNormalAndCoplanarPoint(r,o),new B);if(!a)return!1;let c=a.sub(o),l=Math.floor((c.dot(new B(...s.uUnit))/n.width+.5)*n.canvas.width),h=Math.floor((.5-c.dot(new B(...s.vUnit))/n.height)*n.canvas.height);return l>=0&&h>=0&&l<n.canvas.width&&h<n.canvas.height&&n.pixels[(h*n.canvas.width+l)*4+3]>=32}alpha(e,t,n=!0){let s=e.feature,r=t.clone().sub(new B(...s.originXYZ)),o=new B(...s.uUnit),a=new B(...s.vUnit),c=(r.dot(o)/e.width+.5)*e.canvas.width,l=(.5-r.dot(a)/e.height)*e.canvas.height;if(c<0||l<0||c>=e.canvas.width||l>=e.canvas.height)return!1;if(e.row.id==="map"){let p=Math.abs(c/e.canvas.width-.5),m=Math.abs(l/e.canvas.height-.5);return p+m<=Math.SQRT1_2&&Math.max(p,m)<=.5}let h=this.owner.p.engine,d=h.screenPoint(...t.toArray()),u=h.screenPoint(...t.clone().addScaledVector(o,e.width).toArray()),f=h.screenPoint(...t.clone().addScaledVector(a,e.height).toArray()),g=n?Math.min(8,3*e.canvas.width/Math.max(1,Math.hypot(u[0]-d[0],u[1]-d[1]))):.5,v=n?Math.min(8,3*e.canvas.height/Math.max(1,Math.hypot(f[0]-d[0],f[1]-d[1]))):.5;for(let p=Math.floor(l-v);p<=l+v;p++)for(let m=Math.floor(c-g);m<=c+g;m++)if(!(m<0||p<0||m>=e.canvas.width||p>=e.canvas.height||((m-c)/g)**2+((p-l)/v)**2>1)&&e.pixels[(p*e.canvas.width+m)*4+3]>=48)return!0;return!1}occluder(e,t){let n=e.intersectObjects(this.supports||[],!1)[0];return n&&(!t||n.distance<t.distance)?{...n,ground:!1,inspectable:!1,encounterId:null}:null}pick(e,t){if(!this.world)return null;let n=null,s=e.intersectObjects(this.supports||[],!1)[0];for(let r of this.world.manifest.subjects){let o=this.items.get(r.id);if(!o?.feature)continue;let a=o.feature,c=new B(...a.normalUnit);if(e.ray.direction.dot(c)>=-1e-5)continue;let l=e.ray.intersectPlane(new On().setFromNormalAndCoplanarPoint(c,new B(...a.originXYZ)),new B);if(!l)continue;let h=l.distanceTo(e.ray.origin);if(!(h<e.near||h>e.far||t&&t.distance<h-.025||s&&s.distance<h-.025)){if(r.id==="bus-route-corner"){if(!t?.face||!t.object.geometry?.attributes.oid)continue;let d=Math.round(t.object.geometry.attributes.oid.getX(t.face.a));if(![r.oid,o.spec.wallOid].includes(d)||Math.abs(h-t.distance)>.065)continue}this.alpha(o,l)&&(!n||h<n.distance)&&(n={...r,feature:a,distance:h,point:l})}}return n}highlight(e){let t=this.owner.p,n=!!t.context||t.menu.open||!!this.owner.state.active||document.hidden||!t.started,s=t.glows?.snapshot().visible||[],r=this.lastTime===void 0?1/60:Math.min(.1,Math.max(0,(e-this.lastTime)/1e3));this.lastTime=e;for(let[o,a]of this.items){if(!a.material)continue;let c=n?0:t.guidanceHovered===o?.2:s.includes(o)?.1:.035,l=a.material.uniforms.emphasis;l.value=n?0:l.value+(c-l.value)*(1-Math.exp(-r/.12))}}release(){this.group?.removeFromParent();for(let e of this.resources||[])e.dispose();for(let[e,t]of this.hidden||[])e.visible=t;this.releaseFilter?.(),this.releaseFilter=null,this.resources=[],this.supports=[],this.hidden=[],this.group=null,this.world=null;for(let e of this.items.values())e.material=null,e.mesh=null}dispose(){this.disposed=!0,this.release(),this.items.clear()}snapshot(){return{ready:this.items.size===3,count:this.items.size,world:!!this.world,assets:[...this.items].map(([e,t])=>({id:e,width:t.width,height:t.height,offsetV:t.offsetV,origin:t.feature?.originXYZ,emphasis:t.material?.uniforms.emphasis.value,pixels:[t.canvas.width,t.canvas.height],sourceSha256:t.row.sourceSha256}))}}};function r1(i){i.width=256,i.height=512;let e=i.getContext("2d");e.clearRect(0,0,256,512),e.lineJoin="round",e.lineCap="round",e.strokeStyle="#173b3a",e.lineWidth=5;let t=(n,s)=>{e.beginPath(),n.forEach(([r,o],a)=>a?e.lineTo(r,o):e.moveTo(r,o)),e.closePath(),e.fillStyle=s,e.fill(),e.stroke()};t([[87,296],[126,296],[121,381],[113,468],[78,469],[87,381]],"#354e4b"),t([[132,296],[165,297],[172,380],[178,467],[142,469],[134,384]],"#435852"),t([[76,459],[115,461],[120,478],[72,478]],"#253d3a"),t([[141,460],[178,459],[190,478],[141,478]],"#253d3a"),t([[85,162],[118,153],[146,156],[172,174],[167,304],[88,307]],"#7c8064"),t([[113,155],[142,154],[150,184],[132,215],[110,183]],"#e2d8b6"),t([[85,171],[71,189],[64,254],[80,286],[97,272],[88,249],[101,195]],"#74795f"),t([[163,171],[179,188],[190,235],[171,268],[149,252],[166,231],[150,197]],"#7c8064"),t([[81,267],[98,263],[114,274],[105,289],[83,285]],"#9c674c"),t([[146,248],[162,249],[171,266],[159,278],[139,267]],"#9c674c"),e.fillStyle="#9c674c",e.beginPath(),e.ellipse(128,122,26,34,0,0,Math.PI*2),e.fill(),e.stroke(),t([[101,107],[107,84],[140,82],[154,100],[150,110],[124,104]],"#373e31"),t([[101,105],[104,88],[149,87],[155,104]],"#68684f"),e.beginPath(),e.moveTo(96,108),e.lineTo(161,108),e.stroke(),t([[149,178],[164,183],[157,223],[146,219]],"#b66a4d"),e.lineWidth=2,e.beginPath(),e.moveTo(126,217),e.lineTo(127,293),e.stroke();for(let n of[234,258,281])e.fillStyle="#c9be91",e.fillRect(130,n,4,4);return i}function o1(i,e="invitation"){i.width=512,i.height=560;let t=i.getContext("2d");t.clearRect(0,0,512,560),t.lineJoin="round",t.lineCap="round",t.strokeStyle="#102e2b",t.lineWidth=7;let n=(s,r)=>{t.beginPath(),s.forEach(([o,a],c)=>c?t.lineTo(o,a):t.moveTo(o,a)),t.closePath(),t.fillStyle=r,t.fill(),t.stroke()};n([[91,539],[105,371],[147,309],[217,287],[289,294],[355,324],[401,404],[414,558]],"#777e5c"),n([[104,377],[151,334],[184,399],[163,557],[90,557]],"#5c6d55"),n([[291,311],[348,334],[391,438],[414,558],[302,558]],"#8d8c68"),n([[200,282],[218,251],[285,251],[303,305],[266,358],[216,343]],"#a87350"),n([[215,290],[245,315],[278,292],[299,319],[262,402],[219,369],[185,323]],"#e1d5b0"),n([[153,318],[201,298],[220,366],[197,402],[237,435],[215,555],[161,544]],"#9c9a72"),n([[295,305],[332,325],[304,384],[275,403],[263,551],[234,550],[244,407]],"#6a795e"),n([[313,326],[333,336],[309,397],[291,388]],"#bb7351"),t.lineWidth=3;for(let s of[447,489,530])t.fillStyle="#d6bf8a",t.beginPath(),t.arc(251,s,4,0,Math.PI*2),t.fill();if(t.lineWidth=6,n([[190,159],[195,121],[232,105],[285,117],[309,164],[300,231],[279,271],[241,285],[211,260],[194,223]],"#ac7956"),n([[270,124],[299,153],[298,221],[280,257],[256,274],[275,221]],"#8d6048"),n([[185,183],[172,177],[168,194],[181,215],[192,214]],"#a47253"),n([[186,138],[193,91],[222,61],[282,66],[308,104],[308,144]],"#4c5d46"),n([[193,100],[217,82],[287,86],[301,111],[298,129],[189,130]],"#7e8161"),n([[166,132],[219,124],[308,132],[337,152],[284,156],[213,148],[164,145]],"#384e3d"),t.strokeStyle="#273a32",t.lineWidth=5,t.beginPath(),t.moveTo(206,176),t.lineTo(228,171),t.moveTo(266,175),t.lineTo(286,180),t.stroke(),t.lineWidth=3,t.beginPath(),t.moveTo(211,185),t.lineTo(225,186),t.moveTo(265,187),t.lineTo(278,188),t.moveTo(247,185),t.lineTo(238,217),t.lineTo(252,220),t.stroke(),t.fillStyle="#24392f",t.beginPath(),t.arc(219,186,3,0,7),t.arc(271,188,3,0,7),t.fill(),t.strokeStyle="#503c2d",t.lineWidth=4,t.beginPath(),t.moveTo(219,238),t.quadraticCurveTo(246,e==="thought"?242:252,272,235),t.stroke(),t.strokeStyle="#102e2b",e==="thought")n([[343,515],[383,490],[343,415],[295,331],[272,342],[302,430]],"#8e8b65"),n([[273,344],[256,320],[249,288],[253,254],[265,246],[275,261],[271,288],[288,309],[299,333]],"#b9845e");else{let s=e==="explanation"?25:0;n([[329,493],[369,512],[435,429-s],[422,402-s],[393,411-s]],"#7c8362"),n([[391,414-s],[395,384-s],[381,368-s],[384,357-s],[398,361-s],[411,381-s],[439,367-s],[458,369-s],[469,381-s],[465,397-s],[438,416-s],[419,426-s]],"#b9825b"),t.lineWidth=3,t.beginPath(),t.moveTo(417,388-s),t.lineTo(456,381-s),t.moveTo(419,397-s),t.lineTo(458,391-s),t.stroke()}return t.lineWidth=6,n([[133,491],[161,476],[196,484],[205,506],[190,521],[157,515]],"#ae7953"),i}var pc=class{constructor(e){this.owner=e,this.world=null,this.disposed=!1,this.hovered=!1,this.resources=[];let t=document.createElement("canvas");r1(t),this.canvas=t,this.pixels=t.getContext("2d").getImageData(0,0,256,512).data}update(e){if(this.disposed)return;let t=this.owner.p,n=t.engine,s=n.world;if(this.world!==s){if(this.release(),t.currentLocation!=="philadelphia")return;let[o,a]=this.owner.config.enhancement.character.position,c=n.nav.sample(o,a);if(!c||!n.nav.route([18.8,22.4],[o,a]))throw Error("Editorial character must occupy existing connected NAV");this.world=s,this.position=[o,c.height+.012,a],this.group=new Nt,this.group.name="Cornbread / optional editorial character",s.root.add(this.group);let l=new on(this.canvas);l.colorSpace=Yt,l.anisotropy=2;let h=new Gt(.4,.8);h.translate(0,.4,0),this.material=new ut({uniforms:{...s.material.uniforms,map:{value:l},accent:{value:0}},transparent:!0,depthWrite:!1,side:wt,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`uniform sampler2D map;uniform float night,accent;varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){vec4 c=texture2D(map,vUv);if(c.a<.2)discard;vec3 rgb=mix(c.rgb,c.rgb*.70+vec3(.025,.045,.035),night);rgb=mix(rgb,vec3(.9,.72,.49),accent*.12);gl_FragColor=vec4(mix(rgb,fogColor,fogAt(vWorld)),c.a);}`}),this.mesh=new nt(h,this.material),this.group.add(this.mesh),this.group.position.set(...this.position);let d=new Gt(.34,.22);d.rotateX(-Math.PI/2);let u=new ut({uniforms:s.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vWorld=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`varying vec2 vUv;varying vec3 vWorld;${Pt}void main(){float a=max(0.,1.-length((vUv-.5)*2.))*.24;gl_FragColor=vec4(mix(vec3(.12,.22,.20),fogColor,fogAt(vWorld)),a);}`});this.shadow=new nt(d,u),this.shadow.position.y=.004,this.group.add(this.shadow),this.resources=[l,h,this.material,d,u]}if(!this.mesh)return;if(!this.mesh.userData.uvTight){let o=this.mesh.geometry.attributes.uv;for(let a=0;a<o.count;a++)o.setXY(a,.22+o.getX(a)*.56,.06+o.getY(a)*.79);o.needsUpdate=!0,this.mesh.userData.uvTight=!0}this.mesh.quaternion.copy(n.camera.getWorldQuaternion(new wn));let r=n.world.material.uniforms.motion.value;this.mesh.scale.y=1+(r?Math.sin(e*.0012)*.006:0),this.material.uniforms.accent.value+=((this.hovered?1:0)-this.material.uniforms.accent.value)*.15,this.group.updateMatrixWorld(!0)}pick(e,t){if(!this.mesh||this.owner.p.currentLocation!=="philadelphia")return null;let n=e.intersectObject(this.mesh,!1)[0];if(!n||t&&n.distance>=t.distance-.002)return null;let s=Math.min(255,Math.max(0,Math.floor(n.uv.x*256))),r=Math.min(511,Math.max(0,Math.floor((1-n.uv.y)*512)));return this.pixels[(r*256+s)*4+3]>=70?{...n,ground:!1,inspectable:!0,encounterId:"cornbread-character"}:null}portrait(e="invitation"){if(this.portraits??=new Map,!this.portraits.has(e)){let n=document.createElement("canvas");o1(n,e),this.portraits.set(e,n.toDataURL()),n.width=n.height=1}let t=document.createElement("img");return t.src=this.portraits.get(e),t.alt="Buste illustr\xE9 \xE9ditorial de Cornbread \xB7 "+{invitation:"invitation",thought:"r\xE9flexion",explanation:"main ouverte"}[e],t.width=512,t.height=560,t.dataset.pose=e,t}release(){this.group?.removeFromParent();for(let e of this.resources)e.dispose();this.resources=[],this.mesh=null,this.group=null,this.world=null}snapshot(){return{present:!!this.mesh,position:this.position||null,ambientActor:!1,editorial:!0,hovered:this.hovered}}dispose(){this.disposed=!0,this.release(),this.canvas.width=this.canvas.height=1,this.portraits?.clear()}};function Jp(i,e,{signal:t,onEnter:n,onExit:s,english:r=!1}){let o=i.querySelector(".image-viewport"),a=document.createElement("div");a.className="image-tools";let c=(G,W,j="")=>{let O=document.createElement("button");return O.type="button",O.textContent=G,O.className=j,O.addEventListener("click",W,{signal:t}),a.append(O),O},l=!1,h=1,d=0,u=0,f=1,g=1,v=null,p=new Map,m=c("Examiner l\u2019image",()=>l?U():T(),"media-inspect"),x=c("\u2212",()=>R(h/1.35)),b=c("+",()=>R(h*1.35)),_=c("Recentrer",()=>{h=1,d=u=0,E()});x.setAttribute("aria-label","R\xE9duire l\u2019image"),b.setAttribute("aria-label","Agrandir l\u2019image");let S=document.createElement("output");S.setAttribute("aria-live","polite"),a.append(S),i.append(a),o.tabIndex=0,o.setAttribute("role","region"),o.setAttribute("aria-label","Image originale. En inspection : fl\xE8ches pour d\xE9placer, plus et moins pour zoomer, z\xE9ro pour recentrer, \xC9chap pour revenir au document."),e.draggable=!1,r&&(_.textContent="Reset",x.setAttribute("aria-label","Zoom out"),b.setAttribute("aria-label","Zoom in"),o.setAttribute("aria-label","Original. When inspecting, use arrows to pan, plus and minus to zoom, zero to reset and Escape to return."));function E(){let G=o.getBoundingClientRect(),W=Math.max(0,(f*h-G.width)/2),j=Math.max(0,(g*h-G.height)/2);d=Math.max(-W,Math.min(W,d)),u=Math.max(-j,Math.min(j,u)),e.style.width=f+"px",e.style.height=g+"px",e.style.transform=`translate(-50%,-50%) translate(${d}px,${u}px) scale(${h})`,S.textContent=l?Math.round(h*100)+" %":"",m.textContent=r?l?"Back to document":"Inspect image":l?"Retour au document":"Examiner l\u2019image",m.setAttribute("aria-expanded",String(l));for(let O of[x,b,_])O.hidden=!l;x.disabled=h<=1,b.disabled=h>=4,i.classList.toggle("is-inspecting",l)}function y(){let G=o.getBoundingClientRect(),W=e.naturalWidth/e.naturalHeight||1;f=Math.min(G.width,G.height*W),g=f/W,E()}function T(){l||(l=!0,n(),y(),o.focus({preventScroll:!0}))}function U(G=!0){l&&(l=!1,h=1,d=u=0,p.clear(),v=null,s(G),y(),m.focus({preventScroll:!0}))}function R(G){l||T(),h=Math.max(1,Math.min(4,G)),E()}function N(G){l&&(p.set(G.pointerId,{x:G.clientX,y:G.clientY}),o.setPointerCapture(G.pointerId),v=V(),G.preventDefault())}function V(){let G=[...p.values()];return G.length>1?{distance:Math.hypot(G[0].x-G[1].x,G[0].y-G[1].y),scale:h,x:d,y:u,cx:(G[0].x+G[1].x)/2,cy:(G[0].y+G[1].y)/2}:G.length?{cx:G[0].x,cy:G[0].y,x:d,y:u,scale:h}:null}function q(G){if(!l||!p.has(G.pointerId))return;p.set(G.pointerId,{x:G.clientX,y:G.clientY});let W=V();v?.distance&&W.distance&&(h=Math.max(1,Math.min(4,v.scale*W.distance/Math.max(1,v.distance)))),d=v.x+W.cx-v.cx,u=v.y+W.cy-v.cy,E(),G.preventDefault()}let F=G=>{p.delete(G.pointerId),v=V()};for(let[G,W]of[["pointerdown",N],["pointermove",q],["pointerup",F],["pointercancel",F]])o.addEventListener(G,W,{signal:t});o.addEventListener("wheel",G=>{l&&(G.preventDefault(),R(h*Math.exp(-G.deltaY*.002)))},{signal:t,passive:!1}),o.addEventListener("keydown",G=>{if(!l)return;let W=G.shiftKey?90:40;["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","+","=","-","0"].includes(G.key)&&(G.preventDefault(),G.key==="ArrowLeft"&&(d+=W),G.key==="ArrowRight"&&(d-=W),G.key==="ArrowUp"&&(u+=W),G.key==="ArrowDown"&&(u-=W),(G.key==="+"||G.key==="=")&&R(h*1.35),G.key==="-"&&R(h/1.35),G.key==="0"&&(h=1,d=u=0),E())},{signal:t});let z=new ResizeObserver(y);return z.observe(o),e.addEventListener("load",y,{signal:t}),t.addEventListener("abort",()=>{z.disconnect(),p.clear(),a.remove()},{once:!0}),y(),{enter:T,exit:U,reset:()=>{h=1,d=u=0,E()},get active(){return l},snapshot:()=>({active:l,scale:h,x:d,y:u,fitW:f,fitH:g})}}var Do;function a1(){return window.YT?.Player?Promise.resolve(window.YT):Do||(Do=new Promise((i,e)=>{let t=setTimeout(()=>e(Error("YouTube API readiness timeout")),15e3),n=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{clearTimeout(t),n?.(),i(window.YT)};let s=document.createElement("script");s.src="https://www.youtube.com/iframe_api",s.onerror=()=>{clearTimeout(t),e(Error("YouTube API unavailable"))},document.head.append(s)}).catch(i=>{throw Do=null,i}),Do)}function jp(i,e,{signal:t,muted:n,onEvent:s,onFailure:r}){let o=!1,a,c,l=document.createElement("div");i.append(l);let h=f=>{o||(clearTimeout(c),s({type:"error",message:f}),r(f))},d=e.language==="en";c=setTimeout(()=>h(d?"Player timed out.":"Le lecteur ne r\xE9pond pas. V\xE9rifiez la connexion ou ouvrez YouTube."),22e3),a1().then(f=>{o||(a=new f.Player(l,{host:"https://www.youtube-nocookie.com",width:"100%",height:"100%",videoId:e.id,playerVars:{autoplay:0,controls:1,playsinline:1,enablejsapi:1,origin:location.origin,hl:d?"en":"fr",cc_load_policy:1,cc_lang_pref:d?"en":"fr"},events:{onReady:()=>{if(o){a.destroy();return}clearTimeout(c),a.getIframe().title=e.title,a.getIframe().setAttribute("referrerpolicy","strict-origin-when-cross-origin"),n()&&a.mute(),s({type:"ready"})},onStateChange:g=>{o||s({type:"state",state:g.data,time:a.getCurrentTime()})},onError:g=>h(d?"YouTube "+g.data+" \xB7 Embedded playback unavailable.":"Erreur YouTube "+g.data+" \xB7 vid\xE9o indisponible ou int\xE9gration refus\xE9e."),onAutoplayBlocked:()=>{o||s({type:"blocked",message:d?"Press Play in the YouTube player.":"Utilisez le bouton Lecture du lecteur YouTube."})}}}))}).catch(f=>h(f.message));let u={pause(){try{a?.pauseVideo()}catch{}},mute(f){try{f?a?.mute():a?.unMute()}catch{}},dispose(){if(!o){o=!0,clearTimeout(c);try{a?.stopVideo(),a?.destroy()}catch{}l.remove(),t?.removeEventListener("abort",u.dispose)}}};return t?.addEventListener("abort",u.dispose,{once:!0}),t?.aborted&&u.dispose(),u}var Dm=bn(Qp()),Fm=bn(tm()),Um=bn(rm()),Om=bn(am()),Bm=bn(cm()),km=bn(um());var dm=bn(bu()),{ownedWait:h1}=dm.default,mc=class{constructor(e,{ownerId:t,signal:n}={}){if(!["audio","video"].includes(e.kind)||!/^\/(?!\/)/.test(e.url)||e.url.includes(".."))throw Error("Unsupported local media descriptor");this.descriptor=e,this.ownerId=t,this.disposed=!1,this.state="LOADING",this.reason="selected",this.error=null,this.events=new AbortController,this.listeners=new Set,this.counts={},this.cleanupErrors=[],this.pendingPlay=0,this.requests=0,this.captionState=e.captionUrl?"loading":"not-applicable",this.captionError=null,this.isOwner=()=>!1,this.element=document.createElement(e.kind);let s=this.element;s.controls=!0,s.preload="metadata",s.setAttribute("aria-label",e.title),s.className="native-media",s.disableRemotePlayback=!0,e.kind==="video"&&(s.playsInline=!0,s.disablePictureInPicture=!0,e.posterUrl&&(s.poster=e.posterUrl));let r,o,a=new Promise((l,h)=>{r=l,o=h});this.on(s,"loadedmetadata",()=>{if(this.duration=s.duration,!Number.isFinite(s.duration)||s.duration<=0){o(Error("Media duration is not finite"));return}if(Number.isFinite(e.duration)&&Math.abs(s.duration-e.duration)>.25){o(Error("Media duration differs from prepared input"));return}if(e.kind==="video"&&(s.videoWidth!==e.width||s.videoHeight!==e.height)){o(Error("Video dimensions differ from prepared input"));return}this.state=s.paused?"READY":"STARTING",this.emit(),r(this.snapshot())});for(let l of["play","playing","pause","waiting","ended","seeking","seeked","timeupdate","durationchange","volumechange"])this.on(s,l,()=>{if(!this.disposed){if(this.counts[l]=(this.counts[l]||0)+1,l==="play"||l==="playing"){if(!this.isOwner()){s.pause();return}this.state=l==="playing"?"PLAYING":"STARTING",this.reason="user",this.error=null}else l==="pause"&&!["ERROR","BLOCKED"].includes(this.state)?this.state=s.ended?"ENDED":"PAUSED":l==="ended"?this.state="ENDED":l==="waiting"&&!s.paused?this.state="BUFFERING":(l==="seeking"||l==="seeked")&&this.state==="ENDED"&&(this.state=s.paused?"PAUSED":"PLAYING");this.emit()}});if(this.on(s,"error",()=>{let l=Error("Native media error "+(s.error?.code||"unknown"));o(l),this.fail(l)}),e.captionUrl){let l=document.createElement("track");l.kind="captions",l.srclang=e.language||"en",l.label=e.captionLabel||"English \u2014 technical sound events",l.default=!0,this.track=l,this.on(l,"load",()=>{if(clearTimeout(this.captionTimer),this.captionTimer=null,!l.track.cues?.length){this.captionFailed("The caption file contains no usable cues");return}let h=[...l.track.cues];if(h.length!==e.cues.length||h.some((d,u)=>Math.abs(d.startTime-e.cues[u].start)>.02||Math.abs(d.endTime-e.cues[u].end)>.02||d.text!==e.cues[u].text)){this.captionFailed("Parsed WebVTT differs from the reviewed timed text");return}this.captionState="ready",this.captionError=null,this.on(l.track,"cuechange",()=>this.emit()),this.emit()}),this.on(l,"error",()=>this.captionFailed("The caption file could not be loaded")),this.captionTimer=setTimeout(()=>this.captionFailed("Caption readiness deadline exceeded"),15e3),this.on(s.textTracks,"change",()=>this.emit()),l.src=e.captionUrl,s.append(l),l.track.mode="showing"}let c=()=>this.dispose("owner-aborted");n?.addEventListener("abort",c,{once:!0}),this.ownerSignal=n,this.ownerAbort=c,this.ready=h1(a,{signal:this.events.signal,timeoutMs:15e3,cancel:()=>this.resetNative()}),this.ready.catch(l=>{!this.disposed&&l.name!=="AbortError"&&this.fail(l)}),s.src=e.url,s.load(),n?.aborted&&this.dispose("owner-aborted")}on(e,t,n){e.addEventListener(t,n,{signal:this.events.signal})}emit(){if(this.disposed)return;let e=this.snapshot();for(let t of this.listeners)t(e)}subscribe(e){return this.listeners.add(e),e(this.snapshot()),()=>this.listeners.delete(e)}fail(e){this.disposed||(this.state="ERROR",this.error=String(e.message||e),this.reason="failed",this.element.pause(),this.emit())}captionFailed(e){this.disposed||(clearTimeout(this.captionTimer),this.captionTimer=null,this.captionState="failed",this.captionError=e,this.pause("captions-unavailable"))}async play(){if(this.disposed||!this.isOwner())return!1;let e=++this.requests;this.pendingPlay++,this.state="STARTING",this.error=null,this.emit();try{return await this.element.play(),this.disposed||e!==this.requests||!this.isOwner()?(this.element.pause(),!1):!0}catch(t){return!this.disposed&&e===this.requests&&(this.state=t.name==="NotAllowedError"?"BLOCKED":"ERROR",this.error=t.name+": "+t.message,this.reason="play-rejected",this.emit()),!1}finally{this.pendingPlay--}}pause(e="user"){this.disposed||(this.requests++,this.element.pause(),this.reason=e,this.state=this.element.ended?"ENDED":"PAUSED",this.emit())}seek(e){return this.disposed||!Number.isFinite(e)||!Number.isFinite(this.element.duration)?!1:(this.element.currentTime=Math.max(0,Math.min(this.element.duration,e)),!0)}snapshot(){let e=this.element;return{ownerId:this.ownerId,mediaId:this.descriptor.mediaId,revision:this.descriptor.revision||"b1b1-technical-1",state:this.state,reason:this.reason,error:this.error,disposed:this.disposed,time:this.disposed?this.releasedTime:e.currentTime,duration:this.duration||null,paused:e.paused,seeking:e.seeking,ended:e.ended,pendingPlay:this.pendingPlay,readyState:e.readyState,captionState:this.captionState,captionError:this.captionError,captionMode:this.track?.track.mode||null,cues:this.track?.track.cues?.length||0,counts:{...this.counts},cleanupErrors:[...this.cleanupErrors]}}resetNative(){let e=this.element;e.pause(),e.removeAttribute("src"),e.querySelectorAll("source,track").forEach(t=>t.remove()),e.srcObject=null,e.load()}dispose(e="released"){if(!this.disposed){this.releasedTime=this.element.currentTime,this.disposed=!0,this.requests++,this.state="RELEASED",this.reason=e,clearTimeout(this.captionTimer),this.captionTimer=null,this.events.abort(),this.ownerSignal?.removeEventListener("abort",this.ownerAbort);try{this.resetNative()}catch(t){this.cleanupErrors.push(t.message)}document.fullscreenElement===this.element&&document.exitFullscreen().catch(t=>this.cleanupErrors.push(t.message)),document.pictureInPictureElement===this.element&&document.exitPictureInPicture().catch(t=>this.cleanupErrors.push(t.message)),this.element.remove(),this.listeners.clear(),this.onReleased?.(e),this.onReleased=null,this.isOwner=()=>!1}}};var Iu="https://www.youtube.com/watch?v=lQpUSLcMpX0",mm="https://whyy.org/articles/philly-will-rename-a-brewerytown-park-where-graffiti-began-the-new-name-isnt-what-you-think/",gm="https://digital.library.temple.edu/digital/collection/p15037coll3/id/",fm="https://www.artsy.net/artwork/cornbread-cornbread-tags-de-telegraaf-first-element-of-hip-hop-1965",pm="A crown and the words Cornbread, First Element of Hip Hop and 1965 painted across a framed page of De Telegraaf.",Lu=[{place:"The court",title:"Signing a place in history",meta:"2021 \xB7 Acrylic on newspaper",text:"Who gets to write the headline? Across a page of De Telegraaf, Cornbread paints a claim for graffiti: \u201CFirst Element of Hip Hop.\u201D The year he writes is 1965. The work itself dates to 2021.",alt:pm,source:fm,note:"Paradigm Gallery lists Cornbread Tags De Telegraaf: First Element of Hip Hop 1965. The court rearranges two groups of marks. It isn\u2019t the vanished wall at 30th and Jefferson that McCray recalls in WHYY\u2019s reporting.",record:76919},{place:"The station",title:"A different message",meta:"Painted sign \xB7 Date unconfirmed",text:"Four letters in white ask everyone to do the same thing. The black letters above them ask us to remember one person. Beneath STOP, a date makes a claim about where the story began.",alt:"Red octagonal STOP sign with a black crown, Cornbread and the inscription I START THIS SHIT 1965.",source:"https://www.artsy.net/artwork/cornbread-cornbread-i-start-this-shit-1965-stop-sign",note:"The crown, bolts and lettering match a 2025 Paradigm catalog photograph. A similar 2023 listing remains unresolved. Neither 1965 nor the listing alone establishes this example\u2019s date. Temple\u2019s North Philadelphia staircase record documents anonymous writing underground, not this sign.",record:12899},{place:"The school",title:"A name, a city",meta:"Attributed to Cornbread \xB7 Undated",text:"Read the two lines together. The first names a writer. The second names his city. Look at the ink gathering under the letters, just before it runs.",alt:"Black Cornbread and PHILLY lettering, a crown cropped at the top and scattered drips on a light framed surface.",note:"Title, date and exact support remain unconfirmed. Our mural is an editorial installation. Temple\u2019s 1972 catalog entry concerns anonymous writing at University City High School in West Philadelphia.",record:55132},{place:"Leave a trace",title:"Where the line turns",meta:"Study after Cornbread \xB7 2021",text:"Follow the sweep of the C, then the small breaks around the crown. On the wall you controlled the pace. On the newspaper, the whole gesture is there at once.",alt:pm,source:fm,note:"The sequence interprets the crown and name from Cornbread Tags De Telegraaf: First Element of Hip Hop 1965, acrylic on newspaper. The spray and stroke order are editorial choices, not a recording of Cornbread\u2019s technique.",record:76919}],gc={introduction:"Before the headlines, there was a nickname.",topics:[{id:"name",question:"Why Cornbread?",followup:"Where did he first write it?",segments:["McCray kept asking the cook at a youth center for cornbread. The nickname stuck.","He remembers writing it in the halls of Philadelphia\u2019s Youth Development Center in 1965."],sources:["mass-appeal","whyy-brewerytown"]},{id:"travel",question:"How did the name get so famous?",followup:"Even in the papers?",segments:["McCray wrote it every day, all over Philadelphia. People could recognize the name without ever seeing his face.","Yes. McCray recalls a newspaper reporting his death by mistake. Getting the word out that he was alive became a story of its own."],sources:["mass-appeal"]},{id:"public",question:"The neighbors must have loved that, right?",followup:"And when they painted it over?",segments:["Not exactly. Darnetta Arce remembers helping cover up the writing in Brewerytown.","McCray remembers coming right back to put his name on the wall again. Imagine being the one holding the roller."],sources:["whyy-brewerytown"]}]};function vm(i,e,t,n){let s=[],r=new Float32Array(t*n).fill(1/0),o=new Int32Array(t*n);for(let[u,f]of i.entries())for(let g=1;g<f.length;g++){let[v,p]=f[g-1],[m,x]=f[g],b=Math.ceil(Math.hypot(m-v,x-p)*2);for(let _=0;_<b;_++){let S=v+(m-v)*_/b,E=p+(x-p)*_/b;s.push({x:S,y:E,id:u,cells:[]});for(let y=Math.max(0,Math.floor(E-24));y<=Math.min(n-1,E+24);y++)for(let T=Math.max(0,Math.floor(S-24));T<=Math.min(t-1,S+24);T++){let U=y*t+T;if(!e[4*U+3])continue;let R=(T-S)**2+(y-E)**2;R<r[U]&&(r[U]=R,o[U]=s.length-1)}}}let a=0,c=0;for(let u=0;u<t*n;u++)if(e[u*4+3]){let f=Math.sqrt(r[u]);if(f>24)throw Error("Guide misses source ink: "+u%t+","+Math.floor(u/t));a=Math.max(a,f),c++;let g=o[u],v=s[g];for(let p=Math.max(0,g-10);p<=g;p++)s[p].id===v.id&&s[p].cells.push(u,Math.round(255*(1-(g-p)/11)**2))}let l=new Uint8Array(t*n),h=0;function d(u){for(u<h&&(l.fill(0),h=0);h<u;){let f=s[h++].cells;for(let g=0;g<f.length;g+=2)l[f[g]]=f[g+1]}}return{mask:l,stamps:s,total:c,radius:a,seek:d,get count(){return h}}}var Cn=document.getElementById("painting"),Fo=i=>Math.min(1,Math.max(0,i)),ym=i=>i*i*(3-2*i),xm=new B(45,1.2,31.795),Nu=2.3,_m=Nu/1.625;function u1(i){let e=[],t=[];function n(r,o,a,c,l,h,d){let u=new Kn(c,l,h).toNonIndexed(),f=new mt(d).convertLinearToSRGB();u.translate(r,o,a),e.push(...u.attributes.position.array);for(let g=0;g<36;g++){let v=[.72,.84,1.08,.54,.62,1][Math.floor(g/6)];t.push(f.r*v,f.g*v,f.b*v)}u.dispose()}n(45,1.21,32.72,2.68,2.29,1.73,"#aa5f4f"),n(45,1.22,31.835,2.49,2.1,.07,"#ddc898");for(let r of[43.7,46.3]){n(r,1.24,32.68,.15,2.35,1.75,"#924d40");for(let o=0;o<14;o++)n(r,.18+o*.152,31.802,.148,.009,.004,"#643c34")}n(45,.13,31.834,2.48,.13,.065,"#635748"),n(45,2.24,31.834,2.48,.07,.065,"#a59271"),n(45,2.34,32.7,2.76,.12,1.78,"#d6bf8b"),n(45,2.42,32.7,2.7,.055,1.74,"#365550");for(let r of[43.66,46.34])n(r,2.49,32.7,.07,.13,1.75,"#b5835f");n(45,2.49,31.86,2.78,.14,.11,"#ae6950"),n(45,2.56,31.86,2.79,.01,.12,"#eddaac");for(let r of[43.65,46.35]){n(r,1.27,32.54,.045,1.62,.8,"#29413e");for(let o=0;o<9;o++)n(r,1.39+o*.07,32.54,.06,.035,.75,"#62776a")}n(44.22,2.5,33.04,.43,.11,.34,"#597067");let s=new vt;return s.setAttribute("position",new $e(e,3)),s.setAttribute("paint",new $e(t,3)),s.computeBoundingBox(),new nt(s,new ut({uniforms:i,vertexShader:"attribute vec3 paint;varying vec3 tint,pos;void main(){pos=position;tint=paint;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}",fragmentShader:`varying vec3 tint,pos;uniform float night;${Pt}void main(){float grain=fract(sin(dot(floor(pos.xy*160.),vec2(3.1,8.4)))*4358.);vec3 c=tint*(.985+.03*grain);gl_FragColor=vec4(mix(mix(c,c*.57+vec3(.02,.065,.065),night),fogColor,fogAt(pos)),1.);}`}))}var vc=class{constructor(e,t,n,s){if(t.row.sha256!==n.source)throw Error("Painting source mismatch");this.e=e,this.host=s,this.mode="idle",this.time=0,this.key="paint."+n.version+"."+n.source+"."+n.digest;let r=t.canvas.getContext("2d").getImageData(0,14,286,176).data;this.plan=vm(n.paths,r,286,176);let o=s.get(this.key);this.progress=Number.isFinite(o)&&o>=0&&o<=1?o:0,this.plan.seek(Math.floor(this.progress*this.plan.stamps.length));let a=new bi(new Uint8Array(r.buffer),286,176,Kt),c=this.mask=new bi(this.plan.mask,286,176,_o);for(let f of[a,c])f.flipY=!0,f.minFilter=f.magFilter=Xt,f.needsUpdate=!0;this.ink=a;let l=e.world.material.uniforms;this.block=u1(l),this.mark=new nt(new Gt(Nu,_m),new ut({uniforms:{...l,ink:{value:a},coverage:{value:c}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;varying vec3 pos;void main(){v=uv;pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}",fragmentShader:`varying vec2 v;varying vec3 pos;uniform sampler2D ink,coverage;${Pt}void main(){vec4 c=texture2D(ink,v);gl_FragColor=vec4(mix(c.rgb,fogColor,fogAt(pos)),c.a*texture2D(coverage,v).r);}`})),this.mark.position.copy(xm),this.mark.rotation.y=Math.PI,this.mark.visible=this.progress>0;let h=new vt,d=new Float32Array(384);h.setAttribute("position",new jt(d,3)),this.mist=new jn(h,new rr({size:.009,transparent:!0,opacity:.38,color:3155747,depthWrite:!1})),this.mist.frustumCulled=!1,this.mist.visible=!1,e.world.root.add(this.block,this.mark,this.mist),this.block.updateMatrixWorld(),this.mark.updateMatrixWorld(),this.events=new AbortController;let u=(f,g)=>window.addEventListener(f,g,{signal:this.events.signal});u("keydown",f=>{this.busy&&!f.repeat&&f.code==="KeyE"&&!f.altKey&&!f.ctrlKey&&!f.metaKey&&(f.preventDefault(),this.press("key"))}),u("keyup",f=>{f.code==="KeyE"&&this.stop("key")}),u("blur",()=>this.stop()),u("resize",()=>{this.busy&&this.frame()})}get complete(){return this.progress===1}get busy(){return this.mode!=="idle"}pick(e,t){let n=e.intersectObject(this.block,!1)[0];if(!n||t&&t.distance<n.distance)return null;let s=n.point,r=n.face.normal.z<-.99&&Math.abs(s.z-31.8)<.002&&Math.abs(s.x-45)<1.24&&s.y>.2&&s.y<2.2;return{...n,ground:!1,inspectable:r,encounterId:r?"trace":null}}frame(){let e=this.e,t=Math.max(1.345,2.3/(2*Math.tan(Math.PI/5)*e.camera.aspect*.8));return this.end=new B(45,1.2,xm.z-t),!e.nav.sample(45,this.end.z)||t>6.4?(this.host.hint("Rotate or widen the view to frame this wall."),this.cancel(),!1):!0}async enter(){if(this.busy||this.pending)return;let e=this.e,t=e.body.position;if(Math.hypot(t.x-45,t.z-27.45)>.45){Math.hypot(t.x-45,t.z-27.45)>14||!e.moveTo(45,27.45,!0)?this.host.hint("Approach from the station forecourt."):this.host.hint("Select Leave a trace again when you arrive.");return}if(e.snapshot().moving||e.snapshot().routePending||!this.frame())return;let n=this.pending=new AbortController;try{let s=await e.world.ensureRoute([[t.x,t.z],[45,this.end.z]],{signal:n.signal});if(n.signal.aborted||this.pending!==n||this.host.blocked()||Math.hypot(t.x-45,t.z-27.45)>.45){s();return}this.unpin=s,this.origin=e.camera.getWorldPosition(new B),this.rotation=e.camera.quaternion.clone(),this.finalQ=new wn().setFromAxisAngle(new B(0,1,0),Math.PI),this.local=new B,this.amount=0;let r=this.end.clone().sub(this.origin),o=r.length();r.normalize();let a=new Ss(this.origin,r,0,o+.06);for(let h of[-.06,0,.06])for(let d of[-.06,0,.06])if(a.ray.origin.copy(this.origin).add(new B(h,d,0)),a.intersectObjects([...e.world.fills,this.block],!1).length)throw Error("View path obstructed");this.restore=e.borrow(h=>{this.local.lerpVectors(this.origin,this.end,ym(Fo((this.amount-.15)/.85))),h.position.copy(h.parent.worldToLocal(this.local)),h.quaternion.slerpQuaternions(this.rotation,this.finalQ,ym(Fo(this.amount*1.14)))}),this.host.start(),this.mode="enter",this.last=performance.now(),Cn.hidden=!1,Cn.innerHTML='<div class="stamp">STATION YARD</div><button class="exit">Back to city \xD7</button><div class="paint-bar"><button class="primary" disabled>HOLD E TO SPRAY</button><button id="toggle" disabled>Start spraying</button><button id="source">Artwork</button></div><p id="method">After Cornbread, 2021</p>';let c=Cn.querySelector(".exit"),l=Cn.querySelector(".primary");c.onclick=()=>this.exit(),c.focus(),matchMedia("(pointer:coarse)").matches&&(l.textContent="Hold to spray"),l.onpointerdown=h=>{h.button===0&&(l.setPointerCapture(h.pointerId),this.press(h.pointerId))},l.onpointerup=l.onpointercancel=l.onlostpointercapture=h=>this.stop(h.pointerId),Cn.querySelector("#toggle").onclick=()=>this.source!=null?this.stop():this.press("toggle"),Cn.querySelector("#source").onclick=()=>{this.cancel(),this.host.view()}}catch{this.cancel(),this.host.hint("Wall unavailable. Try again from the forecourt.")}finally{this.pending===n&&(this.pending=null)}}press(e){!["ready","paused"].includes(this.mode)||document.hidden||(this.source=e,this.mode="spraying",this.last=performance.now(),Cn.classList.add("spraying"),Cn.querySelector("#toggle").textContent="Pause spraying",this.host.sound(!0))}stop(e){this.mode!=="spraying"||e!=null&&this.source!==e||(this.source=null,this.mode="paused",this.mist.visible=!1,Cn.classList.remove("spraying"),Cn.querySelector("#toggle").textContent="Start spraying",this.host.sound(!1),this.persist())}persist(){!this.practice&&!this.host.put(this.key,this.progress)&&this.host.hint("Painting kept in memory for this visit only.")}reset(){this.pendingTime=0,this.progress=0,this.plan.seek(0),this.mask.needsUpdate=!0,this.mark.visible=!1,this.persist()}tick(e){if(!this.busy)return;let t=Math.max(0,Math.min(.06,(e-this.last)/1e3));this.last=e;let n=this.e.world.material.uniforms.motion.value===0;if(this.mode==="enter"){if(this.amount=Fo(this.amount+(n?1:t/1.75)),this.amount===1){this.mode="ready";for(let a of Cn.querySelectorAll("button"))a.disabled=!1}return}if(this.mode==="return"){this.amount=Fo(this.amount-(n?1:t/1.35)),this.amount||this.cancel();return}if(this.mode==="complete"){this.time+=t,this.time>.92&&this.exit();return}if(this.mode!=="spraying"||(this.pendingTime=(this.pendingTime||0)+t,this.pendingTime<1/30))return;this.progress=Fo(this.progress+this.pendingTime/16),this.pendingTime=0;let s=this.plan;if(s.seek(Math.floor(this.progress*s.stamps.length)),this.mask.needsUpdate=!0,this.mark.visible=!0,this.complete){this.stop(),this.time=0,this.mode="complete",Cn.querySelector(".paint-bar").hidden=!0,Cn.querySelector("#method").hidden=!0;return}let r=s.stamps[Math.max(0,s.count-1)],o=this.mist.geometry.attributes.position;this.mist.visible=!n;for(let a=0;a<o.count;a++){let c=Math.random()**2,l=.013+c*.09,h=Math.random()*Math.PI*2;o.setXYZ(a,45+(.5-r.x/286)*Nu+l*Math.cos(h),1.2+(.5-r.y/176)*_m+l*Math.sin(h),31.78-c*.24)}o.needsUpdate=!0}exit(){this.stop(),this.mode="return",Cn.querySelector(".paint-bar").hidden=!0}cancel(){this.pending?.abort(),this.pending=null,this.stop(),this.unpin?.(),this.unpin=null,!(!this.busy&&!this.restore)&&(this.restore?.(),this.restore=null,this.mode="idle",Cn.hidden=!0,Cn.replaceChildren(),this.host.finish())}snapshot(){return{mode:this.mode,progress:this.progress,amount:this.amount,stamps:this.plan.count,total:this.plan.stamps.length,coverage:this.plan.mask.reduce((e,t)=>e+(t===255),0),target:this.plan.total,emitting:this.mist.visible}}dispose(){this.cancel(),this.events.abort();for(let e of[this.mark,this.block,this.mist])e.removeFromParent(),e.geometry.dispose(),e.material.dispose();this.mask.dispose(),this.ink.dispose()}};var Ai=(i,e,t)=>Co.smoothstep(t,i,e),Du=14.6,d1=i=>Ai(8.45,9.95,i)*(1-Ai(11.35,12.95,i));function bm(i){return i<=23?3.02+([3,7,11,16,20,23].includes(i)?i-1:i)*.057:i<=25?3.6:i<=30||i===41||i===65?5.1:i===32||i===33||i===47||i>=69&&i<=72?-2:i<=40?5.85+(i-31)*.075:i<=48||i===64?4.45:i===73?6.9:6.48+i%5*.1}function f1(i){let e=[],t=[],n=[.99,.52,.28],s=[.94,.89,.74];function r(c,l,h,d,u=s){e.push(c,.16,l,h,.16,d),t.push(...u,...u)}function o([c,l,h,d],u){r(c,l,h,l,u),r(h,l,h,d,u),r(h,d,c,d,u),r(c,d,c,l,u)}o([.15,.15,55.85,43.85]);for(let c of i.manifest.layout.roads){let[[l,h],[d,u]]=c.line;r(l,h,d,u,n)}for(let[c,l,h,d]of[[19.6,13.6,19.6,26.6],[19.6,26.6,24.4,26.6],[24.4,26.6,24.4,31.25],[36.6,24.4,47.6,24.4],[6.2,31.25,6.2,41.7],[6.2,41.7,31.6,41.7]])r(c,l,h,d,s);for(let c of i.manifest.buildings)o(c.bounds);o([22,19.7,29,25.5],n),o([43.6,31.8,46.4,33.6]);for(let c of[50.06,50.74])r(c,3,c,38,n);for(let c=3;c<38;c+=.7)r(49.88,c,50.92,c);for(let c=2;c<56;c+=2)r(c,.15,c,.53),r(c,43.47,c,43.85);let a=new vt;return a.setAttribute("position",new $e(e,3)),a.setAttribute("color",new $e(t,3)),new hi(a,new sr({vertexColors:!0,transparent:!0,depthWrite:!1}))}function p1(i){let e=new Float32Array(80),t={value:0},n=new Map,s=[],r=`uniform float rise[80];uniform float atlasTime;
 vec3 lift(vec3 p,float oid){float k=rise[int(oid+.5)];if(k<=0.)return vec3(p.x,-4.,p.z);return vec3(p.x,.1+(p.y-.1)*k,p.z);}`;function o(c,l){if(n.has(c))return n.get(c);let h=c.clone();return n.set(c,h),c.uniforms&&(h.uniforms=c.uniforms),h.customProgramCacheKey=()=>`atlas-A-${l}-${c.customProgramCacheKey()}`,h.onBeforeCompile=(d,u)=>{c.onBeforeCompile(d,u),d.uniforms.rise={value:e},d.uniforms.atlasTime=t;let f=r+`
`+d.vertexShader;l==="depth"&&(f=`attribute float oid;
`+f.replace("#include <begin_vertex>","vec3 transformed=lift(position,oid);")),l==="fill"&&(f=f.replace("windPosition(position,wind)","lift(windPosition(position,wind),oid)").replace("gl_Position=projectionMatrix","if(rise[int(oid+.5)]<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}gl_Position=projectionMatrix"),d.fragmentShader=`uniform float atlasTime;
`+d.fragmentShader.replace("gl_FragColor=vec4(mix(c,fogColor","vec3 paper=mix(vec3(.048,.142,.136),vec3(.28,.46,.40),smoothstep(.065,.115,vWorld.y));c=mix(paper,c,smoothstep(2.45,5.15,atlasTime));gl_FragColor=vec4(mix(c,fogColor")),l==="edge"&&(f=f.replace("windPosition(edgeA,edgeWind)","lift(windPosition(edgeA,edgeWind),edgeOid)").replace("windPosition(edgeB,edgeWind)","lift(windPosition(edgeB,edgeWind),edgeOid)").replace("vec3 a=lift","if(rise[int(edgeOid+.5)]<=.01){gl_Position=vec4(3.,3.,3.,1.);return;}vec3 a=lift")),d.vertexShader=f},h}function a(){for(let[c,l,h,d]of s)c.material=l,c.customDepthMaterial=h,c.visible=d;for(let c of n.values())c.dispose()}try{for(let c of[...i.fills,...i.strokes])s.push([c,c.material,c.customDepthMaterial,c.visible]),c.material=o(c.material,c.geometry.attributes.oid?"fill":"edge"),c.customDepthMaterial&&(c.customDepthMaterial=o(c.customDepthMaterial,"depth"))}catch(c){throw a(),c}return{update(c){for(let[l]of s)l.visible=!0;t.value=c;for(let l=0;l<80;l++)e[l]=Ai(bm(l),bm(l)+1.06,c)},dispose:a}}async function Mm(i,e,t,n,s){let r=i.world,o=r.material.uniforms;if(!r.manifest.production?.city)throw Error("Overview unavailable");let a=[o.fogNear.value,o.fogFar.value],c=[],l=n?.block,h=l?.material.vertexShader,d=await r.ensureRoute([[10,22],[46,22]],{signal:s}),u,f,g,v=!1;function p(){if(!v){v=!0;try{g?.(),f?.dispose(),u?.removeFromParent(),u?.geometry.dispose(),u?.material.dispose();for(let[m,x]of c)m.visible=x;l&&g&&(l.visible=!0,l.scale.y=1,l.position.y=0,l.updateMatrixWorld(!0),l.material.vertexShader=h,l.material.needsUpdate=!0),[o.fogNear.value,o.fogFar.value]=a}finally{d()}}}try{let F=function(j){let O=0;for(;O<S.length-2&&N>S[O+1];)O++;let Y=(N-S[O])/(S[O+1]-S[O]);O===S.length-2&&(Y=Y+Y*Y*(1-Y));let $=(O+Y)/(S.length-1);y.getPoint($,U),T.getPoint($,R);let ve=Ai(.75,2,1/j.aspect)*(1-Ai(9,14,N));U.y+=ve*23,U.x-=ve*7;let ce=.02+.55*(1-Ai(11,14,N));j.near!==ce&&(j.near=ce,j.updateProjectionMatrix()),j.position.copy(j.parent.worldToLocal(U)),j.lookAt(R)},z=function(j,O){j&&c.push([j,j.visible,O])},W=function(){f.update(N);let j=Ai(11.4,14.4,N);if(o.fogNear.value=Co.lerp(44,a[0],j),o.fogFar.value=Co.lerp(58,a[1],j),l){let O=Ai(6.2,7.35,N);l.visible=O>0,l.scale.y=O,l.position.y=.065*(1-O)}u.geometry.setDrawRange(0,2*Math.floor(u.geometry.attributes.position.count*.5*Ai(0,3.25,N))),u.material.opacity=1-Ai(3.6,6.4,N);for(let[O,Y,$]of c)O.visible=Y&&N>=$};s.throwIfAborted(),u=f1(r),f=p1(r);let m=i.camera.getWorldPosition(new B),x=i.camera.getWorldDirection(new B).multiplyScalar(5).add(m),b=[[25,45,31],[24,41,32],[23,39,33],[21,35,33],[21,31,33],[19,28,32],[17,23,30],[14,13,24],m.toArray()],_=[[28,0,22],[28,0,22],[28,.8,22],[29,1,23],[30,1,24],[29,1,23],[23,1,20],[15,1.4,16],x.toArray()],S=[0,2.2,3.35,5.85,7.65,9.95,11.35,12.95,Du],E=j=>new ar(j.map(O=>new B(...O)),!1,"centripetal"),y=E(b),T=E(_),U=new B,R=new B,N=0,V=null,q=!1;g=i.borrow(F),r.root.add(u),z(i.life.root,7.65),z(e.root,7.65),z(t?.character.group,7.65),z(t?.decals.group,7.65),z(r.root.getObjectByName("Contemporary documentary typography"),7.65),z(n?.mark,7.65),l&&(l.material.vertexShader=l.material.vertexShader.replace("pos=position;","pos=(modelMatrix*vec4(position,1.)).xyz;"),l.material.needsUpdate=!0);let G={...r.snapshot()};return W(),F(i.camera),{stats:G,get time(){return N},get night(){return d1(N)},get paused(){return q},pause(j){q=j,V=null},tick(j,O){return q||v?!1:(V!==null&&(N=Math.min(Du,O>0?O:N+Math.min(.08,(j-V)/1e3))),V=j,W(),N>=Du)},dispose:p}}catch(m){throw p(),m}}function Sm(){let i="http://www.w3.org/2000/svg",e=document.querySelector("#mark g"),n=e.firstElementChild.getAttribute("d").split(/(?=M(?:130 195|248 193|378 195|490 195|600-15|635 0|773-15))/);e.replaceChildren(...n.map((o,a)=>{let c=document.createElementNS(i,"path");return c.setAttribute("d",o),c.setAttribute("pathLength","1"),c.style.setProperty("--i",a),c}));let s=e.parentNode.cloneNode(!0);s.removeAttribute("id"),document.querySelector(".mast").replaceChildren(s),document.querySelector("#city").insertAdjacentHTML("beforeend",`<g id="elevated" fill="#0c2222" stroke="#85b6a0" transform="translate(730 260) skewY(-12)">${[0,1,2].map(o=>`<g transform="translate(${o*235} 0)"><path d="M0 440V0H230V440ZM-5 13h240v12H-5z"/>${[50,150,250,350].map(a=>`<path transform="translate(0 ${a})" d="M20 0h43v68H20zM94 0h43v68H94zM168 0h43v68h-43zM5 76h218v-26H5zM14 76l120 74h15L29 76M28 51v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25m24-25v25"/>`).join("")}</g>`).join("")}</g>`)}var zn=bn(Tm());function Am(i){let e=document.createElement("div");return e.className="bust",e.innerHTML=`<svg viewBox="0 0 320 360" role="img" aria-label="Illustration of Darryl McCray as an adult" fill="#101d20">
 <defs><pattern id="tweed" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><rect width="9" height="9" fill="#997257"/><path d="M0 0h5v5H0zM5 5h4v4H5z" fill="#352c29"/><path d="M0 7h9M7 0v9" stroke="#efbf87" opacity=".5"/></pattern></defs>
 <circle cx="157" cy="174" r="136" fill="#d26b45"/><path d="M0 360l9-50q4-24 61-38l48-34 105-8 69 48q17 9 28 82"/>
 <path fill="#455752" d="M1 360l12-53 21-14-15 67m18 0 18-75 54-14 28 89m93 0 45-86 13 7-18 79"/>
 <path fill="#e5bf88" d="M286 360l6-74q20 15 28 74M46 311l23-46 38-38 128-5 16 24-18 92-45-33-19 55h-18l15-74-63-1-18 37-10-35z"/>
 <path fill="#ad774f" d="M184 297l43 22 18-75-25 48-17-11m-143 10 23-28 13 7-19 34z"/>
 <g transform="translate(318 0) scale(-1 1)">
 <path d="M65 110Q67 50 163 50T252 151l-8 53-20 36-17 49-71 40-26-62-28-46z"/>
 <path fill="#96563b" d="M80 108Q108 50 211 81L239 135Q266 121 246 173L228 191Q219 228 186 252Q145 279 111 258L83 208 72 151z"/>
 <path fill="#c88254" d="M143 78Q208 87 225 113L208 139 223 158 206 189 190 214 181 243Q149 271 118 250L109 217 143 172 123 154Z"/>
 <path fill="#633831" d="M79 88Q137 62 219 110L164 105 145 123 127 172 103 183 94 205 91 181 79 159 89 214 72 161zM153 171l18 6 20 32-27-24-18 1M230 149q26-28 5 18l-11 9 13-21z"/>
 <path fill="#f3ad70" d="M179 159q21-13 34-5l-24 21zM132 117l21 38-2 17-21-9zM103 225l16 10-3 8zM241 143l6 3-9 11z"/>
 <path d="M81 101q18-20 45-5l-19-1-24 13m68-6q29-14 54 14l-30-10-24 3M85 130q14-24 36-2-15-13-36 2m67 6q21-28 45 2-19-16-45-2"/>
 <path fill="#f1d0a2" d="M88 129q14-13 30 0-16 6-30 0m67 6q16-13 37 2-20 6-37-2"/>
 <g transform="translate(${i?3:0} 0)"><circle cx="101" cy="127" r="6"/><circle cx="170" cy="133" r="7"/><g fill="#fff4d4"><circle cx="103" cy="125" r="1.8"/><circle cx="172" cy="131" r="2"/></g></g>
 <path d="M88 135q13 13 26 2-10 7-26-2M151 142q25 14 43 0-16 10-43 0M124 135l-14 28q-5-4-8 2t15 9q9 9 22 2l-16-5-10-6zM140 174q8-10 18 1z"/>
 <path fill="#f6bd80" d="M118 163q10 6 22 2l-6 6-13-2z"/>
 <path d="M90 206q3-20 21-26l-2 4 8-6 16 4 13-2 19 6-4 1q19 8 24 32l-13-14-2 3-11-11-5 3-11-5-6 3-15-4-10 3-2-3z"/>
 <path fill="#4d2926" d="M100 200q18-9 31-2l9-2 35 10q-23 34-52 18z"/>
 <path d="M104 201l25 1 42 4q-34 25-67-5"/><path fill="#f2d6ac" d="M111 202l51 4q-25 13-51-4"/><path fill="#e08764" d="M117 214l18 4 23-4q-20 17-41 0"/>
 <path d="M106 218q16 19 44 10l-12 6-20-2zM104 249q39 35 91-10l-19 21-46 17zM70 101l7 4 2 37-5 8-7-32z"/>
 <g fill="none" stroke="#151e20" stroke-width="6" stroke-linejoin="round"><path d="M70 103Q102 100 131 113L123 138Q119 156 88 148Q72 147 70 103ZM142 116Q174 105 217 116L208 149Q205 165 162 155Q146 153 142 116ZM128 120q8-6 16 3M214 119l26 9"/></g>
 <path fill="#ffefcb" opacity=".6" d="M78 113l12-2-8 18zM152 120l20-4-18 10zM201 126l7-5-5 18z"/>
 <path d="M55 86Q51 47 128 23Q202 6 258 71L251 118Q130 59 75 99Z" stroke="#142123" stroke-width="5" fill="url(#tweed)"/>
 <path d="M53 84Q121 39 232 96L246 117Q122 57 73 100Z"/><path fill="url(#tweed)" d="M61 89Q134 48 242 108L241 113Q132 62 61 96Z"/>
 <path d="M71 69q40-37 96-39m10 0q53 28 59 61" fill="none" stroke="#f2c99d" stroke-width="2"/>
 </g></svg>`,e}var Uu=[[18.8,22.4,21.98,22.4],[37.5,16.3,41.12,16.3],[22.6,31.8,22.35,34.75],[18.8,23.8,20.6,23.8],[45,27.45,45,31.8]],Em=(i,e)=>Math.hypot(i[0]-e[0],i[1]-e[1]);function Cm(i,e,t){let n=i.route(e,t);if(!n)return null;let s=[e,...n.slice(1,-1),[19.6,18.4],[19.6,26.6],[24.4,26.6],[24.4,31.25],[36.6,18.4],[36.6,31.25],[41.2,24.4],t],r=s.map(()=>1/0),o=[],a=new Set(s.keys());for(r[0]=0;a.size;){let l=[...a].reduce((h,d)=>r[h]<r[d]?h:d);if(a.delete(l),!Number.isFinite(r[l]))return null;if(l===s.length-1)break;for(let h of a){let d=r[l]+Em(s[l],s[h]);d<r[h]&&i.clear(s[l],s[h])&&(r[h]=d,o[h]=l)}}let c=[];for(let l=s.length-1;l;l=o[l])c.unshift(s[l]);return[e,...c]}function Rm(i,e){let t=[];for(let c=1;c<e.length;c++){let l=e[c-1],h=e[c],d=Math.ceil(Em(l,h)/.24);for(let u=0;u<d;u++)t.push(l[0]+(h[0]-l[0])*u/d,.135,l[1]+(h[1]-l[1])*u/d)}let[n,s]=e.at(-1);for(let c=0;c<22;c++)t.push(n+.34*Math.cos(c*Math.PI/11),.14,s+.34*Math.sin(c*Math.PI/11));let r=new vt;r.setAttribute("position",new $e(t,3));let o=new ut({uniforms:i.world.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:"uniform float time,motion;varying vec3 p;void main(){p=position;vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp((39.+motion*9.*sin(float(gl_VertexID)*.56-time*6.))/-q.z,2.,14.);}",fragmentShader:`varying vec3 p;${Pt}void main(){float r=length(gl_PointCoord-.5);if(r>.49)discard;gl_FragColor=vec4(mix(vec3(1.,.42,.18),vec3(.28,.09,.045),smoothstep(.27,.37,r)),(1.-fogAt(p))*(1.-smoothstep(.4,.49,r)));}`}),a=new jn(r,o);return a.name="Follow the Ink",i.world.root.add(a),()=>{a.removeFromParent(),r.dispose(),o.dispose()}}var en=parent.attachCity(window),Nm=en.storage,Bo=["Court Graffiti","STOP Sign","School Graffiti","Meet Cornbread","Paint Graffiti"],Pe=i=>document.getElementById(i),yn=Pe("world"),dt=Pe("record"),v1=Pe("parts"),Wu=Pe("cinema"),ku=async i=>{let e=await fetch(i);if(!e.ok)throw Error("Unavailable");return e.json()},zm=i=>new URL(i,document.baseURI).pathname,zu=new Map,Pn=i=>{if(zu.has(i))return zu.get(i);try{return JSON.parse(Nm.getItem("g71.1."+i))}catch{return null}};function $n(i,e){i==="mute"&&en.edit({muted:e}),(i==="cc"||i==="fullCC")&&en.edit({[i]:e}),zu.set(i,e);try{return Nm.setItem("g71.1."+i,JSON.stringify(e)),!0}catch{return!1}}var Et=(i,e)=>Pe(i).onclick=e,Gm=i=>i==="philly"?"01 / Philly Handstyle":"Early New York \xB7 Preview",Vm=new km.default.ForegroundCoordinator,hn=new Om.default.DetourState,ie={state:hn,phase:"opening",id:null,muted:!!Pn("mute"),cc:Pn("cc")!==!1,voiceIntent:!1,bedIntent:!1,epoch:0,menu:{open:!1},get context(){return dt.open},get currentLocation(){return this.id==="philly"?"philadelphia":"new-york"},get started(){return this.phase==="world"},glows:{snapshot:()=>({visible:ie.discovery?.visible(!ie.started||dt.open)||[]})}},ct,Dn,Rn,lt,Ar,Gu,as,ls,Ft,tn,ko,hs,zo,xc,Pr,yc,Er,Uo,Rr,Vu,Hm,Is=!1;function Pi(i){clearTimeout(Vu),Pe("notice").textContent=i,Vu=setTimeout(()=>Pe("notice").textContent="",3e3)}function Oo(i,e,t,n="audio",s={}){let r=new mc({url:zm(i),duration:e,kind:n,title:"Graffiti 71 \xB7 "+n,mediaId:i,...s},{ownerId:"g71"});return r.isOwner=()=>Vm.current===ie&&!document.hidden&&t(),r.element.muted=ie.muted,r.element.controls=!1,r.element.volume=en.prefs().volume,r}var nn,Rs,Pm,Go,Cr=0,Ci=0,cs=!1,qi;function Xu(){qi?.dispose(),qi=null}var Vt=zn.default.journey(Pn("progress.v2")),Wm=()=>ie.started&&!ie.away&&!document.hidden,qo=()=>ie.phase==="atlas"&&!cs&&!ie.away&&!document.hidden,Xm=()=>(Wm()||qo())&&!hn.active&&ie.voiceIntent,qm=()=>(Wm()||qo()&&nn.time>=13)&&(!hn.active||["conclusion","dialogue"].includes(hn.active.kind))&&ie.bedIntent,Ym=()=>nn?.night??Cr;function y1(i,e){let t=Ym();if(t&&(i.setRGB(i.r*(1-t)+.075*t,i.g*(1-t)+.265*t,i.b*(1-t)+.29*t),e.setRGB(e.r*(1-t)+.025*t,e.g*(1-t)+.105*t,e.b*(1-t)+.16*t)),!nn)return;let n=Math.min(1,Math.max(0,(nn.time-11.5)/2.6));for(let s of[i,e])s.r=.028+(s.r-.028)*n,s.g=.09+(s.g-.09)*n,s.b=.09+(s.b-.09)*n}function $m(){let i=Pe("plate");i.textContent=Ci?"\u2600":"\u263E",i.setAttribute("aria-label",Ci?"Switch to daylight":"Switch to night"),i.setAttribute("aria-pressed",String(!!Ci))}function x1(){Ci=1-Ci,$n("night",Ci),$m()}var Ri,_c,Ls=document.createElement("button");Ls.id="guide";Ls.hidden=!0;Pe("hud").append(Ls);function pi(){_c=null,Ri&&(Ri.dispose(),Ri=null,ct.cancelRoute(),Ls.hidden=!0)}Ls.onclick=()=>{pi(),yn.focus()};function _1(){qu(4)}function qu(i){if(pi(),yn.focus(),i===4&&!lt)return Pi("Wall unavailable. Reload to retry.");let e=ct.body.position,t=Uu[i],n=Cm(ct.nav,[e.x,e.z],t.slice(0,2));if(!n)return Pi("Choose a nearby street and try again.");ct.cancelRoute(),Ri={i,path:n,k:0,dispose:Rm(ct,n),last:performance.now()},Ls.hidden=!1,Ls.textContent=`Follow the Ink \xB7 ${Bo[i]}\u3000\xD7`}function b1(i){let e=Ri,t=ct.body.position,n=ct.travelState(),s=Uu[e.i];if(!n.moving&&!n.routePending&&e.k<e.path.length){if(Math.hypot(t.x-e.path[e.k][0],t.z-e.path[e.k][1])>.12)return pi(),Pi("Route interrupted. Select the destination again.");if(++e.k<e.path.length&&!ct.moveTo(...e.path[e.k],!0))return pi(),Pi("Try a nearby street.")}let r=e.k===e.path.length,[o,a]=r?s.slice(2):e.path[e.k],c=ct.look,l=Math.atan2(t.x-o,t.z-a)-c.theta,h=Math.atan2(Math.sin(l),Math.cos(l)),d=n.reduced?1:1-Math.exp(-Math.max(0,i-e.last)/165);e.last=i,c.theta+=h*d,c.phi+=(.94-c.phi)*d,r&&Math.abs(h)<.035&&(pi(),_c=[...zn.default.ids.slice(0,3),"character","trace"][e.i],Pe("near").focus({preventScroll:!0}))}function Nr(){let i=["Court","Station","School","Court","Station yard"],e=zn.default.ids.findIndex(t=>!Vt.done.includes(t));Pe("count").textContent=Vt.done.length+"/5",Pe("next").textContent=e<0?"Philly Handstyle \xB7 Complete":"Next \xB7 "+Bo[e],Pe("dots").innerHTML=zn.default.ids.map(t=>`<i class="${Vt.done.includes(t)?"done":""}"></i>`).join(""),Pe("list").replaceChildren(...Bo.map((t,n)=>{let s=document.createElement("button"),r=Vt.done.includes(zn.default.ids[n]);return s.innerHTML=`<i>${r?"\u2713":"\u25CB"}</i> ${t} <small>${i[n]}</small>`,s.setAttribute("aria-label",`${t}, ${r?"complete":"pending"}, ${i[n]}`),s.onclick=()=>{Pe("follow").open=!1,qu(n)},s})),$n("progress.v2",Vt)}function Zm(i,e){let t=Pr.signal;requestAnimationFrame(()=>requestAnimationFrame(()=>{if(t.aborted||!ie.started||!dt.open||!i.isConnected||document.hidden)return;let n=i.getBoundingClientRect();!n.width||!n.height||n.bottom<=0||n.top>=innerHeight||zn.default.credit(Vt,e)&&Nr()}))}function Yu(){if(!ie.started||ie.id!=="philly"||dt.open||hn.active||lt?.busy||Vt.done.length!==5)return;Wo(),Ju("ending","Philly Handstyle complete"),Ds("conclusion"),Vt.presented=!0,Nr(),dt.innerHTML=`<div class="micro">Part 01 / Philly Handstyle \xB7 Complete</div><h2>Every name leaves a trace.</h2><svg viewBox="0 0 500 42" aria-hidden="true"><path pathLength="1" d="M4 29Q98 5 137 20T245 19T370 18T496 12"/>${[8,132,244,369,492].map((e,t)=>`<circle cx="${e}" cy="${[28,19,19,18,12][t]}" r="5"/>`).join("")}</svg><p>A signature can disappear from a wall and still live in someone\u2019s memory.</p>`,dt.tabIndex=-1,dt.focus(),Pe("hud").hidden=!0;let i=()=>{Is||(dt.close(),en.finish())};Pn("end")?i():Go=setTimeout(()=>{$n("end",!0),i()},2700)}function wc(){clearTimeout(Go),!Vt.presented&&Vt.done.length===5&&(Go=setTimeout(()=>{!document.hidden&&!ie.away&&Yu()},650))}function Vo(i){!i||!i.isOwner()||!i.element.paused||i.pendingPlay||i.play().then(e=>{!e&&!i.disposed&&i.isOwner()&&i.element.paused&&(qo()&&i===Ft&&Sc(!0),Pi("Playback paused. Select Resume to listen."),ie.blocked=!0,Ir())})}function Ir(){Pe("play").textContent=ie.blocked||!ie.bedIntent&&!ie.voiceIntent?"Resume":Ft?.element.ended?"Pause music":"Pause",Pe("mute").textContent=ie.muted?"Sound off":"Sound on",Pe("cc").setAttribute("aria-pressed",String(ie.cc));for(let i of[ko,as,qi,Ft,tn,ls,hs])i&&(i.element.muted=ie.muted);zo?.mute(ie.muted)}function Ns(){Xm()&&!Ft?.element.ended?Vo(Ft):Ft&&!Ft.element.paused&&Ft.pause(),qm()?Vo(tn):tn&&!tn.element.paused&&tn.pause(),Ir()}function Ho(){ie.voiceIntent=ie.bedIntent=!1,hn.active&&(hn.active.intent=!1),Ns()}function Jm(){ie.away=ie.blocked=!1,ie.voiceIntent=!!Ft&&!Ft.element.ended,ie.bedIntent=!!tn,Ns()}function jm(){ie.muted=!ie.muted,$n("mute",ie.muted),Ir()}function Ps(i){ie.phase=i,ie.menu.open=i==="selector",Pe("archive").hidden=!["selector","opening"].includes(i),Wu.hidden=!["intro","loading"].includes(i),Pe("hud").hidden=i!=="world"||!!lt?.busy,yn.inert=i!=="world"||dt.open||!!lt?.busy,i!=="world"?(Pe("near").hidden=!0,Pe("caption").hidden=!0,ct?.suspend()):!document.hidden&&!dt.open&&ct?.activate(),Ns()}function Ds(i){let e=hn.begin(i,Ft?.element.currentTime||0,ie.voiceIntent||ie.bedIntent);return Ns(),i!=="painting"&&ct?.suspend(),e}function Yo(){hn.active&&(hn.finish(hn.active,{restore:!1}),ie.started&&!document.hidden&&!dt.open&&ct?.activate(),Ns())}function Wo(){if(!ct||!ie.id||Rr!==ie.id||!ie.launched)return;let i=ct;$n("pose."+ie.id,[i.body.position.x,i.body.position.z,i.look.theta,i.look.phi]),ie.id==="philly"&&($n("guidance",ie.discovery?.snapshot()),$n("continue",{time:Ft?.element.currentTime||0,ended:!!Ft?.element.ended,bed:tn?.element.currentTime||0}))}function $u(){Pm?.(),Pm=null,as&&(as.element.onended=as.element.onerror=as.element.onvolumechange=null,as.dispose(),as=null),Wu.replaceChildren()}function Km(){for(let i of[Ft,tn,hs])i?.dispose();Ft=tn=hs=null,$u(),ie.voiceIntent=ie.bedIntent=!1}function Zu(){ls?.dispose(),ls=null,zo?.dispose(),zo=null,Pe("line")&&(Pe("line").textContent="",Pe("listen").textContent="Listen \xB7 17 seconds")}function Ei(i=!0){dt.open&&(Pr?.abort(),Pr=null,Zu(),xc=Ar=Gu=null,dt.close(),dt.replaceChildren(),i?Yo():hn.cancel(),yn.inert=!ie.started,i&&ie.started&&!ie.away&&ct.activate(),i&&ie.started&&(yc?.isConnected&&yc.getClientRects().length?yc:yn).focus({preventScroll:!0}),i&&wc())}function Qm(i){if(dt.className==="ending"){i.preventDefault();return}i.preventDefault(),i.stopPropagation(),xc?.active?xc.exit():Gu?.open?Gu.open=!1:Ei()}dt.oncancel=Qm;dt.onkeydown=i=>{i.key==="Escape"&&Qm(i)};function Ju(i,e){Ri&&pi(),yc=document.activeElement,Pr=new AbortController,dt.className=i,dt.setAttribute("aria-label",e),dt.showModal(),yn.inert=!0,Er=null,Pe("near").hidden=!0,ct?.suspend()}function bc(){if(ls){Zu(),Yo(),Pe("listen").textContent="Listen \xB7 17 seconds",Pe("line").textContent="";return}let i=Ds("commentary");ls=Oo("audio/stop.wav",Dn.stop.seconds,()=>hn.owns(i)),Pe("listen").textContent="Stop commentary",ls.subscribe(e=>{hn.owns(i)&&(Pe("line").textContent=ie.cc&&Dn.stop.cues.find(t=>e.time>=t.start&&e.time<t.end)?.text||"",e.ended?bc():["ERROR","BLOCKED"].includes(e.state)&&(Ho(),bc(),Pe("line").textContent="Audio unavailable. Read the transcript below."))}),ls.play()}function M1(){let i=Ds("film"),e="CornBread The Legend and Mural Arts in Philadelphia";dt.innerHTML=`<header>ArtAboveReality \xB7 July 21, 2018<button id="back">Back to artwork</button></header><h2>${e}</h2><p id="status" role="status">Opening YouTube\u2026</p><div id="player"></div><a href="${Iu}" target="_blank" rel="noopener">Watch on YouTube \u2197</a><button id="again">Return to the documentary</button>`,Et("back",()=>{Ei(),Lr(2)}),Et("again",()=>Ei()),Pe("back").focus(),zo=jp(Pe("player"),{id:"lQpUSLcMpX0",language:"en",title:e},{signal:Pr.signal,muted:()=>ie.muted,onEvent:t=>{hn.owns(i)&&(ie.videoEvent=t,t.type==="ready"&&(Pe("status").textContent="Press Play to watch."),t.state===1&&(Pe("status").textContent=""))},onFailure:()=>{hn.owns(i)&&(zo?.dispose(),Pe("player").hidden=!0,Pe("status").textContent="This film is available on the publisher\u2019s channel.")}})}function Lr(i){let e=ie.id==="ny",t=e?Dn.ny[i]:Lu[i];if(!t)return;Ju("record",t.title);let n=Rn?.images.get(Dn.images[i===3?0:i]?.id);if(dt.dataset.format=["paper","street","wall","paper"][i],dt.innerHTML=`<header><span class="micro">Philadelphia\u3000/\u3000${t.place||t.label}</span><button id="back">Return to city \xD7</button></header><div class="spread"><div class="archive-media-stage"><div class="image-viewport"></div></div><section class="rail"><span class="micro">${i===2?"Cornbread / Philly":"Darryl McCray"}</span><h2>${t.title}</h2><small>${t.meta||t.sourceNote}</small><p>${t.text||t.caption}</p>${i===1&&!e?'<button id="listen">\u25B6 Listen \xB7 17 seconds</button><p id="line"></p><a href="audio/stop.txt" target="_blank">Read commentary \u2197</a>':i===2&&!e?'<button id="watch">\u25B6 Cornbread & Mural Arts \xB7 2:14</button>':""}${i===3&&lt?.complete?'<button id="reset">Reset painting\u2026</button>':""}${e?"":'<button id="pauseDoc">Pause documentary</button>'}</section></div>`,Et("back",()=>Ei()),Pe("back").focus(),Pe("pauseDoc")&&Et("pauseDoc",()=>{Ho(),ls&&bc(),Pe("pauseDoc").textContent="Documentary paused"}),Pe("listen")&&Et("listen",bc),Pe("watch")&&Et("watch",M1),i===3&&lt&&!lt.complete){let o=document.createElement("button");o.textContent="Find the wall \xB7 South of the station clock",o.onclick=()=>{Ei(),_1()},dt.querySelector(".rail").append(o)}Pe("reset")&&(Pe("reset").insertAdjacentHTML("beforebegin",'<button id="practice">Practice again</button>'),Et("practice",()=>{Ei();let o=ct.body.position;if(Math.hypot(o.x-45,o.z-27.45)>.45){qu(4),Pi("At the wall, select Paint Graffiti to practice.");return}lt.practice=!0,lt.enter().finally(()=>{lt&&!lt.busy&&(lt.practice=!1)})}),Et("reset",()=>{confirm("Clear the wall and remove this trace from your five discoveries?")&&(lt.practice=!1,lt.reset(),Vt=zn.default.journey(Vt),Vt.generation++,Nr(),Ei())}));let s=dt.querySelector(".archive-media-stage"),r=s.firstChild;if(n){let o=new Image;o.alt=t.alt,o.src=n.url,r.append(o),xc=Jp(s,o,{english:!0,signal:Pr.signal,onEnter:()=>{Zu(),Ds("inspection")},onExit:Yo})}else e?r.innerHTML=`<div style="padding:10%"><span class="stamp">${t.diagram.title}</span><h2>${t.diagram.labels.join("<br>\u2193<br>")}</h2><p>${t.brief}</p></div>`:r.textContent="Original unavailable. This reproduction is restricted to local review. Reload to retry.";if(n&&i<3&&!e){let o=r.querySelector("img");o.decode().then(()=>Zm(o,zn.default.ids[i])).catch(()=>{r.textContent="Image unavailable. Reload to retry."})}}function eg(){Ju("dialogue","Cornbread \u2014 editorial conversation"),Ds("dialogue"),Ar=new Dm.default.DialogueState(gc);function i(){let e=Ar.snapshot(),t=gc.topics.find(s=>s.id===e.topic);dt.innerHTML=`<section><header><h2>Cornbread</h2><button id="back">Return to city \xD7</button></header><small>An illustrated conversation inspired by Darryl McCray\u2019s story.</small>${t?`<p class="question">${e.segment?t.followup:t.question}</p>`:""}<p tabindex="-1">${e.text}</p><div class="choices"></div></section>`,dt.prepend(Am(t)),Et("back",()=>Ei());let n=(s,r)=>{let o=document.createElement("button");o.textContent="\u203A  "+s,o.onclick=()=>{r(),i()},dt.querySelector(".choices").append(o)};if(t)n(e.segment?"Another question":t.followup,()=>Ar.next()),n("Back",()=>Ar.back()),Zm(dt.querySelector("[tabindex]"),zn.default.ids[3]);else for(let s of gc.topics)n(s.question,()=>Ar.choose(s.id));dt.querySelector("[tabindex]").focus()}i()}function Xo(){if(!ie.launched)return en.home();pi(),Xu(),nn?.dispose(),nn=null,Rs?.abort(),Rs=null,cs=!1,Pe("sequence").hidden=!0,clearTimeout(Go),clearTimeout(Hm),ko?.dispose(),ko=null,ie.epoch++,lt?.cancel(),Ei(!1),$u(),Wo(),Ps("selector"),Pe("archive").className="",Pe("opening").hidden=!0,v1.hidden=!1;let i=Rr&&ie.id===Rr&&!Uo&&ie.launched;if(Pe("selection").innerHTML=`<span class="micro">Part 01</span><button id="philly" class="headline">PHILLY<br>HANDSTYLE<small>Philadelphia \u2014 Late 1960s / Early 1970s</small><strong>${i?"Replay introduction":"Enter Philadelphia"} <span>\u2197</span></strong></button>
 ${i?`<button class="primary" id="return">Resume Philadelphia \u2197</button><details><summary>Discoveries \xB7 Open directly</summary>${Bo.slice(0,3).map((e,t)=>`<button data-doc="${t}">${e}</button>`).join("")}<button id="talk">Meet Cornbread</button><button id="study">Paint Graffiti \xB7 Study</button></details>`:""}
 <div class="links">${i?'<button id="local">Nearby streets</button><button id="help">Help & settings</button><button id="replay">Replay narration</button>':""}<button id="sound">${ie.muted?"Enable sound":"Mute sound"}</button><button id="credits">Credits</button><button id="fullCC" aria-pressed="${!!Pn("fullCC")}">Reveal captions \xB7 ${Pn("fullCC")?"On":"Auto"}</button></div>`,Pe("archive").dataset.city="philly",Pe("captionCity").textContent="Philadelphia / Brewerytown",Et("philly",en.restart),Et("fullCC",()=>{let e=!Pn("fullCC");$n("fullCC",e),Pe("fullCC").setAttribute("aria-pressed",String(e)),Pe("fullCC").textContent="Reveal captions \xB7 "+(e?"On":"Auto")}),Et("sound",()=>{jm(),Pe("sound").textContent=ie.muted?"Enable sound":"Mute sound"}),Et("credits",()=>{dt.className="credits",dt.setAttribute("aria-label","Credits"),dt.innerHTML=`<header><span class="micro">Graffiti 71 / Credits</span><button id="back">Close \xD7</button></header><h2>Philly Handstyle</h2><p>This illustrated Philadelphia brings different places and years together. The adult portrait and third-person replies interpret McCray\u2019s story. They are not a transcript.</p>
 <a href="audio/philly.txt" target="_blank">Philadelphia narration transcript \u2197</a><a href="audio/stop.txt" target="_blank">STOP commentary transcript \u2197</a>
 <h3>On film</h3><p>CORNBREAD Lives \xB7 Mass Appeal, 2016. Private screening with draft English captions.</p><a href="${Iu}" target="_blank">CornBread The Legend and Mural Arts in Philadelphia \xB7 ArtAboveReality, 2018 \u2197</a>
 <h3>Art and neighborhood histories</h3><a href="${mm}" target="_blank">WHYY \xB7 Brewerytown memories, 2020 \u2197</a><a href="https://www.paradigmarts.org/collections/cornbread" target="_blank">Darryl \u201CCornbread\u201D McCray \xB7 Paradigm Gallery \u2197</a>${Lu.map(e=>`<h4>${e.title}</h4><p>${e.note}</p><a href="${gm+e.record}" target="_blank">Temple University \xB7 ${e.record} \u2197</a>`).join("")}
 <h3>Sound and lettering</h3><p>Original score and sound design for Graffiti 71. English narration and commentary use synthetic voices. Voice software and weights: MIT and Apache 2.0. Source Sans 3 and Source Serif 4 by Adobe \xB7 SIL Open Font License.</p><small>Private review only. Artwork and film reproduction rights remain with their respective owners.</small>`,dt.showModal(),dt.scrollTop=0,Et("back",()=>dt.close())}),!i&&Pn("continue")&&(Pe("selection").insertAdjacentHTML("afterbegin",'<button class="primary" id="continue">Resume Philadelphia</button>'),Et("continue",()=>Mc("philly",!0))),i){let e=()=>{Ps("world"),yn.focus(),wc()};Et("return",e),Pe("return").insertAdjacentHTML("afterend",'<button id="exitCity">Main Menu</button>'),Et("exitCity",en.home);for(let n of document.querySelectorAll("[data-doc]"))n.onclick=()=>{e(),Lr(+n.dataset.doc)};let t=n=>{Ps("world"),yn.focus(),Ds("settings"),Pe(n==="places"?"place-dialog":"help-dialog").addEventListener("close",()=>{hn.active?.kind==="settings"&&Yo()},{once:!0}),Pe(n).click(),ct.activate()};Et("help",()=>t("settings")),Et("local",()=>t("places")),Pe("talk")&&(Et("talk",()=>{e(),eg()}),Et("study",()=>{e(),Lr(3)}),Et("replay",()=>{e(),Ft.seek(0),Jm()}),Vt.done.length===5&&(Pe("return").insertAdjacentHTML("afterend",'<button id="reviewEnd">View conclusion</button>'),Et("reviewEnd",()=>{e(),Yu()})),Pe("selection").insertAdjacentHTML("beforeend",'<button id="restartPart">Restart part & clear traces\u2026</button>'),Et("restartPart",()=>{if(confirm("Clear all five discoveries and the painting?")){lt&&(lt.practice=!1,lt.reset());let n=Vt.generation+1;Vt=zn.default.journey(null),Vt.generation=n,Nr(),$n("pose.philly",null),$n("continue",null),ie.id=null,Rr=null,Mc("philly")}}))}(Pe("return")||Pe("philly")).focus({preventScroll:!0}),Pe("archive").scrollTop=0}async function S1(i,e,t){let n=zm(i==="philly"?"world-city/world.json":"world-new-york-05/world.json");if(ct?Rr!==i&&await ct.replaceLocation(n):ct=await _u(yn,{manifestUrl:n,encounters:tg,atmosphere:Ym,sky:y1,blocked:()=>!(ie.started||ie.phase==="atlas")||dt.open||cs}),ie.engine=ct,Rr=i,ct.suspend(),e!==ie.epoch)return;ie.productionScene=$p(ct,{registry:null});let s=i==="philly"&&!t,r=s?ct.world.manifest.layout.entry.slice():Pn("pose."+i);if(s&&(r[3]*=Math.PI/180),Array.isArray(r)&&r.length===4&&r.every(Number.isFinite)&&ct.nav.sample(...r)){let h=await ct.world.ensureRoute([r.slice(0,2)]);try{await ct.effects.prepareFieldAt(...r.slice(0,2)),ct.setPose(...r)}finally{h()}}if(e!==ie.epoch||i==="ny")return;let o=ct.world.material;o.userData.lit||(o.vertexShader=o.vertexShader.replace("vNight=nightColor;",`vNight=nightColor*vec3(.86,1.03,1.09);
   if(distance(day,vec3(.165,.384,.4))<.055){
    float lit=step(.6,nightColor.r)+step(.62,fract(oid*.618));
    vNight=mix(vec3(.12,.32,.37),vec3(1.,.72,.35),min(1.,lit));
   }`),o.userData.lit=!0,o.needsUpdate=!0);let a=Rn={p:ie,scope:new Bm.default.ResourceScope,config:{enhancement:Dn},images:new Map,state:hn,preview:ie.preview};if(Object.assign(Dn.display["transit-passage"],{origin:[41.12,1.96,16.3],height:1.62,roadside:!0}),a.character=new pc(a),a.character.update(performance.now()),a.decals=new fc(a),ie.discovery=new Fm.default.DiscoveryGuidance({subjectIds:Dn.images.map(h=>h.id)},Pn("guidance")),!a.preview)return;let{signal:c}=a.scope.controller,l=async h=>{let d=await fetch("/__private/cornbread/"+h.filename,{signal:c});if(!d.ok)throw Error();let u=await d.blob();if(u.type!=="image/webp"||u.size>4e6||Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",await u.arrayBuffer())),f=>f.toString(16).padStart(2,"0")).join("")!==h.sha256)throw Error();c.aborted||a.images.set(h.id,{url:URL.createObjectURL(u)})};if(await Promise.allSettled([a.decals.load(),...Dn.images.map(l)]),e===ie.epoch&&a.decals.items.size===3&&a.images.size===3)try{let h=await ku("/__private/g71/guides.json");h.digest=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(h.paths)))),d=>d.toString(16).padStart(2,"0")).join(""),e===ie.epoch&&(lt=new vc(ct,a.decals.items.get(Dn.images[0].id),h,{start:w1,finish:T1,sound:A1,get:Pn,put:$n,hint:Pi,blocked:()=>!ie.started||dt.open||document.hidden,view:()=>Lr(3)}))}catch(h){console.warn(h.message),Pi("Painting study unavailable.")}}function Hu(){if(lt?.dispose(),lt=null,Rn){Rn.character.dispose(),Rn.decals.dispose(),Rn.scope.dispose();for(let i of Rn.images.values())URL.revokeObjectURL(i.url);Rn=null}ie.productionScene?.dispose(),ie.productionScene=null,ie.discovery=null}function Ou(i){Wu.innerHTML=`<article><span class="micro">${Gm(ie.id)}</span><h2>${i}</h2><button id="all">All parts</button></article>`,Et("all",Xo)}function Mc(i,e=!1){if(ie.launched)return en.restart();if(Uo){let o=++ie.selection;Uo.then(()=>{ie.selection===o&&!Is&&ie.menu.open&&Mc(i,e)});return}Wo(),Hu(),Km(),ie.id=i,ie.launched=!1,ie.away=ie.blocked=!1;let t=++ie.epoch;Ps("loading"),Ou("Opening the streets\u2026");let n=Uo=S1(i,t,e).then(()=>!0,()=>!1).finally(()=>{Uo=null,ie.phase==="selector"&&(Hu(),ie.id=null,Xo())}),s=!1;async function r(){if(s||t!==ie.epoch)return;s=!0,$u(),Ps("loading"),Ou("Opening the streets\u2026");let o=await n;if(ie.epoch!==t)return;if(!o){Ou("The city couldn\u2019t load. Try again from Story.");return}i==="philly"&&(Ft=Oo("audio/philly.wav",Dn.voice.seconds,Xm),tn=Oo("audio/southbound.wav",void 0,qm),tn.element.loop=!0,tn.element.volume=0,Ft.subscribe(c=>{c.ended&&(ie.voiceIntent=!1,Ir()),c.state==="ERROR"&&Pi("Narration unavailable. The transcript is in Credits.")}),e||(ie.voiceIntent=ie.bedIntent=!0));let a=()=>{if(!(t!==ie.epoch||ie.launched)){if(Pe("cityTitle").hidden=!0,Xu(),nn?.dispose(),nn=null,cs=!1,Rs?.abort(),Rs=null,Pe("sequence").hidden=!0,Cr=0,Ci=+(Pn("night")===1),$m(),ct.refreshPlate(),ie.launched=!0,e||Wo(),en.note("streets"),Pe("part").textContent=Gm(i),Pe("transport").hidden=i==="ny",Pe("follow").hidden=i==="ny",Pe("follow").open=!1,Ps("world"),yn.focus(),i==="philly"){Vt=zn.default.journey(Pn("progress.v2"),lt?.snapshot()),Nr(),wc(),hs=Oo("audio/spray.wav",void 0,()=>lt?.mode==="spraying"),hs.element.loop=!0;let c=Ft;if(e&&Vt.presented){Pe("hud").hidden=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>{!Is&&t===ie.epoch&&Yu()}));return}if(e){let l=Pn("continue");Promise.all([Ft.ready,tn.ready]).then(()=>{c!==Ft||ie.away||t!==ie.epoch||(Ft.seek(l.ended?Dn.voice.seconds:l.time),tn.seek(l.bed),ie.voiceIntent=!l.ended,ie.bedIntent=!0,Ns())}).catch(()=>Pi("Select Resume to listen."))}}Ir(),setTimeout(()=>Pe("guidance").classList.add("quiet"),5200)}};if(ct.freezeLife(en.prefs().motion),Pe("motion").checked=en.prefs().motion,Pe("motion").addEventListener("change",()=>en.edit({motion:Pe("motion").checked})),i==="ny"||e||ct.snapshot().reduced||matchMedia("(prefers-reduced-motion:reduce)").matches){a();return}Rs=new AbortController;try{let c=await Mm(ct,ie.productionScene,Rn,lt,Rs.signal);if(t!==ie.epoch){c.dispose();return}nn=c,ie.enterCity=a,cs=document.hidden||ie.away,Ps("atlas"),Pe("sequence").hidden=!1,qi=Oo("audio/atlas.wav",14.6,()=>t===ie.epoch&&qo()),qi.element.volume=.16,Et("skipAtlas",a),Et("toParts",Xo),Pe("skipAtlas").focus(),Et("atlasPause",()=>Sc(!cs)),Sc(cs)}catch(c){t===ie.epoch&&(console.warn(c),a())}}r()}function Sc(i){nn&&(cs=i,nn.pause(i),Pe("atlasPause").textContent=i?"Resume":"Pause",i?(qi?.pause(),ct.suspend()):(ie.away=ie.blocked=!1,ie.voiceIntent=ie.bedIntent=!0,Vo(qi),ct.activate()),Ns())}function w1(){Ri&&pi(),lt.practice&&(lt.progress=0,lt.plan.seek(0),lt.mask.needsUpdate=!0,lt.mark.visible=!1),Ds("painting"),Pe("hud").hidden=!0,yn.inert=!0}function T1(){lt.practice&&(lt.practice=!1,lt.progress=1,lt.plan.seek(lt.plan.stamps.length),lt.mask.needsUpdate=!0,lt.mark.visible=!0),Vt=zn.default.journey(Vt,lt.snapshot()),Nr(),Yo(),Pe("hud").hidden=!ie.started,yn.inert=!ie.started,ie.started&&yn.focus(),wc()}var Im;function A1(i){if(clearTimeout(Im),!hs)return;let e=hs;if(i)e.element.volume=.58*en.prefs().volume,Vo(e);else{let t=()=>{e.disposed||(e.element.volume=Math.max(0,e.element.volume-.15),e.element.volume>0?Im=setTimeout(t,15):e.pause())};t()}}var Bu=0,tg={pick(i,e){if(Er=null,ie.guidanceHovered=null,!ct||!ie.started||dt.open||lt?.busy)return null;e=ie.productionScene?.pick(i,e)||e,e=Rn?.decals.occluder(i,e)||e;let t=lt?.pick(i,e);if(t)return Er=t.encounterId,t;let n=Rn?.character.pick(i,e);if(n)return Er="character",n;let s=ct.world.manifest,r=Rn?.decals.world?Rn.decals.pick(i,e):Um.default.pickFeature(i,e,s.subjects,s.objects);return r?(Er=ie.guidanceHovered=r.id,{...e,ground:!1,inspectable:!0,encounterId:r.id}):e?{...e,inspectable:!1,encounterId:null}:null},activate(i){if(!ie.started||dt.open||lt?.busy)return;if(i==="trace")return lt.complete?Lr(3):lt.enter();if(["character","cornbread-character"].includes(i))return eg();let e=(ie.id==="ny"?Dn.ny:Dn.images).findIndex(t=>t.id===i);e>=0&&(ie.discovery?.reach(i),Lr(e))},update(i){if(!ct)return;if(nn){ie.productionScene?.update(i);let s=nn.tick(i,Ft?.element.currentTime);Pe("sequence").classList.toggle("late",nn.time>4),nn.time>=13&&qi&&(qi.element.volume=en.prefs().volume*.16*Math.max(0,(14.6-nn.time)/1.6),ie.blocked||Vo(tn)),s&&R1(i);return}if(!ie.started)return;if(Cr!==Ci){let s=ct.world.material.uniforms.motion.value?Math.min(.1,(i-Bu)/1e3)/1.35:1;Cr+=Math.sign(Ci-Cr)*Math.min(Math.abs(Ci-Cr),s)}ie.productionScene?.update(i),lt?.tick(i),Rn?.character.update(i),Rn?.decals.highlight(i);let e=ct.body.position;ie.discovery?.tick(Math.min(.1,(i-Bu)/1e3),{active:!dt.open&&!lt?.busy,position:[e.x,e.z],subjects:ct.world.manifest.subjects}),Bu=i,ie.productionScene?.guidance.update(ie.glows.snapshot().visible),Ri&&b1(i);let t=_c||Er||(lt&&Math.hypot(e.x-45,e.z-28)<3?"trace":Rn&&Math.hypot(e.x-20.6,e.z-23.8)<3?"character":null),n=Pe("near");if(n.hidden=!t||!!lt?.busy||dt.open||!!Ri,!n.hidden){let s=t==="trace"?lt.complete?"Paint Graffiti \xB7 View":"PAINT GRAFFITI \xB7 Click to begin":t==="character"?"Meet Cornbread":Bo[zn.default.ids.indexOf(t)];(n.dataset.target!==t||n.textContent!==s)&&(n.dataset.target=t,n.textContent=s),_c&&document.activeElement===yn&&n.focus({preventScroll:!0})}}};function Dr(){if(Vt.presented&&dt.className==="ending"){Ho();return}ie.away=!0,Sc(!0),Ho(),as?.pause(),ko?.pause(),hs?.pause(),lt?.cancel(),Ei(!1),Wo(),!Is&&ie.started&&!document.hidden&&!ct.renderer.getContext().isContextLost()&&ct.activate()}ie.selection=0;yn.addEventListener("pointerdown",pi);window.addEventListener("blur",pi);window.addEventListener("keydown",i=>{Ri&&i.key==="Escape"&&(i.stopImmediatePropagation(),pi(),yn.focus())},!0);ie.pause=Dr;ie.dispose=()=>{Is||(Is=!0,ie.epoch++,clearInterval(E1),clearTimeout(Hm),Dr(),Xu(),nn?.dispose(),nn=null,Rs?.abort(),clearTimeout(Go),Hu(),Km(),ko?.dispose(),ct?.dispose(),ie.onReleased?.("exit"))};Vm.claim(ie);Sm();Et("plate",x1);Pe("light").hidden=!0;Pe("follow").querySelector("summary span").textContent="Follow the Ink";Et("near",()=>tg.activate(Pe("near").dataset.target));Et("menu",Xo);Et("mute",jm);Et("play",()=>ie.blocked||!ie.bedIntent&&!ie.voiceIntent?Jm():Ho());Et("cc",()=>{ie.cc=!ie.cc,$n("cc",ie.cc),Ir()});window.addEventListener("blur",()=>queueMicrotask(()=>{document.hasFocus()||Dr()}));document.addEventListener("visibilitychange",()=>{document.hidden&&Dr()});window.addEventListener("pagehide",Dr);yn.addEventListener("webglcontextlost",Dr);window.addEventListener("keydown",i=>{i.key!=="Escape"||dt.open||document.querySelector("dialog[open]")||(lt?.busy?lt.exit():Pe("follow").open?Pe("follow").open=!1:ie.started||ie.phase==="intro"||nn?Xo():ie.phase==="selector"&&Pe("return")?.click())});var E1=setInterval(()=>{if(tn&&!tn.element.paused){let t=tn.element.volume,n=en.prefs().volume*(ie.voiceIntent?.19:.41);Math.abs(t-n)>.001&&(tn.element.volume=t+(n-t)*(n<t?.6:.09))}let i=(ie.started&&ie.cc||qo()&&(Pn("fullCC")||ie.muted))&&!hn.active&&Ft&&!Ft.element.paused?Dn.voice.cues.find(t=>Ft.element.currentTime>=t.start&&Ft.element.currentTime<t.end)?.text:"",e=Pe("caption");if(e.hidden=!i,e.textContent!==(i||"")&&(e.textContent=i||""),dt.open&&i){if(!dt.querySelector(".sub")){let t=document.createElement("div");t.className="sub",dt.append(t)}dt.querySelector(".sub").textContent=i,e.hidden=!0}else dt.querySelector(".sub")?.remove()},90);Object.defineProperties(ie,{atlas:{get:()=>nn},progress:{get:()=>Vt}});var C1=td(Pe("cityTitle"));for(let i of Pe("cityTitle").children)i.innerHTML="<span>PHILADELPHIA</span>";var Lm=!1;function R1(i){Lm||(Lm=!0,en.note("print"),Pe("cityTitle").hidden=!1);let e=Ft.element.currentTime-14.6;C1(25+e,!1),(e>=6.42||Ft.element.ended)&&(Pe("cityTitle").hidden=!0,ie.enterCity())}function P1(i){let e=en.prefs();ie.cc=e.cc??!0,ie.muted=e.muted,$n("fullCC",e.fullCC),Pe("opening").hidden=!0,Mc("philly",!!(i&&Pn("continue")))}Promise.all([ku("edition.json"),ku("/__private/cornbread/status")]).then(([i,e])=>{Dn=i,ie.preview=!!e?.enabled,en.ready({start:P1,dispose(){clearTimeout(Vu),ie.dispose(),ct?.renderer.forceContextLoss()},released:()=>({disposed:Is})})});en.measure&&(window.__g71={app:ie,get engine(){return ct},get trace(){return lt},snapshot:()=>({phase:ie.phase,voice:Ft?.snapshot(),bed:tn?.snapshot(),progress:Vt,trace:lt?.snapshot(),world:ct?.snapshot()})});
/*! Bundled license information:

three-modern/build/three.core.js:
three-modern/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
