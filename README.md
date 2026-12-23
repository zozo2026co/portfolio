# ZOZO | 배움의 연결

> 서로 다른 배움, 하나로 이어지는 길.

**Codyssey Mission 1-1 — 나를 소개하는 웹페이지**

보드게임, 한국무용, 코디세이, AI라는 서로 다른 배움을 연결하여 예술과 과학의 융합을 추구하는 자기소개 포트폴리오입니다. 보드게임 개발과 디지털 교육을 목표로, 코디세이 학습 과정과 개발 프로젝트를 기록합니다.

- 배포: https://zozo2026co.github.io/portfolio/
- 저장소: https://github.com/zozo2026co/portfolio
- 개발 방식: 외부 프레임워크 없이 HTML, CSS, Vanilla JavaScript 사용

**THE ART OF PLAY — 놀이의 예술, 사고의 확장**

## 1. 화면 미리보기

아래 이미지는 기본 과제 검증 시 촬영한 화면입니다. 최종 선택 과제의 배포 검증 결과는 11절에 정리했습니다.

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
| 문의 전송 | Formspree (HTTP POST), FormData |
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

기본 스타일을 작은 화면에 맞게 작성하고 `min-width` 미디어 쿼리로 큰 화면의 배치를 확장했습니다. HTML의 viewport 메타 태그(`width=device-width, initial-scale=1.0`)로 모바일 기기의 실제 CSS 뷰포트에 맞게 렌더링합니다.

**모바일 퍼스트를 선택한 성능상 이유:** 모바일은 화면 크기, CPU·메모리, 네트워크 환경의 제약을 고려해야 합니다. 작은 화면에 필요한 단순한 기본 레이아웃부터 정의하고 큰 화면에서만 768px·1024px 확장 규칙을 적용하면, 모바일에 불필요한 데스크톱 배치 규칙을 적용한 뒤 되돌리는 작업과 중복 CSS를 줄일 수 있습니다. 이를 통해 스타일 계산과 유지보수 부담을 줄이는 방향으로 설계했습니다. 또한 WebP 배경, 외부 프레임워크 없는 구현, 단일 HTML/CSS/JS를 사용하여 불필요한 리소스 의존성을 줄였습니다. 미디어 쿼리만으로 동일 CSS 파일의 다운로드 용량이 감소하거나 성능 향상이 보장되는 것은 아니며, Lighthouse 등으로 실제 성능 수치를 측정하지는 않았습니다.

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

### 이벤트 위임(Event Delegation)과 이벤트 버블링

이벤트 위임은 자식 요소 각각에 리스너를 등록하지 않고, 이벤트 버블링(클릭 이벤트가 자식에서 상위 요소로 전파되는 특성)을 이용하여 공통 부모 요소에 리스너 한 개만 등록하는 방식입니다. 동적으로 생성되고 다시 렌더링되는 언어별 필터 버튼에 이 패턴을 적용했습니다.

```javascript
projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-language]');
    if (!button || !projectFilters.contains(button)) return;
    const language = button.dataset.language;
    state.language = language;
    renderProjects();
    [...projectFilters.children]
        .find(item => item.dataset.language === language)?.focus();
});
```

`event.target`은 클릭이 시작된 요소이고, `event.currentTarget`은 리스너가 등록된 부모 요소입니다. `closest()`로 클릭 대상에 해당하는 필터 버튼을 찾고 `contains()`로 부모 내부인지 검증합니다. 필터 버튼의 `data-language`를 읽어 상태를 변경한 후 카드 목록을 다시 렌더링합니다. 부모 요소는 유지되므로 버튼을 재생성해도 리스너를 다시 등록할 필요가 없고, 버튼 수에 비례해 리스너가 늘어나는 것을 방지하며 유지보수와 메모리 사용 측면에서 효율적입니다. 단독으로 존재하는 테마 및 메뉴 버튼은 직접 이벤트 등록을 사용합니다. 키보드로 버튼을 활성화해도 같은 클릭 이벤트가 발생하며 재렌더 후 선택한 버튼으로 포커스를 복원합니다.

## 7. 이벤트 → 상태 → 렌더링 흐름

