/* Low data mode: smaller 3D files. The player's own choice wins; otherwise it follows the phone's data saver or a slow connection. */
export function lowData() { let v = null; try { v = localStorage.getItem('mk:w3:light'); } catch (e) { /* private mode */ } if (v === '1') return true; if (v === '0') return false; const c = navigator.connection; return !!c && (!!c.saveData || /2g|3g/.test(c.effectiveType || '')); }
export const setLowData = (on) => { try { localStorage.setItem('mk:w3:light', on ? '1' : '0'); } catch (e) { /* private mode */ } };
