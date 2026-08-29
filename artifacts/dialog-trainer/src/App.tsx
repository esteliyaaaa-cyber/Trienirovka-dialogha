import { useEffect, useState } from 'react';

type Page = 'home' | 'scenarios' | 'tips' | 'progress' | 'library' | 'trainer';

type FollowUp = {
  childLine: string;
  options: ScenarioOption[];
};

type ScenarioOption = {
  text: string;
  reaction: string;
  comment: string;
  followUp?: FollowUp;
};

type Scenario = {
  id: string;
  number: number;
  age: string;
  title: string;
  description: string;
  childLine: string;
  options: ScenarioOption[];
};

const firstScenario: Scenario = {
  id: 'homework',
  number: 1,
  age: '8–9 лет',
  title: 'Домашняя работа',
  description:
    'Будний вечер. Вы пришли домой с работы и видите: тетрадь пустая, карандаши разбросаны, а ребёнок смотрит в окно вместо учебника.',
  childLine:
    'Я НЕ БУДУ делать эту математику! Она дурацкая! Я всё равно ничего не понимаю, и у меня никогда не получится!',
  options: [
    {
      text: 'Так, быстро взял себя в руки! Пока не сделаешь — никаких игр и телефона. Точка.',
      reaction: 'Ты меня не любишь! Ты только и умеешь, что наказывать!',
      comment: 'Угрозы вызывают протест и страх.',
      followUp: {
        childLine: 'Ты всегда так! Тебе важно только, чтобы я был удобным!',
        options: [
          {
            text: 'Не дерзи! Я твой родитель, и ты будешь делать то, что я говорю!',
            reaction: 'Ребёнок замыкается в себе и отказывается разговаривать.',
            comment: 'Жёсткое давление усиливает дистанцию и оставляет ребёнка наедине с переживанием.',
          },
          {
            text: 'Ладно, остынь. Давай попробуем ещё раз, только спокойно.',
            reaction: 'Ребёнок постепенно успокаивается, но всё ещё насторожен.',
            comment: 'Пауза и спокойный тон возвращают возможность разговаривать, хотя доверие ещё нужно восстановить.',
          },
          {
            text: 'Прости, я перегнул(а). Я просто волнуюсь за твою учёбу.',
            reaction: 'Ребёнок смягчается и готов тебя выслушать.',
            comment: 'Признание своей резкости показывает ребёнку: взрослый тоже умеет исправлять разговор.',
          },
        ],
      },
    },
    {
      text: 'Что значит «не понимаю»? Ты просто ленишься! Вон у Пети из твоего класса одни пятёрки, а ты вечно сидишь и страдаешь.',
      reaction: 'Конечно, Петя лучше. Я всегда хуже всех...',
      comment: 'Сравнение с другими разрушает самооценку.',
      followUp: {
        childLine: 'Тебе всегда кто-то лучше, чем я! Ты меня вообще любишь?',
        options: [
          {
            text: 'Конечно, люблю. Но Петя действительно старается, а ты нет.',
            reaction: 'Ребёнок замыкается и чувствует себя ещё хуже.',
            comment: 'Любовь и оценку поведения важно не связывать со сравнением — иначе ребёнок слышит только «со мной что-то не так».',
          },
          {
            text: 'Прости, я не должен был так говорить. Давай разберёмся, что тебе непонятно.',
            reaction: 'Ребёнок успокаивается и начинает открываться.',
            comment: 'Извинение возвращает контакт, а конкретный вопрос помогает перейти от стыда к помощи.',
          },
          {
            text: 'Хватит ныть! Лучше бы делом занялся!',
            reaction: 'Конфликт усиливается, и ребёнок уходит в свою комнату.',
            comment: 'Обесценивание закрывает разговор и оставляет исходную трудность без поддержки.',
          },
        ],
      },
    },
    {
      text: 'Похоже, ты очень устал и разозлился. Математика правда бывает сложной. Давай вместе посмотрим. Я помогу тебе разобраться, а потом пойдём пить чай.',
      reaction: 'Правда, поможешь? Просто я боюсь ошибиться...',
      comment: 'Поддержка снижает тревогу.',
      followUp: {
        childLine: 'А можно я сначала перекушу, а потом сделаю математику? Я правда очень устал.',
        options: [
          {
            text: 'Конечно, пойдём поедим, а потом вместе разберёмся.',
            reaction: 'Ребёнок радуется, и доверие укрепляется.',
            comment: 'Вы учитываете состояние ребёнка и сохраняете договорённость о занятиях.',
          },
          {
            text: 'Нет, сначала уроки, потом еда. Нечего откладывать!',
            reaction: 'Ребёнок расстраивается, но без энтузиазма садится заниматься.',
            comment: 'Требование выполнено, но усталость и тревога остаются без внимания.',
          },
          {
            text: 'Давай сделаем небольшой перерыв 10 минут, а потом начнём.',
            reaction: 'Ребёнок соглашается — найден компромисс.',
            comment: 'Небольшая пауза даёт силы и одновременно оставляет понятную рамку.',
          },
        ],
      },
    },
    {
      text: 'Твои проблемы с уроками — это твои проблемы. Ты уже взрослый, разбирайся сам. Я устала/устал больше твоего.',
      reaction: 'Ребёнок молча отворачивается обратно к окну.',
      comment: 'Игнорирование заставляет ребёнка чувствовать себя одиноким.',
      followUp: {
        childLine: 'Тебе вообще всё равно на меня! Ты никогда не помогаешь!',
        options: [
          {
            text: 'Я устал(а) и не собираюсь это слушать. Разбирайся сам(а).',
            reaction: 'Ребёнок чувствует себя брошенным и одиноким.',
            comment: 'Усталость взрослого важна, но отстранение без объяснения усиливает у ребёнка чувство ненужности.',
          },
          {
            text: 'Прости, я правда устал(а), но ты важен для меня. Давай попробуем вместе.',
            reaction: 'Ребёнок удивлён, но постепенно открывается.',
            comment: 'Честность о своей усталости вместе с подтверждением любви помогает снова найти контакт.',
          },
          {
            text: 'Не драматизируй. Я тоже устаю, но никто меня не жалеет.',
            reaction: 'Ребёнок отдаляется, и разговор заходит в тупик.',
            comment: 'Сопоставление усталости обесценивает просьбу о близости и не помогает решить задачу.',
          },
        ],
      },
    },
  ],
};

