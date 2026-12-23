
// ========================================
// ZOZO Portfolio
// Mission 1-1 | Vanilla JavaScript
// ========================================

// 1. DOM 요소 선택
const root = document.documentElement;
const header = document.querySelector('.header');
const themeToggle = document.querySelector('#theme-toggle');
const themeAuto = document.querySelector('#theme-auto');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollTopButton = document.querySelector('#scroll-top');

const projectGrid = document.querySelector('#project-grid');
const projectFilters = document.querySelector('#project-filters');
const projectStatus = document.querySelector('#project-status');
const retryButton = document.querySelector('#retry-button');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');


// 2. 상태 관리
const state = {
    theme: systemTheme.matches ? 'dark' : 'light',
    themeMode: 'system',
    language: 'all',
    menuOpen: false,
    projects: [],
    projectStatus: 'loading'
};


// 3. 다크 모드
const renderTheme = () => {
    root.dataset.theme = state.theme;

    const isDark = state.theme === 'dark';

    themeToggle.textContent = isDark ? '☀' : '☾';

    themeToggle.setAttribute(
        'aria-label',
        isDark ? '라이트 모드 전환' : '다크 모드 전환'
    );

    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeAuto.setAttribute('aria-pressed', String(state.themeMode === 'system'));
};

try {
    const savedTheme = localStorage.getItem('zozo-theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
        state.themeMode = 'manual';
    }
} catch (error) {
    console.warn('테마 설정을 읽을 수 없습니다.', error);
}

renderTheme();

themeToggle.addEventListener('click', () => {
    state.themeMode = 'manual';
    state.theme = state.theme === 'light' ? 'dark' : 'light';

    try {
        localStorage.setItem('zozo-theme', state.theme);
    } catch (error) {
        console.warn('테마 설정을 저장할 수 없습니다.', error);
    }

    renderTheme();
});


// 보너스: 시스템 테마 자동 감지 및 복원
systemTheme.addEventListener('change', (event) => {
    if (state.themeMode === 'system') {
        state.theme = event.matches ? 'dark' : 'light';
        renderTheme();
    }
});
themeAuto.addEventListener('click', () => {
    state.themeMode = 'system';
    state.theme = systemTheme.matches ? 'dark' : 'light';
    try {
        localStorage.removeItem('zozo-theme');
    } catch (error) {
        console.warn('테마 설정을 초기화할 수 없습니다.', error);
    }
    renderTheme();
});

// 4. 모바일 햄버거 메뉴
const renderMenu = () => {
    navMenu.classList.toggle('active', state.menuOpen);

    menuToggle.textContent = state.menuOpen ? '×' : '☰';

    menuToggle.setAttribute(
        'aria-expanded',
        String(state.menuOpen)
    );

    menuToggle.setAttribute(
        'aria-label',
        state.menuOpen ? '메뉴 닫기' : '메뉴 열기'
    );
};

menuToggle.addEventListener('click', () => {
    state.menuOpen = !state.menuOpen;
    renderMenu();
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        state.menuOpen = false;
        renderMenu();
    });
});

window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && state.menuOpen) {
        state.menuOpen = false;
        renderMenu();
    }
});


// 5. 스크롤 기능
const handleScroll = () => {
    const scrollY = window.scrollY;

    header.classList.toggle('scrolled', scrollY >= 60);

    scrollTopButton.classList.toggle(
        'visible',
        scrollY >= 300
    );
};

window.addEventListener('scroll', handleScroll, {
    passive: true
});

handleScroll();

scrollTopButton.addEventListener('click', () => {
    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth'
    });
});


// 6. 스크롤 애니메이션
const revealElements = document.querySelectorAll('.reveal');

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('pending');
                    entry.target.classList.add('visible');

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    revealElements.forEach((element) => {
        element.classList.add('pending');
        observer.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add('visible');
    });
}


// 보너스: Hero 타이핑 효과 (문자 공간을 유지하여 줄바꿈 방지)
const startTyping = () => {
    if (reducedMotion) return;
    const letters = [];
    document.querySelectorAll('.typing-line').forEach((line) => {
        const text = line.textContent;
        line.textContent = '';
        Array.from(text).forEach((character) => {
            const letter = document.createElement('span');
            letter.textContent = character;
            letter.classList.add('typing-hidden');
            line.append(letter);
            letters.push(letter);
        });
    });
    if (!letters.length) return;
    let index = 0;
    const timer = setInterval(() => {
        letters[index].classList.remove('typing-hidden');
        index += 1;
        if (index === letters.length) clearInterval(timer);
    }, 85);
};
startTyping();

// 7. GitHub API 설정
const GITHUB_USERNAME = 'zozo2026co';

const BOARDGAME_LIBRARY_URL = 'https://zozo2026co.github.io/zozo-boardgame-library/';

const API_URL =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;


// 8. 안전한 HTML 문자열 처리
const escapeHTML = (value) => {
    const element = document.createElement('div');

    element.textContent = String(value ?? '');

    return element.innerHTML.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
};


// 9. 프로젝트 카드 생성
const createProjectCard = (repo) => {
    const {
        name,
        description,
        language,
        stargazers_count,
        html_url
    } = repo;

    return `
        <article class="project-card">
            <h3>${escapeHTML(name)}</h3>

            <p>
                ${escapeHTML(
                    description || '저장소 설명이 없습니다.'
                )}
            </p>

            <p>
                사용 언어:
                ${escapeHTML(language || '미지정')}
            </p>

            <p>
                ★ ${escapeHTML(stargazers_count)}
            </p>

            <div class="project-links">
                ${name === 'zozo-boardgame-library' ? `
                    <a href="${BOARDGAME_LIBRARY_URL}">책가도 홈페이지 보기 →</a>
                ` : ''}
                <a href="${escapeHTML(html_url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                    GitHub에서 보기 →
                </a>
            </div>
        </article>
    `;
};


