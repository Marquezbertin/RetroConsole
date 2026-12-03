/* ==========================================================================
   SELETOR DE DIFICULDADE
   Guarda a preferencia no LocalStorage e expoe multiplicadores para os
   motores PRO. Fator neutro (1) quando nada foi escolhido.
   ========================================================================== */
(function () {
    'use strict';

    const STORAGE_KEY = 'retro_difficulty';
    const LEVELS = {
        easy:   { label: 'FÁCIL',   ai: 0.62, time: 1.18 },
        normal: { label: 'NORMAL',  ai: 1.00, time: 1.00 },
        hard:   { label: 'DIFÍCIL', ai: 1.32, time: 0.90 }
    };

    function normalize(value) {
        return Object.prototype.hasOwnProperty.call(LEVELS, value) ? value : 'normal';
    }

    function get() {
        try {
            return normalize(localStorage.getItem(STORAGE_KEY));
        } catch (error) {
            return 'normal';
        }
    }

    function set(value) {
        const level = normalize(value);
        try {
            localStorage.setItem(STORAGE_KEY, level);
        } catch (error) {
            // A escolha continua valendo na sessao mesmo sem armazenamento.
        }
        apply(level);
        return level;
    }

    function factor() {
        return LEVELS[get()];
    }

    function apply(level) {
        const current = normalize(level || get());
        const data = LEVELS[current];
        if (document.body) {
            document.body.setAttribute('data-difficulty', current);
        }
        document.querySelectorAll('.difficulty-btn').forEach((button) => {
            const active = button.dataset.difficulty === current;
            button.classList.toggle('active', active);
            button.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        const indicator = document.getElementById('difficultyIndicator');
        if (indicator) indicator.textContent = data.label;
    }

    function init() {
        document.querySelectorAll('.difficulty-btn').forEach((button) => {
            button.addEventListener('click', () => {
                set(button.dataset.difficulty);
                if (window.retroAudio) window.retroAudio.playNav();
            });
        });
        apply(get());
    }

    window.RetroDifficulty = {
        get: get,
        set: set,
        factor: factor,
        levels: LEVELS
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
