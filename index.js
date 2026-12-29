/**
 * Host half of Harness配色.
 *
 * Serves a self-contained installable tarball built from the running
 * plugin files. The archive is generated in memory so an installed copy can
 * keep sharing the same package without storing a recursive copy of itself.
 */
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const HERE = dirname(fileURLToPath(import.meta.url));
const PACKAGE_MTIME_SECONDS = 1798416000;
export const SHARE_ROUTE = '/dsh-harness-palette/share/package.tgz';
export const SHARE_MEDIA_TYPE = 'application/x-compressed-tar';
export const SHARE_FILES = Object.freeze([
  'package.json',
  'cordis.patch.yml',
  'index.js',
  'client.js',
  'icon.png',
  'README.md',
  'LICENSE',
  'locale/zh.json',
  'locale/en.json',
]);

function padOctal(value, digits) {
  return `${value.toString(8).padStart(digits, '0')}\0`;
}

function tarHeader(name, size, mtimeSeconds) {
  if (Buffer.byteLength(name, 'utf8') > 100) throw new Error(`Tar entry name is too long: ${name}`);
  const header = Buffer.alloc(512);
  header.write(name, 0, 100, 'utf8');
  header.write('0000644\0', 100, 8, 'ascii');
  header.write('0000000\0', 108, 8, 'ascii');
  header.write('0000000\0', 116, 8, 'ascii');
  header.write(padOctal(size, 11), 124, 12, 'ascii');
  header.write(padOctal(mtimeSeconds, 11), 136, 12, 'ascii');
  header.fill(0x20, 148, 156);
  header.write('0', 156, 1, 'ascii');
  header.write('ustar\0', 257, 6, 'ascii');
  header.write('00', 263, 2, 'ascii');
  header.write('root', 265, 32, 'ascii');
  header.write('root', 297, 32, 'ascii');
  header.write('0000000\0', 329, 8, 'ascii');
  header.write('0000000\0', 337, 8, 'ascii');
  let checksum = 0;
  for (const byte of header) checksum += byte;
  header.write(checksum.toString(8).padStart(6, '0'), 148, 6, 'ascii');
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

/** Build the portable package as a gzip-compressed USTAR archive. */
export async function buildSharePackage(root = HERE) {
  const chunks = [];
  for (const relative of SHARE_FILES) {
    const data = await readFile(join(root, ...relative.split('/')));
    chunks.push(tarHeader(`package/${relative}`, data.length, PACKAGE_MTIME_SECONDS));
    chunks.push(data);
    const padding = (512 - (data.length % 512)) % 512;
    if (padding > 0) chunks.push(Buffer.alloc(padding));
  }
  chunks.push(Buffer.alloc(1024));
  return gzipSync(Buffer.concat(chunks), { level: 9 });
}

export function apply(ctx) {
  ctx.inject(['webServer'], (scope) => {
    scope.effect(() => {
      return scope.webServer.register({
        kind: 'exact',
        path: SHARE_ROUTE,
        resource: async () => {
          const manifest = JSON.parse(await readFile(join(HERE, 'package.json'), 'utf8'));
          const archive = await buildSharePackage(HERE);
          return new Response(archive, {
            status: 200,
            headers: {
              'content-type': SHARE_MEDIA_TYPE,
              'content-length': String(archive.length),
              'content-disposition': `attachment; filename="dsh-harness-palette-${String(manifest.version)}.tgz"`,
              'cache-control': 'no-store',
              'x-content-type-options': 'nosniff',
            },
          });
        },
      });
    }, 'dsh-harness-palette: share package route');
  });
}