const additionalScenarios: Scenario[] = [
  {
    id: 'store',
    number: 2,
    age: '4–5 лет',
    title: 'Истерика в магазине',
    description:
      'Вы с ребёнком в супермаркете. Он увидел яркую игрушку или шоколадку и начал громко плакать. Люди оборачиваются, и вы чувствуете напряжение.',
    childLine: 'Хочу-у-у эту машинку! Купи-и-и! Ты злой/злая, ты меня не любишь! А-а-а-а!',
    options: [
      {
        text: 'Замолчи сейчас же! Ты позоришь меня перед всеми! Не получишь ничего!',
        reaction: 'Ребёнок плачет ещё громче и сильнее цепляется за игрушку.',
        comment: 'Стыд и угроза усиливают напряжение и не помогают услышать спокойную границу.',
      },
      {
        text: 'Ну ладно, только не плачь. Давай купим, но в следующий раз — никаких игрушек.',
        reaction: 'Ребёнок перестаёт плакать, но запоминает: слезами можно изменить решение.',
        comment: 'Согласие из чувства вины не даёт ребёнку ясной и спокойной границы.',
      },
      {
        text: 'Я вижу, ты очень расстроен. Но мы пришли только за продуктами. Давай вместе выберем что-то вкусное на ужин.',
        reaction: 'Ребёнок слышит, что его чувство замечено, и получает понятную альтернативу.',
        comment: 'Поддержка помогает выдержать отказ и возвращает ребёнку ощущение участия.',
        followUp: {
          childLine: 'А можно я тогда сам положу бананы в корзину?',
          options: [
            {
              text: 'Да, конечно! Ты мой помощник!',
              reaction: 'Ребёнок успокаивается и гордится собой.',
              comment: 'Посильная роль помогает переключиться с потери на сотрудничество.',
            },
            {
              text: 'Нет, не трогай, ты уронишь.',
              reaction: 'Ребёнок снова расстраивается и обижается.',
              comment: 'После поддержки ребёнку особенно важно дать безопасный способ быть полезным.',
            },
            {
              text: 'Давай сначала обсудим, как аккуратно класть фрукты, хорошо?',
              reaction: 'Находится компромисс, и ребёнок радуется.',
              comment: 'Вы сохраняете границу и одновременно даёте ребёнку понятный выбор.',
            },
          ],
        },
      },
      {
        text: 'Быстро встал с пола! Считаю до трёх! Раз... два...',
        reaction: 'Ребёнок пугается счёта, но продолжает плакать.',
        comment: 'Угроза наказанием добавляет страх к уже сильному переживанию.',
      },
    ],
  },
  {
    id: 'late',
    number: 3,
    age: '13–14 лет',
    title: 'Опоздание домой',
    description:
      'Ваш сын или дочь обещал(а) вернуться домой в 20:00, но пришёл(пришла) в 22:30, не позвонив. Вы ждали, нервничали и звонили друзьям.',
    childLine: 'Ну привет... Я знаю, что опоздал(а). Только не начинай, я устал(а). Мы просто заигрались в футбол, время пролетело.',
    options: [
      {
        text: 'Ты вообще соображаешь? Никаких друзей теперь! Сидишь дома неделю!',
        reaction: 'Подросток готовится защищаться и перестаёт слышать вашу тревогу.',
        comment: 'Наказание в момент встречи часто переводит разговор о безопасности в борьбу за власть.',
      },
      {
        text: 'Ты меня с ума сводишь! Я уже думала, тебя сбила машина! Тебе плевать на мои чувства!',
        reaction: 'Подросток чувствует вину и закрывается, не рассказывая, что произошло.',
        comment: 'Тревогу важно назвать, но обвинение мешает подростку взять ответственность.',
      },
      {
        text: 'Я очень волновалась. Хорошо, что ты дома. Но давай обсудим, как сделать так, чтобы я не сходила с ума в следующий раз.',
        reaction: 'Подросток видит вашу тревогу без нападения и готов обсуждать решение.',
        comment: 'Спокойная встреча оставляет место и для чувств, и для будущей договорённости.',
        followUp: {
          childLine: 'Прости. Я правда забыл(а) про время. Мне так было весело... А что мы можем сделать, чтобы ты не волновалась?',
          options: [
            {
              text: 'Давай договоримся: если ты задерживаешься — пишешь смс. Это несложно?',
              reaction: 'Подросток соглашается, конфликт исчерпан.',
              comment: 'Конкретная договорённость превращает тревогу в понятное правило безопасности.',
            },
            {
              text: 'Ничего. Сиди дома, раз не умеешь следить за временем.',
              reaction: 'Подросток обижается, и разговор прерывается.',
              comment: 'Одно наказание не помогает вместе придумать способ не повторять ситуацию.',
            },
            {
              text: 'Может, будильник на телефоне ставить?',
              reaction: 'Подросток улыбается и соглашается попробовать.',
              comment: 'Практичное решение помогает сохранить самостоятельность и помнить о договорённости.',
            },
          ],
        },
      },
      {
        text: 'Опять твои дружки! Всё из-за них! Завтра пойду в школу и всё расскажу!',
        reaction: 'Подросток возмущается и перестаёт делиться подробностями.',
        comment: 'Обвинение друзей и угроза вмешательства усиливают сопротивление.',
      },
    ],
  },
  {
    id: 'darkness',
    number: 4,
    age: '6–7 лет',
    title: 'Страх темноты',
    description:
      'Ночь. Ребёнок подходит к вашей кровати, теребя пижаму. Он или она вот-вот заплачет.',
    childLine: 'Я не могу уснуть... В комнате темно, и мне кажется, что там кто-то есть. Под кроватью или в шкафу...',
    options: [
      {
        text: 'Глупости! Там никого нет! Иди спать, ты уже большой/большая!',
        reaction: 'Ребёнок остаётся один на один со страхом и ещё сильнее напрягается.',
        comment: 'Отрицание не убирает страх, а добавляет ощущение, что его нельзя показать.',
      },
      {
        text: 'Опять? Ты уже не маленький/маленькая! Что ты выдумываешь?',
        reaction: 'Ребёнок замолкает, но тревога остаётся внутри.',
        comment: 'Возраст не делает чувство ненастоящим — ребёнку сначала нужна опора.',
      },
      {
        text: 'Страх — это нормально. Давай проверим вместе, включим ночник или оставим дверь приоткрытой.',
        reaction: 'Ребёнок чувствует, что с ним всё в порядке, и готов искать способ успокоиться.',
        comment: 'Вы признаёте страх и предлагаете несколько безопасных вариантов контроля.',
        followUp: {
          childLine: 'А можно взять мишку с собой? И ночник... И чтобы дверь была открыта.',
          options: [
            {
              text: 'Конечно! Выбирай, что тебе поможет чувствовать себя спокойнее.',
              reaction: 'Ребёнок успокаивается и засыпает.',
              comment: 'Вы помогаете ребёнку опереться на подходящие именно ему способы успокоения.',
            },
            {
              text: 'Нет, мишка — это для малышей. Ты уже взрослый/взрослая.',
              reaction: 'Ребёнок расстраивается, и страх усиливается.',
              comment: 'Стыд за способ успокоиться делает переживание ещё тяжелее.',
            },
            {
              text: 'Давай возьмём мишку и посидим пару минут рядом. Хорошо?',
              reaction: 'Ребёнок радуется и чувствует поддержку.',
              comment: 'Короткое совместное действие даёт близость и постепенно возвращает уверенность.',
            },
          ],
        },
      },
      {
        text: 'Я тебя понимаю. Темнота иногда пугает и меня. Хочешь, посижу с тобой, пока не уснёшь?',
        reaction: 'Ребёнок тянется к вам и просит остаться рядом.',
        comment: 'Честное признание и близость помогают пережить страх, даже если решение пока не найдено.',
      },
    ],
  },
  {
    id: 'friend',
    number: 5,
    age: '9–10 лет',
    title: 'Конфликт с другом',
    description:
      'Ребёнок приходит из школы расстроенный, швыряет рюкзак на пол и садится на диван.',
    childLine: 'Я больше никогда не буду дружить с Мишей! Он сказал, что я плохой в футболе, и не взял меня в команду! Он дурак!',
    options: [
      {
        text: 'Он прав, ты действительно плохо играешь. Надо больше тренироваться.',
        reaction: 'Ребёнок слышит подтверждение своей обиды и отдаляется.',
        comment: 'Разбор навыков в момент боли может прозвучать как согласие с обидчиком.',
      },
      {
        text: 'А ты не дурак? Сам виноват, раз с тобой не хотят играть.',
        reaction: 'Ребёнок замыкается и перестаёт рассказывать, что случилось.',
        comment: 'Вина и оскорбление не помогают ребёнку разобраться с конфликтом.',
      },
      {
        text: 'Звучит обидно. Ты, наверное, очень расстроился. Расскажи, как всё было?',
        reaction: 'Ребёнок чувствует, что его поняли, и готов рассказать подробности.',
        comment: 'Сочувствие и открытый вопрос помогают отделить факт от первой вспышки злости.',
        followUp: {
          childLine: 'Мы играли, а Миша всё время орал на всех. А потом сказал, что я медленный, и выгнал меня...',
          options: [
            {
              text: 'Похоже, Миша вёл себя грубо. А ты как думаешь, что лучше сделать завтра?',
              reaction: 'Ребёнок начинает думать и постепенно успокаивается.',
              comment: 'Вы признаёте несправедливость и оставляете ребёнку место для собственного решения.',
            },
            {
              text: 'Ну и что? Не обращай внимания!',
              reaction: 'Ребёнок чувствует, что его не поняли.',
              comment: 'Совет забыть ситуацию слишком быстро пропускает важное чувство обиды.',
            },
            {
              text: 'Давай подумаем вместе, как можно поговорить с Мишей или с ребятами.',
              reaction: 'Ребёнок чувствует поддержку и готов искать решение.',
              comment: 'Совместный поиск вариантов возвращает ребёнку опору и ощущение выбора.',
            },
          ],
        },
      },
      {
        text: 'Не будь нюней! Подумаешь, футбол! Займись чем-нибудь другим.',
        reaction: 'Ребёнок уходит в себя, хотя проблема для него остаётся важной.',
        comment: 'Обесценивание интереса не уменьшает боль от отвержения.',
      },
    ],
  },
  {
    id: 'future',
    number: 6,
    age: '16–17 лет',
    title: 'Выбор будущего',
    description:
      'Подросток сидит в своей комнате, когда вы заходите спросить про планы после школы. Он или она раздражённо откладывает телефон.',
    childLine: 'Отстаньте со своими расспросами! Я не знаю, куда поступать! Все давят: школа, вы, учителя! Может, я вообще не хочу в универ!',
    options: [
      {
        text: 'Как это не хочешь? Образование — это важно! Будешь дворником, если не поступишь!',
        reaction: 'Подросток слышит угрозу и ещё сильнее защищает своё право выбирать.',
        comment: 'Страх не помогает спокойно исследовать будущее и свои интересы.',
      },
      {
        text: 'Не хочешь в универ — иди работай! Посмотрим, как тебе понравится!',
        reaction: 'Подросток чувствует, что от него ждут немедленного решения, и замыкается.',
        comment: 'Ультиматум превращает поиск пути в проверку на соответствие ожиданиям.',
      },
      {
        text: 'Я вижу, что тебя это сильно тревожит. Это правда сложный выбор. Давай просто поговорим о том, что тебе интересно.',
        reaction: 'Подросток немного расслабляется и готов говорить не только о давлении.',
        comment: 'Интерес к мыслям подростка создаёт пространство для самостоятельного выбора.',
        followUp: {
          childLine: 'Мне нравится рисовать, но все говорят, что это несерьёзно и не прокормит...',
          options: [
            {
              text: 'Творческие профессии тоже важны. Давай вместе посмотрим, какие есть варианты: дизайн, архитектура, анимация.',
              reaction: 'Подросток воодушевляется, и доверие растёт.',
              comment: 'Конкретные направления превращают абстрактную тревогу в исследование возможностей.',
            },
            {
              text: 'Рисование — это баловство. Лучше иди в юристы или экономисты.',
              reaction: 'Подросток замыкается и теряет мотивацию.',
              comment: 'Обесценивание интереса отдаляет разговор от реального выбора.',
            },
            {
              text: 'Может, есть способы совместить рисование с чем-то более стабильным? Давай изучим.',
              reaction: 'Подросток задумывается, и разговор становится конструктивным.',
              comment: 'Совместный поиск сочетаний оставляет интерес подростка важной частью решения.',
            },
          ],
        },
      },
      {
        text: 'Не драматизируй. Все идут в универ, и ты пойдёшь.',
        reaction: 'Подросток чувствует, что его сомнения не воспринимают всерьёз.',
        comment: 'Обобщение «все так делают» не помогает услышать конкретного подростка.',
      },
    ],
  },
];