상태(state)는 현재 화면을 결정하는 데이터입니다. 이벤트는 상태 변경을 유발하고, 렌더링 함수는 상태를 읽어 DOM에 반영합니다. 상태와 화면 갱신을 분리하면 기능 추가 및 디버깅이 쉬워집니다. 테마·메뉴·프로젝트의 단일 진실 원천(single source of truth)은 `state` 객체이며, 이벤트로 상태를 갱신한 뒤 해당 렌더링 함수를 실행하므로 동일한 상태에서 일관된 화면을 얻을 수 있습니다.

```javascript
const state = {
    theme: systemTheme.matches ? 'dark' : 'light',
    themeMode: 'system',
    language: 'all',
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
| 언어 필터 | 언어 버튼 클릭 | `state.language` 변경 | `renderProjects()` |
| 문의 폼 | 입력·제출 | 입력값, 검증 결과, 전송 중 상태 `isSending` | `validateField()` 및 전송 상태 메시지 갱신 |

문의 폼은 입력 요소와 검증 결과, 중복 제출 방지를 위한 `isSending` 상태를 이용합니다.

### 테마 및 LocalStorage

클릭 → light/dark 변경 → `localStorage.setItem()` → `renderTheme()` 순서로 처리합니다. 초기 실행 시 `localStorage.getItem('zozo-theme')`로 저장된 수동 설정을 우선하고, 없으면 `matchMedia('(prefers-color-scheme: dark)')`로 시스템 테마를 감지합니다. 자동 버튼은 저장된 수동 설정을 제거하고 시스템 테마로 복귀합니다. LocalStorage는 동일한 origin에서 브라우저를 새로고침해도 설정을 유지하는 클라이언트 저장소입니다. 저장이 제한된 환경에 대비하여 try/catch를 사용했습니다.

| 테마 선택 조건 | 상태 및 동작 |
|---|---|
| 저장된 수동 설정 없음 | system 모드에서 운영체제 테마 사용 |
| 해·달 버튼 클릭 | manual 모드로 전환, 선택값 저장 |
| 운영체제 테마 변경 | system 모드일 때만 화면 갱신 |
| 자동 버튼 클릭 | 수동 저장값 제거, system 모드 복귀 |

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
- `IntersectionObserver`로 섹션의 화면 진입을 감지해 등장 효과를 적용한 뒤 관찰을 해제합니다. 임계값(threshold)은 0.2로 설정했습니다.
- `prefers-reduced-motion` 설정을 고려하여 애니메이션을 줄입니다.
- 문의 폼은 `preventDefault()`로 기본 제출을 막고 `trim()`으로 공백 입력을 확인합니다. 이메일은 정규표현식으로 기본 형식을 검증합니다. 오류 항목에는 `aria-invalid`와 안내 문구를 표시하며 첫 오류 항목으로 포커스를 이동합니다.
- 정상 입력 시 `FormData`와 `fetch()`를 이용해 Formspree에 실제 POST 요청을 전송합니다. 서버가 성공 응답을 반환한 경우에만 폼을 초기화합니다. 실패하면 입력값을 유지합니다.

## 10. 보너스 과제 구현 원리 (4종)

| 선택 과제 | 핵심 기술 | 구현 파일 |
|---|---|---|
| 프로젝트 언어별 필터 | `map()`, `Set`, `filter()`, 상태 및 렌더링 | js/script.js, index.html, css/style.css |
| Hero 타이핑 | `setInterval()`, `clearInterval()`, DOM | js/script.js, index.html |
| 시스템 다크 모드 | `matchMedia()`, change 이벤트, LocalStorage | js/script.js, index.html |
| 실제 문의 전송 | Formspree, `FormData`, `fetch()`, async/await | index.html, js/script.js |

### 10-1. 프로젝트 언어별 필터링

GitHub API에서 반환한 저장소 배열의 대표 언어를 `map()`으로 추출하고 `Set`으로 중복을 제거하여 버튼을 동적으로 생성합니다. 부모 `#project-filters`에 등록한 이벤트 위임 리스너가 버튼 선택을 처리하면 `state.language`가 변경되고 `renderProjects()`에서 `filter()`로 일치하는 저장소만 표시합니다. 전체 데이터는 그대로 유지되므로 추가 API 호출 없이 다시 전체 목록을 볼 수 있습니다. 언어가 없는 저장소는 '미지정'으로 처리하고, 선택 상태를 `aria-pressed`에 반영합니다.

```javascript
const visibleProjects = state.language === 'all'
    ? state.projects
    : state.projects.filter(repo => getLanguage(repo) === state.language);
```

