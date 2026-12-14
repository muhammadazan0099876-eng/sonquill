"use client";
import {useEffect,useRef,useState} from "react";
import {srtToVtt,vttToSrt,txtToSrt} from "@/lib/convert.mjs";
function Converter({slug}:{slug:string}){
 const [input,set]=useState(""),[out,setOut]=useState(""),[err,setErr]=useState("");
 const fn=slug==="srt-to-vtt"?srtToVtt:slug==="vtt-to-srt"?vttToSrt:txtToSrt, ext=slug==="srt-to-vtt"?"vtt":"srt";
 const run=()=>{const bad=slug!=="txt-to-srt"&&!input.includes("-->");setErr(bad?"No subtitle timings found. Check that you chose the right file.":"");setOut(bad?"":fn(input))};
 const save=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([out]));a.download="subtitles."+ext;a.click();URL.revokeObjectURL(a.href)};
 return <div className="space-y-3">
  <label className="block">Open a file (up to 2 MB)<input type="file" accept=".srt,.vtt,.txt" className="field" onChange={async e=>{const f=e.target.files?.[0];if(!f)return;if(f.size>2e6)return setErr("That file is over 2 MB.");set(await f.text());setOut("");setErr("")}}/></label>
  <textarea aria-label="Input text" rows={8} className="field" placeholder="Or paste text here" value={input} onChange={e=>{set(e.target.value);setOut("")}}/>
  <button className="btn" disabled={!input.trim()} onClick={run}>Convert</button>
  {err&&<p role="alert" className="text-red-700">{err}</p>}
  {out&&<><textarea aria-label="Result" readOnly rows={8} className="field" value={out}/><button className="btn" onClick={save}>Download .{ext}</button></>}
 </div>}
function Speech(){
 const [text,set]=useState(""),[voices,setV]=useState<SpeechSynthesisVoice[]>([]),[v,pick]=useState(0),[ok,setOk]=useState(true);
 useEffect(()=>{if(!("speechSynthesis" in window))return setOk(false);const load=()=>setV(speechSynthesis.getVoices());load();speechSynthesis.onvoiceschanged=load;return()=>speechSynthesis.cancel()},[]);
 if(!ok)return <p>Your browser does not support speech synthesis.</p>;
 return <div className="space-y-3"><textarea aria-label="Text to read" rows={8} maxLength={3000} className="field" placeholder="Paste up to 3,000 characters" value={text} onChange={e=>set(e.target.value)}/>
  <select aria-label="Voice" className="field" value={v} onChange={e=>pick(+e.target.value)}>{voices.map((x,i)=><option key={i} value={i}>{x.name} ({x.lang})</option>)}</select>
  <div className="flex gap-3"><button className="btn" disabled={!text.trim()} onClick={()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);if(voices[v])u.voice=voices[v];speechSynthesis.speak(u)}}>Speak</button><button className="btn" onClick={()=>speechSynthesis.cancel()}>Stop</button></div></div>}
function Recorder(){
 const rec=useRef<MediaRecorder|null>(null),[on,setOn]=useState(false),[file,setFile]=useState<{url:string;ext:string}>(),[err,setErr]=useState("");
 useEffect(()=>()=>{rec.current?.stream.getTracks().forEach(t=>t.stop())},[]);
 async function start(){try{setErr("");const stream=await navigator.mediaDevices.getUserMedia({audio:true}),r=new MediaRecorder(stream),parts:Blob[]=[];r.ondataavailable=e=>parts.push(e.data);r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());setFile({url:URL.createObjectURL(new Blob(parts,{type:r.mimeType})),ext:r.mimeType.includes("mp4")?"m4a":r.mimeType.includes("ogg")?"ogg":"webm"});setOn(false)};r.start();rec.current=r;setOn(true)}catch{setErr("Could not record. Check microphone permission and browser support.")}}
 return <div className="space-y-3"><button className="btn" onClick={()=>on?rec.current?.stop():start()}>{on?"Stop recording":"Start recording"}</button>{on&&<p role="status">Recording…</p>}{err&&<p role="alert">{err}</p>}{file&&!on&&<><audio controls src={file.url} className="w-full"/><a className="btn" href={file.url} download={"recording."+file.ext}>Download recording</a></>}</div>}
export default function ToolRunner({slug}:{slug:string}){return slug==="text-to-speech"?<Speech/>:slug==="voice-recorder"?<Recorder/>:<Converter key={slug} slug={slug}/>}
