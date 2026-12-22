const EMAIL_ADDRESS = 'jacques.tirot@outlook.com';
const EMAILJS_PUBLIC_KEY = '3eSARy49jbmtaIXzR';
const EMAILJS_SERVICE_ID = 'service_syfh2la';
const EMAILJS_TEMPLATE_ID = 'template_8bo0w7n';
const CHECKLIST_STORAGE_KEY = 'atelier_pc_win_checklist_v1';

const BUILDS = [
    {
        code: 'FICHE 01',
        title: 'Tour blanche panoramique',
        image: 'images/build-01-panoramique-blanc.jpg',
        webp: 'images/build-01-panoramique-blanc.webp',
        width: 960,
        height: 1200,
        alt: 'Boîtier panoramique blanc Antec avec carte graphique Gigabyte GeForce RTX blanche et neuf ventilateurs',
        description: "Châssis double vitrage pensé pour garder une température maîtrisée malgré le verre : trois ventilateurs en aspiration basse, trois latéraux et extraction par le radiateur 240 mm en haut. Câblage direct sous la carte graphique.",
        specs: [
            ['Processeur', 'Intel Core i5-14600KF'],
            ['Carte graphique', 'Gigabyte GeForce RTX 5070 blanche'],
            ['Mémoire', '32 Go DDR5'],
            ['Refroidissement', 'AIO 240 mm blanc'],
            ['Usage cible', 'Jeu 1440p & création']
        ]
    },
    {
        code: 'FICHE 02',
        title: 'Fractal North noir & noyer',
        image: 'images/build-02-fractal-noyer.jpg',
        webp: 'images/build-02-fractal-noyer.webp',
        width: 576,
        height: 720,
        alt: 'Boîtier Fractal Design North noir mat avec façade à lattes en noyer véritable',
        description: "Une machine discrète pensée pour un bureau ou un salon. La façade à lattes en bois laisse respirer l'aspiration avant sans recourir à un boîtier plastique agressif. Les réglages de courbes ventilateurs privilégient le silence au repos.",
        specs: [
            ['Processeur', 'AMD Ryzen 7 7800X3D'],
            ['Carte graphique', 'GeForce RTX 4070 Super'],
            ['Mémoire', '32 Go DDR5'],
            ['Boîtier', 'Fractal Design North noir / noyer'],
            ['Usage cible', 'Montage vidéo & jeu']
        ]
    },
    {
        code: 'FICHE 03',
        title: 'Blanc & noir sur AIO 360 mm',
        image: 'images/build-03-blanc-aio.jpg',
        webp: 'images/build-03-blanc-aio.webp',
        width: 576,
        height: 432,
        alt: 'Tour blanche vitrée avec refroidissement liquide tout-en-un Thermalright blanc et carte graphique ASUS GeForce RTX noire',
        description: "Compromis malin entre esthétique et budget : châssis panoramique blanc et kit tout-en-un Thermalright blanc associés à une carte graphique ASUS noire choisie pour son refroidisseur efficace plutôt que pour son coloris.",
        specs: [
            ['Processeur', 'AMD Ryzen 7 7800X3D'],
            ['Carte graphique', 'ASUS GeForce RTX 5070 Ti'],
            ['Mémoire', '32 Go DDR5'],
            ['Refroidissement', 'AIO Thermalright blanc (tout-en-un)'],
            ['Usage cible', 'Jeu 1440p / 4K silencieux']
        ]
    },
    {
        code: 'FICHE 04',
        title: 'Tour noire compacte Full HD',
        image: 'images/build-04-mesh-noir.jpg',
        webp: 'images/build-04-mesh-noir.webp',
        width: 768,
        height: 576,
        alt: 'Tour noire compacte à façade géométrique ventilée sur bureau de jeu',
        description: "Configuration orientée performance par euro pour jouer confortablement en 1080p sans investir dans un boîtier vitré haut de gamme. La façade perforée assure un passage d'air direct vers la carte graphique.",
        specs: [
            ['Carte graphique', 'GeForce RTX 5060 Ti'],
            ['Façade', 'Mesh géométrique ventilée'],
            ['Format', 'Tour compacte noire'],
            ['Usage cible', 'Jeu 1080p fluide']
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initMobileDrawer();
    initBuildDialog();
    initVerifiedReviews();
    initBriefAndForm();
    initCopyButtons();
    initGuideChecklist();
});

function initMobileDrawer() {
    const openBtn = document.getElementById('menu-open');
    const closeBtn = document.getElementById('menu-close');
    const drawer = document.getElementById('mobile-drawer');
    if (!openBtn || !drawer) return;

    const closeDrawer = () => {
        if (drawer.open) drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
        openBtn.focus();
    };

    openBtn.addEventListener('click', () => {
        if (typeof drawer.showModal === 'function') {
            drawer.showModal();
        } else {
            drawer.setAttribute('open', '');
        }
        openBtn.setAttribute('aria-expanded', 'true');
        closeBtn?.focus();
    });

    closeBtn?.addEventListener('click', closeDrawer);
    drawer.addEventListener('cancel', () => {
        openBtn.setAttribute('aria-expanded', 'false');
    });

    drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (drawer.open) drawer.close();
            openBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

function initBuildDialog() {
    const dialog = document.getElementById('build-dialog');
    if (!dialog) return;

    const img = document.getElementById('dialog-build-img');
    const code = document.getElementById('dialog-build-code');
    const title = document.getElementById('dialog-build-title');
    const desc = document.getElementById('dialog-build-desc');
    const specs = document.getElementById('dialog-build-specs');
    const closeBtn = document.getElementById('dialog-close');
    const prevBtn = document.getElementById('dialog-prev');
    const nextBtn = document.getElementById('dialog-next');

    let currentIndex = 0;
    let lastTrigger = null;

    const renderBuild = (index) => {
        currentIndex = (index + BUILDS.length) % BUILDS.length;
        const b = BUILDS[currentIndex];
        img.src = b.webp;
        img.onerror = () => {
            img.onerror = null;
            img.src = b.image;
        };
        img.width = b.width;
        img.height = b.height;
        img.alt = b.alt;
        code.textContent = b.code;
        title.textContent = b.title;
        desc.textContent = b.description;
        specs.textContent = '';

        b.specs.forEach(([label, value]) => {
            const row = document.createElement('div');
            const dt = document.createElement('dt');
            const dd = document.createElement('dd');
            dt.textContent = label;
            dd.textContent = value;
            row.append(dt, dd);
            specs.appendChild(row);
        });
    };

    document.querySelectorAll('[data-open-build]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            lastTrigger = trigger;
            renderBuild(Number(trigger.getAttribute('data-open-build')) || 0);
            if (typeof dialog.showModal === 'function') {
                dialog.showModal();
            } else {
                dialog.setAttribute('open', '');
            }
            closeBtn?.focus();
        });
    });

    closeBtn?.addEventListener('click', () => dialog.close());
    prevBtn?.addEventListener('click', () => renderBuild(currentIndex - 1));
    nextBtn?.addEventListener('click', () => renderBuild(currentIndex + 1));

    dialog.addEventListener('click', (event) => {
        // Close only on backdrop click outside the inner grid
        if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') renderBuild(currentIndex - 1);
        if (event.key === 'ArrowRight') renderBuild(currentIndex + 1);
    });

    dialog.addEventListener('close', () => {
        lastTrigger?.focus();
    });
}

