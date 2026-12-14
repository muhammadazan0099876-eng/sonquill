import Link from "next/link";import {notFound} from "next/navigation";import {TOOLS,SITE} from "@/lib/site";import ToolRunner from "@/components/Tools";
type P={params:Promise<{slug:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>TOOLS.map(t=>({slug:t.slug}));
export async function generateMetadata({params}:P){const {slug}=await params,t=TOOLS.find(x=>x.slug===slug)!,url=`/tools/${slug}/`;return{title:t.title,description:t.desc,alternates:{canonical:url},openGraph:{title:t.title,description:t.desc,url},twitter:{card:"summary",title:t.title,description:t.desc}}}
export default async function Page({params}:P){const {slug}=await params,t=TOOLS.find(x=>x.slug===slug);if(!t)notFound();
const ld={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:SITE.url+"/"},{"@type":"ListItem",position:2,name:t.name,item:`${SITE.url}/tools/${slug}/`}]};
return <article className="mx-auto max-w-2xl px-4"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}}/>
<nav aria-label="Breadcrumb" className="text-sm text-slate"><Link href="/">Home</Link> / {t.name}</nav>
<h1 className="my-4 text-4xl font-bold">{t.name}</h1><p className="mb-6 text-slate">{t.intro}</p><ToolRunner slug={slug}/>
<h2>How to use it</h2><ol className="list-decimal pl-5">{t.steps.map(s=><li key={s}>{s}</li>)}</ol>
<h2>When it helps</h2><p>{t.uses}</p><h2>Limitations</h2><p>{t.limits}</p>
<h2>FAQ</h2>{t.faq.map(([q,a])=><div key={q} className="mb-3"><h3 className="font-bold">{q}</h3><p>{a}</p></div>)}
<h2>Related tools</h2><ul>{t.related.map(r=><li key={r}><Link className="text-violet underline" href={`/tools/${r}/`}>{TOOLS.find(x=>x.slug===r)!.name}</Link></li>)}</ul></article>}