### 10-2. Hero 타이핑 효과

`startTyping()`은 제목의 각 문자를 span으로 감싼 뒤 CSS의 `.typing-hidden` 클래스(`visibility: hidden`)로 공간을 보존합니다. `setInterval()`을 사용하여 85ms마다 한 글자씩 표시하고, 마지막 문자까지 표시하면 `clearInterval()`로 타이머를 종료합니다. 글자 배치를 유지하여 제목의 불필요한 줄바꿈과 흔들림을 줄였습니다. 시스템에서 동작 줄이기를 선택한 경우에는 타이핑 효과를 생략합니다. 제목 전체는 `aria-label`로 제공됩니다.

### 10-3. 시스템 다크 모드 감지

`matchMedia('(prefers-color-scheme: dark)')`의 matches 값으로 시스템 설정을 읽고, change 이벤트로 시스템 변경을 반영합니다.

- 처음 방문하거나 자동 모드인 경우: 운영체제 테마를 따릅니다.
- 해·달 버튼으로 직접 선택한 경우: 수동 테마가 시스템보다 우선하고 LocalStorage에 저장됩니다.
- 자동 버튼을 누를 경우: 저장된 수동 설정을 지우고 시스템 테마를 다시 적용합니다.

### 10-4. Formspree 실제 문의 전송

HTML form의 `action`에는 Formspree에서 발급한 공개 전송 주소를 넣고 `method="POST"`를 지정합니다. 개인 수신 이메일 주소나 비밀 키를 코드에 직접 넣지 않았습니다.

1. 이름, 이메일, 메시지의 필수 입력과 이메일 형식을 확인합니다.
2. `FormData`를 구성하고 전송 중에는 버튼을 비활성화하여 중복 제출을 막습니다.
3. `fetch()`로 POST 요청을 보내고 `response.ok`를 검사합니다.
4. 성공 시 안내 메시지를 표시하고 폼을 초기화합니다.
5. HTTP 오류나 네트워크 실패 시 입력값을 유지하고 실패 안내를 표시합니다.
6. `finally`에서 제출 버튼과 입력란을 다시 활성화합니다.

