# ZOZO | 배움의 연결

> 서로 다른 배움, 하나로 이어지는 길.

**Codyssey Mission 1-1 — 나를 소개하는 웹페이지**

보드게임, 한국무용, 코디세이, AI라는 서로 다른 배움을 연결하여 예술과 과학의 융합을 추구하는 자기소개 포트폴리오입니다. 보드게임 개발과 디지털 교육을 목표로, 코디세이 학습 과정과 개발 프로젝트를 기록합니다.

- 배포: https://zozo2026co.github.io/portfolio/
- 저장소: https://github.com/zozo2026co/portfolio
- 개발 방식: 외부 프레임워크 없이 HTML, CSS, Vanilla JavaScript 사용

## 1. 화면 미리보기

### 데스크톱 — 라이트 모드
![데스크톱](screenshots/desktop.png)

### 모바일 — 반응형 화면
<img src="screenshots/mobile.png" alt="모바일 화면" width="300">

### 데스크톱 — 다크 모드
![다크 모드](screenshots/dark-mode.png)

## 2. 디자인 및 개발 환경

한국 전통 수묵화의 여백과 몽환적인 분위기를 현대적인 웹 인터페이스에 적용했습니다. 라이트 모드는 한지색과 청회색, 다크 모드는 남색 계열을 사용합니다. 배경은 WebP 형식으로 저장하고 자기소개에는 일러스트 프로필 이미지를 적용했습니다. 실제 사진을 대신하는 이미지이며, 배경 제작과 코드 작성에 AI의 도움을 활용했습니다.

| 구분 | 기술 및 도구 |
|---|---|
| 구조 | HTML5 |
| 스타일 | CSS3, Flexbox, Grid, CSS Custom Properties |
| 동작 | Vanilla JavaScript (ES6+) |
| 데이터 | GitHub REST API, JSON, Fetch API |
| 개발 | Windows, VS Code, Live Server |
| 버전 관리 및 배포 | Git, GitHub, GitHub Pages |

## 3. 프로젝트 구조

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── light-bg.webp
│   ├── dark-bg.webp
│   ├── profile.png
│   └── profile.svg
├── screenshots/
│   ├── desktop.png
│   ├── mobile.png
│   └── dark-mode.png
└── README.md
```

HTML은 콘텐츠 구조, CSS는 표현과 배치, JavaScript는 상태와 동작을 담당하도록 분리했습니다. `profile.svg`는 초기 임시 이미지이며 현재 프로필에는 `profile.png`를 사용합니다.

## 4. HTML — 시맨틱 구조와 접근성

`header`, `nav`, `main`, `section`, `article`, `footer`는 콘텐츠의 의미와 역할을 나타내는 시맨틱 태그입니다. 단순히 `div`로 모든 요소를 구성하는 것보다 문서 구조를 파악하기 쉽고 보조 기술의 탐색에도 도움이 됩니다.

| 영역 | 역할 |
|---|---|
| header / nav | 로고, 메뉴, 테마 전환 |
| main / section | Home, About, Skills, Projects, Contact |
| article | 학습 분야, 기술 및 프로젝트 카드 |
| footer | 저작권 및 GitHub 링크 |

제목은 `h1` → `h2` → `h3` 계층을 사용합니다. 이미지의 `alt`, 입력란의 `label`과 `for`, 버튼의 `aria-label`, 메뉴의 `aria-expanded`, 오류 안내의 `aria-describedby` 및 상태 메시지의 `role="status"`를 적용했습니다. `defer`를 사용하여 HTML 파싱 이후 스크립트가 실행되도록 했습니다.

## 5. CSS — 레이아웃과 반응형 디자인

### Flexbox와 Grid의 차이

Flexbox는 한 축을 중심으로 요소를 정렬하는 데 적합하고 Grid는 행과 열을 함께 다루는 데 적합합니다. 이 프로젝트에서는 상단 메뉴, 버튼 그룹, 프로젝트 카드 내부에 Flexbox를 사용하고, 자기소개 및 카드 목록의 배치에 Grid를 사용합니다.

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
.project-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
    gap: 1rem;
}
```

