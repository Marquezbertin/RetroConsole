/* ==========================================================================
   CONTROLES DE TOQUE (MOBILE)
   Cria um D-pad e botoes virtuais que disparam eventos de teclado sinteticos.
   Nao altera o motor do jogo: reaproveita exatamente o mesmo fluxo do teclado.
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_KEY = 'retro_touch';
    const isTouchDevice = ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0);

    // Cada botao virtual mapeia para um codigo de teclado real.
    const BUTTONS = [
        { code: 'ArrowUp', key: 'ArrowUp', label: '▲', area: 'pad', aria: 'Cima' },
        { code: 'ArrowLeft', key: 'ArrowLeft', label: '◀', area: 'pad', aria: 'Esquerda' },
        { code: 'ArrowDown', key: 'ArrowDown', label: '▼', area: 'pad', aria: 'Baixo' },
        { code: 'ArrowRight', key: 'ArrowRight', label: '▶', area: 'pad', aria: 'Direita' },
        { code: 'Space', key: ' ', label: 'A', area: 'actions', cls: 'action-a', aria: 'Botao A - acao' },
        { code: 'KeyX', key: 'x', label: 'B', area: 'actions', cls: 'action-b', aria: 'Botao B' },
        { code: 'KeyC', key: 'c', label: 'X', area: 'actions', cls: 'action-c', aria: 'Botao X' },
        { code: 'KeyP', key: 'p', label: 'START', area: 'actions', cls: 'action-start', aria: 'Start - pausar' }
    ];

    function dispatchKey(type, code, key) {
        let event;
        try {
            event = new KeyboardEvent(type, {
                code: code,
                key: key,
                bubbles: true,
                cancelable: true
            });
        } catch (error) {
            event = document.createEvent('Event');
            event.initEvent(type, true, true);
            event.code = code;
            event.key = key;
        }
        window.dispatchEvent(event);
    }

    function startAction() {
        const app = window.retroApp;
        // No menu da biblioteca: um jogo ja selecionado comeca direto.
        if (app && app.menuActive && !app.pauseMenuOpen && app.selectedGame) {
            app.startSelectedGame();
            return true;
        }
        return false;
    }

    function bindButton(button, config) {
        const press = (event) => {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }
            if (button.classList.contains('pressed')) return;
            button.classList.add('pressed');
            // A / START iniciam o jogo selecionado quando a biblioteca esta ativa.
            if ((config.code === 'Space' || config.code === 'KeyP') && startAction()) return;
            dispatchKey('keydown', config.code, config.key);
        };

        const release = (event) => {
            if (event) {
                event.preventDefault();
                event.stopPropagation();
            }
            button.classList.remove('pressed');
            dispatchKey('keyup', config.code, config.key);
        };

        button.addEventListener('pointerdown', (event) => {
            if (button.setPointerCapture && event.pointerId !== undefined) {
                try { button.setPointerCapture(event.pointerId); } catch (error) { /* ignora */ }
            }
            press(event);
        });
        button.addEventListener('pointerup', release);
        button.addEventListener('pointercancel', release);
        button.addEventListener('lostpointercapture', release);
        button.addEventListener('contextmenu', (event) => event.preventDefault());
        // Fallback para navegadores antigos sem Pointer Events.
        if (!window.PointerEvent) {
            button.addEventListener('touchstart', press, { passive: false });
            button.addEventListener('touchend', release, { passive: false });
            button.addEventListener('touchcancel', release, { passive: false });
            button.addEventListener('mousedown', press);
            button.addEventListener('mouseup', release);
            button.addEventListener('mouseleave', release);
        }
    }

    function build() {
        if (document.getElementById('touchControls')) return;

        const wrapper = document.createElement('div');
        wrapper.id = 'touchControls';
        wrapper.className = 'touch-controls';
        wrapper.setAttribute('aria-label', 'Controles de toque');

        const pad = document.createElement('div');
        pad.className = 'touch-pad';
        const actions = document.createElement('div');
        actions.className = 'touch-actions';

        BUTTONS.forEach((config) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'touch-btn' + (config.cls ? ' ' + config.cls : '');
            button.dataset.code = config.code;
            button.setAttribute('aria-label', config.aria);
            button.textContent = config.label;
            (config.area === 'pad' ? pad : actions).appendChild(button);
            bindButton(button, config);
        });

        wrapper.appendChild(pad);
        wrapper.appendChild(actions);
        document.body.appendChild(wrapper);

        return wrapper;
    }

    function readPreference() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            return null;
        }
    }

    function writePreference(value) {
        try {
            localStorage.setItem(STORAGE_KEY, value);
        } catch (error) {
            // Preferencia apenas visual; nao impede o uso dos controles.
        }
    }

    function setVisible(wrapper, visible, persist) {
        wrapper.classList.toggle('visible', visible);
        const toggle = document.getElementById('btnTouch');
        if (toggle) {
            toggle.textContent = visible ? '📱 TOQUE: ON' : '📱 TOQUE: OFF';
            toggle.setAttribute('aria-pressed', visible ? 'true' : 'false');
        }
        if (persist) writePreference(visible ? 'on' : 'off');
    }

    function init() {
        const wrapper = build();
        if (!wrapper) return;

        const preference = readPreference();
        const initial = preference === 'on' ? true : preference === 'off' ? false : isTouchDevice;
        setVisible(wrapper, initial, false);

        const toggle = document.getElementById('btnTouch');
        if (toggle) {
            toggle.addEventListener('click', () => {
                setVisible(wrapper, !wrapper.classList.contains('visible'), true);
            });
        }

        // Ao voltar o foco/visibilidade, solta teclas que ficaram presas.
        const releaseAll = () => {
            wrapper.querySelectorAll('.touch-btn.pressed').forEach((button) => {
                button.classList.remove('pressed');
                const config = BUTTONS.find((item) => item.code === button.dataset.code);
                if (config) dispatchKey('keyup', config.code, config.key);
            });
        };
        window.addEventListener('blur', releaseAll);
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) releaseAll();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
