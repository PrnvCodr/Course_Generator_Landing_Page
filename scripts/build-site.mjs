import { cp, mkdir } from 'node:fs/promises';

const outputDirectory = new URL('../dist/', import.meta.url);
const files = [
  'index.html',
  'contact.html',
  'palette.css',
  'atom-solid-full.svg',
  'favicon.png',
  'bg_video.mp4',
  'micro-slats.js',
  'assets'
];

await mkdir(outputDirectory, { recursive: true });
await Promise.all(files.map(name => cp(
  new URL(`../${name}`, import.meta.url),
  new URL(name, outputDirectory),
  { recursive: true }
)));
