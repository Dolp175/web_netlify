"""Deterministic public tar/gzip and verified extraction, using only Python stdlib."""
import filecmp
import gzip
import hashlib
import json
import pathlib
import shutil
import sys
import tarfile
import tempfile


def expected_manifest(filename):
    entries = json.loads(pathlib.Path(filename).read_text())
    expected = {}
    for entry in entries:
        name = entry['file']
        parts = pathlib.PurePosixPath(name)
        if parts.is_absolute() or '..' in parts.parts or str(parts) != name or '\\' in name:
            raise ValueError(f'Ruta insegura en manifiesto: {name}')
        if name in expected:
            raise ValueError(f'Ruta duplicada en manifiesto: {name}')
        expected[name] = (entry['bytes'], entry['sha256'])
    return expected


def create(source, artifact, manifest, timestamp):
    expected = expected_manifest(manifest)
    # Exclusive creation and reproducible gzip/tar headers; no enclosing dist folder.
    with open(artifact, 'xb') as output:
        with gzip.GzipFile(filename='', mode='wb', fileobj=output, mtime=0, compresslevel=9) as compressed:
            with tarfile.open(fileobj=compressed, mode='w', format=tarfile.PAX_FORMAT) as archive:
                for name, (size, _) in expected.items():
                    source_file = pathlib.Path(source, name)
                    if source_file.is_symlink() or not source_file.is_file():
                        raise ValueError(f'Archivo público no regular: {name}')
                    info = tarfile.TarInfo(name)
                    info.size = size
                    info.mtime = int(timestamp)
                    info.mode = 0o644
                    info.uid = info.gid = 0
                    info.uname = info.gname = ''
                    with source_file.open('rb') as content:
                        archive.addfile(info, content)


def verify(artifact, manifest, source):
    expected = expected_manifest(manifest)
    observed = {}
    with tempfile.TemporaryDirectory(prefix='tcl-release-extracted-') as temporary:
        with tarfile.open(artifact, 'r:gz') as archive:
            for member in archive:
                name = member.name
                # Only known regular files may be extracted. No symlinks, hardlinks,
                # traversal, duplicate entries or surprising archive metadata paths.
                if name not in expected or name in observed or not member.isfile():
                    raise ValueError(f'Entrada inesperada, duplicada o no regular: {name}')
                destination = pathlib.Path(temporary, name)
                destination.parent.mkdir(parents=True, exist_ok=True)
                with archive.extractfile(member) as content, destination.open('xb') as output:
                    shutil.copyfileobj(content, output)
                original = pathlib.Path(source, name)
                if original.is_symlink() or not original.is_file() or not filecmp.cmp(original, destination, shallow=False):
                    raise ValueError(f'Comparación byte a byte con dist fallida: {name}')
                content = destination.read_bytes()
                observed[name] = (len(content), hashlib.sha256(content).hexdigest())
        if len(observed) != len(expected):
            raise ValueError(f'Número de archivos distinto: {len(observed)} != {len(expected)}')
        if observed != expected:
            raise ValueError('Comparación byte a byte fallida: tamaños o SHA-256 distintos')
    return {'files': len(observed), 'byteIdentical': True}


if __name__ == '__main__':
    try:
        if len(sys.argv) == 6 and sys.argv[1] == 'create':
            create(*sys.argv[2:])
        elif len(sys.argv) == 5 and sys.argv[1] == 'verify':
            print(json.dumps(verify(*sys.argv[2:])))
        else:
            raise ValueError('Uso: release-archive.py create DIST ARCHIVE MANIFEST EPOCH | verify ARCHIVE MANIFEST DIST')
    except Exception as error:
        print(str(error), file=sys.stderr)
        sys.exit(1)
