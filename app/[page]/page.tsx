import {notFound} from "next/navigation";import {SITE} from "@/lib/site";
const C=SITE.email?`Email ${SITE.email}.`:"A contact email has not been set up yet.";
const P:Record<string,[string,string[]]>={
about:["About Us",["Sonquill offers browser-based tools for subtitles and voice. We label unfinished features as planned and explain each tool's limits."]],
contact:["Contact Us",["Report a bug, suggest a tool or ask about your privacy.",C]],
privacy:["Privacy Policy",["Subtitle files and voice recordings are processed in your browser and are not sent to us.","Text to speech uses your browser's voices; some send text to the browser vendor.","Our hosting provider may log technical data such as IP addresses. Fonts load from Google Fonts, which receives your IP address.","We currently run no analytics or advertising. This policy will be updated before either is added.",C]],
terms:["Terms and Conditions",["Use the tools lawfully and only with content you have the right to use.","The tools are provided as is, without a guarantee of availability or accuracy. Keep a copy of your original files."]],
disclaimer:["Disclaimer",["Results can contain errors. Check converted files and timings before publishing or relying on them."]],
cookies:["Cookie Policy",["Sonquill does not currently set cookies of its own. If analytics or ads are added, this page and any required consent choices will be updated first."]]};
type X={params:Promise<{page:string}>};
export const dynamicParams=false;
export const generateStaticParams=()=>Object.keys(P).map(page=>({page}));
export async function generateMetadata({params}:X){const {page}=await params;return{title:P[page][0],description:P[page][1][0].slice(0,155),alternates:{canonical:`/${page}/`}}}
export default async function Page({params}:X){const d=P[(await params).page];if(!d)notFound();return <article className="mx-auto max-w-2xl space-y-4 px-4"><h1 className="text-4xl font-bold">{d[0]}</h1>{d[1].map(x=><p key={x}>{x}</p>)}</article>}
