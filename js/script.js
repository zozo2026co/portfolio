
// ========================================
// ZOZO Portfolio
// Mission 1-1 | Vanilla JavaScript
// ========================================

// 1. DOM 요소 선택
const root = document.documentElement;
const header = document.querySelector('.header');
const themeToggle = document.querySelector('#theme-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollTopButton = document.querySelector('#scroll-top');

const projectGrid = document.querySelector('#project-grid');
const projectStatus = document.querySelector('#project-status');
const retryButton = document.querySelector('#retry-button');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');


// 2. 상태 관리
const state = {
    theme: 'light',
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
};

try {
    const savedTheme = localStorage.getItem('zozo-theme');

    if (savedTheme === 'dark' || savedTheme === 'light') {
        state.theme = savedTheme;
    }
} catch (error) {
    console.warn('테마 설정을 읽을 수 없습니다.', error);
}

renderTheme();

themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';

    try {
        localStorage.setItem('zozo-theme', state.theme);
    } catch (error) {
        console.warn('테마 설정을 저장할 수 없습니다.', error);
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


// 7. GitHub API 설정
const GITHUB_USERNAME = 'zozo2026co';

const API_URL =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`;


// 8. 안전한 HTML 문자열 처리
const escapeHTML = (value) => {
    const element = document.createElement('div');

    element.textContent = String(value ?? '');

    return element.innerHTML;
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

            <a href="${escapeHTML(html_url)}"
               target="_blank"
               rel="noopener noreferrer">
                GitHub에서 보기 →
            </a>
        </article>
    `;
};


// 10. 프로젝트 상태 렌더링
const renderProjects = () => {
    projectGrid.innerHTML = '';
    retryButton.hidden = true;

    switch (state.projectStatus) {
        case 'loading':
            projectStatus.textContent =
                '프로젝트를 불러오는 중...';
            break;

        case 'success':
            projectStatus.textContent =
                `총 ${state.projects.length}개의 프로젝트`;

            projectGrid.innerHTML = state.projects
                .map(createProjectCard)
                .join('');
            break;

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


// 14. 문의 폼 제출
contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    formStatus.textContent = '';

    const results = fields.map(validateField);

    const isValid = results.every(Boolean);

    if (!isValid) {
        const firstInvalid = fields.find(
            (field) =>
                field.getAttribute('aria-invalid') === 'true'
        );

        firstInvalid?.focus();

        formStatus.textContent =
            '입력 내용을 다시 확인해 주세요.';

        return;
    }

    formStatus.textContent =
        '입력 검증이 완료되었습니다. 실제 메시지는 전송되지 않습니다.';

    contactForm.reset();

    fields.forEach((field) => {
        field.removeAttribute('aria-invalid');
    });
});
