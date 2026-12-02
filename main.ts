import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',
[V,D,G,M,H,P,Y]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c})),
isE=v=>v instanceof Object,
fi=x=>isFinite(x)?x:(()=>{throw P})(),
cv=s=>[s.charCodeAt()-64,+s.slice(1)],
ct=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s,
dd=(y,m,d)=>new Date(0).setUTCFullYear(y,m,d)/864e5,EP=dd(1899,11,30),
{min:mn,max:mx}=Math,
X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([\w.]+)|([<>=][=>]?|[-+*/^&(),%]))/,
OP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const Q=s=>{let i=0,cu,w;const rf=[];
const nx=()=>{const m=X.exec(s.slice(i));if(!m)return cu=null;i+=m[0].length;cu=m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[1,m[3].replace(/\$/g,'')]:m[4]?(w=m[4].toUpperCase())=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[2,w]:[3,m[5]]},
is=v=>cu&&cu[0]==3&cu[1]==v,ex=v=>{if(!is(v))throw 0;nx()};
const pr=()=>{const x=cu;nx();if(!x)throw 0;
if(x[0]==0)return x;
if(x[0]==1){const z=x[1].split(':'),p=cv(z[0]);let g=[1,p[0],p[1]];if(z[1]){const q=cv(z[1]);g=[2,mn(p[0],q[0]),mn(p[1],q[1]),mx(p[0],q[0]),mx(p[1],q[1])]}rf.push(g);return g}
if(x[0]==2){if(is('(')){nx();const a=[];for(;!is(')');){a.push(pe(1));if(!is(','))break;nx()}ex(')');return[6,x[1],a]}return[3,x[1]]}
if(x[1]=='('){const e=pe(1);ex(')');return e}throw 0},
pe=p=>{let a;if(is('-')||is('+')){const o=cu[1];nx();a=pe(6);if(o=='-')a=[4,'-',a]}else a=pr();while(is('%')){nx();a=[5,a]}while(cu&&cu[0]==3&OP[cu[1]]>=p){const o=cu[1];nx();a=[7,o,a,pe(OP[o]+1)]}return a};
nx();const y=pe(1);if(cu)throw 0;return[y,rf]}
const wb=t=>{const cs=t.split('\n').filter(Boolean).map(l=>{const p=l.indexOf('\t');return[l.slice(0,p),l.charCodeAt()-64,+l.slice(1,p),l.slice(p+1)]});const at=[];
for(const q of cs){const f=q[3][0]=='=';const r=f?Q(q[3].slice(1)):[];at[q[2]*32+q[1]]=[f,r[0],r[1],f?null:ct(q[3])]}
const reach=x=>{const s=new Set(),st=[x];let h=0;const ad=g=>{if(g?.[0]){if(g===x)h=1;else if(!s.has(g)){s.add(g);st.push(g)}}};while(st.length*!h){const u=st.pop();for(const n of u[2]){if(n[0]==1)ad(at[n[2]*32+n[1]]);else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(at[r*32+c])}}return h},
NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
n2=v=>{if(typeof v!='string'){if(isE(v))throw v;return +v||0}const m=NT.exec(v);if(!m)throw V;return+m[1]/(m[2]?100:1)},
t2=v=>{if(isE(v))throw v;return typeof v=='number'?+v.toPrecision(15)+'':typeof v=='string'?v:v==null?'':v?'TRUE':'FALSE'},
b2=v=>{if(typeof v!='string'){if(isE(v))throw v;return!!v}if(!/^(true|false)$/i.test(v))throw V;return/^true$/i.test(v)},
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
od=(a,b)=>{if(a==null)a=[0,'',false][rk(b)];if(b==null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)},
vl=(c,r)=>{const x=at[r*32+c];if(!x?.[0])return x?x[3]:null;if(x[0]==2)throw Y;if(x[3]==null)x[3]=ev(x[1])??0;return x[3]},
rc=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null,
co=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++){try{o.push(vl(c,r))}catch(e){o.push(e)}}return o},
nm=a=>{const o=[];for(const n of a){if(rc(n)){for(const v of co(rc(n))){if(isE(v))throw v;typeof v=='number'&&o.push(v)}}else o.push(n2(ev(n)))}return o},
lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(typeof x!=typeof v)continue;const o=od(x,v);if(t==0){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
ck=(a,l,h)=>{if(a.length<l|a.length>h)throw V},
gi=a=>Math.trunc(n2(ev(a))),
sd=(a,l)=>{ck(a,1,2);const t=t2(ev(a[0]));const n=gi(a[1]??[0,1]);if(n<0)throw V;return l?t.slice(0,n):n===0?'':t.slice(-n)},
pt=(a,k)=>{ck(a,1,1);const n=gi(a[0]);if(n<61|n>2958465)throw P;const t=new Date((n+EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]},
vq=(a,l,h)=>{ck(a,l,h);const v=ev(a[0]);if(v==null)throw H;const q=rc(a[1]);if(!q)throw V;return[v,q]},
sm=x=>x.reduce((s,y)=>s+y,0),
mm=(a,h)=>{const x=nm(a);return x.length?(h?mx:mn)(...x):0},
FN={
SUM:a=>fi(sm(nm(a))),
AVERAGE:a=>{const x=nm(a);if(!x.length)throw D;return fi(sm(x)/x.length)},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const x of a){if(rc(x)){for(const v of co(rc(x)))typeof v=='number'&&n++;continue}let v;try{v=ev(x)}catch(e){continue}if(v!=null&&(typeof v!='string'||NT.test(v)))n++}return n},
IF:a=>{ck(a,2,3);return b2(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{const[v,q]=vq(a,3,4);const c=gi(a[2]);const p=a[3]?b2(ev(a[3])):true;if(c<1|c>q[3]-q[1]+1)throw c<1?V:G;const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw H;return vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{ck(a,2,3);const q=rc(a[0]);if(!q)throw V;let r=gi(a[1]),c=1;if(a[2])c=gi(a[2]);else if(q[2]==q[4]&q[3]>q[1])c=r,r=1;if(r<1|c<1)throw V;if(r>q[4]-q[2]+1|c>q[3]-q[1]+1)throw G;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const[v,q]=vq(a,2,3);const t=a[2]?gi(a[2]):1;if(q[2]!=q[4]&q[1]!=q[3])throw H;const k=lk(v,co(q),t);if(k<0)throw H;return k+1},
CONCAT:a=>{let s='';for(const x of a){for(const v of rc(x)?co(rc(x)):[ev(x)])s+=t2(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{ck(a,1,1);return t2(ev(a[0])).length},
DATE:a=>{ck(a,3,3);const[y,m,d]=a.map(gi);if(y<1900|y>9999)throw P;const o=y*12+m-1,z=o/12|0,s=dd(z,o%12,d)-EP;if(s<61|s>2958465)throw P;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
ev=n=>{switch(n[0]){case 0:return n[1];case 1:return vl(n[1],n[2]);case 2:throw V;case 3:throw M;case 4:return -n2(ev(n[2]));case 5:return n2(ev(n[1]))/100;case 6:return(FN[n[1]]||(()=>{throw M})())(n[2]);case 7:return bn(n[1],n[2],n[3])}},
bn=(o,x,y)=>{if(o=='&')return t2(ev(x))+t2(ev(y));if(OP[o]==1){const a=ev(x),b=ev(y),r=od(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const u=n2(ev(x)),v=n2(ev(y));if(o=='+')return fi(u+v);if(o=='-')return fi(u-v);if(o=='*')return fi(u*v);if(o=='/'){if(v===0)throw D;return fi(u/v)}const p=u**v;if(p!==p|u===0&v===0)throw P;if(u===0&v<0)throw D;return fi(p)};
for(const x of at)if(x?.[0]==1&&reach(x))x[0]=2;
return cs.map(x=>{if(x[3][0]!='=')return'';let r;try{r=vl(x[1],x[2])}catch(e){r=e}return x[0]+'\t'+(isE(r)?r.e:typeof r=='string'?JSON.stringify(r):typeof r=='boolean'?t2(r):''+(r==null?0:r))+'\n'}).join('')};
fs.readdirSync(I).forEach(id=>{fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))});
