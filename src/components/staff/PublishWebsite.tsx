import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { localApi } from '@/lib/local-api';

type PublicationStatus = {changed:boolean;ready:boolean;digest:string;message:string;deployment?:string|null;commit?:string|null};
type PublicationResult = {message:string;pushed:boolean;commit?:string};

export function PublishWebsite() {
  const [review,setReview]=useState<PublicationStatus|null>(null);
  const [result,setResult]=useState<PublicationResult|null>(null);
  const status=useQuery({queryKey:['publication-status'],queryFn:()=>localApi<PublicationStatus>('publish-status'),retry:false});
  const publish=useMutation({mutationFn:(digest:string)=>localApi<PublicationResult>('publish',{confirm:true,digest}),
    onSuccess:async data=>{setResult(data);setReview(null);await status.refetch();},
  });
  async function openReview(){setResult(null);publish.reset();const next=await status.refetch();if(next.data)setReview(next.data);}
  return <div data-editor-ui className="space-y-2">
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm" variant="outline" disabled={publish.isPending || status.isFetching} onClick={()=>void openReview()}>{publish.isPending?'Publishing changes…':'Publish Website'}</Button>
      <span role="status" className="max-w-lg text-xs text-muted-foreground">{result?.message ?? status.data?.message ?? (status.isError?'Publishing requires the local website service.':'Checking publication status…')}</span>
    </div>
    {status.data?.deployment && <p className="text-xs text-muted-foreground">{status.data.deployment} {status.data.commit && `Commit: ${status.data.commit.slice(0,12)}`}</p>}
    {publish.isError && <p role="alert" className="max-w-lg text-sm text-destructive">{publish.error.message}</p>}
    {review && <div role="dialog" aria-modal="true" aria-label="Confirm website publication" className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/50 p-4">
      <div className="w-full max-w-lg rounded-lg border bg-background p-6 shadow-xl">
        <h2 className="text-xl font-bold">Publish your approved public content?</h2>
        <p className="mt-3 text-sm">This sends public words, published stories and events, resources, opportunities, social posts, and their uploaded files to the configured GitHub repository and branch. These will be visible to anyone who can access the repository and deployed website. Private messages, credentials, sessions, login history and drafts are excluded.</p>
        <p className="mt-3 text-sm">Vercel can deploy the connected branch. A successful GitHub push does not confirm that the website is live.</p>
        <p className="mt-3 text-sm font-bold">{review.message}</p>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <Button variant="outline" disabled={publish.isPending} onClick={()=>setReview(null)}>Cancel</Button>
          <Button disabled={!review.ready || publish.isPending} onClick={()=>publish.mutate(review.digest)}>{publish.isPending?'Publishing changes…':'Confirm & push to GitHub'}</Button>
        </div>
      </div>
    </div>}
  </div>;
}