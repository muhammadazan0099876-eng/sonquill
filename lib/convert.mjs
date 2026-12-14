const clean=s=>s.replace(/^\uFEFF/,"").replace(/\r/g,"").trim();
const full=t=>(t.split(":").length<3?"00:":"")+t;
export const srtToVtt=s=>"WEBVTT\n\n"+clean(s).replace(/(\d\d:\d\d:\d\d),(\d{3})/g,"$1.$2")+"\n";
export function vttToSrt(s){const cues=clean(s).split(/\n{2,}/).flatMap(b=>{const l=b.split("\n"),i=l.findIndex(x=>x.includes("-->"));if(i<0||/^(NOTE|STYLE|REGION)/.test(l[0]))return[];const m=l[i].match(/([\d:]+\.\d{3})\s*-->\s*([\d:]+\.\d{3})/);if(!m)return[];return[`${full(m[1])} --> ${full(m[2])}`.replace(/\./g,",")+"\n"+l.slice(i+1).join("\n").replace(/<[^>]+>/g,"")]});return cues.map((c,i)=>`${i+1}\n${c}`).join("\n\n")+(cues.length?"\n":"")}
const stamp=n=>new Date(n*1000).toISOString().slice(11,19)+",000";
export const txtToSrt=s=>clean(s).split("\n").filter(x=>x.trim()).map((x,i)=>`${i+1}\n${stamp(i*3)} --> ${stamp(i*3+3)}\n${x.trim()}`).join("\n\n")+"\n";
