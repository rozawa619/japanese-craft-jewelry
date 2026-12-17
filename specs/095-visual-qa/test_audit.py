import io, unittest, zipfile
from audit import candidates, sha, ROOT

class ArchiveTest(unittest.TestCase):
    def test_archive(self):
        data = next((ROOT/'public/images').glob('*.webp')).read_bytes()
        def load(name='a.webp', digest=sha(data), known=None, item='a'):
            stream = io.BytesIO()
            with zipfile.ZipFile(stream,'w') as z:
                z.writestr('manifest.csv',f'productId,type,filename,sha256\n{item},wearing,{name},{digest}\n')
                z.writestr(name,data)
            return candidates(stream,{'a'},known or {})
        self.assertIn(('a','wearing'),load())
        for options in [{'name':'../a.webp'},{'name':'/a.webp'},{'name':'b:a.webp'},
                        {'digest':'bad'},{'known':{sha(data):'current'}},{'item':'other'}]:
            with self.assertRaises(ValueError):
                load(**options)

if __name__ == '__main__':
    unittest.main()