`auto-fit`은 사용 가능한 공간에 맞춰 열을 배치하고 `minmax()`는 열의 크기 범위를 지정합니다. `1fr`은 남은 공간을 비율에 따라 배분합니다.

### 모바일 퍼스트와 미디어 쿼리

기본 스타일을 작은 화면에 맞게 작성하고 `min-width` 미디어 쿼리로 큰 화면의 배치를 확장했습니다.

| 화면 너비 | 적용 방식 |
|---|---|
| 기본 (768px 미만) | 햄버거 메뉴, 좁은 화면에 맞춘 카드 및 자기소개 배치 |
| 768px 이상 | 가로 메뉴, 자기소개 2열 |
| 1024px 이상 | 넓은 여백, 학습 분야 4열, 데스크톱 제목 두 줄 유지 |

`clamp()`로 글자 크기를 유동적으로 조절하고 `max-width`, 상대 단위, `box-sizing: border-box`를 활용합니다. `word-break: keep-all`로 한글 단어가 중간에서 잘리는 문제를 해결했습니다.

### CSS 변수와 테마

```css
:root {
    --bg: #f5f0e8;
    --text: #293b47;
}
[data-theme="dark"] {
    --bg: #101c2c;
    --text: #f1eee7;
}
body {
    background: var(--bg);
    color: var(--text);
}
```

CSS 변수를 사용하면 테마별 색상과 배경을 한 곳에서 관리할 수 있습니다. JavaScript가 HTML의 `data-theme` 속성을 변경하면 해당 테마의 CSS 변수가 적용됩니다.

## 6. JavaScript — 핵심 문법과 DOM 제어

DOM(Document Object Model)은 브라우저가 HTML 문서를 객체의 트리로 표현한 것입니다. JavaScript는 DOM을 통해 요소를 선택하고 속성, 클래스, 텍스트 등을 변경합니다.

| 기술 | 의미 및 적용 |
|---|---|
| `querySelector()` | 조건에 맞는 첫 요소 선택: 테마 버튼 등 |
| `querySelectorAll()` | 조건에 맞는 모든 요소 선택: 메뉴 링크 등 |
| `addEventListener()` | 클릭, 입력, 제출, 스크롤 등 이벤트 연결 |
| `classList` | 클래스 추가·제거·토글로 UI 상태 반영 |
| `dataset` | HTML의 data-* 속성 접근 및 수정 |
| `const`, `let` | 블록 스코프 변수 선언; const는 재할당 금지, let은 재할당 가능 |
| 화살표 함수 | 간결한 함수 표현 및 이벤트 콜백 작성 |
| 구조분해 할당 | 저장소 객체에서 name, description 등의 속성 추출 |
| 템플릿 리터럴 | `${}` 표현식으로 URL 및 카드 문자열 구성 |
| `forEach()` | 요소별 이벤트 등록 및 반복 처리 |
| `map()` | 배열 요소를 새로운 값으로 변환 (프로젝트 카드, 검증 결과) |
| `every()` | 모든 입력 항목의 검증 통과 여부 확인 |

`const`로 선언한 객체도 내부 속성은 변경할 수 있습니다. 따라서 `state.theme`의 값을 변경하는 것은 가능합니다. HTML에 직접 이벤트 코드를 넣는 대신 JavaScript에서 이벤트 리스너를 등록해 구조와 동작을 분리했습니다.

## 7. 이벤트 → 상태 → 렌더링 흐름

상태(state)는 현재 화면을 결정하는 데이터입니다. 이벤트는 상태 변경을 유발하고, 렌더링 함수는 상태를 읽어 DOM에 반영합니다. 상태와 화면 갱신을 분리하면 기능 추가 및 디버깅이 쉬워집니다.

```javascript
const state = {
    theme: 'light',
    menuOpen: false,
    projects: [],
    projectStatus: 'loading'
};
```

