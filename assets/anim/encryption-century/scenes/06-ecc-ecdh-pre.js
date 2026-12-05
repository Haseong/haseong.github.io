// 06-ecc-ecdh: 05 장면 파일을 그대로 불러와 05 끝(48.3) 상태에서 시작한다.
// 05-hash-tl2.js 의 finish() 를 가로채 05 타임라인을 48.3 에 고정하고, 06 은 자기 타임라인으로 원래 finish 를 부른다
const finish06 = finish;
finish = (t5, d5) => { t5.seek(d5, false); t5.pause(); };
