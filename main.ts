import f from'node:fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const E='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}))
const at=s=>(s=s.replace(/\$/g,''),[s.charCodeAt(0)-64,+s.slice(1)])
function P(s){const TK=/\s*((\d+\.?\d*)|("((?:[^"]|"")*)")|(\$?[A-Z]\$?[1-9]\d?\d?)(?!\w|[.(])|([A-Za-z_][\w.]*)|(<[=>]?|>[=]?|=|[-+*/^&(),:%]))/g;let t=[...s.matchAll(TK)],i=0
const o=v=>t[i]?.[7]==v
const b=(n,p)=>()=>{let a=n();while(p.includes(t[i]?.[7]))a=[6,t[i++][7],a,n()];return a}
const q=()=>{let x=t[i++]
if(x[2]||x[3])return[0,x[2]?+x[2]:x[4].replace(/""/g,'"')]
if(x[5]){let a=at(x[5]),b=a;if(o(':')){i++;b=at(t[i++][5])}return[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(x[6]){let w=x[6].toUpperCase();if(!o('('))return w=='TRUE'?[0,!0]:w=='FALSE'?[0,!1]:[2,w];let d=[];for(i++;!o(')');d.push(c()),o(',')&&i++);i++;return[3,w,d]}
let e=c();return i++,e}
const u=()=>{if(o('-')||o('+')){let s=t[i++][7];return s=='+'?u():[4,s,u()]}let a=q();for(;o('%');i++)a=[5,0,a];return a}
const c=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'=<><=>=')
return c()}
const fi=x=>isFinite(x)?x:E[5]
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i
const N=(v,m=NR.exec(v))=>+v===v?v:v==null?0:v.e?v:v===!!v?+v:m?+m[1]/(m[4]?100:1):E[1]
const X=v=>v===v+''?v:v==null?'':v.e?v:v===!!v?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const K=v=>v===!!v?v:v==null?!1:v.e?v:+v===v?v!=0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:E[1]
const k=v=>+v===v?0:v===v+''?1:2
const Or=(a,b)=>{a??=[0,'',!1][k(b)];b??=[0,'',!1][k(a)];let x=k(a),y=k(b);if(x-y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
const T=v=>v.e?v.e:v===!!v?v?'TRUE':'FALSE':v===v+''?JSON.stringify(v):''+v
function W(t){let C={},F=[]
for(let l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),[a,n]=at(r),x={c:a,r:n,f:r}
if(s[0]=='=')x.a=P(s.slice(1)),F.push(x);else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s
C[n<<5|a]=x}
const g=(n,q)=>{n[0]==1?q.push(n):n[0]==3?n[2].forEach(a=>g(a,q)):n[0]==5?g(n[2],q):n[2]&&(g(n[2],q),n[3]&&g(n[3],q))}
for(let f of F){let q=[];g(f.a,q);f.e=q.flatMap(z=>F.filter(y=>y.c>=z[1]&y.c<=z[3]&y.r>=z[2]&y.r<=z[4]))}
const Rc=(a,b,s)=>a==b||a.e.some(w=>!s.has(w)&&Rc(w,b,s.add(w)))
for(let f of F)if(f.e.some(w=>Rc(w,f,new Set)))f.z=1
const Y=(c,r)=>{let x=C[r<<5|c];if(!x?.a)return x?.v??null;if(x.z)return E[6];x.v??=V(x.a)??0;return x.v}
const R=n=>n[0]==1?n:0
const S=q=>{let o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(Y(c,r));return o}
const U=a=>{let o=[];for(let n of a){let q=R(n),z=q?S(q):[N(V(n))];for(let v of z){if(v?.e)return v;if(!q||+v===v)o.push(v)}}return o}
const L=(v,l,t)=>{let f=-1,w=k(v);for(let j=0,x;j<l.length;j++){x=l[j];if(x==null||x.e||k(x)!=w)continue;let p=Or(x,v);if(!t&&!p)return j;if(t)if(p*t<=0)f=j;else break}return f}
const J=(a,l)=>{let t=X(V(a[0]));if(t.e)return t;let n=a[1]?I2(a[1]):1;if(n.e)return n;if(n<0)return E[1];return l?t.slice(0,n):n?t.slice(-n):''}
const Q=(a,k)=>{let n=N(V(a[0]));if(n.e)return n;n=Math.floor(n);if(n<61||n>2958465)return E[5];let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Mm=(a,h)=>{let x=U(a);if(x.e)return x;return x.length?h?Math.max(...x):Math.min(...x):0}
const I2=n=>{let v=N(V(n));return v.e?v:Math.trunc(v)}
const Ag=(a,h)=>{let x=U(a);if(x.e)return x;if(h&&!x.length)return E[0];let s=0;for(let v of x)s+=v;return fi(h?s/x.length:s)}
const FN={
SUM:Ag,
AVERAGE:a=>Ag(a,1),
MIN:Mm,
MAX:a=>Mm(a,1),
COUNT:a=>{let n=0;for(let q of a){let r=R(q);if(r){for(let v of S(r))n+=+v===v}else{let v=V(q);n+=+v===v||v===!!v||v===v+''&&!N(v).e?1:0}}return n},
IF:[2,3,a=>{let c=K(V(a[0]));if(c.e)return c;return c?V(a[1]):V(a[2]??[0,!1])}],
VLOOKUP:[3,4,a=>{let v=V(a[0]);if(v?.e)return v;if(v==null)return E[4];let q=R(a[1]);if(!q)return E[1];let c=I2(a[2]);if(c.e)return c;let p=K(V(a[3]??[0,!0]));if(p.e)return p;if(c<1)return E[1];if(c>q[3]-q[1]+1)return E[2];let j=L(v,S([0,q[1],q[2],q[1],q[4]]),+p);return j<0?E[4]:Y(q[1]+c-1,q[2]+j)}],
INDEX:[2,3,a=>{let q=R(a[0]);if(!q)return E[1];let r=I2(a[1]);if(r.e)return r;let c=1;if(a[2]){c=I2(a[2]);if(c.e)return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r*c<1)return E[1];if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E[2];return Y(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{let v=V(a[0]);if(v?.e)return v;if(v==null)return E[4];let q=R(a[1]);if(!q)return E[1];let t=a[2]?I2(a[2]):1;if(t.e)return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return E[4];let j=L(v,S(q),t);return j<0?E[4]:j+1}],
CONCAT:a=>{let s='';for(let n of a){let q=R(n);for(let v of q?S(q):[V(n)]){let t=X(v);if(t.e)return t;s+=t}}return s},
LEFT:[1,2,a=>J(a,1)],
RIGHT:[1,2,a=>J(a,0)],
LEN:[1,1,a=>{let t=X(V(a[0]));return t.e?t:t.length}],
DATE:[3,3,a=>{let p=a.map(I2),e=p.find(v=>v.e);if(e)return e;let[y,m,d]=p;if(y<1900||y>9999)return E[5];let s=Date.UTC(y,m-1,d)/864e5+25569;return s>60&&s<2958466?s:E[5]}],
YEAR:[1,1,a=>Q(a,0)],
MONTH:[1,1,a=>Q(a,1)],
DAY:[1,1,a=>Q(a,2)]}
function V(n){let k=n[0]
if(k<3)return[n[1],n[1]==n[3]&&n[2]==n[4]?Y(n[1],n[2]):E[1],E[3]][k]
if(k==4||k==5){let v=V(n[2]);let x=N(v);return x.e?x:k==4?-x:x/100}
if(k==3){let F=FN[n[1]],m=n[2].length;if(!F)return E[3];if(F[2]&&(m<F[0]||m>F[1]))return E[1];return(F[2]||F)(n[2])}
let p=n[1],a=V(n[2]),b=V(n[3])
if(p=='&'){let s=X(a),t=X(b);return s.e?s:t.e?t:s+t}
if('+-*/^'.includes(p)){let x=N(a),y=N(b);if(x.e)return x;if(y.e)return y
if(p=='/')return y?fi(x/y):E[0]
if(p=='^'){if(!x)return y?y<0?E[0]:0:E[5];return fi(x**y)}
return fi(eval('x'+p+'y'))}
if(a?.e)return a;if(b?.e)return b;let o=Or(a,b)
return eval('o'+(p=='<>'?'!=':p=='='?'==':p)+'0')}
return F.map(z=>z.f+'\t'+T(Y(z.c,z.r))+'\n').join('')
}
for(let id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:!0}),f.writeFileSync(O+'/'+id+'/values.txt',W(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))