| 기능 | 이벤트 | 상태 변화 | 화면 반영 |
|---|---|---|---|
| 테마 | 해·달 버튼 클릭 | `state.theme` 변경 | `renderTheme()` |
| 모바일 메뉴 | 햄버거 버튼 클릭 | `state.menuOpen` 변경 | `renderMenu()` |
| GitHub 프로젝트 | 초기 실행·재시도 | `state.projects`, `state.projectStatus` 변경 | `renderProjects()` |
| 문의 폼 | 입력·제출 | 입력값과 검증 결과 변화 | `validateField()` 및 오류·완료 메시지 갱신 |

문의 폼은 별도 전역 상태 객체 대신 입력 요소 및 검증 결과를 이용합니다.

### 테마 및 LocalStorage

클릭 → light/dark 변경 → `localStorage.setItem()` → `renderTheme()` 순서로 처리합니다. 초기 실행 시 `localStorage.getItem('zozo-theme')`로 저장된 값을 읽고 유효한 테마인지 확인합니다. LocalStorage는 동일한 origin에서 브라우저를 새로고침해도 설정을 유지하는 클라이언트 저장소입니다. 저장이 제한된 환경에 대비하여 try/catch를 사용했습니다.

### 모바일 메뉴

`state.menuOpen`을 반전시키고 `navMenu.classList.toggle('active', state.menuOpen)`으로 표시 상태를 동기화합니다. 메뉴 링크 선택 및 데스크톱 너비로 변경할 때 메뉴를 닫습니다. `aria-expanded`도 상태에 따라 갱신합니다.

## 8. GitHub API와 비동기 처리

```text
https://api.github.com/users/zozo2026co/repos?per_page=100&sort=updated
```

공개 저장소 정보를 가져와 이름, 설명, 대표 언어, 별 개수, 저장소 링크를 표시합니다. 현재 구현은 최대 100개의 공개 저장소를 한 번 요청하며 별도의 페이지네이션은 구현하지 않았습니다. 비밀 토큰은 사용하지 않습니다.

### fetch, Promise, async/await, try/catch

`fetch()`는 HTTP 요청의 응답을 Promise로 반환합니다. `async` 함수 안에서 `await`를 사용하면 Promise가 완료된 후 이어서 처리할 수 있습니다. 네트워크 요청 중에도 브라우저 전체가 멈추지 않습니다. HTTP 404/403 등의 응답은 fetch 자체가 반드시 거부되는 것은 아니므로 `response.ok`를 별도로 검사합니다. `response.json()`도 비동기로 처리합니다.

실제 구현의 핵심 흐름을 축약하면 다음과 같습니다.

