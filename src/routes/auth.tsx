import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { localApi } from '@/lib/local-api';
export const Route=createFileRoute('/auth')({
 validateSearch:s=>z.object({redirect:z.string().optional()}).parse(s),
 head:()=>({meta:[{title:'Staff Sign In — Ishema Feminist Collective'},{name:'description',content:'Sign in to your independent local Ishema website to edit pages and pictures.'},{property:'og:title',content:'Staff Sign In — Ishema'},{property:'og:description',content:'Private staff access to your locally stored website.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:StaffSignIn,
});
function StaffSignIn(){
 const navigate=useNavigate();const client=useQueryClient();const {redirect}=Route.useSearch();
 const [email,setEmail]=useState('');const [password,setPassword]=useState('');const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 async function submit(event:FormEvent){event.preventDefault();setBusy(true);setError('');try{
  await localApi('login',{email:email.trim(),password});await client.invalidateQueries();
  const target=redirect?.startsWith('/') && !redirect.startsWith('//') && !redirect.startsWith('/auth')?redirect:'/staff';
  await navigate({to:target,replace:true});
 }catch(e){setError(e instanceof Error?e.message:'Sign-in failed.');}finally{setBusy(false);}}
 return <section className="grain flex min-h-screen items-center justify-center px-6 pt-32 pb-20"><div className="w-full max-w-md rounded-lg border bg-cream p-8 shadow-xl">
  <p className="eyebrow text-coral">Ishema · Staff</p><h1 className="mt-3 text-3xl font-extrabold uppercase">Staff Sign In</h1>
  <form onSubmit={submit} className="mt-7 space-y-5"><label className="block text-sm font-semibold">Email<input required type="email" autoComplete="username" className="mt-2 w-full rounded-md border border-input bg-background px-4 py-3" value={email} onChange={e=>setEmail(e.target.value)}/></label>
   <label className="block text-sm font-semibold">Password<input required type="password" autoComplete="current-password" className="mt-2 w-full rounded-md border border-input bg-background px-4 py-3" value={password} onChange={e=>setPassword(e.target.value)}/></label>
   {error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button disabled={busy} className="w-full" type="submit">{busy?'Signing in…':'Sign in'}</Button>
  </form>
  <p className="mt-5 text-xs text-muted-foreground">Account setup and password recovery are available to the website owner through the local setup command in the README.</p>
 </div></section>;
}
