// 14-agility: 13 장면 파일을 그대로 불러와 13 끝(66.2) 상태에서 시작한다.
// 13-ai-shock-tl2.js 의 finish() 를 가로채 13 타임라인을 끝에 고정. 14 는 finishA(원래 finish)로 마무리한다.
// 15-recap 은 이 파일 뒤에 15-recap-pre.js 로 finishA 도 가로채 14 를 끝(68.6)에 고정한다.
let finishA = finish;
finish = (t, d) => { t.set({}, {}, d); t.seek(d, false); t.pause(); };
