"""Package self-contained source without secrets, dependencies or build output."""
from pathlib import Path
import zipfile
root=Path(__file__).resolve().parent.parent
output=Path('/tmp/Ishema-Feminist-Collective-Source.zip')
excluded={'.git','.jj','node_modules','dist','dist-static','dist-ssr','.output','.nitro','.tanstack','.oj-cache','.lovable','.vscode'}
with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED) as archive:
 for file in sorted(root.rglob('*')):
  relative=file.relative_to(root)
  if not file.is_file() or any(part in excluded for part in relative.parts) or relative.parts[0] in {'data','drizzle','supabase'} or file.name in {'.env','init','drizzle.config.ts'} or file.name.endswith(('.log','.tsbuildinfo')):
   continue
  # src/data is the public starter content, not private root data.
  archive.write(file,Path('Ishema-Feminist-Collective')/relative)
print(output)
