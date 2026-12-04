import { useRef } from 'react';
import { useFollowScroll } from '../followScroll';
import { music, stringName } from '../music';
import type { Guidance, Step } from './model';

/** Reitin tabulatuuri. Sarake on yksi sävel soittojärjestyksessä, ylin rivi ohut e-kieli. */
export function Tab({ steps, guide, active, changed, label }:
  { steps: readonly Step[]; guide: readonly Guidance[]; active: number | null; changed: number | null; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  useFollowScroll(box, '.arp-tab-active', active === null ? '' : String(active), { stickySelector: 'tbody th', playback: active !== null });
  return <div ref={box} className="arp-tab-scroll" tabIndex={0} role="region" aria-label="Tabulatuuri">
    <table className="arp-tab" aria-label={label}>
      <thead><tr><th scope="col" aria-label="Kieli" />{steps.map((step, order) =>
        <th scope="col" key={order} className={guide[order].shift ? 'arp-tab-shift' : undefined} aria-current={order === active ? 'step' : undefined}>
          {guide[order].shift && <><span aria-hidden="true">⇢</span><span className="sr-only">asemavaihto, </span></>}{order + 1}
          {step.index === changed && <><span className="arp-tab-changed" aria-hidden="true">⇄</span><span className="sr-only"> vaihtunut paikka</span></>}
        </th>)}</tr></thead>
      <tbody>{music.STRING_NAMES.map((name, string) => <tr key={string}>
        <th scope="row" aria-label={stringName[string] + '-kieli'}>{name}</th>
        {steps.map((step, order) => {
          const here = step.position.string === string;
          return <td key={order} className={here ? 'arp-tab-note' + (order === active ? ' arp-tab-active' : '') : undefined}>
            {here ? <span>{step.position.fret}</span> : <span className="arp-tab-empty" aria-hidden="true">–</span>}
          </td>;
        })}
      </tr>)}</tbody>
      <tfoot><tr><th scope="row">sormi</th>{steps.map((step, order) => <td key={order} className={order === active ? 'arp-tab-now' : undefined}>{step.finger}</td>)}</tr></tfoot>
    </table>
  </div>;
}
