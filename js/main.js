// Main application logic
(function() {
    'use strict';

    // --- Typing Animation ---
    const titles = [
        'Senior DevOps / SRE',
        'Kubernetes & Cloud-Native',
        'GitOps (ArgoCD / FluxCD)',
        'Terraform & Infrastructure as Code',
        'Crypto Infrastructure & Web3',
        'AI Tooling & Productivity'
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingEl = document.getElementById('typingText');
    const cursorEl = document.createElement('span');
    cursorEl.className = 'typing-cursor';
    typingEl.appendChild(cursorEl);

    function type() {
        const current = titles[titleIndex];
        if (isDeleting) {
            typingEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 30 : 60;

        if (!isDeleting && charIndex === current.length) {
            speed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    // --- Navigation ---
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const sections = document.querySelectorAll('.section');

    // Scroll effects
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Nav background
        if (currentScroll > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        // Active section highlight
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (currentScroll >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });

        lastScroll = currentScroll;
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
        });
    });

    // --- Scroll Reveal ---
    const fadeElements = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));

    // --- Skills Animation ---
    const skillFills = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    // --- Accordion ---
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const body = header.nextElementSibling;
            const isActive = item.classList.contains('active');

            // Close all in same accordion
            const accordion = item.closest('.accordion');
            accordion.querySelectorAll('.accordion-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                i.querySelector('.accordion-body').style.maxHeight = null;
            });

            // Open clicked if was closed
            if (!isActive) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // --- GitHub API ---
    const githubReposEl = document.getElementById('githubRepos');
    const username = 'javiee';
    const repos = [
        {
            name: 'lighthouse-ops',
            description: 'NixOS infrastructure, K3s cluster, Flux GitOps, and agenix secrets management',
            stars: 5,
            updated: '2026-06-20'
        },
        {
            name: 'solana-dapp-starter',
            description: 'Template for building Solana dApps with Anchor, framework-kit, and wallet-standard',
            stars: 12,
            updated: '2026-06-15'
        },
        {
            name: 'nixos-workstation',
            description: 'Personal NixOS workstation configuration with XFCE, audio, and development tools',
            stars: 3,
            updated: '2026-05-28'
        },
        {
            name: 'k3s-monitoring',
            description: 'Kube-prometheus-stack setup for K3s with custom dashboards and alerting rules',
            stars: 8,
            updated: '2026-05-10'
        },
        {
            name: 'tailscale-helpers',
            description: 'Shell scripts for managing Tailscale nodes, DNS, and tailnets programmatically',
            stars: 6,
            updated: '2026-04-22'
        },
        {
            name: 'ollama-cluster',
            description: 'Deploying and managing Ollama across a cluster with CUDA support and metrics',
            stars: 4,
            updated: '2026-04-05'
        },
        {
            name: 'helm-charts-common',
            description: 'Shared Helm charts for common Kubernetes workloads and monitoring stacks',
            stars: 7,
            updated: '2026-03-18'
        },
        {
            name: 'agenix-helpers',
            description: 'Automation scripts for managing agenix secrets across NixOS multi-host setups',
            stars: 2,
            updated: '2026-03-01'
        }
    ];

    function renderRepos(repoList) {
        githubReposEl.innerHTML = '';
        repoList.forEach(repo => {
            const card = document.createElement('a');
            card.href = `https://github.com/${username}/${repo.name}`;
            card.target = '_blank';
            card.rel = 'noopener';
            card.className = 'repo-card';
            card.innerHTML = `
                <span class="repo-name">📦 ${repo.name}</span>
                <span class="repo-desc">${repo.description}</span>
                <div class="repo-meta">
                    <span class="repo-stars">⭐ ${repo.stars}</span>
                    <span class="repo-updated">Updated ${timeAgo(repo.updated)}</span>
                </div>
            `;
            githubReposEl.appendChild(card);
        });
    }

    function timeAgo(dateStr) {
        const date = new Date(dateStr);
        const now = new Date();
        const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
        if (diffDays === 0) return 'today';
        if (diffDays === 1) return 'yesterday';
        if (diffDays < 7) return diffDays + 'd ago';
        if (diffDays < 30) return Math.floor(diffDays / 7) + 'w ago';
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    // Fetch from GitHub API
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=8`)
        .then(res => {
            if (!res.ok) throw new Error('Rate limited or not found');
            return res.json();
        })
        .then(data => {
            const repoList = data.map(repo => ({
                name: repo.name,
                description: repo.description || 'No description available',
                stars: repo.stargazers_count,
                updated: repo.pushed_at
            }));
            renderRepos(repoList);
        })
        .catch(() => {
            // Fallback to hardcoded repos
            renderRepos(repos);
        });

    // --- Stats Counter Animation ---
    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                animateCounter(el, target);
                statsObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => statsObserver.observe(num));

    function animateCounter(el, target) {
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current);
            }
        }, 30);
    }

    // --- Theme Switcher ---
    const themeSelector = document.getElementById('themeSelector');
    const savedTheme = localStorage.getItem('theme') || 'default';

    function applyTheme(themeName) {
        document.body.classList.add('theme-transitioning');
        if (themeName === 'default') {
            document.body.removeAttribute('data-theme');
        } else {
            document.body.setAttribute('data-theme', themeName);
        }
        themeSelector.value = themeName;
        localStorage.setItem('theme', themeName);
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 450);
    }

    applyTheme(savedTheme);

    themeSelector.addEventListener('change', () => {
        applyTheme(themeSelector.value);
    });

    // --- Footer Year ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- Start typing animation ---
    type();
})();
