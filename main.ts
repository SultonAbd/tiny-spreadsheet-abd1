import{mkdirSync as k,readdirSync as d,readFileSync as r,writeFileSync as w}from'node:fs';
const{env:e}=process,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const isE=v=>v?.e,fin=x=>isFinite(x)?x:U;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cl=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>isE(v)?v:typeof v!=='string'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NT.exec(v));
const nT=n=>''+ +n.toPrecision(15);
const toT=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':nT(v);
const toB=v=>typeof v==='boolean'?v:isE(v)?v:v===null?false:typeof v==='number'?!!v:({TRUE:true,FALSE:false})[v.toUpperCase()]??V;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const bl=(v,t)=>v===null?(typeof t==='number'?0:typeof t==='string'?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const T=Date.UTC(1899,11,30);
const parse=s=>{const ts=[...s.matchAll(TK)];let i=0;const op=v=>ts[i]&&ts[i][5]===v;const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5])){const o=ts[i++][5];a=['b',o,a,nx()];}return a;};const prim=()=>{const t=ts[i++];if(t[1]!=null)return['l',+t[1]];if(t[2]!=null)return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]!=null){const p=t[3].replaceAll('$','').split(':'),a=cl(p[0]),b=p[1]?cl(p[1]):a;return p[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]];}if(t[4]!=null){const w=t[4].toUpperCase();if(op('(')){i++;const g=[];while(!op(')')){g.push(cmp());if(!op(','))break;i++;}i++;return['f',w,g];}return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['n',w];}const e=cmp();i++;return e;};const un=()=>(op('-')||op('+'))?['u',ts[i++][5],un()]:prim();const pc=()=>{let a=un();while(op('%')){i++;a=['u','%',a];}return a;};const cmp=bin(bin(bin(bin(bin(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp();};
const wb=text=>{
const M=[],fo=[];
for(const m of text.matchAll(/([A-Z]\d+)\t([^\n]*)/g)){const ref=m[1],s=m[2],c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r,f:ref};if(s[0]==='='){x.a=parse(s.slice(1));fo.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M[r*32+c]=x;}
const F=M.filter(x=>x&&x.a);
const named=(n,o=[])=>{const k=n[0];if(k==='r'){const g=M[n[2]*32+n[1]];if(g&&g.a)o.push(g);}else if(k==='g'){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}else if(k==='b'){named(n[2],o);named(n[3],o);}else if(k==='u')named(n[2],o);else if(k==='f')for(const a of n[2])named(a,o);return o;};
const circ=new Set();
for(const f of F){const seen=[f],st=named(f.a);while(st.length){const w2=st.pop();if(w2===f){circ.add(f);break;}if(!seen.includes(w2)){seen.push(w2);st.push(...named(w2.a));}}}
const val=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const rc=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of cells(q)){if(isE(v))return v;typeof v==='number'&&o.push(v);}else{const v=toN(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const look=(v,l,t)=>{let f=-1;const rv=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rv)continue;const o=ord(x,v);if(!t){if(!o)return k;}else if(t*o<=0)f=k;else break;}return f;};
const wn=x=>{const v=toN(ev(x));return isE(v)?v:Math.trunc(v);};
const sm2=x=>{let s=0;for(const v of x)s+=v;return s;};
const ex=(x,h)=>{let m=x[0];for(const v of x)if(h?v>m:v<m)m=v;return m??0;};
const CN={IF:[2,3],VLOOKUP:[3,4],INDEX:[2,3],MATCH:[2,3],LEFT:[1,2],RIGHT:[1,2],LEN:[1,1],DATE:[3,3],YEAR:[1,1],MONTH:[1,1],DAY:[1,1]};
const cn=v=>typeof v==='number'?1:typeof v==='boolean'||typeof v==='string'&&!isE(toN(v))?1:0;
const ag=(f,a)=>{const x=nums(a);return isE(x)?x:f(x);};
const FN={
SUM:a=>ag(x=>fin(sm2(x)),a),
AVERAGE:a=>ag(x=>x.length?fin(sm2(x)/x.length):D,a),
MIN:a=>ag(x=>ex(x,0),a),
MAX:a=>ag(x=>ex(x,1),a),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q)for(const v of cells(q))n+=typeof v==='number';else n+=cn(ev(x));}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=look(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return val(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return val(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length===3){t=wn(a[2]);if(isE(t))return t;}if(q[3]-q[1]&&q[2]-q[0])return A;const k=look(v,cells(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cells(q):[ev(x)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const y=wn(a[0]);if(isE(y))return y;const m=wn(a[1]);if(isE(m))return m;const d=wn(a[2]);if(isE(d))return d;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-T)/864e5;return s<61||s>2958465||s!==s?U:s;},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
};
const side=(a,l)=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(t.length-n);};
const part=(a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(T+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];};
const ev=n=>{const k=n[0];if(k==='l')return n[1];if(k==='r')return val(n[1],n[2]);if(k==='g')return V;if(k==='n')return N;if(k==='u'){const v=ev(n[2]);if(n[1]==='%'){const x=toN(v);return isE(x)?x:x/100;}if(n[1]==='+')return v;const x=toN(v);return isE(x)?x:x===0?0:-x;}if(k==='f'){const f=FN[n[1]],c=CN[n[1]];if(!f)return N;if(c&&(n[2].length<c[0]||n[2].length>c[1]))return V;return f(n[2]);}return bn(n[1],ev(n[2]),ev(n[3]));};
const bn=(op,a,b)=>{if(op==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t;}if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;if(op==='/')return y===0?D:fin(x/y);if(op==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return isNaN(p)?U:fin(p);}return fin(op==='+'?x+y:op==='-'?x-y:x*y);};
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v===null?'0':''+v;
return fo.map(x=>`${x.f}\t${fmt(val(x.c,x.r))}\n`).join('');
};
for(const id of d(I).sort()){k(O+'/'+id,{recursive:true});w(O+'/'+id+'/values.txt',wb(r(I+'/'+id+'/workbook.txt','utf8')));}