Formspree 대시보드에서 테스트 제출물 1건과 스팸 0건을 확인했습니다(2026-12-17). 별도의 수신 이메일 도착 확인은 아직 기록되지 않았습니다. 문의 데이터는 외부 서비스에 전달되므로 민감정보를 입력하지 않도록 주의해야 합니다. 무료 플랜의 월 50건 및 최근 30일 제출 기록 한도는 [Formspree 공식 요금 안내](https://formspree.io/plans)를 확인합니다.

## 11. 기능 검증 및 과제 요구사항 점검

| 점검 항목 | 결과 |
|---|---|
| Hero / About / Skills / Projects / Contact / Footer | 구현 및 표시 확인 |
| 시맨틱 태그, CSS 변수, Flexbox, Grid | 구현 |
| 데스크톱·모바일·태블릿 반응형 | 사용자 테스트 정상 |
| 테마 전환 및 새로고침 후 유지 | 사용자 테스트 정상 |
| 햄버거 메뉴 및 스크롤 기능 | 사용자 테스트 정상 |
| GitHub API 정상 응답 | 실제 프로젝트 카드 4개 표시 확인 (초기 테스트 기준) |
| API Loading / Error / Empty | Loading·Error·Empty 모의 테스트 통과; 오프라인 오류 및 복구, 빈 배열은 사용자 테스트 확인 |
| 문의 폼 필수 입력 및 이메일 검증 | 오류 메시지 확인 및 정상 입력 사용자 테스트 |
| GitHub Pages 배포 | 최신 보너스 포함 GitHub Pages 배포 성공 및 공개 URL 접속 확인 (2026-12-17) |
| 스크린샷 3종 | 저장 완료 |
| 언어별 필터 | 이벤트 위임 적용 전 배포 화면에서 전체 5개, Python 3개 필터 및 전체 복귀 확인; 이벤트 위임 적용 후 모의 테스트 통과, 최신 배포 재확인 필요 |
| Hero 타이핑 | 모의 DOM·타이머 테스트 통과; 배포 화면에서 20개 문자 최종 표시 확인 |
| 시스템 다크 모드 | 모의 시스템 설정 테스트 통과; 배포 화면 수동 다크 모드 및 자동 모드 복귀 확인. 실제 OS 설정 변경 추가 확인 필요 |
| Formspree 전송 | 유효성 검사, 중복 방지, 성공·HTTP 오류·오프라인 모의 테스트 통과; 실제 제출 1건 확인, 이메일 도착 별도 확인 필요 |
| THE ART OF PLAY 문구 | 사용자 로컬 홈페이지 정상 적용 확인 |
| 브라우저 Console 최종 점검 | 배포 브라우저 확인 중 사이트 코드 관련 오류는 관찰되지 않음(브라우저 확장 기능 자체 로그는 제외) |

테스트 결과는 개발 중 확인한 화면 및 사용자 실행 결과에 근거합니다. 확인하지 않은 항목은 완료로 표시하지 않았습니다.

## 12. 문제 해결 과정

| 문제 | 원인 및 해결 |
|---|---|
| 메인 제목의 마지막 단어가 세 번째 줄로 이동 | 데스크톱 제목 너비 제약을 완화하고 해당 해상도에서 `white-space: nowrap` 적용 |
| 한글 단어가 중간에서 분리됨 | 자기소개 문단에 `word-break: keep-all` 및 `overflow-wrap: break-word` 적용 |
| 프로필 이미지 대신 대체 텍스트 표시 | HTML 경로와 실제 파일명 `images/profile.png` 일치 여부 확인 및 파일 재저장 |
| 다른 PC에서 Live Server 실행 제한 | 본인 저장소 복제 후 Workspace Trust 설정 확인 |
| 스크린샷이 HTML로 저장됨 | 웹페이지 저장과 화면 캡처를 구분하고 PNG 이미지로 변환 |
| 다른 PC의 Git 작성자 정보가 적용됨 | 프로젝트별 Git 작성자 이름과 이메일을 본인 계정으로 수정하고 기존 두 커밋의 작성자 정보를 정정 |
| DevTools 오프라인 테스트 후 페이지가 열리지 않음 | Network 설정을 온라인으로 복원한 뒤 다시 로드 |

## 13. 실행 및 배포 방법

```powershell
git clone https://github.com/zozo2026co/portfolio.git
cd portfolio
code .
```

VS Code에서 Live Server를 사용하여 `index.html`을 실행합니다. 별도의 패키지 설치나 빌드 명령은 필요하지 않습니다.

GitHub Pages는 정적 웹사이트를 호스팅합니다. 저장소 Settings → Pages → Deploy from a branch → main → / (root)로 설정했습니다. 이후 main 브랜치에 변경 내용을 push하면 배포 과정이 다시 실행됩니다.

## 14. 학습 정리와 향후 목표

이 프로젝트는 HTML 구조, CSS 표현, JavaScript 동작을 연결하고, 외부 API의 데이터를 사용자 인터페이스로 표현하는 실습입니다. 핵심 복습 주제는 Flexbox와 Grid의 선택 기준, DOM 이벤트 처리, 상태와 렌더링의 분리, 비동기 요청 및 예외 처리입니다. AI를 활용하여 디자인과 코드 초안을 작성하고 직접 실행 및 오류 수정을 진행했습니다. 향후에는 최신 모바일 화면 및 실제 운영체제 테마 변경 테스트를 보강하고 접근성 및 링크 처리 방식을 개선하며, 보드게임 개발과 디지털 교육에 웹 기술을 활용하는 것을 목표로 합니다.



## 과제 1-2 연계 및 평가 피드백 반영

- [ZOZO 보드게임 책가도 (React SPA)](https://zozo2026co.github.io/zozo-boardgame-library/)를 자기소개 보드게임 카드와 GitHub API 프로젝트 카드에서 열 수 있습니다. 기존 API 필터 및 재시도 흐름을 유지하며, 자기소개 링크는 API 실패와 무관하게 동작합니다.
- 카드 설명의 한글 줄바꿈 피드백을 반영하여 `css/style.css`의 설명 문단에 `word-break: keep-all`과 `overflow-wrap: break-word`를 적용했습니다. 일반적인 한글 어절은 통째로 줄을 넘기고, 카드 폭보다 긴 문자열만 예외적으로 줄바꿈합니다.
- 두 과제는 별도의 저장소와 배포 주소를 유지합니다. 과제 1-2의 책가도 하단에는 포트폴리오로 돌아가는 링크가 있습니다.
