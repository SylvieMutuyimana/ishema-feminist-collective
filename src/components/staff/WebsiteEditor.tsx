import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ImagePlus, Pencil, Eye, X, Save, RotateCcw, Download, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { localApi, readContent, uploadLocalFile } from '@/lib/local-api';
import { toast } from 'sonner';
import { PublishWebsite } from './PublishWebsite';

export function WebsiteEditor({children}:{children:ReactNode}) {
 const location=useLocation();
 const client=useQueryClient();
 const session=useQuery({queryKey:['local-session'],queryFn:()=>localApi<{isAdmin:boolean;email:string}>('session'),retry:false});
 const content=useQuery({queryKey:['site-content'],queryFn:readContent,retry:false});
 const [mode,setMode]=useState<'view'|'text'|'images'>('view');
 const [selected,setSelected]=useState<{kind:'text'|'images';key:string;page:string;value:string}|null>(null);
 const [busy,setBusy]=useState(false);
 const container=useRef<HTMLDivElement>(null);
 const originals=useRef(new WeakMap<Text,string>());
 const applied=useRef(new WeakMap<Text,string>());
 const pathname=location.pathname.replace(/\/$/,'') || '/';
 const admin=Boolean(session.data?.isAdmin);
 const editable=!['/auth','/reset-password','/staff'].includes(pathname);
 const changes=content.data?.pages;
 useEffect(()=>{setSelected(null);setMode('view');},[pathname]);
 useEffect(()=>{
  const root=container.current;if(!root)return;
  const scope=(element:Element)=>element.closest('header,footer,#site-menu')?'shared':pathname;
  const pathFor=(element:Element)=>{
   const parts:string[]=[];let current:Element|null=element;
   while(current && current!==root){const parent:Element|null=current.parentElement;const index=parent?Array.from(parent.children).indexOf(current)+1:1;parts.unshift(`${current.tagName.toLowerCase()}:nth-child(${index})`);current=parent;}
   return parts.join('>');
  };
  const apply=()=>{
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node=walker.nextNode();
   while(node){
    if(node instanceof Text && node.parentElement && !node.parentElement.closest('script,style,textarea,input,[data-editor-ui]')){
     let original=originals.current.get(node) ?? node.data;
     if(node.data!==original && node.data!==applied.current.get(node))original=node.data;
     originals.current.set(node,original);
     const replacement=changes?.[scope(node.parentElement)]?.text[original.trim()];
     const next=replacement===undefined ? original : replacement;
     applied.current.set(node,next);
     if(node.data!==next)node.data=next;
    }node=walker.nextNode();
   }
   const elements=Array.from(root.querySelectorAll('img,[data-art]')).filter(element=>!element.hasAttribute('data-replacement'));
   for(const element of elements)if(!element.hasAttribute('data-media-key'))element.setAttribute('data-media-key',pathFor(element));
   for(const element of elements){
    const key=element.getAttribute('data-media-key') ?? pathFor(element);
    const url=changes?.[scope(element)]?.images[key];
    if(element instanceof HTMLImageElement){
     if(!element.dataset['originalSrc'])element.dataset['originalSrc']=element.getAttribute('src') ?? '';
     const src=url ?? element.dataset['originalSrc'];if(src && element.getAttribute('src')!==src)element.setAttribute('src',src);
    }else{
     let picture=element.nextElementSibling instanceof HTMLImageElement && element.nextElementSibling.dataset['replacement']===key ? element.nextElementSibling : null;
     if(url){if(!picture){picture=document.createElement('img');picture.dataset['replacement']=key;picture.className=element.getAttribute('class') ?? '';picture.alt='Ishema community';element.after(picture);}if(picture.src!==new URL(url,window.location.origin).href)picture.src=url;element.setAttribute('hidden','');}
     else{element.removeAttribute('hidden');picture?.remove();}
    }
   }
  };
  apply();
  const observer=new MutationObserver(()=>{observer.disconnect();apply();observer.observe(root,{childList:true,subtree:true,characterData:true});});
  observer.observe(root,{childList:true,subtree:true,characterData:true});
  const click=(event:MouseEvent)=>{
   if(!admin || !editable || mode==='view' || !(event.target instanceof Element))return;
   const target=event.target;
   if(target.closest('[data-editor-ui]'))return;
   if(mode==='images'){
    const image=target.closest('img,[data-art]');if(!image)return;
    event.preventDefault();event.stopPropagation();
    const original=image instanceof HTMLImageElement && image.dataset['replacement'] ? root.querySelector(`[data-media-key="${CSS.escape(image.dataset['replacement'])}"]`) ?? image : image;
    const key=original.getAttribute('data-media-key') ?? pathFor(original);const page=scope(original);
    setSelected({kind:'images',key,page,value:changes?.[page]?.images[key] ?? ''});return;
   }
   if(target.closest('svg,input,textarea,select'))return;
   const text=Array.from(target.childNodes).find(n=>n instanceof Text && n.data.trim());
   if(!(text instanceof Text))return;
   const original=originals.current.get(text) ?? text.data;if(!original.trim())return;
   event.preventDefault();event.stopPropagation();
   setSelected({kind:'text',key:original.trim(),page:scope(target),value:text.data});
  };
  root.addEventListener('click',click,true);
  return()=>{observer.disconnect();root.removeEventListener('click',click,true);};
 },[changes,pathname,admin,editable,mode]);
 async function save(value:string){
  if(!selected)return;setBusy(true);
  try{await localApi('page',{...selected,value});await client.invalidateQueries({queryKey:['site-content']});await client.invalidateQueries({queryKey:['publication-status']});setSelected(null);toast.success('Changes saved locally. Publish when ready.');}catch(e){toast.error(e instanceof Error?e.message:'Could not save.');}finally{setBusy(false);}
 }
 return <>
  <div ref={container} data-edit-mode={admin && editable ? mode : 'view'}>{children}</div>
  {admin && <div data-editor-ui className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3 shadow-xl">
   <div className="flex items-center gap-3"><span className="text-sm font-bold text-purple">Ishema · Staff</span><Button variant="ghost" size="sm" asChild><Link to="/staff">Content & inbox</Link></Button></div>
   <div className="flex flex-wrap items-center gap-1">
    {editable && <PublishWebsite/>}
    {editable && <><Button variant={mode==='view'?'secondary':'ghost'} size="sm" onClick={()=>setMode('view')}><Eye/>View</Button><Button variant={mode==='text'?'secondary':'ghost'} size="sm" onClick={()=>setMode('text')}><Pencil/>Edit words</Button><Button variant={mode==='images'?'secondary':'ghost'} size="sm" onClick={()=>setMode('images')}><ImagePlus/>Pictures</Button></>}
    <Button variant="ghost" size="icon" title="Download content backup" asChild><a href="/api/local/export" download><Download/></a></Button>
    <Button variant="ghost" size="icon" title="Sign out" onClick={async()=>{await localApi('logout',{});await client.invalidateQueries();window.location.assign('/');}}><LogOut/></Button>
   </div>
  </div>}
  {selected && <div data-editor-ui className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/50 p-4" role="dialog" aria-modal="true" aria-label={selected.kind==='text'?'Edit website words':'Add website picture'}>
   <div className="w-full max-w-lg rounded-lg border bg-background p-6 shadow-xl">
    <div className="flex items-center justify-between"><h2 className="text-xl font-bold">{selected.kind==='text'?'Edit words':'Add a picture'}</h2><Button variant="ghost" size="icon" title="Close editor" onClick={()=>setSelected(null)}><X/></Button></div>
    {selected.kind==='text'?<textarea aria-label="Website words" rows={6} className="mt-5 w-full rounded-md border border-input bg-background p-3" value={selected.value} onChange={e=>setSelected({...selected,value:e.target.value})}/>:<><input aria-label="Upload picture" type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={busy} className="mt-5 w-full text-sm" onChange={async e=>{const file=e.target.files?.[0];if(!file)return;setBusy(true);try{const url=await uploadLocalFile(file);setSelected({...selected,value:url});}catch(error){toast.error(error instanceof Error?error.message:'Upload failed.');}finally{setBusy(false);}}}/>{selected.value && <img src={selected.value} alt="Selected picture" className="mt-4 max-h-56 w-full rounded-md object-contain"/>}</>}
    <div className="mt-5 flex justify-between gap-2"><Button variant="outline" disabled={busy} onClick={()=>void save('')}><RotateCcw/>Restore original</Button><Button disabled={busy || !selected.value.trim()} onClick={()=>void save(selected.value)}><Save/>{busy?'Saving…':'Save'}</Button></div>
   </div>
  </div>}
 </>;
}
