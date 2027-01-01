"""Check the released badge archive with the Python standard library."""
from hashlib import sha256
from pathlib import PurePosixPath
from sys import argv
from xml.etree import ElementTree as xml
from zipfile import ZipFile

with ZipFile(argv[1]) as bundle:
    names = bundle.namelist()
    assert len(names) == len(set(names)) == 10371
    sums = {line[66:]: line[:64] for line in bundle.read('SHA256SUMS').decode().splitlines()}
    assert set(sums) == set(names) - {'SHA256SUMS'}
    geometry = set()
    folders = set()
    for name, expected in sums.items():
        data = bundle.read(name)
        assert sha256(data).hexdigest() == expected
        item = PurePosixPath(name)
        assert not item.is_absolute() and '..' not in item.parts
        if item.suffix != '.svg':
            continue
        root = xml.fromstring(data)
        assert root.attrib['viewBox'] == '0 0 128 128'
        parts = []
        for node in root.iter():
            tag = node.tag.split('}')[-1]
            assert tag in {'svg','title','desc','g','path','circle','rect'}
            assert all(not k.lower().startswith('on') and 'href' not in k for k in node.attrib)
            # Ignore metadata and color when checking geometric uniqueness.
            attrs = tuple(sorted((k, v) for k, v in node.items()
                                 if k in {'transform','d','x','y','width','height','r','rx','cx','cy'}))
            if attrs:
                parts.append((tag, attrs))
        geometry.add(sha256(repr(parts).encode()).digest())
        folders.add(item.parent)
    assert len(geometry) == 10368 and len(folders) == 36
    print('PASS 10368 color-independent SVG geometries in 36 folders, all ZIP checksums and XML')
