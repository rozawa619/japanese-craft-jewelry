"""Offline inspection only. Never write to public/ or extract archive paths."""
import csv, hashlib, io, json, re, stat, sys, zipfile
from collections import Counter
from pathlib import Path
from tempfile import mkdtemp
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / 'src/data'
def read(path):
    return json.loads(path.read_text(encoding='utf-8'))
def require(condition, message):
    if not condition:
        raise ValueError(message)
def decode(data):
    with Image.open(io.BytesIO(data), formats=['WEBP']) as img:
        require(img.width * img.height <= 20000000 and not img.is_animated, 'oversize or animated')
        img.load()
        return img.size
def sha(data):
    return hashlib.sha256(data).hexdigest()
def candidates(archive, products, known):
    with zipfile.ZipFile(archive) as z:
        files = z.infolist()
        require(1 < len(files) <= 101 and sum(f.file_size for f in files) <= 128*1024**2, 'size')
        names = set()
        for f in files:
            name = f.filename
            require(name == f.orig_filename and (name == 'manifest.csv' or re.fullmatch('[a-z0-9_-]{1,160}\\.webp',name)), 'unsafe name')
            require(name not in names and not f.flag_bits & 1 and f.file_size <= 8*1024**2
                    and stat.S_IFMT(f.external_attr >> 16) in (0,stat.S_IFREG)
                    and f.compress_type in (zipfile.ZIP_STORED,zipfile.ZIP_DEFLATED), 'invalid member')
            names.add(name)
        require('manifest.csv' in names and z.getinfo('manifest.csv').file_size <= 100000, 'manifest')
        names.remove('manifest.csv')
        reader = csv.DictReader(io.StringIO(z.read('manifest.csv').decode('utf-8-sig')))
        require(reader.fieldnames == ['productId','type','filename','sha256'], 'columns')
        result = {}
        for r in reader:
            key = r['productId'],r['type']
            require(key[0] in products and key[1] in ('wearing','solo') and key not in result and None not in r, 'product')
            name = r['filename']
            require(name in names, 'file')
            names.remove(name)
            data = z.read(name)
            digest = sha(data)
            require(digest == r['sha256'] and digest not in known, 'hash/duplicate')
            known[digest] = name
            w,h = decode(data)
            result[key] = (digest,data,w,h)
        require(not names, 'unlisted files')
        return result

def main():
    products = {x['id'] for x in read(DATA/'catalog.json')['products'] if x['publishStatus']=='published'}
    refs = {'wearing':read(DATA/'editorial-images.json'),'solo':read(DATA/'product-detail-images.json')}
    known, paths, duplicates = {}, {}, []
    for path in sorted((ROOT/'public/images').rglob('*.webp')):
        data = path.read_bytes()
        digest = sha(data)
        if digest in known:
            duplicates.append([known[digest],path.name])
        known[digest] = path.name
        paths[path.relative_to(ROOT/'public').as_posix()] = decode(data)
    current = {}
    for item in sorted(products):
        for kind, table in refs.items():
            if item in table:
                r = table[item]
                require(paths.get(r['path']) == (r['width'],r['height']),item)
                current[item,kind] = r['path']
    episodes = read(ROOT/'docs/video/production-status.json')['episodes']
    compare = Counter()
    for episode in episodes:
        path = episode.get('femaleImagePath') or episode.get('sourceImagePath')
        match = any(current.get((i,'wearing')) == (path or '').removeprefix('public/') for i in episode.get('productIds',[]))
        compare['missing' if not path else 'match' if match else 'different'] += 1
    rows = candidates(sys.argv[1],products,known) if len(sys.argv)>1 else {}
    report = dict(products=len(products),files=len(paths),references=len(current),
                  types=dict(Counter(k for _,k in current)),distinctPaths=len(set(current.values())),
                  duplicates=duplicates,videoRefs=dict(compare),candidates=len(rows))
    print(json.dumps(report))
    parent = ROOT/'test-results'
    parent.mkdir(exist_ok=True)
    out = Path(mkdtemp(prefix='qa095-',dir=parent))
    print(out.name)
    (out/'audit.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
    with (out/'review.csv').open('w',newline='',encoding='utf-8-sig') as stream:
        w = csv.writer(stream)
        w.writerow(['productId','kind','sha256','dimensions','status','rights','match','face','crop','video','score','reason'])
        for n, (key,(digest,data,width,height)) in enumerate(rows.items()):
            name = digest+'.webp'
            (out/name).write_bytes(data)
            item,kind = key
            w.writerow([item,kind,digest,f'{width}x{height}','HOLD','','','','','','',''])
            before = (ROOT/'public'/current[key]).as_uri() if key in current else ''
            with (out/f'batch-{n//12+1:02}.html').open('a',encoding='utf-8') as page:
                if n%12==0:
                    page.write('<!doctype html><meta charset=utf-8><title>095 Review</title><style>img{width:34%;max-height:600px;object-fit:contain;vertical-align:middle}img.crop{width:576px;height:1024px;max-height:none;object-fit:cover;zoom:.48}</style>')
                page.write(f'<h2>{item} / {kind} / HOLD</h2>')
                if before:
                    page.write(f'<img alt="Current" src="{before}">')
                page.write(f'<img alt="Candidate" src="{name}">')
                if kind=='wearing':
                    page.write(f'<img class="crop" alt="9:16 centre" src="{name}">')
if __name__ == '__main__':
    main()
