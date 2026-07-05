// Typing effect
const typeText = "Aspiring software developer with a foundation in full-stack development, data analysis, and digital marketing. B.Tech IT student who likes turning real-world problems into working software.";
const el = document.getElementById('typeOut');
let i = 0;
function typeChar() {
    if (i <= typeText.length) {
        el.innerHTML = typeText.slice(0, i) + '<span class="cursor"></span>';
        i++;
        setTimeout(typeChar, 16);
    } else {
        el.innerHTML = typeText + '<span class="cursor"></span>';
    }
}
typeChar();

// Nav active state + smooth scroll highlight
const navLinks = document.querySelectorAll('[data-nav]');
const sections = document.querySelectorAll('section[id]');
function setActive() {
    let current = sections[0].id;
    const scrollPos = window.scrollY + 140;
    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop) current = sec.id;
    });
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
}
window.addEventListener('scroll', setActive);
setActive();

// Mobile nav toggle
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileNav.classList.remove('open');
}));

// Project accordion
document.querySelectorAll('[data-toggle]').forEach(head => {
    head.addEventListener('click', () => {
        const project = head.parentElement;
        const wasOpen = project.classList.contains('open');
        document.querySelectorAll('.project').forEach(p => p.classList.remove('open'));
        if (!wasOpen) project.classList.add('open');
    });
});

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
revealEls.forEach(elm => io.observe(elm));

// Skill bar fill on view
const barSection = document.getElementById('skillBars');
let barsFilled = false;
const barIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !barsFilled) {
            barsFilled = true;
            document.querySelectorAll('.bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.w + '%';
            });
        }
    });
}, { threshold: 0.3 });
barIo.observe(barSection);

// Scroll progress bar + back-to-top visibility
const progressBar = document.getElementById('progressBar');
const toTop = document.getElementById('toTop');
function onScroll() {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    progressBar.style.width = scrolled + '%';
    toTop.classList.toggle('show', h.scrollTop > 500);
}
window.addEventListener('scroll', onScroll);
onScroll();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Command palette
const cmdkOverlay = document.getElementById('cmdkOverlay');
const cmdkInput = document.getElementById('cmdkInput');
const cmdkList = document.getElementById('cmdkList');
const cmdkTrigger = document.getElementById('cmdkTrigger');

const cmdItems = [
    { label: 'overview', hint: 'terminal intro', href: '#overview' },
    { label: 'skills', hint: 'stack & tools', href: '#skills' },
    { label: 'projects', hint: 'expense tracker, sentiment analysis', href: '#projects' },
    { label: 'education', hint: 'college, school, diploma, achievements', href: '#education' },
    { label: 'certifications', hint: 'AWS, CCNA, MongoDB…', href: '#certifications' },
    { label: 'contact', hint: 'email, phone, socials', href: '#contact' },
    { label: 'email me', hint: 'opens mail client', href: 'mailto:sriganeshkumaravel2006@gmail.com' },
    { label: 'open github', hint: 'github.com/sri-ganesh143', href: 'https://github.com/sri-ganesh143' },
    { label: 'open linkedin', hint: 'linkedin.com/in/sriganesh-k', href: 'https://linkedin.com/in/sriganesh-k-9185ba325' },
];
let cmdSelected = 0;
let cmdFiltered = cmdItems;

function renderCmdList() {
    cmdkList.innerHTML = '';
    if (cmdFiltered.length === 0) {
        cmdkList.innerHTML = '<div class="cmdk-item">No matches</div>';
        return;
    }
    cmdFiltered.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'cmdk-item' + (idx === cmdSelected ? ' selected' : '');
        div.innerHTML = `<span class="idx">${String(idx + 1).padStart(2, '0')}</span><span>${item.label}</span><span class="hint">${item.hint}</span>`;
        div.addEventListener('click', () => goToItem(item));
        cmdkList.appendChild(div);
    });
}

function goToItem(item) {
    closeCmdk();
    if (item.href.startsWith('#')) {
        document.querySelector(item.href).scrollIntoView({ behavior: 'smooth' });
    } else {
        window.open(item.href, item.href.startsWith('mailto') ? '_self' : '_blank');
    }
}

function openCmdk() {
    cmdkOverlay.classList.add('open');
    cmdkInput.value = '';
    cmdFiltered = cmdItems;
    cmdSelected = 0;
    renderCmdList();
    setTimeout(() => cmdkInput.focus(), 30);
}
function closeCmdk() {
    cmdkOverlay.classList.remove('open');
}

cmdkTrigger.addEventListener('click', openCmdk);
cmdkOverlay.addEventListener('click', (e) => { if (e.target === cmdkOverlay) closeCmdk(); });

cmdkInput.addEventListener('input', () => {
    const q = cmdkInput.value.toLowerCase();
    cmdFiltered = cmdItems.filter(i => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q));
    cmdSelected = 0;
    renderCmdList();
});

