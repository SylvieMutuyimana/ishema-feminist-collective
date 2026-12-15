import seed from '@/data/site-content.json';
import type { Database } from '@/integrations/supabase/types';
export type Story = Database['public']['Tables']['stories']['Row'];
export type EventItem = Database['public']['Tables']['events']['Row'];
export type Resource = Database['public']['Tables']['resources']['Row'];
export type Opportunity = Database['public']['Tables']['opportunities']['Row'];
export type SocialPost = Database['public']['Tables']['instagram_posts']['Row'];
export type PageChanges = {text:Record<string,string>;images:Record<string,string>};
export type SiteContent = {stories:Story[];events:EventItem[];resources:Resource[];opportunities:Opportunity[];instagram_posts:SocialPost[];pages:Record<string,PageChanges>};
export const bundledContent = seed as SiteContent;
export async function localApi<T>(endpoint:string, data?:unknown):Promise<T> {
 const response=await fetch(`/api/local/${endpoint}`,{credentials:'same-origin',...(data===undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})});
 if(!response.headers.get('content-type')?.includes('application/json'))throw new Error('Start the local website with bun run dev to use staff editing.');
 const result=await response.json();
 if(!response.ok)throw new Error(typeof result.error==='string'?result.error:'Could not save.');
 return result as T;
}
export async function readContent():Promise<SiteContent> {
 if(typeof window==='undefined')return bundledContent;
 try{return await localApi<SiteContent>('content');}
 catch{
  // Hosted/static previews have no persistent local service; public pages still
  // render their bundled snapshot. Staff writes continue to report the failure.
  return bundledContent;
 }
}
export async function uploadLocalFile(file:File):Promise<string> {
 const response=await fetch('/api/local/upload',{method:'POST',credentials:'same-origin',headers:{'Content-Type':file.type},body:file});
 const result=await response.json() as {url?:string;error?:string};
 if(!response.ok || !result.url)throw new Error(result.error ?? 'Upload failed.');
 return result.url;
}
