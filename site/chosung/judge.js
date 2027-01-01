// 초성 뽑기와 정답 판정
const CHO=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const cho=s=>[...s].map(x=>/[가-힣]/.test(x)?CHO[Math.floor((x.charCodeAt(0)-44032)/588)]:'').join('');

// 소리가 같은 표기를 하나로 모은다: ㅐ/ㅔ, ㅙ/ㅚ/ㅞ, 받침의 대표음, 숫자("4촌" → "사촌")
const VOWEL={5:1,7:3,11:10,15:10};
const FINAL={2:1,3:1,24:1,5:4,6:4,19:7,20:7,22:7,23:7,25:7,27:7,11:8,12:8,13:8,15:8,18:17,26:17};
const soundKey=s=>[...s.replace(/\d/g,d=>'영일이삼사오육칠팔구'[d])].filter(x=>/[가-힣]/.test(x)).map(x=>{
  const k=x.charCodeAt(0)-44032,c=k/588|0,v=(k%588)/28|0,f=k%28;
  return String.fromCharCode(44032+c*588+(VOWEL[v]??v)*28+(FINAL[f]??f));
}).join('');

// 인식 후보 가운데 하나라도 정답을 담고 있으면 맞은 것으로 본다("정답은 축구요"도 정답)
const isAnswer=(heard,word)=>[...heard].some(t=>soundKey(t).includes(soundKey(word)));
