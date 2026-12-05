// 00-enigma: 실제 에니그마 계산 (회전자 I-II-III, 반사판 B, 플러그 없음) + 전류 경로 좌표
// 화면 글자·경로는 모두 여기서 계산한 값이다 (MEETATNINE@AAA → DLCFORRBVC, ABCABC@QWE → NHEZCU)
const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const RW = { I:['EKMFLGDQVZNTOWYHXUSPAIBRCJ', 'Q'], II:['AJDKSIRUXBLHWTMCQGZNPYFVOE', 'E'],
  III:['BDFHJLCPRTXVZNYEIWGAKMUSQO', 'V'] };
const REFL = 'YRUHQSLDPXNGOKMIEBFZCWVJAT', ORD = ['I', 'II', 'III'];
const md = n => ((n % 26) + 26) % 26;
const fwd = (r, c, p) => md(AZ.indexOf(RW[r][0][md(c + p)]) - p);
const bwd = (r, c, p) => md(RW[r][0].indexOf(AZ[md(c + p)]) - p);
function enigma(msg, start) {
  const pos = [...start].map(ch => AZ.indexOf(ch)), out = [];
  for (const ch of msg) {
    if (AZ[pos[1]] === RW.II[1]) { pos[0] = md(pos[0] + 1); pos[1] = md(pos[1] + 1); }
    else if (AZ[pos[2]] === RW.III[1]) pos[1] = md(pos[1] + 1);
    pos[2] = md(pos[2] + 1);
    let c = AZ.indexOf(ch); const path = [c];
    for (const i of [2, 1, 0]) { c = fwd(ORD[i], c, pos[i]); path.push(c); }
    c = AZ.indexOf(REFL[c]); path.push(c);
    for (const i of [0, 1, 2]) { c = bwd(ORD[i], c, pos[i]); path.push(c); }
    out.push({ ch:AZ[c], pos:[...pos], path });
  }
  return out;
}
const ENC = enigma(MSG, 'AAA');            // 10 스텝
const HDR = enigma('ABCABC', 'QWE');       // 메시지 키 두 번 치기
const CIPH = ENC.map(o => o.ch).join('');  // DLCFORRBVC

// 기계 좌표 (design/00-enigma.md)
const RX = [240, 420, 600], RWID = 140, RY0 = 300, RH = 440;   // 회전자 I II III
const CY = k => 330 + k * 14.8;                               // 접점 y (26개)
const ETW = 770, UKW = 130, KEY = [980, 580], LAMP = [1050, 420];
// 스텝 경로 d: 키 → ETW → III → II → I → 반사판 → I → II → III → ETW → 램프
function pathD(p) {
  const y = CY, pts = [[KEY[0], KEY[1] + 55], [ETW + 20, y(p[0])]];
  let k = 0;
  for (const i of [2, 1, 0]) { pts.push([RX[i] + RWID, y(p[k])], [RX[i], y(p[k + 1])]); k++; }
  pts.push([UKW + 70, y(p[3])], [UKW + 22, y(p[3])], [UKW + 22, y(p[4])], [UKW + 70, y(p[4])]);
  k = 4;
  for (const i of [0, 1, 2]) { pts.push([RX[i], y(p[k])], [RX[i] + RWID, y(p[k + 1])]); k++; }
  pts.push([ETW + 20, y(p[7])], [LAMP[0] - 64, LAMP[1]]);
  return 'M' + pts.map(q => q.map(v => v.toFixed(1)).join(' ')).join('L');
}