function initVerifiedReviews() {
    const section = document.getElementById('avis');
    const container = document.getElementById('reviews-container');
    if (!section || !container || typeof reviews === 'undefined' || !Array.isArray(reviews)) return;

    const verified = reviews.filter(r => r && r.verified === true);
    if (verified.length === 0) return;

    container.textContent = '';
    verified.forEach(review => {
        const card = document.createElement('article');
        card.className = 'review-card';

        const top = document.createElement('div');
        top.className = 'review-top';
        const author = document.createElement('span');
        author.textContent = review.name;
        const date = document.createElement('span');
        date.textContent = review.date;
        top.append(author, date);

        const quote = document.createElement('p');
        quote.className = 'review-quote';
        quote.textContent = review.text;

        const footer = document.createElement('p');
        footer.className = 'review-footer';
        footer.textContent = `${review.setup} · ${review.rating}/5`;

        card.append(top, quote, footer);
        container.appendChild(card);
    });

    section.hidden = false;
}

function initBriefAndForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const statusEl = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const mailtoFallback = document.getElementById('mailto-fallback');

    let subjectTouched = false;
    subjectInput?.addEventListener('input', () => {
        subjectTouched = true;
        updateMailto();
    });

    const getBrief = () => {
        const need = document.querySelector('input[name="brief_need"]:checked')?.value || 'Demande PC';
        const budget = document.querySelector('input[name="brief_budget"]:checked')?.value || 'À définir';
        const state = document.querySelector('input[name="brief_state"]:checked')?.value || '';
        return { need, budget, state };
    };

    const buildOutgoingMessage = (rawMessage) => {
        const { need, budget, state } = getBrief();
        const header = [
            `Besoin : ${need}`,
            budget ? `Budget indicatif : ${budget}` : '',
            state ? `Situation : ${state}` : ''
        ].filter(Boolean).join('\n');
        return `${header}\n\n${rawMessage.trim()}`;
    };

    const updateMailto = () => {
        if (!mailtoFallback) return;
        const { need } = getBrief();
        const subj = subjectInput?.value.trim() || need;
        const body = buildOutgoingMessage(messageInput?.value || 'Bonjour Jacques,\n\nVoici mon projet : ');
        mailtoFallback.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    };

    document.querySelectorAll('input[name^="brief_"]').forEach(input => {
        input.addEventListener('change', () => {
            const { need } = getBrief();
            if (!subjectTouched && subjectInput) {
                subjectInput.value = need;
            }
            updateMailto();
        });
    });

    document.querySelectorAll('[data-preset-need]').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetVal = btn.getAttribute('data-preset-need');
            const radio = Array.from(document.querySelectorAll('input[name="brief_need"]'))
                .find(r => r.value === targetVal);
            if (radio) {
                radio.checked = true;
                subjectTouched = false;
                if (subjectInput) subjectInput.value = targetVal;
                updateMailto();
            }
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            window.setTimeout(() => nameInput?.focus({ preventScroll: true }), 260);
        });
    });

    [nameInput, emailInput, messageInput].forEach(el => {
        el?.addEventListener('input', () => {
            el.removeAttribute('aria-invalid');
            updateMailto();
        });
    });

    updateMailto();

    const setStatus = (type, text) => {
        if (!statusEl) return;
        statusEl.textContent = text;
        statusEl.className = 'form-status';
        if (type === 'ok') statusEl.classList.add('is-ok');
        if (type === 'err') statusEl.classList.add('is-err');
    };

    try {
        if (typeof emailjs !== 'undefined') {
            emailjs.init(EMAILJS_PUBLIC_KEY);
        }
    } catch (_) {
        // Handled cleanly on submit via mailto fallback notice
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        setStatus('', '');

        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const subjectVal = subjectInput.value.trim();
        const messageVal = messageInput.value.trim();

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        if (!nameVal) {
            nameInput.setAttribute('aria-invalid', 'true');
            nameInput.focus();
            setStatus('err', 'Indiquez votre prénom ou nom pour que je sache à qui répondre.');
            return;
        }
        if (!emailOk) {
            emailInput.setAttribute('aria-invalid', 'true');
            emailInput.focus();
            setStatus('err', 'Cette adresse email ne semble pas valide. Vérifiez-la avant de renvoyer.');
            return;
        }
        if (!subjectVal || messageVal.length < 10) {
            const target = !subjectVal ? subjectInput : messageInput;
            target.setAttribute('aria-invalid', 'true');
            target.focus();
            setStatus('err', 'Ajoutez quelques mots sur votre projet ou votre souci (au moins 10 caractères).');
            return;
        }

        if (typeof emailjs === 'undefined') {
            setStatus('err', `L'envoi intégré est bloqué par votre navigateur. Cliquez sur « Ouvrir dans ma messagerie » ou écrivez à ${EMAIL_ADDRESS}.`);
            return;
        }

        submitBtn.disabled = true;
        const originalLabel = submitBtn.textContent;
        submitBtn.textContent = 'Envoi en cours...';

        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: buildOutgoingMessage(messageVal)
        }).then(() => {
            setStatus('ok', 'Message envoyé. Je reviens vers vous par email dès que possible.');
            form.reset();
            subjectTouched = false;
            subjectInput.value = getBrief().need;
            updateMailto();
        }).catch(() => {
            setStatus('err', `L'envoi n'a pas abouti. Réessayez ou cliquez sur « Ouvrir dans ma messagerie » (${EMAIL_ADDRESS}).`);
        }).finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = originalLabel;
        });
    });
}

