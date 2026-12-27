/** RepoAtlas drawn as a map of itself: each block is a package, sized by its lines of code. */
const parts = [
  { name: 'docs', lines: 3369 },
  { name: 'renderers', lines: 715 },
  { name: 'exporters', lines: 711 },
  { name: 'vscode', lines: 704 },
  { name: 'cli', lines: 672 },
  { name: 'core', lines: 540 },
  { name: 'github-action', lines: 353 },
  { name: 'detector', lines: 312 },
  { name: 'icons', lines: 292 },
  { name: 'config', lines: 214 },
  { name: 'utils', lines: 179 },
];

type Part = (typeof parts)[number];
type Box = Part & { x: number; y: number; w: number; h: number };

const total = (list: Part[]) => list.reduce((sum, part) => sum + part.lines, 0);

/** Splits the list into two halves of similar size, along the longer side, until one part is left. */
function layout(list: Part[], x: number, y: number, w: number, h: number): Box[] {
  if (list.length === 1) return [{ ...list[0], x, y, w, h }];
  const all = total(list);
  let cut = 1;
  while (cut < list.length - 1 && total(list.slice(0, cut)) < all / 2) cut += 1;
  const share = total(list.slice(0, cut)) / all;
  const [first, rest] = [list.slice(0, cut), list.slice(cut)];
  return w >= h
    ? [...layout(first, x, y, w * share, h), ...layout(rest, x + w * share, y, w * (1 - share), h)]
    : [...layout(first, x, y, w, h * share), ...layout(rest, x, y + h * share, w, h * (1 - share))];
}

const tones = [
  'bg-primary text-primary-foreground',
  'bg-[#ffd9bf] text-[#4a1c04]',
  'bg-[#1f3a44] text-[#f2f8fa]',
  'bg-[#f7b185] text-[#3d1703]',
  'bg-[#cfdfe4] text-[#14282f]',
];

export function RepoMap() {
  return (
    <figure>
      <div className="relative h-[380px] w-full sm:h-[460px] lg:h-[min(70dvh,600px)]">
        {layout(parts, 0, 0, 100, 100).map((box, index) => (
          <div
            key={box.name}
            className="map-block absolute p-1"
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.w}%`,
              height: `${box.h}%`,
              animationDelay: `${index * 45}ms`,
            }}
          >
            <div className={`flex h-full flex-col overflow-hidden rounded-2xl p-2.5 sm:p-3.5 ${tones[index % tones.length]}`}>
              <span className={index === 0 ? 'text-2xl font-bold sm:text-3xl' : 'break-words text-xs font-semibold leading-tight sm:text-sm'}>
                {box.name}
              </span>
              {index < 6 && <span className="mt-1 text-xs sm:text-sm">{box.lines.toLocaleString('en-US')} lines</span>}
            </div>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        RepoAtlas&apos;s own code. Each block is a package, sized by lines.
      </figcaption>
    </figure>
  );
}
