import { useState, type FormEvent } from "react";
import { categories, type Tone } from "@/lib/content";
import { uploadLocalFile } from "@/lib/local-api";
import { toast } from "sonner";

const field = "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm focus:border-purple focus:outline-none";
const tones: Tone[] = ["purple", "coral", "blue", "gold", "orange", "navy"];
const resourceTypes = ["Reports", "Publications", "Guides", "Learning Materials", "Toolkits"];
const oppTypes = ["Vacancies", "Calls for Applications", "Partnerships", "Funding Opportunities", "Community Announcements"];

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function StoryEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: { id: string; slug: string; title: string; category: string; date_label: string; art: number; excerpt: string; body: string; is_published?: boolean } | null;
  onSave: (v: { id?: string; slug: string; title: string; category: string; date_label: string; art: number; excerpt: string; body: string; is_published: boolean }) => Promise<void>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [category, setCategory] = useState(initial?.category ?? categories[0] ?? "Collective Updates");
  const [dateLabel, setDateLabel] = useState(initial?.date_label ?? "");
  const [art, setArt] = useState(initial?.art ?? 0);
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [isPublished, setIsPublished] = useState(initial?.is_published ?? true);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        ...(initial?.id ? { id: initial.id } : {}),
        title,
        slug: slug.trim() || slugify(title),
        category,
        date_label: dateLabel,
        art,
        excerpt,
        body,
        is_published: isPublished,
      };
      await onSave(payload);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-cream p-6">
      <h3 className="text-lg font-bold">{initial ? "Edit story" : "New story"}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Title
          <input required value={title} onChange={(e) => { setTitle(e.target.value); if (!initial) setSlug(slugify(e.target.value)); }} className={`mt-1 ${field}`} />
        </label>
        <label className="block text-sm font-semibold">URL slug
          <input required value={slug} onChange={(e) => setSlug(slugify(e.target.value))} className={`mt-1 ${field}`} />
        </label>
        <label className="block text-sm font-semibold">Category
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={`mt-1 ${field}`}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Date label (e.g. Nov 2026)
          <input value={dateLabel} onChange={(e) => setDateLabel(e.target.value)} className={`mt-1 ${field}`} />
        </label>
        <label className="block text-sm font-semibold">Artwork style (0–4)
          <select value={art} onChange={(e) => setArt(Number(e.target.value))} className={`mt-1 ${field}`}>
            <option value={0}>0 — Ring & figures</option>
            <option value={1}>1 — Rainbow arches</option>
            <option value={2}>2 — Community circle</option>
            <option value={3}>3 — Joy waves</option>
            <option value={4}>4 — Intergenerational</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">Short summary
        <textarea rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <label className="block text-sm font-semibold">Full story text
        <textarea rows={6} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Separate paragraphs with a blank line." className={`mt-1 ${field}`} />
      </label>
      <label className="flex items-center gap-2.5 text-sm font-semibold">
        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="h-4 w-4 accent-purple" />
        Published (visible on the public site)
      </label>
      <div className="flex gap-2">
        <button disabled={busy} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-purple disabled:opacity-60">{busy ? "Saving…" : "Save story"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold">Cancel</button>
      </div>
    </form>
  );
}

