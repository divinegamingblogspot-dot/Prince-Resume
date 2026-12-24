/* Timed events set in admin: which ones run right now and what they multiply. */
import { CONF } from './conf.js';
const NONE = { name: '', text: '', dust: 1, drops: 1, resin: 1, end: 0, list: [] };
let seen = 0, now_ = NONE;
const weekendEnd = (d) => { const e = new Date(d); e.setHours(24, 0, 0, 0); if (d.getDay() === 6) e.setDate(e.getDate() + 1); return e.getTime(); };
export function running(e, at = Date.now()) {
  if (!e.on) return 0; const d = new Date(at);
  if (e.repeat === 'weekend') return d.getDay() === 6 || d.getDay() === 0 ? weekendEnd(d) : 0;
  return e.from && at >= e.from && (!e.to || at < e.to) ? e.to || at + 864e5 : 0;
}
/* the strongest value of each kind wins; events never stack into silly numbers */
export function event(at = Date.now()) {
  if (at - seen < 1000 && at >= seen) return now_;
  const list = CONF.events.map((e) => [e, running(e, at)]).filter((a) => a[1]);
  seen = at; now_ = !list.length ? NONE : { name: list.map((a) => a[0].name).join(' + '), text: list.map((a) => a[0].text).filter(Boolean).join(' '), dust: Math.max(...list.map((a) => a[0].dust)), drops: Math.max(...list.map((a) => a[0].drops)), resin: Math.min(...list.map((a) => a[0].resin)), end: Math.min(...list.map((a) => a[1])), list: list.map((a) => a[0]) };
  return now_;
}
export const resetEvents = () => { seen = 0; };
export const left = (ms) => { const h = Math.floor(ms / 36e5); return h >= 48 ? Math.floor(h / 24) + ' days' : h >= 1 ? h + 'h ' + Math.floor(ms % 36e5 / 6e4) + 'm' : Math.max(1, Math.ceil(ms / 6e4)) + ' min'; };
export const words = (e) => [e.dust > 1 && '×' + e.dust + ' Stardust', e.drops > 1 && '×' + e.drops + ' domain rewards', e.resin < 1 && Math.round((1 - e.resin) * 100) + '% off resin'].filter(Boolean).join(' · ');
