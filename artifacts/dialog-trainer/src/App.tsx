import { useState } from 'react';

type FirstChoiceId = 'threat' | 'comparison' | 'support' | 'ignoring';
type SecondChoice = {
  text: string;
  reaction: string;
};

type FirstChoice = {
  id: FirstChoiceId;
  text: string;
  reaction: string;
  comment: string;
  secondLine: string;
  secondOptions: SecondChoice[];
};

const firstChoices: FirstChoice[] = [
  {
    id: 'threat',
    text: 'Так, быстро взял себя в руки! Пока не сделаешь — никаких игр и телефона. Точка.',
    reaction: 'Ты меня не любишь! Ты только и умеешь, что наказывать!',
    comment: 'Угрозы вызывают протест и страх.',
    secondLine: 'Ты всегда так! Тебе важно только, чтобы я был удобным!',
    secondOptions: [
      {
        text: 'Не дерзи! Я твой родитель, и ты будешь делать то, что я говорю!',
        reaction: 'Ребёнок замыкается в себе и отказывается разговаривать.',
      },
      {
        text: 'Ладно, остынь. Давай попробуем ещё раз, только спокойно.',
        reaction: 'Ребёнок постепенно успокаивается, но всё ещё насторожен.',
      },
      {
        text: 'Прости, я перегнул(а). Я просто волнуюсь за твою учёбу.',
        reaction: 'Ребёнок смягчается и готов тебя выслушать.',
      },
    ],
  },
  {
    id: 'comparison',
    text: 'Что значит «не понимаю»? Ты просто ленишься! Вон у Пети из твоего класса одни пятёрки, а ты вечно сидишь и страдаешь.',
    reaction: 'Конечно, Петя лучше. Я всегда хуже всех...',
    comment: 'Сравнение с другими разрушает самооценку.',
    secondLine: 'Тебе всегда кто-то лучше, чем я! Ты меня вообще любишь?',
    secondOptions: [
      {
        text: 'Конечно, люблю. Но Петя действительно старается, а ты нет.',
        reaction: 'Ребёнок замыкается и чувствует себя ещё хуже.',
      },
      {
        text: 'Прости, я не должен был так говорить. Давай разберёмся, что тебе непонятно.',
        reaction: 'Ребёнок успокаивается и начинает открываться.',
      },
      {
        text: 'Хватит ныть! Лучше бы делом занялся!',
        reaction: 'Конфликт усиливается, и ребёнок уходит в свою комнату.',
      },
    ],
  },
  {
    id: 'support',
    text: 'Похоже, ты очень устал и разозлился. Математика правда бывает сложной. Давай вместе посмотрим. Я помогу тебе разобраться, а потом пойдём пить чай.',
    reaction: 'Правда, поможешь? Просто я боюсь ошибиться...',
    comment: 'Поддержка снижает тревогу.',
    secondLine: 'А можно я сначала перекушу, а потом сделаю математику? Я правда очень устал.',
    secondOptions: [
      {
        text: 'Конечно, пойдём поедим, а потом вместе разберёмся.',
        reaction: 'Ребёнок радуется, и доверие укрепляется.',
      },
      {
        text: 'Нет, сначала уроки, потом еда. Нечего откладывать!',
        reaction: 'Ребёнок расстраивается, но без энтузиазма садится заниматься.',
      },
      {
        text: 'Давай сделаем небольшой перерыв 10 минут, а потом начнём.',
        reaction: 'Ребёнок соглашается — найден компромисс.',
      },
    ],
  },
  {
    id: 'ignoring',
    text: 'Твои проблемы с уроками — это твои проблемы. Ты уже взрослый, разбирайся сам. Я устала/устал больше твоего.',
    reaction: 'Ребёнок молча отворачивается обратно к окну.',
    comment: 'Игнорирование заставляет ребёнка чувствовать себя одиноким.',
    secondLine: 'Тебе вообще всё равно на меня! Ты никогда не помогаешь!',
    secondOptions: [
      {
        text: 'Я устал(а) и не собираюсь это слушать. Разбирайся сам(а).',
        reaction: 'Ребёнок чувствует себя брошенным и одиноким.',
      },
      {
        text: 'Прости, я правда устал(а), но ты важен для меня. Давай попробуем вместе.',
        reaction: 'Ребёнок удивлён, но постепенно открывается.',
      },
      {
        text: 'Не драматизируй. Я тоже устаю, но никто меня не жалеет.',
        reaction: 'Ребёнок отдаляется, и разговор заходит в тупик.',
      },
    ],
  },
];

