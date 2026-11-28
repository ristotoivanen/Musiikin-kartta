import { useRef } from 'react';
import { useFollowScroll } from '../followScroll';
import { music, stringName } from '../music';
import type { Step } from './model';

/** Reitin tabulatuuri. Sarake on yksi sävel soittojärjestyksessä, ylin rivi ohut e-kieli. */
export function Tab({ steps, active, playing, changed, label }:
  { steps: readonly Step[]; active: number | null; playing: boolean; changed: number | null; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useFollowScroll(box, '.arp-tab-playing', active === null ? '' : String(active), { stickySelector: 'tbody th', playback: playing });
  return <div ref={box} className="arp-tab-scroll" tabIndex={0} role="region" aria-label="Tabulatuuri">
    <table className="arp-tab" aria-label={label}>
      <thead><tr><th scope="col">Kieli</th>{steps.map((step, order) =>
        <th scope="col" key={order}>{order + 1}{step.index === changed && <span className="arp-tab-changed"><span aria-hidden="true">⇄</span><span className="sr-only"> vaihtunut paikka</span></span>}</th>)}</tr></thead>
      <tbody>{music.STRING_NAMES.map((name, string) => <tr key={string}>
        <th scope="row" aria-label={stringName[string] + '-kieli'}>{name}</th>
        {steps.map((step, order) => {
          const here = step.position.string === string;
          return <td key={order} className={here ? 'arp-tab-note' + (order === active ? ' arp-tab-playing' : '') : undefined}>
            {here ? <span>{step.position.fret}</span> : <span className="arp-tab-empty" aria-hidden="true">–</span>}
          </td>;
        })}
      </tr>)}</tbody>
      <tfoot><tr><th scope="row">sormi</th>{steps.map((step, order) => <td key={order}>{step.finger}</td>)}</tr></tfoot>
    </table>
  </div>;
}
