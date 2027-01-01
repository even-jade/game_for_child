# game_for_child

아이와 부모가 함께 하는 웹 놀이 모음입니다. 빌드 과정 없이 정적 HTML만으로 동작합니다.

| 경로 | 내용 | 원본 |
| --- | --- | --- |
| `site/index.html` | 놀이 선택 첫 화면 | 이 저장소에서 작성 |
| `site/fruit/` | 과일밭 놀이터: 생각 놀이 8가지 × 8단계 | Claude 아티팩트 (2026-12-31 버전) |
| `site/chosung/` | 초성퀴즈 놀이: 마이크로 말해서 맞히기, 3단계 힌트 | Claude 아티팩트를 옮긴 뒤 이 저장소에서 개편 |

## 로컬에서 보기

```bash
python3 -m http.server 8000 --directory site
```

브라우저에서 <http://localhost:8000> 을 엽니다.

## 배포

`.github/workflows/pages.yml`이 `main`에 `site/` 변경이 올라올 때마다 `site/`만 GitHub Pages에 올립니다.

처음 한 번은 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿔야 합니다.
비공개 저장소의 Pages는 유료 요금제(Pro 이상)에서만 됩니다. 무료 요금제라면 저장소를 공개로 바꿔야 합니다.

주소: <https://even-jade.github.io/game_for_child/>

## 놀이 추가하기

1. `site/<이름>/index.html`을 만듭니다.
2. `site/index.html`의 `<nav>`에 링크를 추가합니다. Pages는 하위 경로에서 열리므로 `/`로 시작하지 않는 상대 경로를 씁니다.

## 초성퀴즈 낱말 고치기

`site/chosung/words.js`에서 한 줄에 낱말 하나씩 `낱말|범주|설명|그림|예문` 순서로 적습니다. 그림과 예문은 비워도 됩니다.
힌트는 범주 → 설명 → 첫 글자 순으로 열리고, 첫 글자와 초성은 낱말에서 자동으로 만듭니다.
정답 판정은 `site/chosung/judge.js`에 있습니다.

## 알아 둘 점

- 초성퀴즈는 브라우저의 음성 인식(Web Speech API)을 씁니다. HTTPS와 마이크 허용이 필요하고, 브라우저에 따라 말소리가 구글이나 애플 서버로 전송될 수 있습니다. 지원하지 않는 브라우저에서는 어른이 직접 확인하는 방식으로 바뀝니다.
- 진행 기록은 브라우저 `localStorage`에 저장되어 기기마다 따로 남습니다. Claude 아티팩트에서 쌓은 기록은 옮겨지지 않습니다.