```javascript
state.projectStatus = 'loading';
renderProjects();
try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP 오류: ${response.status}`);
    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error('저장소 데이터 형식 오류');
    state.projects = repositories;
    state.projectStatus = repositories.length > 0 ? 'success' : 'empty';
} catch (error) {
    state.projects = [];
    state.projectStatus = 'error';
}
renderProjects();
```

### API 상태별 처리

| 상태 | 조건 | 화면 |
|---|---|---|
| Loading | 요청 시작 | 프로젝트를 불러오는 중... |
| Success | 정상 응답, 저장소 존재 | 프로젝트 수와 카드 목록 |
| Empty | 정상 응답, 빈 배열 | 표시할 프로젝트가 없습니다. |
| Error | HTTP·네트워크·데이터 오류 | 오류 안내 및 다시 시도 버튼 |

카드는 `map(createProjectCard).join('')`로 생성합니다. 외부에서 들어온 텍스트는 `escapeHTML()`로 처리하여 HTML로 해석될 위험을 줄입니다. 향후에는 링크 속성도 별도 검증하거나 DOM API로 안전하게 생성하도록 개선할 수 있습니다. 공개 API는 네트워크 환경과 호출 제한의 영향을 받을 수 있습니다.

## 9. 스크롤 및 문의 폼

- CSS `scroll-behavior: smooth`로 섹션 간 부드러운 이동을 제공합니다.
- 스크롤 60px 이상에서 헤더 스타일을 변경하고 300px 이상에서 상단 이동 버튼을 표시합니다.
- `IntersectionObserver`로 섹션의 화면 진입을 감지해 등장 효과를 적용한 뒤 관찰을 해제합니다.
- `prefers-reduced-motion` 설정을 고려하여 애니메이션을 줄입니다.
- 문의 폼은 `preventDefault()`로 기본 제출을 막고 `trim()`으로 공백 입력을 확인합니다. 이메일은 정규표현식으로 기본 형식을 검증합니다. 오류 항목에는 `aria-invalid`와 안내 문구를 표시하며 첫 오류 항목으로 포커스를 이동합니다.
- 정상 입력 시 검증 완료 메시지를 표시하고 폼을 초기화합니다. **실제 이메일을 발송하는 백엔드는 구현하지 않았습니다.**

## 10. 기능 검증 및 과제 요구사항 점검

| 점검 항목 | 결과 |
|---|---|
| Hero / About / Skills / Projects / Contact / Footer | 구현 및 표시 확인 |
| 시맨틱 태그, CSS 변수, Flexbox, Grid | 구현 |
| 데스크톱·모바일·태블릿 반응형 | 사용자 테스트 정상 |
| 테마 전환 및 새로고침 후 유지 | 사용자 테스트 정상 |
| 햄버거 메뉴 및 스크롤 기능 | 사용자 테스트 정상 |
| GitHub API 정상 응답 | 실제 프로젝트 카드 4개 표시 확인 (초기 테스트 기준) |
| API Loading / Error / Empty | 코드 구현; 별도 강제 상태 테스트 필요 |
| 문의 폼 필수 입력 및 이메일 검증 | 오류 메시지 확인 및 정상 입력 사용자 테스트 |
| GitHub Pages 배포 | 접속 확인; 최신 프로필 및 README 반영 후 재확인 필요 |
| 스크린샷 3종 | 저장 완료 |
| 브라우저 Console 최종 점검 | 추가 확인 필요 |

테스트 결과는 개발 중 확인한 화면 및 사용자 실행 결과에 근거합니다. 확인하지 않은 항목은 완료로 표시하지 않았습니다.

## 11. 문제 해결 과정

| 문제 | 원인 및 해결 |
|---|---|
| 메인 제목의 마지막 단어가 세 번째 줄로 이동 | 데스크톱 제목 너비 제약을 완화하고 해당 해상도에서 `white-space: nowrap` 적용 |
| 한글 단어가 중간에서 분리됨 | 자기소개 문단에 `word-break: keep-all` 및 `overflow-wrap: break-word` 적용 |
| 프로필 이미지 대신 대체 텍스트 표시 | HTML 경로와 실제 파일명 `images/profile.png` 일치 여부 확인 및 파일 재저장 |
| 다른 PC에서 Live Server 실행 제한 | 본인 저장소 복제 후 Workspace Trust 설정 확인 |
| 스크린샷이 HTML로 저장됨 | 웹페이지 저장과 화면 캡처를 구분하고 PNG 이미지로 변환 |

## 12. 실행 및 배포 방법

```powershell
git clone https://github.com/zozo2026co/portfolio.git
cd portfolio
code .
```

VS Code에서 Live Server를 사용하여 `index.html`을 실행합니다. 별도의 패키지 설치나 빌드 명령은 필요하지 않습니다.

GitHub Pages는 정적 웹사이트를 호스팅합니다. 저장소 Settings → Pages → Deploy from a branch → main → / (root)로 설정했습니다. 이후 main 브랜치에 변경 내용을 push하면 배포 과정이 다시 실행됩니다.

## 13. 학습 정리와 향후 목표

이 프로젝트는 HTML 구조, CSS 표현, JavaScript 동작을 연결하고, 외부 API의 데이터를 사용자 인터페이스로 표현하는 실습입니다. 핵심 복습 주제는 Flexbox와 Grid의 선택 기준, DOM 이벤트 처리, 상태와 렌더링의 분리, 비동기 요청 및 예외 처리입니다. AI를 활용하여 디자인과 코드 초안을 작성하고 직접 실행 및 오류 수정을 진행했습니다. 향후에는 API 상태별 테스트를 보강하고 접근성 및 링크 처리 방식을 개선하며, 보드게임 개발과 디지털 교육에 웹 기술을 활용하는 것을 목표로 합니다.
