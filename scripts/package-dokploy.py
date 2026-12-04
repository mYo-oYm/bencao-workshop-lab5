from pathlib import Path
import shutil,zipfile,hashlib,json
root=Path(__file__).resolve().parents[1]
release=json.loads((root/'src/gesture-release.js').read_text().split('=',1)[1].strip().rstrip(';'))
dest=root/'deployment/workshop-static'
if dest.exists():shutil.rmtree(dest)
dest.mkdir(parents=True)
shutil.copy2(root/'dist/index.html',dest/'index.html')
for folder in ['assets','vendor']:shutil.copytree(root/'dist'/folder,dest/folder)
(dest/'vendor/hand/vision_bundle.mjs').unlink(missing_ok=True)
model=dest/release['path'];model.mkdir(parents=True)
for name in ['model.json','metadata.json','weights.bin']:shutil.copy2(root/'dist'/release['path']/name,model/name)
assert hashlib.sha256((model/'weights.bin').read_bytes()).hexdigest()==release['weightsSha256']
assert json.loads((model/'metadata.json').read_text())['labels']==release['labels']
archive=root/'deployment/Bencao_Workshop_Dokploy_Static.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
 for path in sorted(dest.rglob('*')):
  if path.is_file() and path.name!='.DS_Store':z.write(path,path.relative_to(dest))
with zipfile.ZipFile(archive) as z:
 assert z.testzip() is None
 assert 'index.html' in z.namelist()
 assert all(not name.startswith(('src/','research/','model/')) for name in z.namelist())
result={'archive':str(archive),'archiveSha256':hashlib.sha256(archive.read_bytes()).hexdigest(),'bytes':archive.stat().st_size,'files':len([f for f in dest.rglob('*') if f.is_file()]),'modelRelease':release['id'],'modelHashVerified':True,'root':'index.html at ZIP root','excluded':['original digital archive website','training UI and photos','old gesture models','herb recognition classifier','development code and test logs']}
(root/'deployment/package-manifest.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
