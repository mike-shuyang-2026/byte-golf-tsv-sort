import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'fs'
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=readdirSync(i)[0]
let rows=readFileSync(i+'/'+f,'utf8').split('\n');if(rows.at(-1)=='')rows.pop()
let key=(r:string)=>r.split('\t')[1]||''
let parts=(s:string)=>s.match(/\d+|./g)||[]
let cmp=(a:string,b:string)=>{let A=parts(a),B=parts(b);for(let k=0;k<Math.min(A.length,B.length);k++){let x=A[k],y=B[k];if(x==y)continue;let xd=/\d/.test(x[0]),yd=/\d/.test(y[0]);if(xd&&yd){let u=x.replace(/^0+/,'')||'0',v=y.replace(/^0+/,'')||'0';if(u.length!=v.length)return u.length-v.length;if(u!=v)return u<v?-1:1;continue}return x[0]<y[0]?-1:1}return A.length-B.length}
rows.sort((a,b)=>cmp(key(a),key(b)))
mkdirSync(o,{recursive:true});writeFileSync(o+'/'+f.slice(0,-3)+'.out',rows.join('\n')+'\n')
