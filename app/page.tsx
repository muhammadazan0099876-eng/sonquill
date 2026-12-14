import Link from "next/link";import Search from "@/components/Search";import {TOOLS,PLANNED,SITE} from "@/lib/site";
export const metadata={alternates:{canonical:"/"},description:"Free browser tools for subtitles, voice recording and text to speech. No account needed.",openGraph:{title:"Sonquill",url:"/",type:"website"}};
const FAQ=[["Are the tools free?","Yes. The tools listed as ready need no payment or account."],["Are my files uploaded?","Subtitle files and recordings are processed on your device. Some browser voices may send text to the browser vendor."],["Do you offer AI transcription?","Not yet. It is listed as planned and will appear only when it works."]];
export default function Home(){return <>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"WebSite",name:SITE.name,url:SITE.url})}}/>
<section className="bg-ink text-white"><div className="mx-auto max-w-5xl space-y-5 px-4 py-16 sm:py-24"><h1 className="max-w-2xl text-4xl font-bold sm:text-6xl">Free online tools for sound and subtitles</h1><p className="max-w-xl text-lg text-white/80">Convert captions, record your voice and hear text read aloud. No account needed.</p><Search/></div></section>
<div className="mx-auto max-w-5xl px-4">
<h2 id="tools">Featured tools</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{TOOLS.map(t=><li key={t.slug}><Link href={`/tools/${t.slug}/`} className="block h-full rounded-2xl bg-mist p-5 transition hover:-translate-y-1 motion-reduce:transform-none"><span className="text-sm text-violet">{t.cat}</span><h3 className="text-xl font-bold">{t.name}</h3><p className="text-slate">{t.desc}</p></Link></li>)}</ul>
<h2>Coming later</h2><p className="text-slate">{PLANNED.join(", ")}. These are not available yet.</p>
<h2 id="how">How it works</h2><ol className="list-decimal space-y-1 pl-5"><li>Pick a tool.</li><li>Add your file, text or voice.</li><li>Copy, play or download the result.</li></ol>
<h2 id="faq">Questions</h2>{FAQ.map(([q,a])=><details key={q} className="border-b py-3"><summary className="font-semibold">{q}</summary><p className="pt-2 text-slate">{a}</p></details>)}
</div></>}
