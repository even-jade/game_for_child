# game_for_child

아이와 부모가 함께 하는 웹 놀이 모음입니다. 빌드 과정 없이 정적 HTML만으로 동작합니다.

| 경로 | 내용 | 원본 |
| --- | --- | --- |
| `site/index.html` | 놀이 선택 첫 화면 | 이 저장소에서 작성 |
| `site/fruit/` | 과일밭 놀이터: 생각 놀이 8가지 × 8단계 | Claude 아티팩트 (2026-12-31 버전) |
| `site/chosung/` | 초성퀴즈 놀이 | Claude 아티팩트 (2026-12-26 버전) |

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

## 알아 둘 점

- 진행 기록은 브라우저 `localStorage`에 저장되어 기기마다 따로 남습니다. Claude 아티팩트에서 쌓은 기록은 옮겨지지 않습니다.