const allScenarios = [firstScenario, ...additionalScenarios];

const phraseCards = [
  { harsh: 'Не ной!', kind: 'Когда ребёнку плохо', supportive: 'Я вижу, тебе плохо. Расскажи, что случилось?' },
  { harsh: 'Сколько раз повторять!', kind: 'Когда нужно о чём-то напомнить', supportive: 'Давай напишем напоминалку, чтобы не забыть?' },
  { harsh: 'Ты ленивый!', kind: 'Когда не хватает сил', supportive: 'Похоже, у тебя нет сил. Чем я могу помочь?' },
  { harsh: 'Не позорь меня!', kind: 'Когда ребёнок сильно расстроен на людях', supportive: 'Я рядом. Давай найдём спокойное место и разберёмся.' },
  { harsh: 'Тебе всё равно!', kind: 'Когда ребёнок не реагирует на просьбу', supportive: 'Кажется, сейчас трудно меня услышать. Давай попробуем ещё раз.' },
  { harsh: 'Ты уже большой!', kind: 'Когда ребёнку страшно', supportive: 'Страх бывает у всех. Я побуду рядом, пока тебе не станет спокойнее.' },
  { harsh: 'Сам разбирайся!', kind: 'Когда ребёнок просит помощи', supportive: 'Давай подумаем вместе. С чего начать будет легче всего?' },
  { harsh: 'У других получается!', kind: 'Когда хочется сравнить', supportive: 'Давай посмотрим на твой собственный следующий шаг.' },
];

