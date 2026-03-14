// Модуль логического вывода (inference engine)
// Сопоставляет факты пользователя с правилами из базы знаний

class InferenceEngine {
    constructor(rules, siteTypes) {
        this.rules = rules;
        this.siteTypes = siteTypes;
    }

    // проверяем, подходит ли одно правило к набору фактов
    matchRule(rule, facts) {
        return Object.entries(rule.conditions).every(
            ([key, value]) => facts[key] === value
        );
    }

    // запускаем вывод: собираем все сработавшие правила и считаем очки
    infer(facts) {
        const scores = {};
        const firedRules = [];

        for (const rule of this.rules) {
            if (this.matchRule(rule, facts)) {
                firedRules.push(rule);
                if (!scores[rule.result]) scores[rule.result] = 0;
                scores[rule.result] += rule.priority;
            }
        }

        if (Object.keys(scores).length === 0) {
            return this._fallback(facts);
        }

        // находим победителя
        const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
        const maxScore = scores[winner];
        const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
        const confidence = Math.min(Math.round((maxScore / totalScore) * 100), 95);

        // альтернативы (кроме победителя)
        const alternatives = Object.entries(scores)
            .filter(([type]) => type !== winner)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 2)
            .map(([type]) => type);

        return {
            result: winner,
            confidence,
            firedRules: firedRules.length,
            alternatives,
            scores
        };
    }

    // фоллбэк — если ни одно правило не сработало
    _fallback(facts) {
        let result = 'business_card';

        if (facts.goal === 'sell' && facts.payment === 'yes') result = 'online_store';
        else if (facts.goal === 'sell') result = 'catalog_site';
        else if (facts.goal === 'leads') result = 'landing';
        else if (facts.budget === 'high') result = 'corporate';

        return {
            result,
            confidence: 40,
            firedRules: 0,
            alternatives: [],
            scores: {}
        };
    }

    // формируем текстовое объяснение
    explain(inferResult, facts) {
        const typeNames = {
            landing: 'лендинг',
            business_card: 'сайт-визитку',
            corporate: 'корпоративный сайт',
            catalog_site: 'сайт-каталог',
            online_store: 'интернет-магазин'
        };

        const goalLabels = {
            sell: 'продажа товаров',
            represent: 'представление компании',
            leads: 'сбор заявок',
            inform: 'информирование клиентов'
        };

        const parts = [];

        if (facts.goal) {
            parts.push(`Ваша цель — ${goalLabels[facts.goal] || facts.goal}`);
        }
        if (facts.budget === 'low') parts.push('бюджет ограничен');
        if (facts.budget === 'high') parts.push('бюджет позволяет реализовать полноценный проект');
        if (facts.deadline === 'urgent') parts.push('сроки сжатые');
        if (facts.payment === 'yes') parts.push('нужна онлайн-оплата');
        if (facts.catalog === 'yes') parts.push('нужен каталог товаров');
        if (facts.products_count === 'many') parts.push('большой ассортимент');

        const name = typeNames[inferResult.result] || inferResult.result;
        const rulesText = inferResult.firedRules > 0
            ? `Сработало ${inferResult.firedRules} правил из базы знаний. `
            : '';

        return `${rulesText}С учётом того, что ${parts.join(', ')}, система рекомендует ${name}.`;
    }
}
