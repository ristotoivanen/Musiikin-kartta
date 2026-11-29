import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { followTarget } from '../followScroll';
import type { Guidance, Step } from './model';

type Point = { x: number; y: number };
const RADIUS = 16;

/**
 * Reitin soittojärjestys otelaudan päällä: numerot ja nuolet soittosuunnassa, asemavaihto katkoviivana.
 * Paikat mitataan piirretystä Board-laudasta, jolloin yhteistä komponenttia ei tarvitse muuttaa. Vain koriste:
 * sama järjestys on ruudunlukijalle tabulatuurissa ja reitissä tekstinä.
 */
export function RouteOverlay({ steps, guide, active, lines }:
  { steps: readonly Step[]; guide: readonly Guidance[]; active: number | null; lines: boolean }) {
  const [points, setPoints] = useState<Point[]>([]);
  // Oma elementti: vanhemman ref olisi ensimmäisellä piirrolla vielä tyhjä, ja järjestys puuttuisi ensilatauksessa.
  const self = useRef<SVGSVGElement>(null);
  const measure = useCallback(() => {
    const root = self.current?.parentElement;
    if (!root) return;
    const frame = root.getBoundingClientRect();
    const next = steps.map(({ position }) => {
      const dot = root.querySelector(`button[data-string="${position.string}"][data-fret="${position.fret}"] .dot`)?.getBoundingClientRect();
      return dot ? { x: dot.left + dot.width / 2 - frame.left, y: dot.top + dot.height / 2 - frame.top } : { x: -99, y: -99 };
    });
    setPoints(old => old.length === next.length && old.every((p, i) => Math.abs(p.x - next[i].x) < .5 && Math.abs(p.y - next[i].y) < .5) ? old : next);
  }, [steps]);

  useLayoutEffect(measure);
  useLayoutEffect(() => {
    const root = self.current?.parentElement, scroll = root?.querySelector('.fret-scroll');
    if (!root || !scroll) return;
    scroll.addEventListener('scroll', measure, { passive: true });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(root);
    return () => { scroll.removeEventListener('scroll', measure); observer?.disconnect(); };
  }, [measure]);
  // Suurennetulla näytöllä lauta voi vieriä: tuo valittu sävel näkyviin lautaa vierittäen, ei sivua.
  useLayoutEffect(() => {
    const scroll = self.current?.parentElement?.querySelector('.fret-scroll'), target = scroll?.querySelector('.target, .playing');
    if (!scroll || !target || active === null) return;
    const frame = scroll.getBoundingClientRect();
    const sticky = scroll.querySelector('tbody th')?.getBoundingClientRect().width ?? 0;
    const left = followTarget({ left: frame.left, right: frame.left + scroll.clientWidth, scrollLeft: scroll.scrollLeft,
      maxScroll: scroll.scrollWidth - scroll.clientWidth, stickyLeft: target.matches('th') ? 0 : sticky }, target.getBoundingClientRect());
    if (left === null) return;
    scroll.scrollLeft = left;
    measure();
  }, [active, steps, measure]);

  const ready = points.length === steps.length;
  return <svg ref={self} className="arp-route-overlay" aria-hidden="true" focusable="false">
    {ready && lines && points.slice(1).map((to, i) => {
      const from = points[i], length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
      const dx = (to.x - from.x) / length * RADIUS, dy = (to.y - from.y) / length * RADIUS;
      const end = { x: to.x - dx, y: to.y - dy }, ux = dx / RADIUS * 7, uy = dy / RADIUS * 7;
      const state = (guide[i + 1].shift ? ' arp-segment-shift' : '') + (active === i + 1 ? ' arp-segment-now' : '');
      // Nuolenkärki piirretään itse: Safari ei päivitä marker-viittausta, kun aktiivinen väli vaihtuu.
      return <g key={i} className={'arp-segment' + state}>
        <line x1={from.x + dx} y1={from.y + dy} x2={end.x - ux} y2={end.y - uy} />
        <path d={`M${end.x} ${end.y}L${end.x - ux - uy * .6} ${end.y - uy + ux * .6}L${end.x - ux + uy * .6} ${end.y - uy - ux * .6}z`} />
      </g>;
    })}
    {ready && points.map(({ x, y }, order) => <g key={order} className={'arp-order' + (order === active ? ' arp-order-now' : '')}>
      <circle cx={x + 14} cy={y - 10} r="8" /><text x={x + 14} y={y - 6.5}>{order + 1}</text>
    </g>)}
  </svg>;
}