document.addEventListener('keydown', (e) => {
    const typingInField = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && document.activeElement !== cmdkInput;
    if (e.key === '/' && !cmdkOverlay.classList.contains('open') && !typingInField) {
        e.preventDefault();
        openCmdk();
        return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        cmdkOverlay.classList.contains('open') ? closeCmdk() : openCmdk();
        return;
    }
    if (!cmdkOverlay.classList.contains('open')) return;
    if (e.key === 'Escape') { closeCmdk(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); cmdSelected = Math.min(cmdSelected + 1, cmdFiltered.length - 1); renderCmdList(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSelected = Math.max(cmdSelected - 1, 0); renderCmdList(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (cmdFiltered[cmdSelected]) goToItem(cmdFiltered[cmdSelected]); }
});

// Copy to clipboard
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const text = btn.dataset.copy;
        navigator.clipboard.writeText(text).then(() => {
            btn.classList.add('copied');
            setTimeout(() => btn.classList.remove('copied'), 1400);
        }).catch(() => {
            window.location.href = btn.querySelector('a').getAttribute('href');
        });
    });
});

// Theme toggle (light / dark / system) — session only, no persistent storage
const root = document.documentElement;
const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
let themeMode = 'system';

function applyTheme() {
    let effective;
    if (themeMode === 'system') {
        effective = mediaQuery.matches ? 'light' : 'dark';
    } else {
        effective = themeMode;
    }
    if (effective === 'light') {
        root.setAttribute('data-theme', 'light');
    } else {
        root.removeAttribute('data-theme');
    }
    document.querySelectorAll('.theme-toggle button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === themeMode);
    });
}

function setThemeMode(mode) {
    themeMode = mode;
    applyTheme();
}

document.querySelectorAll('.theme-toggle').forEach(group => {
    group.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => setThemeMode(btn.dataset.mode));
    });
});

mediaQuery.addEventListener('change', () => { if (themeMode === 'system') applyTheme(); });

applyTheme();

// ===== Click-to-shadow feedback on content blocks =====
// Whenever a piece of content (card, chip, section block, etc.) is clicked,
// give it a temporary glowing drop-shadow so the click feels acknowledged.
const CLICK_SHADOW_SELECTOR = [
    '.project', '.edu-card', '.cert-item', '.tag', '.meta-chip',
    '.terminal', '.contact-card', '.stack-chip', '.ach-item',
    '.bar-item', '.skill-group'
].join(',');

let lastShadowed = null;

document.addEventListener('click', (e) => {
    const target = e.target.closest(CLICK_SHADOW_SELECTOR);
    if (!target) return;

    // Remove shadow from whatever was previously shadowed
    if (lastShadowed && lastShadowed !== target) {
        lastShadowed.classList.remove('click-shadow');
    }

    target.classList.add('click-target', 'click-shadow');
    lastShadowed = target;

    // Auto-clear after a moment so it reads as a "click pulse", not a permanent state
    clearTimeout(target._shadowTimeout);
    target._shadowTimeout = setTimeout(() => {
        target.classList.remove('click-shadow');
        if (lastShadowed === target) lastShadowed = null;
    }, 900);
});

// ===== Certificate proof modal =====
// Each cert-item has data-proof="certs/your-file.pdf|jpg|png".
// Drop the matching file in a "certs" folder next to this page and it'll show automatically.
const proofOverlay = document.getElementById('proofOverlay');
const proofTitle = document.getElementById('proofTitle');
const proofBody = document.getElementById('proofBody');

function showProofMissing(path) {
    proofBody.innerHTML =
        '<div class="proof-missing">Certificate not uploaded yet.<br>Add the file at <b>' +
        path + '</b> (next to this HTML file) and it will appear here automatically.</div>';
}

function openProof(path, title) {
    proofTitle.textContent = title;
    proofBody.innerHTML = '<div class="proof-missing">Loading…</div>';
    proofOverlay.classList.add('open');

    const ext = (path.split('.').pop() || '').toLowerCase();

    if (ext === 'pdf') {
        fetch(path, { method: 'HEAD' })
            .then(res => {
                if (!res.ok) throw new Error('not found');
                proofBody.innerHTML = '';
                const iframe = document.createElement('iframe');
                iframe.src = path;
                proofBody.appendChild(iframe);
            })
            .catch(() => showProofMissing(path));
    } else {
        const img = new Image();
        img.onload = () => {
            proofBody.innerHTML = '';
            proofBody.appendChild(img);
        };
        img.onerror = () => showProofMissing(path);
        img.src = path;
    }
}

function closeProof() {
    proofOverlay.classList.remove('open');
    proofBody.innerHTML = '';
}

document.querySelectorAll('[data-view-proof]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = btn.closest('.cert-item');
        const path = item.dataset.proof;
        const label = item.querySelector('.cert-label').textContent.trim();
        openProof(path, label);
    });
});

document.getElementById('proofClose').addEventListener('click', closeProof);
proofOverlay.addEventListener('click', (e) => { if (e.target === proofOverlay) closeProof(); });
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && proofOverlay.classList.contains('open')) closeProof();
});