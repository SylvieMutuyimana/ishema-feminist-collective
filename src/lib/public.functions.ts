import { queryOptions } from '@tanstack/react-query';
import { localApi, readContent } from '@/lib/local-api';
export async function getStoriesFn(){return (await readContent()).stories.filter(s=>s.is_published);}
export async function getStoryBySlugFn({data}:{data:{slug:string}}){const stories=await getStoriesFn();return {story:stories.find(s=>s.slug===data.slug) ?? null,related:stories.filter(s=>s.slug!==data.slug).slice(0,3)};}
export async function getEventsFn(){return (await readContent()).events.filter(e=>e.is_published).sort((a,b)=>a.event_date.localeCompare(b.event_date));}
export async function getResourcesFn(){return (await readContent()).resources;}
export async function getOpportunitiesFn(){return (await readContent()).opportunities.sort((a,b)=>Number(b.is_open)-Number(a.is_open));}
export async function getSocialPostsFn(){return (await readContent()).instagram_posts;}
export async function submitContactFn({data}:{data:unknown}){return localApi<{ok:true;id:string}>('contact',data);}
export const storiesQueryOptions=()=>queryOptions({queryKey:['stories'],queryFn:getStoriesFn});
export const storyQueryOptions=(slug:string)=>queryOptions({queryKey:['story',slug],queryFn:()=>getStoryBySlugFn({data:{slug}})});
export const eventsQueryOptions=()=>queryOptions({queryKey:['events'],queryFn:getEventsFn});
export const resourcesQueryOptions=()=>queryOptions({queryKey:['resources'],queryFn:getResourcesFn});
export const opportunitiesQueryOptions=()=>queryOptions({queryKey:['opportunities'],queryFn:getOpportunitiesFn});
export const socialPostsQueryOptions=()=>queryOptions({queryKey:['instagram_posts'],queryFn:getSocialPostsFn});
