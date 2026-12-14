"use client";
import {useState} from "react";import Link from "next/link";import {TOOLS} from "@/lib/site";
export default function Search(){const [q,set]=useState("");const s=q.trim().toLowerCase();const hits=TOOLS.filter(t=>(t.name+t.cat+t.keywords).toLowerCase().includes(s));
return <div className="max-w-xl"><input type="search" aria-label="Search tools" placeholder="Search tools, for example “subtitles”" className="field text-ink" value={q} onChange={e=>set(e.target.value)}/>
{s&&<ul className="mt-2 rounded-xl bg-white p-2 text-ink">{hits.map(t=><li key={t.slug}><Link className="block p-2" href={`/tools/${t.slug}/`}>{t.name}</Link></li>)}{!hits.length&&<li className="p-2">No tool matches yet. Try “voice” or “srt”.</li>}</ul>}</div>}
