// Основной модуль приложения
// Управляет интерфейсом: переходами между экранами, сбором ответов и выводом результата

// ждём загрузки DOM
document.addEventListener('DOMContentLoaded', () => {

    // --- инициализация движка ---
    const engine = new InferenceEngine(rules, siteTypes);

    // --- состояние приложения ---
    let currentQuestion = 0;
    let answers = {};

    // --- ссылки на DOM-элементы ---
    const startScreen    = document.getElementById('start-screen');
    const questionScreen = document.getElementById('question-screen');
    const resultScreen   = document.getElementById('result-screen');

    const btnStart   = document.getElementById('btn-start');
    const btnBack    = document.getElementById('btn-back');
    const btnRestart = document.getElementById('btn-restart');

    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');

    const questionTitle    = document.getElementById('question-title');
    const optionsContainer = document.getElementById('options-container');

    // --- переключение экранов ---
    function showScreen(screen) {
        [startScreen, questionScreen, resultScreen].forEach(s => {
            s.classList.remove('active');
        });
        // небольшая задержка для CSS-анимации
        requestAnimationFrame(() => {
            screen.classList.add('active');
        });
    }

    // --- обновление прогресс-бара ---
    function updateProgress() {
        const pct = Math.round((currentQuestion / questions.length) * 100);
        progressFill.style.width = pct + '%';
        if (currentQuestion === 0) {
            progressText.textContent = '';
        } else {
            progressText.textContent = `Вопрос ${currentQuestion} из ${questions.length}`;
        }
    }

    // --- отрисовка текущего вопроса ---
    function renderQuestion() {
        const q = questions[currentQuestion];
        questionTitle.textContent = q.text;
        optionsContainer.innerHTML = '';

        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt.label;
            btn.style.animationDelay = `${idx * 0.05}s`;

            // если уже отвечали — подсветить выбранный вариант
            if (answers[q.id] === opt.value) {
                btn.classList.add('selected');
            }

            btn.addEventListener('click', () => handleAnswer(q.id, opt.value));
            optionsContainer.appendChild(btn);
        });

        updateProgress();
    }

    // --- обработка выбора ответа ---
    function handleAnswer(questionId, value) {
        answers[questionId] = value;

        // подсвечиваем выбранную кнопку
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(b => b.classList.remove('selected'));
        event.target.classList.add('selected');

        // небольшая задержка перед переходом к следующему вопросу
        setTimeout(() => {
            currentQuestion++;
            if (currentQuestion < questions.length) {
                renderQuestion();
            } else {
                // все вопросы пройдены — запускаем вывод
                showResults();
            }
        }, 300);
    }

    // --- показываем результат ---
    function showResults() {
        const inferResult = engine.infer(answers);
        const siteType = siteTypes[inferResult.result];

        // заполняем карточку результата
        document.getElementById('result-icon').textContent        = siteType.icon;
        document.getElementById('result-name').textContent        = siteType.name;
        document.getElementById('result-description').textContent = siteType.description;
        document.getElementById('result-price').textContent       = siteType.price;
        document.getElementById('result-timeline').textContent    = siteType.timeline;

        // список фич
        const featuresList = document.getElementById('result-features');
        featuresList.innerHTML = siteType.features
            .map(f => `<li>${f}</li>`)
            .join('');

        // уверенность
        document.getElementById('confidence-bar').style.width   = inferResult.confidence + '%';
        document.getElementById('confidence-value').textContent = inferResult.confidence + '%';
        document.getElementById('rules-count').textContent      = inferResult.firedRules;

        // объяснение
        document.getElementById('result-explanation').textContent = engine.explain(inferResult, answers);

        // альтернативы
        const altContainer = document.getElementById('alternatives');
        if (inferResult.alternatives.length > 0) {
            const altHTML = `
                <div class="alternatives">
                    <div class="alt-title">Альтернативные варианты</div>
                    ${inferResult.alternatives.map(type => {
                        const t = siteTypes[type];
                        return `
                            <div class="alt-card">
                                <span class="alt-icon">${t.icon}</span>
                                <div class="alt-info">
                                    <strong>${t.name}</strong>
                                    <span class="alt-price">${t.price}</span>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
            altContainer.innerHTML = altHTML;
        } else {
            altContainer.innerHTML = '';
        }

        // ответы пользователя
        const answersContainer = document.getElementById('user-answers');
        answersContainer.innerHTML = questions.map(q => {
            const userAnswer = answers[q.id];
            const opt = q.options.find(o => o.value === userAnswer);
            return `
                <div class="answer-item">
                    <span class="answer-question">${q.text}</span>
                    <span class="answer-value">${opt ? opt.label : '—'}</span>
                </div>
            `;
        }).join('');

        // обновляем прогресс-бар до 100%
        progressFill.style.width = '100%';
        progressText.textContent = 'Готово!';

        showScreen(resultScreen);
    }

    // --- кнопка «Начать» ---
    btnStart.addEventListener('click', () => {
        currentQuestion = 0;
        answers = {};
        renderQuestion();
        showScreen(questionScreen);
    });

    // --- кнопка «Назад» ---
    btnBack.addEventListener('click', () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            renderQuestion();
        } else {
            showScreen(startScreen);
            progressFill.style.width = '0%';
            progressText.textContent = '';
        }
    });

    // --- кнопка «Пройти заново» ---
    btnRestart.addEventListener('click', () => {
        currentQuestion = 0;
        answers = {};
        progressFill.style.width = '0%';
        progressText.textContent = '';
        showScreen(startScreen);
    });

});
