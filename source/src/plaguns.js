// Close-in guns of the PLA ships: Type 1130 and Type 730, in the unscaled ship model. Same table as the PC version's ship_guns.py.
// gun: [height of the elevation axis, length of the barrels]; place: right, up, ahead, clear direction
export const PLA_GUNS = {T1130: [1.52, 2.35], T730: [0.92, 2.13]};
export const PLA_PLACES = {
  DESTROYER: { len: 155, gun: 'T1130', at: [[0.05, 8.53, 27.45, 0.0, 1.0]] },
  FRIGATE: { len: 134, gun: 'T730', at: [[4.98, 11.31, -14.42, 1.0, 0.0], [-4.98, 11.31, -14.42, -1.0, 0.0]] },
  SHANDONG: { len: 305, gun: 'T1130', at: [[-19.42, 15.6, 60.33, -1.0, 0.5], [20.37, 15.75, 60.7, 1.0, 0.5], [-22.1, 15.0, -129.25, -1.0, -0.6], [22.4, 15.17, -127.6, 1.0, -0.6]] },
  SHIP901: { len: 241, gun: 'T1130', at: [[0.0, 18.85, 90.0, 0.0, 1.0], [0.0, 25.7, -76.5, 0.0, -1.0]] },
};
export const plaGuns = (model, len) => { const d = PLA_PLACES[model], k = len / d.len; return d.at.map(([x, y, n, cx, cn]) => [x * k, y * k, n * k, cx, cn, d.gun, k]); };
