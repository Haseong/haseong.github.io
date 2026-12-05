// 15-recap: 13·14 장면 파일을 그대로 불러와 14 끝(68.6) 상태에서 시작한다. 로드 순서는 15-recap.html 참고.
// 13 은 14-agility-pre.js 가 이미 끝(66.2)에 고정한다. 여기서는 14 의 finishA 를 가로채 14 타임라인을 68.6 에 고정하고,
// 15 는 원래 finish(= finish15)로 마무리한다.
const finish15 = finishA;
finishA = (t, d) => { t.set({}, {}, d); t.seek(d, false); t.pause(); };
