import {SITE,TOOLS} from "@/lib/site";export const dynamic="force-static";
export default function s(){return ["/",...TOOLS.map(t=>`/tools/${t.slug}/`),..."about contact privacy terms disclaimer cookies".split(" ").map(p=>`/${p}/`)].map(p=>({url:SITE.url+p}))}