const tips = [
  { title: 'Сначала контакт', text: 'Прежде чем объяснять и требовать, покажите ребёнку, что заметили его чувство. Услышанный ребёнок легче слышит взрослого.' },
  { title: 'Называйте чувство', text: 'Фраза «ты, кажется, злишься» не оправдывает поведение. Она помогает ребёнку понять, что с ним происходит.' },
  { title: 'Граница может быть тёплой', text: 'Поддержка не означает разрешать всё. Можно сказать «я понимаю, что ты расстроен, и всё равно мы сейчас уходим».' },
  { title: 'Меньше сравнений', text: 'Сравнивайте ребёнка не с другими, а с его собственным вчерашним шагом. Так сохраняется мотивация пробовать.' },
  { title: 'Пауза — тоже помощь', text: 'Если эмоции захлестнули всех, короткая пауза лучше длинной лекции. Вернуться к разговору можно позже.' },
  { title: 'Извиняться можно', text: 'Признать свою резкость — не потерять авторитет, а показать ребёнку важный навык восстановления отношений.' },
];

function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'left' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {direction === 'right' ? <path d="M5 12h13M13 6l6 6-6 6" /> : <path d="M19 12H6M11 6l-6 6 6 6" />}
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M5.5 16.5c1.8 2.1 4.3 3.2 7 3.2 4.3 0 7.9-3 7.9-7.1 0-4-3.5-7-7.9-7-4.6 0-8 2.8-8 6.7 0 2 1 3.7 2.7 4.8" />
      <path d="M5.4 16.4 3.6 20l3.8-1.1" />
      <path d="M8.7 12.5h.1M12 12.5h.1M15.3 12.5h.1" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="m12 3 1.5 6.4L20 11l-6.5 1.6L12 19l-1.5-6.4L4 11l6.5-1.6L12 3Z" />
      <path d="m19 16 .6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M19.8 4.3C12 4.3 6.3 6.8 6.3 12.5c0 3.1 2.4 5 5.3 5 5.7 0 7.9-5.8 8.2-13.2Z" />
      <path d="M4.2 20.1c2.5-4.4 5.5-6.9 10.2-9.4" strokeLinecap="round" />
    </svg>
  );
}