// 보너스: API 데이터에서 언어별 버튼을 생성하고 필터 상태를 반영
const getLanguage = (repo) => repo.language || '미지정';
const renderFilters = () => {
    projectFilters.replaceChildren();
    const languages = [...new Set(state.projects.map(getLanguage))].sort();
    if (!languages.includes(state.language)) state.language = 'all';
    ['all', ...languages].forEach((language) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn secondary filter-button';
        button.textContent = language === 'all' ? '전체' : language;
        button.setAttribute('aria-pressed', String(state.language === language));
        button.dataset.language = language;
        projectFilters.append(button);
    });
};

// 이벤트 위임: 동적으로 생성되는 필터의 클릭을 부모에서 한 번만 처리
projectFilters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-language]');
    if (!button || !projectFilters.contains(button)) return;

    const language = button.dataset.language;
    state.language = language;
    renderProjects();
    // 필터 버튼이 새로 만들어져도 선택한 버튼의 키보드 포커스를 복원한다.
    [...projectFilters.children].find(item => item.dataset.language === language)?.focus();
});

// 10. 프로젝트 상태 렌더링
const renderProjects = () => {
    projectGrid.innerHTML = '';
    retryButton.hidden = true;
    projectFilters.hidden = state.projectStatus !== 'success';

    switch (state.projectStatus) {
        case 'loading':
            projectStatus.textContent =
                '프로젝트를 불러오는 중...';
            break;

        case 'success': {
            renderFilters();
            const visibleProjects = state.language === 'all'
                ? state.projects
                : state.projects.filter((repo) => getLanguage(repo) === state.language);
            projectStatus.textContent = state.language === 'all'
                ? `총 ${state.projects.length}개의 프로젝트`
                : `${state.language}: ${visibleProjects.length}개 / 전체 ${state.projects.length}개`;
            projectGrid.innerHTML = visibleProjects.map(createProjectCard).join('');
            break;
        }

        case 'empty':
            projectStatus.textContent =
                '표시할 프로젝트가 없습니다.';
            break;

        case 'error':
            projectStatus.textContent =
                '프로젝트를 불러올 수 없습니다.';

            retryButton.hidden = false;
            break;
    }
};


// 11. GitHub API 비동기 호출
const fetchProjects = async () => {
    state.projectStatus = 'loading';

    renderProjects();

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP 오류: ${response.status}`);
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error('저장소 데이터 형식 오류');
        }

        state.projects = repositories;

        state.projectStatus =
            state.projects.length > 0 ? 'success' : 'empty';

    } catch (error) {
        console.error('GitHub API 오류:', error);

        state.projects = [];
        state.projectStatus = 'error';
    }

    renderProjects();
};

retryButton.addEventListener('click', fetchProjects);

fetchProjects();


// 12. 문의 폼 유효성 검사
const fields = [
    document.querySelector('#name'),
    document.querySelector('#email'),
    document.querySelector('#message')
];

const validateField = (field) => {
    const value = field.value.trim();
    const errorElement = document.querySelector(
        `#${field.id}-error`
    );

    let errorMessage = '';

    if (value === '') {
        const requiredMessages = {
            name: '이름을 입력해 주세요.',
            email: '이메일을 입력해 주세요.',
            message: '메시지를 입력해 주세요.'
        };

        errorMessage = requiredMessages[field.id];

    } else if (field.id === 'email') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
            errorMessage = '올바른 이메일 주소를 입력해 주세요.';
        }
    }

    errorElement.textContent = errorMessage;

    field.setAttribute(
        'aria-invalid',
        String(errorMessage !== '')
    );

    return errorMessage === '';
};


// 13. 실시간 입력 검사
fields.forEach((field) => {
    field.addEventListener('input', () => {
        validateField(field);
        formStatus.textContent = '';
    });
});


// 14. 문의 폼 제출 (Formspree 실제 전송)
const submitButton = contactForm.querySelector('button[type="submit"]');
let isSending = false;

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isSending) return;

    formStatus.textContent = '';
    const isValid = fields.map(validateField).every(Boolean);
    if (!isValid) {
        fields.find(field => field.getAttribute('aria-invalid') === 'true')?.focus();
        formStatus.textContent = '입력 내용을 다시 확인해 주세요.';
        return;
    }

    const data = new FormData(contactForm);
    fields.forEach(field => data.set(field.name, field.value.trim()));
    isSending = true;
    submitButton.disabled = true;
    fields.forEach(field => { field.readOnly = true; });
    contactForm.setAttribute('aria-busy', 'true');
    formStatus.textContent = '메시지를 전송하고 있습니다…';
    submitButton.textContent = 'Sending…';

    try {
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: data,
            headers: { Accept: 'application/json' }
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        formStatus.textContent = '메시지가 성공적으로 전송되었습니다. 감사합니다!';
        contactForm.reset();
        fields.forEach(field => field.removeAttribute('aria-invalid'));
    } catch (error) {
        console.error('문의 전송 오류:', error);
        formStatus.textContent = '메시지 전송을 확인하지 못했습니다. 연결 상태를 확인해 주세요. 입력 내용은 유지됩니다.';
    } finally {
        isSending = false;
        submitButton.disabled = false;
        submitButton.textContent = 'Send Message';
        fields.forEach(field => { field.readOnly = false; });
        contactForm.removeAttribute('aria-busy');
    }
});
