import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { localApi } from '@/lib/local-api';
export const Route=createFileRoute('/reset-password')({
 head:()=>({meta:[{title:'Change Staff Password — Ishema Feminist Collective'},{name:'description',content:'Change the password for your local Ishema staff account.'},{property:'og:title',content:'Change Staff Password — Ishema'},{property:'og:description',content:'Secure password changes for the independent staff website.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:ChangePassword,
});
function ChangePassword(){
 const [current,setCurrent]=useState('');const [password,setPassword]=useState('');const [confirm,setConfirm]=useState('');const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');
 async function submit(event:FormEvent){event.preventDefault();if(password!==confirm){setMessage('Passwords do not match.');return;}setBusy(true);try{await localApi('password',{currentPassword:current,password});setCurrent('');setPassword('');setConfirm('');setMessage('Password updated.');}catch(e){setMessage(e instanceof Error?e.message:'Could not save.');}finally{setBusy(false);}}
 return <section className="mx-auto max-w-md px-6 pt-36 pb-24"><h1 className="text-3xl font-bold">Change password</h1><form onSubmit={submit} className="mt-7 space-y-4">
  <label className="block text-sm font-semibold">Current password<input required type="password" autoComplete="current-password" value={current} onChange={e=>setCurrent(e.target.value)} className="mt-2 w-full rounded-md border bg-background p-3"/></label>
  <label className="block text-sm font-semibold">New password<input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full rounded-md border bg-background p-3"/></label>
  <label className="block text-sm font-semibold">Confirm new password<input required type="password" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} className="mt-2 w-full rounded-md border bg-background p-3"/></label>
  {message && <p role="status" className="text-sm">{message}</p>}<Button disabled={busy}>{busy?'Saving…':'Save password'}</Button><Button variant="ghost" asChild><Link to="/staff">Back to staff</Link></Button>
 </form></section>;
}