function ArrowIcon({ direction = 'right' }: { direction?: 'right' | 'left' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {direction === 'right' ? (
        <path d="M5 12h13M13 6l6 6-6 6" />
      ) : (
        <path d="M19 12H6M11 6l-6 6 6 6" />
      )}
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

function ChoiceButton({
  children,
  index,
  onClick,
}: {
  children: string;
  index: number;
  onClick: () => void;
}) {
  return (
    <button className="choice-button" type="button" onClick={onClick}>
      <span className="choice-index" aria-hidden="true">
        {String.fromCharCode(1040 + index)}
      </span>
      <span className="choice-text">{children}</span>
      <ArrowIcon />
    </button>
  );
}

function Welcome({ onStart }: { onStart: () => void }) {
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
          Попробуйте разные ответы в непростой ситуации с домашним заданием и
          заметьте, как слова взрослого меняют состояние ребёнка. Здесь нет
          оценок — только возможность остановиться и попробовать ещё раз.
        </p>
        <button className="primary-button" type="button" onClick={onStart}>
          Начать тренировку <ArrowIcon />
        </button>
        <ul className="quiet-list" aria-label="Особенности тренировки">
          <li><SparkIcon /> 2 шага диалога</li>
          <li><LeafIcon /> без оценок</li>
          <li><ChatIcon /> можно переиграть</li>
        </ul>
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

function Session({
  firstChoice,
  secondChoice,
  onFirstChoice,
  onSecondChoice,
  onRestart,
  onAlternate,
}: {
  firstChoice: FirstChoice | null;
  secondChoice: SecondChoice | null;
  onFirstChoice: (choice: FirstChoice) => void;
  onSecondChoice: (choice: SecondChoice) => void;
  onRestart: () => void;
  onAlternate: () => void;
}) {
  const isFirstStep = !firstChoice;
  const isComplete = Boolean(secondChoice);
  const progress = isFirstStep ? 50 : isComplete ? 100 : 75;

  return (
    <section className="session reveal" aria-labelledby="session-title">
      <div className="session-head">
        <div>
          <div className="session-kicker">Сценарий 01 · будний вечер</div>
          <h1 className="session-heading" id="session-title">
            {isComplete
              ? 'Вы дошли до конца'
              : isFirstStep
                ? 'Остановимся на мгновение'
                : 'Сделаем ещё один шаг'}
          </h1>
        </div>
        <div className="step-count" aria-live="polite">
          {isFirstStep ? '1 / 2' : '2 / 2'}
        </div>
      </div>

      <div
        className="progress-line"
        role="progressbar"
        aria-label="Прогресс тренировки"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="scene">
        <div className="scene-label">{isFirstStep ? 'Ситуация' : 'Реплика ребёнка'}</div>
        <div className="scene-text">
          {isFirstStep
            ? '«Я НЕ БУДУ делать эту математику! Она дурацкая! Я всё равно ничего не понимаю, и у меня никогда не получится!»'
            : `«${firstChoice?.secondLine}»`}
        </div>
        <p className="scene-detail">
          {isFirstStep
            ? 'Вы пришли домой с работы и видите: тетрадь пустая, карандаши разбросаны, а ребёнок смотрит в окно вместо учебника.'
            : 'Ребёнок отреагировал на ваши первые слова. Как вы продолжите разговор?'}
        </p>
      </div>

      {isFirstStep && (
        <>
          <p className="choice-label">Что вы скажете в ответ?</p>
          <div className="choices">
            {firstChoices.map((choice, index) => (
              <ChoiceButton key={choice.id} index={index} onClick={() => onFirstChoice(choice)}>
                {choice.text}
              </ChoiceButton>
            ))}
          </div>
        </>
      )}

      {!isFirstStep && firstChoice && (
        <>
          <div className="feedback" aria-live="polite">
            <div className="feedback-title">
              <SparkIcon /> Первая реакция ребёнка
            </div>
            <p className="feedback-quote">«{firstChoice.reaction}»</p>
            <p className="feedback-comment">
              <strong>Для родителя:</strong> {firstChoice.comment}
            </p>
          </div>

          {!isComplete && (
            <div className="second-step">
              <p className="choice-label">Как вы ответите теперь?</p>
              <div className="choices">
                {firstChoice.secondOptions.map((option, index) => (
                  <ChoiceButton
                    key={option.text}
                    index={index}
                    onClick={() => onSecondChoice(option)}
                  >
                    {option.text}
                  </ChoiceButton>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {isComplete && secondChoice && (
        <div className="final-content" aria-live="polite">
          <div className="feedback final-feedback">
            <div className="feedback-title">
              <SparkIcon /> Вторая реакция ребёнка
            </div>
            <p className="feedback-comment">{secondChoice.reaction}</p>
          </div>
          <div className="tip">
            <div className="tip-label">
              <LeafIcon /> Короткий совет
            </div>
            <p>
              В трудный момент сначала помогите ребёнку почувствовать себя
              услышанным: назовите его чувство, покажите, что вы рядом, и только
              потом переходите к урокам, границам и решениям.
            </p>
          </div>
          <p className="thanks">
            Спасибо, что потренировались. Даже одна спокойная фраза может
            изменить весь разговор.
          </p>
          <div className="finish-actions">
            <button className="secondary-button" type="button" onClick={onRestart}>
              Начать заново
            </button>
            <button className="primary-button" type="button" onClick={onAlternate}>
              Попробовать другой вариант <ArrowIcon />
            </button>
          </div>
        </div>
      )}

      {!isFirstStep && !isComplete && (
        <button className="secondary-button back-button" type="button" onClick={onRestart}>
          <ArrowIcon direction="left" /> Вернуться к началу
        </button>
      )}
    </section>
  );
}

function App() {
  const [started, setStarted] = useState(false);
  const [firstChoice, setFirstChoice] = useState<FirstChoice | null>(null);
  const [secondChoice, setSecondChoice] = useState<SecondChoice | null>(null);

  const restart = () => {
    setStarted(false);
    setFirstChoice(null);
    setSecondChoice(null);
  };

  const startOrChooseAgain = () => {
    setStarted(true);
    setFirstChoice(null);
    setSecondChoice(null);
  };

  const chooseFirst = (choice: FirstChoice) => {
    setFirstChoice(choice);
    setSecondChoice(null);
  };

  return (
    <div className="trainer-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={restart} aria-label="Начать тренировку сначала">
          <span className="brand-mark"><ChatIcon /></span>
          <span className="brand-name">рядом</span>
        </button>
        <div className="top-note">Спокойное место для сложных разговоров</div>
      </header>
      <main className="main-content">
        {started ? (
          <Session
            firstChoice={firstChoice}
            secondChoice={secondChoice}
            onFirstChoice={chooseFirst}
            onSecondChoice={setSecondChoice}
            onRestart={restart}
            onAlternate={startOrChooseAgain}
          />
        ) : (
          <Welcome onStart={startOrChooseAgain} />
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