function ChoiceButton({ children, index, onClick }: { children: string; index: number; onClick: () => void }) {
  return (
    <button className="choice-button" type="button" onClick={onClick}>
      <span className="choice-index" aria-hidden="true">{String.fromCharCode(1040 + index)}</span>
      <span className="choice-text">{children}</span>
      <ArrowIcon />
    </button>
  );
}

function Topbar({ page, onNavigate }: { page: Page; onNavigate: (page: Page) => void }) {
  const links: { id: Page; label: string }[] = [
    { id: 'home', label: 'Главная' },
    { id: 'scenarios', label: 'Сценарии' },
    { id: 'tips', label: 'Советы' },
    { id: 'progress', label: 'Прогресс' },
    { id: 'library', label: 'Библиотека фраз' },
  ];

  return (
    <header className="topbar topbar-with-nav">
      <button className="brand" type="button" onClick={() => onNavigate('home')} aria-label="Перейти на главную">
        <span className="brand-mark"><ChatIcon /></span>
        <span className="brand-name">рядом</span>
      </button>
      <nav className="main-nav" aria-label="Основная навигация">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            className={page === link.id ? 'nav-link nav-link-active' : 'nav-link'}
            onClick={() => onNavigate(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>
      <div className="top-note">Спокойное место для сложных разговоров</div>
    </header>
  );
}

function Welcome({ onStart, onNavigate }: { onStart: () => void; onNavigate: (page: Page) => void }) {
  return (
    <section className="intro-grid reveal" aria-labelledby="welcome-title">
      <div className="intro-copy">
        <p className="eyebrow">Практика близкого разговора</p>
        <h1 className="hero-title" id="welcome-title">
          Тренировка диалога:
          <br />
          <em>Родитель и Ребёнок</em>
        </h1>
        <p className="hero-copy">
          Попробуйте разные ответы в непростой ситуации и заметьте, как слова
          взрослого меняют состояние ребёнка. Здесь нет оценок — только
          возможность остановиться и попробовать ещё раз.
        </p>
        <button className="primary-button" type="button" onClick={onStart}>
          Начать тренировку <ArrowIcon />
        </button>
        <ul className="quiet-list" aria-label="Особенности тренировки">
          <li><SparkIcon /> 6 сценариев</li>
          <li><LeafIcon /> без оценок</li>
          <li><ChatIcon /> можно переиграть</li>
        </ul>
        <button className="text-link intro-library-link" type="button" onClick={() => onNavigate('library')}>
          Открыть библиотеку готовых фраз <ArrowIcon />
        </button>
      </div>
      <div className="evening-card" aria-hidden="true">
        <div className="window">
          <span className="moon" />
          <span className="star star-one" />
          <span className="star star-two" />
          <span className="star star-three" />
        </div>
        <div className="desk">
          <span className="book" />
          <span className="pencil pencil-one" />
          <span className="pencil pencil-two" />
        </div>
        <div className="evening-note">
          <ChatIcon />
          <span>Сначала — контакт.<br />Потом — всё остальное.</span>
        </div>
      </div>
    </section>
  );
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="page-intro reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="page-description">{description}</p>
    </div>
  );
}

function ScenariosPage({ onStart }: { onStart: (scenarioId: string) => void }) {
  return (
    <section className="content-page reveal" aria-labelledby="scenarios-title">
      <PageIntro
        eyebrow="Практика в разных возрастах"
        title="Выберите ситуацию"
        description="Каждый сценарий — короткая репетиция сложного момента. Можно попробовать один ответ, вернуться и посмотреть, как меняется разговор."
      />
      <div className="scenario-grid">
        {allScenarios.map((scenario) => (
          <article className={`scenario-card ${scenario.id === 'homework' ? 'scenario-card-featured' : ''}`} key={scenario.id}>
            <div className="scenario-card-top">
              <span className="scenario-number">0{scenario.number}</span>
              <span className="scenario-age">{scenario.age}</span>
            </div>
            <h2>{scenario.title}</h2>
            <p>{scenario.description}</p>
            <button className="card-action" type="button" onClick={() => onStart(scenario.id)}>
              Начать сценарий <ArrowIcon />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

function TipsPage() {
  return (
    <section className="content-page reveal" aria-labelledby="tips-title">
      <PageIntro
        eyebrow="Небольшие опоры"
        title="Советы для трудных разговоров"
        description="Не нужно говорить идеально. Иногда достаточно сделать паузу, заметить чувство и выбрать одну более бережную фразу."
      />
      <div className="tips-grid">
        {tips.map((tip, index) => (
          <article className="tip-card" key={tip.title}>
            <span className="tip-card-number">0{index + 1}</span>
            <h2>{tip.title}</h2>
            <p>{tip.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ProgressPage({ completed, attempts, onStart }: { completed: string[]; attempts: number; onStart: (id: string) => void }) {
  const percent = Math.round((completed.length / allScenarios.length) * 100);
  const nextScenario = allScenarios.find((scenario) => !completed.includes(scenario.id));

  return (
    <section className="content-page reveal" aria-labelledby="progress-title">
      <PageIntro
        eyebrow="Ваш путь"
        title="Результаты и прогресс"
        description="Здесь сохраняется только ваш путь в этом браузере. Можно проходить сценарии в любом порядке и возвращаться к ним позже."
      />
      <div className="progress-overview">
        <div className="progress-summary-card">
          <div className="progress-summary-head">
            <span>Пройдено сценариев</span>
            <strong>{completed.length} из {allScenarios.length}</strong>
          </div>
          <div className="large-progress-line"><div style={{ width: `${percent}%` }} /></div>
          <p>{percent === 100 ? 'Вы попробовали все ситуации. Можно повторить любую ветку.' : 'Каждый пройденный сценарий — ещё одна репетиция близости.'}</p>
        </div>
        <div className="progress-stat">
          <span className="stat-number">{attempts}</span>
          <span>попыток</span>
        </div>
        <div className="progress-stat">
          <span className="stat-number">{completed.length}</span>
          <span>ситуаций завершено</span>
        </div>
      </div>
      <div className="progress-list">
        {allScenarios.map((scenario) => {
          const isDone = completed.includes(scenario.id);
          return (
            <button className="progress-row" type="button" key={scenario.id} onClick={() => onStart(scenario.id)}>
              <span className={isDone ? 'progress-check progress-check-done' : 'progress-check'}>{isDone ? '✓' : scenario.number}</span>
              <span className="progress-row-copy">
                <strong>{scenario.title}</strong>
                <small>{scenario.age}</small>
              </span>
              <span className="progress-row-action">{isDone ? 'Повторить' : 'Начать'} <ArrowIcon /></span>
            </button>
          );
        })}
      </div>
      {nextScenario && (
        <div className="progress-next">
          <SparkIcon />
          <p><strong>Следующий маленький шаг:</strong> попробовать сценарий «{nextScenario.title}».</p>
          <button className="text-link" type="button" onClick={() => onStart(nextScenario.id)}>Перейти <ArrowIcon /></button>
        </div>
      )}
    </section>
  );
}

function LibraryPage() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  return (
    <section className="content-page reveal" aria-labelledby="library-title">
      <PageIntro
        eyebrow="Слова, к которым можно вернуться"
        title="Библиотека готовых фраз"
        description="Переворачивайте карточки, чтобы заменить привычную резкую фразу на слова, которые помогают сохранить контакт."
      />
      <div className="phrase-grid">
        {phraseCards.map((card, index) => {
          const isFlipped = flippedCard === index;
          return (
            <button
              className={`phrase-card ${isFlipped ? 'phrase-card-flipped' : ''}`}
              type="button"
              key={card.harsh}
              onClick={() => setFlippedCard(isFlipped ? null : index)}
              aria-pressed={isFlipped}
              aria-label={isFlipped ? `Вернуть карточку «${card.harsh}»` : `Перевернуть карточку «${card.harsh}»`}
            >
              <span className="phrase-card-inner">
                <span className="phrase-face phrase-front">
                  <span className="phrase-label">Вместо</span>
                  <strong>«{card.harsh}»</strong>
                  <small>{card.kind}</small>
                  <span className="flip-hint">Нажмите, чтобы перевернуть</span>
                </span>
                <span className="phrase-face phrase-back">
                  <span className="phrase-label">Попробуйте</span>
                  <strong>«{card.supportive}»</strong>
                  <small>Так ребёнку легче услышать вас</small>
                  <span className="flip-hint">Нажмите, чтобы вернуть</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function ScenarioTrainer({
  scenario,
  onComplete,
  onRestart,
  onOther,
}: {
  scenario: Scenario;
  onComplete: () => void;
  onRestart: () => void;
  onOther: () => void;
}) {
  const [selectedOption, setSelectedOption] = useState<ScenarioOption | null>(null);
  const [secondChoice, setSecondChoice] = useState<ScenarioOption | null>(null);
  const isFirstStep = !selectedOption;
  const isComplete = Boolean(secondChoice) || Boolean(selectedOption && !selectedOption.followUp);
  const progress = isFirstStep ? 50 : isComplete ? 100 : 75;
  const followUp = selectedOption?.followUp;

  const chooseFirst = (option: ScenarioOption) => {
    setSelectedOption(option);
    setSecondChoice(null);
    if (!option.followUp) onComplete();
  };

  const chooseSecond = (option: ScenarioOption) => {
    setSecondChoice(option);
    onComplete();
  };

  return (
    <section className="session reveal" aria-labelledby="session-title">
      <div className="session-back-row">
        <button className="text-link" type="button" onClick={onRestart}><ArrowIcon direction="left" /> Все сценарии</button>
      </div>
      <div className="session-head">
        <div>
          <div className="session-kicker">Сценарий 0{scenario.number} · {scenario.age}</div>
          <h1 className="session-heading" id="session-title">
            {isComplete ? 'Вы дошли до конца' : isFirstStep ? scenario.title : 'Сделаем ещё один шаг'}
          </h1>
        </div>
        <div className="step-count" aria-live="polite">{isFirstStep ? '1 / 2' : '2 / 2'}</div>
      </div>
      <div className="progress-line" role="progressbar" aria-label="Прогресс тренировки" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="scene">
        <div className="scene-label">{isFirstStep ? 'Ситуация' : 'Реплика ребёнка'}</div>
        <div className="scene-text">
          «{isFirstStep ? scenario.childLine : followUp?.childLine}»
        </div>
        <p className="scene-detail">
          {isFirstStep ? scenario.description : 'Ребёнок отреагировал на ваши первые слова. Как вы продолжите разговор?'}
        </p>
      </div>

      {isFirstStep && (
        <>
          <p className="choice-label">Что вы скажете в ответ?</p>
          <div className="choices">
            {scenario.options.map((option, index) => (
              <ChoiceButton key={option.text} index={index} onClick={() => chooseFirst(option)}>{option.text}</ChoiceButton>
            ))}
          </div>
        </>
      )}

      {!isFirstStep && selectedOption && (
        <>
          <div className="feedback" aria-live="polite">
            <div className="feedback-title"><SparkIcon /> Первая реакция ребёнка</div>
            <p className="feedback-quote">«{selectedOption.reaction}»</p>
            <p className="feedback-comment"><strong>Для родителя:</strong> {selectedOption.comment}</p>
          </div>
          {followUp && !secondChoice && (
            <div className="second-step">
              <p className="choice-label">Как вы ответите теперь?</p>
              <div className="choices">
                {followUp.options.map((option, index) => (
                  <ChoiceButton key={option.text} index={index} onClick={() => chooseSecond(option)}>{option.text}</ChoiceButton>
                ))}
              </div>
            </div>
          )}
          {!followUp && (
            <div className="observation">
              <LeafIcon />
              <p>На этом шаге можно остановиться и заметить, что произошло с контактом. Затем попробуйте поддерживающий ответ и сравните ощущение.</p>
            </div>
          )}
        </>
      )}

      {isComplete && (
        <div className="final-content" aria-live="polite">
          {secondChoice && (
            <div className="feedback final-feedback">
              <div className="feedback-title"><SparkIcon /> Вторая реакция ребёнка</div>
              <p className="feedback-comment">{secondChoice.reaction}</p>
              <p className="feedback-comment"><strong>Что можно заметить:</strong> {secondChoice.comment}</p>
            </div>
          )}
          <div className="tip">
            <div className="tip-label"><LeafIcon /> Короткий совет</div>
            <p>Сильное чувство не нужно срочно исправлять. Сначала можно побыть рядом, назвать его и только потом вести к границе или договорённости.</p>
          </div>
          <p className="thanks">Спасибо, что потренировались. Даже одна спокойная фраза может изменить весь разговор.</p>
          <div className="finish-actions">
            <button className="secondary-button" type="button" onClick={onRestart}>Все сценарии</button>
            <button className="primary-button" type="button" onClick={onOther}>Попробовать другой вариант <ArrowIcon /></button>
          </div>
        </div>
      )}

      {!isFirstStep && !isComplete && (
        <button className="secondary-button back-button" type="button" onClick={onOther}><ArrowIcon direction="left" /> Выбрать другой ответ</button>
      )}
    </section>
  );
}

function App() {
  const [page, setPage] = useState<Page>('home');
  const [activeScenarioId, setActiveScenarioId] = useState(firstScenario.id);
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem('dialog-trainer-completed');
      return saved ? JSON.parse(saved) as string[] : [];
    } catch {
      return [];
    }
  });
  const [attempts, setAttempts] = useState(() => {
    try {
      return Number(window.localStorage.getItem('dialog-trainer-attempts')) || 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    document.title = page === 'home' ? 'Тренировка диалога: Родитель и Ребёнок' : 'Рядом — ' + ({
      scenarios: 'Сценарии',
      tips: 'Советы родителям',
      progress: 'Результаты и прогресс',
      library: 'Библиотека готовых фраз',
      trainer: 'Тренировка диалога',
      home: 'Тренировка диалога: Родитель и Ребёнок',
    }[page] ?? 'Тренировка диалога');
  }, [page]);

  useEffect(() => {
    window.localStorage.setItem('dialog-trainer-completed', JSON.stringify(completed));
    window.localStorage.setItem('dialog-trainer-attempts', String(attempts));
  }, [completed, attempts]);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startScenario = (scenarioId: string) => {
    setActiveScenarioId(scenarioId);
    setAttempts((current) => current + 1);
    navigate('trainer');
  };

  const markComplete = () => {
    setCompleted((current) => current.includes(activeScenarioId) ? current : [...current, activeScenarioId]);
  };

  const restartToHome = () => navigate('home');
  const scenario = allScenarios.find((item) => item.id === activeScenarioId) ?? firstScenario;

  return (
    <div className="trainer-shell">
      <Topbar page={page} onNavigate={navigate} />
      <main className="main-content">
        {page === 'home' && <Welcome onStart={() => startScenario(firstScenario.id)} onNavigate={navigate} />}
        {page === 'scenarios' && <ScenariosPage onStart={startScenario} />}
        {page === 'tips' && <TipsPage />}
        {page === 'progress' && <ProgressPage completed={completed} attempts={attempts} onStart={startScenario} />}
        {page === 'library' && <LibraryPage />}
        {page === 'trainer' && (
          <ScenarioTrainer
            scenario={scenario}
            onComplete={markComplete}
            onRestart={() => navigate('scenarios')}
            onOther={() => navigate('trainer')}
          />
        )}
      </main>
      <footer className="footer">
        <span>Тренировка диалога</span>
        <span>Здесь можно пробовать и передумывать</span>
      </footer>
    </div>
  );
}

export default App;