export function EventEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: { id: string; title: string; kind: string; event_date: string; status: string; tone: string; description: string; is_published?: boolean } | null;
  onSave: (v: { id?: string; title: string; kind: string; event_date: string; status: "upcoming" | "past"; tone: Tone; description: string; is_published: boolean }) => Promise<void>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [kind, setKind] = useState(initial?.kind ?? "Gathering");
  const [eventDate, setEventDate] = useState(initial?.event_date ?? new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<"upcoming" | "past">(initial?.status === "past" ? "past" : "upcoming");
  const [tone, setTone] = useState<Tone>((tones.includes(initial?.tone as Tone) ? initial?.tone : "coral") as Tone);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [isPublished, setIsPublished] = useState(initial?.is_published ?? true);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave({ ...(initial?.id ? { id: initial.id } : {}), title, kind, event_date: eventDate, status, tone, description, is_published: isPublished });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-cream p-6">
      <h3 className="text-lg font-bold">{initial ? "Edit event" : "New event"}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Title<input required value={title} onChange={(e) => setTitle(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Kind (e.g. Gathering, Learning)<input required value={kind} onChange={(e) => setKind(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Date<input required type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Status
          <select value={status} onChange={(e) => setStatus(e.target.value === "past" ? "past" : "upcoming")} className={`mt-1 ${field}`}>
            <option value="upcoming">Upcoming</option>
            <option value="past">Past</option>
          </select>
        </label>
        <label className="block text-sm font-semibold">Badge colour
          <select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className={`mt-1 ${field}`}>
            {tones.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">Public description (never include private venue addresses)
        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <label className="flex items-center gap-2.5 text-sm font-semibold">
        <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="h-4 w-4 accent-purple" />
        Published (visible on the public site)
      </label>
      <div className="flex gap-2">
        <button disabled={busy} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-purple disabled:opacity-60">{busy ? "Saving…" : "Save event"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold">Cancel</button>
      </div>
    </form>
  );
}

export function ResourceEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: { id: string; title: string; type: string; size_label: string; tone: string; description: string; file_url: string } | null;
  onSave: (v: { id?: string; title: string; type: string; size_label: string; tone: Tone; description: string; file_url: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [type, setType] = useState(initial?.type ?? resourceTypes[0] ?? "Guides");
  const [sizeLabel, setSizeLabel] = useState(initial?.size_label ?? "PDF");
  const [tone, setTone] = useState<Tone>((tones.includes(initial?.tone as Tone) ? initial?.tone : "purple") as Tone);
  const [description, setDescription] = useState(initial?.description ?? "");
  const [fileUrl, setFileUrl] = useState(initial?.file_url ?? "");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave({ ...(initial?.id ? { id: initial.id } : {}), title, type, size_label: sizeLabel, tone, description, file_url: fileUrl });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-cream p-6">
      <h3 className="text-lg font-bold">{initial ? "Edit resource" : "New resource"}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Title<input required value={title} onChange={(e) => setTitle(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Category
          <select value={type} onChange={(e) => setType(e.target.value)} className={`mt-1 ${field}`}>
            {resourceTypes.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Format / size label<input value={sizeLabel} onChange={(e) => setSizeLabel(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Cover colour
          <select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className={`mt-1 ${field}`}>
            {tones.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold">Download link (https://...)
        <input value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} placeholder="Optional link to PDF or document" className={`mt-1 ${field}`} />
      </label>
      <label className="block text-sm font-semibold">Upload resource document or image
        <input type="file" accept="application/pdf,image/png,image/jpeg,image/webp,image/gif" disabled={busy} className="mt-1 block w-full text-sm" onChange={async e=>{
          const file=e.target.files?.[0];if(!file)return;setBusy(true);
          try{setFileUrl(await uploadLocalFile(file));toast.success('File uploaded locally. Save the resource, then publish when ready.');}
          catch(error){toast.error(error instanceof Error?error.message:'Upload failed.');}
          finally{setBusy(false);}
        }}/>
      </label>
      <label className="block text-sm font-semibold">Description
        <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <div className="flex gap-2">
        <button disabled={busy} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-purple disabled:opacity-60">{busy ? "Saving…" : "Save resource"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold">Cancel</button>
      </div>
    </form>
  );
}

export function OpportunityEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: { id: string; title: string; type: string; deadline: string; is_open: boolean; details: string; link: string } | null;
  onSave: (v: { id?: string; title: string; type: string; deadline: string; is_open: boolean; details: string; link: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [type, setType] = useState(initial?.type ?? oppTypes[0] ?? "Vacancies");
  const [deadline, setDeadline] = useState(initial?.deadline ?? "");
  const [isOpen, setIsOpen] = useState(initial?.is_open ?? true);
  const [details, setDetails] = useState(initial?.details ?? "");
  const [link, setLink] = useState(initial?.link ?? "");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave({ ...(initial?.id ? { id: initial.id } : {}), title, type, deadline, is_open: isOpen, details, link });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-cream p-6">
      <h3 className="text-lg font-bold">{initial ? "Edit opportunity" : "New opportunity"}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block text-sm font-semibold">Title<input required value={title} onChange={(e) => setTitle(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="block text-sm font-semibold">Category
          <select value={type} onChange={(e) => setType(e.target.value)} className={`mt-1 ${field}`}>
            {oppTypes.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Deadline (e.g. 30 Dec 2026 or Rolling)<input value={deadline} onChange={(e) => setDeadline(e.target.value)} className={`mt-1 ${field}`} /></label>
        <label className="flex items-center gap-2 pt-6 text-sm font-semibold">
          <input type="checkbox" checked={isOpen} onChange={(e) => setIsOpen(e.target.checked)} className="h-4 w-4 accent-purple" />
          Currently open for applications
        </label>
      </div>
      <label className="block text-sm font-semibold">Application link (optional https://...)
        <input value={link} onChange={(e) => setLink(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <label className="block text-sm font-semibold">Details
        <textarea rows={4} value={details} onChange={(e) => setDetails(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <div className="flex gap-2">
        <button disabled={busy} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-purple disabled:opacity-60">{busy ? "Saving…" : "Save opportunity"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold">Cancel</button>
      </div>
    </form>
  );
}

export function SocialPostEditor({
  initial,
  onSave,
  onCancel,
}: {
  initial: { id: string; url: string; caption: string } | null;
  onSave: (v: { id?: string; url: string; caption: string }) => Promise<void>;
  onCancel: () => void;
}) {
  const [url, setUrl] = useState(initial?.url ?? "https://www.instagram.com/p/");
  const [caption, setCaption] = useState(initial?.caption ?? "");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave({ ...(initial?.id ? { id: initial.id } : {}), url, caption });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-cream p-6">
      <h3 className="text-lg font-bold">{initial ? "Edit social post" : "Add Instagram or social post"}</h3>
      <label className="block text-sm font-semibold">Post URL (e.g. https://www.instagram.com/p/.../)
        <input required type="url" value={url} onChange={(e) => setUrl(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <label className="block text-sm font-semibold">Caption / highlight text
        <textarea rows={3} value={caption} onChange={(e) => setCaption(e.target.value)} className={`mt-1 ${field}`} />
      </label>
      <div className="flex gap-2">
        <button disabled={busy} className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-purple disabled:opacity-60">{busy ? "Saving…" : "Save post"}</button>
        <button type="button" onClick={onCancel} className="rounded-full border border-navy/20 px-5 py-2.5 text-sm font-bold">Cancel</button>
      </div>
    </form>
  );
}