function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(value);
    }
    return new Promise((resolve, reject) => {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        helper.remove();
        ok ? resolve() : reject(new Error('copy_failed'));
    });
}

function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
        const originalText = btn.textContent;
        btn.addEventListener('click', () => {
            const value = btn.getAttribute('data-copy');
            if (!value) return;
            copyText(value).then(() => {
                btn.textContent = 'Copié';
                btn.classList.add('is-copied');
                window.setTimeout(() => {
                    btn.textContent = originalText;
                    btn.classList.remove('is-copied');
                }, 1800);
            }).catch(() => {
                btn.textContent = 'Échec';
                window.setTimeout(() => {
                    btn.textContent = originalText;
                }, 1800);
            });
        });
    });
}

function initGuideChecklist() {
    const checkboxes = Array.from(document.querySelectorAll('.check-box[data-check]'));
    if (checkboxes.length === 0) return;

    const progressLabel = document.getElementById('progress-label');
    const progressBar = document.getElementById('progress-bar');
    const progressFill = document.getElementById('progress-fill');
    const resetBtn = document.getElementById('reset-checklist-btn');
    const shareBtn = document.getElementById('share-guide-btn');
    const toast = document.getElementById('guide-toast');

    let saved = {};
    try {
        saved = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || '{}') || {};
    } catch (_) {
        saved = {};
    }

    const total = checkboxes.length;

    const updateUI = () => {
        let done = 0;
        checkboxes.forEach(cb => {
            const key = cb.getAttribute('data-check');
            const isChecked = Boolean(cb.checked);
            if (isChecked) done += 1;
            saved[key] = isChecked;
            cb.closest('.check-row')?.classList.toggle('is-done', isChecked);
        });

        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        if (progressLabel) progressLabel.textContent = `${done} / ${total} effectués`;
        if (progressBar) progressBar.setAttribute('aria-valuenow', String(done));
        if (progressFill) progressFill.style.width = `${pct}%`;

        try {
            localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(saved));
        } catch (_) {
            // Storage unavailable (private browsing quota); UI state stays functional
        }
    };

    checkboxes.forEach(cb => {
        const key = cb.getAttribute('data-check');
        if (saved[key]) cb.checked = true;
        cb.addEventListener('change', updateUI);
    });

    resetBtn?.addEventListener('click', () => {
        checkboxes.forEach(cb => { cb.checked = false; });
        updateUI();
        if (toast) toast.textContent = 'Checklist remise à zéro.';
    });

    shareBtn?.addEventListener('click', () => {
        const url = window.location.href.split('#')[0];
        copyText(url).then(() => {
            if (toast) toast.textContent = 'Lien du guide copié.';
        }).catch(() => {
            if (toast) toast.textContent = 'Copiez l’adresse depuis la barre de votre navigateur.';
        });
    });

    updateUI();
}
