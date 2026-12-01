const challenges = [
  { day: 1, title: "THE BETTER PROMPT" },
  { day: 2, title: "CONTEXT IS KING" },
  { day: 3, title: "CONTROL THE OUTPUT" },
  { day: 4, title: "DON'T STOP AT THE FIRST ANSWER" },
  { day: 7, title: "SQL TRANSLATOR" },
  { day: 8, title: "QUERY DETECTIVE" },
  { day: 9, title: "THE JOIN TRAP" },
  { day: 10, title: "SQL CODE REVIEW" },
  { day: 11, title: "THINK BEFORE YOU UPDATE" },
  { day: 14, title: "FIND THE STORY" },
  { day: 15, title: "ANOMALY HUNTER" },
  { day: 16, title: "FOLLOW THE DATA" },
  { day: 17, title: "HYPOTHESIS LAB" },
  { day: 18, title: "FACTS VS. FICTION" },
  { day: 21, title: "PYTHON WITHOUT FEAR" },
  { day: 22, title: "FILE INTELLIGENCE" },
  { day: 23, title: "CLEAN IT UP" },
  { day: 28, title: "FIND IT" },
  { day: 29, title: "BUILD IT" },
  { day: 30, title: "TEST IT" },
  { day: 31, title: "SHOW IT" }
];

const challengeDetails = {
  1: {
    blocks: [
      { type: "plain", content: "AI potrafi odpowiedzieć na niemal każde pytanie. Ale im lepiej wie, co chcemy osiągnąć, w jakich warunkach i w jakiej formie - tym mniej dostajemy odpowiedzi w stylu „to zależy”." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Masz do kupienia prezent dla współpracownika. Wiesz o nim niewiele, masz budżet 50 zł i nie chcesz kupować kolejnej rzeczy, która wyląduje na dnie szuflady. Najpierw wpisz do AI tylko:" },
        { type: "prompt", content: "Wymyśl prezent dla współpracownika do 50 zł." },
        { type: "text", content: "Przeczytaj odpowiedź. A następnie spróbuj w nowym czacie trochę konkretniej pokierować AI:" },
        { type: "prompt", content: "Pomóż mi znaleźć prezent dla współpracownika.\n\nBudżet: maksymalnie 50 zł.\nOsoba: [krótki opis zainteresowań lub tego, co o niej wiem].\nChcę uniknąć typowych, nudnych prezentów.\nPodaj 5 propozycji, do każdej dopisz dlaczego może być trafiona i dla kogo raczej się nie sprawdzi.\n\nNie proponuj prezentów przekraczających budżet." },
        { type: "text", content: "Czy odpowiedź zmieniła się na lepsze? Czy propozycje są bardziej trafione? Czy AI przestało zgadywać, a zaczęło uwzględniać Twoje potrzeby?" }
      ] }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Nie poprawiaj promptu tylko przez dodawanie kolejnych zdań.\nZastanów się, jakich informacji naprawdę brakuje, żeby AI wykonało zadanie dobrze.\n\nSpróbuj przygotować własną wersję promptu, uwzględniając:\ncel - czego właściwie szukasz,\nkontekst – dla kogo, w jakiej sytuacji,\nograniczenia – czego AI ma unikać,\nwynik – jak ma wyglądać odpowiedź. \n\nNa koniec wykorzystaj ten sam schemat do czegoś z pracy. Np. poproś AI o przeanalizowanie fragmentu modułu lub opisanie błędu, ale tak, aby odpowiedź była dopasowana do Twojego konkretnego celu np. gotowego komentarza z wyjaśnieniem biznesowym do Jira." }
      ] }
    ],
    takeaway: "AI nie czyta w myślach. Dobre polecenie potrafi zmienić przeciętną odpowiedź w coś naprawdę użytecznego."
  },
  2: {
    blocks: [
      { type: "plain", content: "AI nie zna naszych systemów, wewnętrznych zasad ani wyjątków od standardowych reguł. Jeśli czegoś mu nie przekażesz, spróbuje uzupełnić braki na podstawie ogólnej wiedzy i prawdopodobnych scenariuszy.\n\n Problem w tym, że prawdopodobna przyczyna niekoniecznie jest tą właściwą." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Otrzymujesz zgłoszenie dotyczące zlecenia: „Nabycie na kwotę 200 zł zostało odrzucone. Nie wiemy dlaczego.”\n\nZapytaj AI, co mogło być przyczyną.\n Przeanalizuj odpowiedź, ile z przedstawionych możliwości to fakty, a ile tylko przypuszczenia?\n\nNastępnie spróbuj ponownie, dodając kontekst, który znasz z codzienności: informacje o obowiązujących wewnętrznie zasadach (np. kwocie minimalnej 500 zł), przebiegu procesu (np. konieczność wpłaty w ciągu 30 dni od złożenia zlecenia), lub innych istotnych szczegółach, które przychodzą Ci na myśl.\n\nCzy odpowiedź się zmieniła? Czy udało się zawęzić możliwe przyczyny?" }
      ] },
      { type: "plain", className: "takeaway", content: "AI zna to, co mu podasz. Brak kontekstu to przestrzeń, w której zaczyna zgadywać, by uzupełnić odpowiedź." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wybierz dowolny problem, który znasz z pracy, lub wymyśl własny scenariusz. Spróbuj samodzielnie zdecydować, jakie informacje mogą być kluczowe, zanim podasz je AI. Nie opowiadaj od razu całej historii. Zaczynaj od krótkiego opisu, a następnie dodawaj informacje, które mogą zmienić diagnozę.\n\nNa koniec spróbuj celowo nie podać jednej ważnej informacji, która mocno rzutuje na to, w którą stronę pójdzie diagnoza. Zobacz, czy AI dopyta Cię o szczegóły, czy po prostu ją sobie dopowie." }
      ] }
    ]
  },
  3: {
    blocks: [
      { type: "plain", content: "Ta sama informacja może być przedstawiona na wiele sposobów. Możesz poprosić AI o krótkie podsumowanie, checklistę, tabelę czy plan działania. Treść pozostaje podobna, ale forma może znacząco ułatwić jej wykorzystanie." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Załóżmy, że przygotowujesz świąteczne spotkanie i chcesz zaplanować kilka potraw. Masz ograniczony czas, dlatego zależy Ci nie tylko na przepisach, ale też na sensownym rozłożeniu pracy." },
        { type: "prompt", content: "Pomóż mi przygotować 3 potrawy na świąteczne spotkanie. Mam na wykonanie wszystkich prac maksymalnie 2 godziny. Zależy mi na stosunkowo prostych daniach, które nie wymagają skomplikowanych składników. Przygotuj propozycję menu i opisz, jak przygotować każdą potrawę." },
        { type: "text", content: "Następnie poproś AI o przedstawienie tego samego planu w dwóch różnych formatach, np. w formie tabeli i checklisty.\n\nPorównaj wyniki. Która forma jest czytelniejsza? Która bardziej pomaga Ci przejść do działania akurat w tym przypadku?" }
      ] },
      { type: "plain", className: "takeaway", content: "Dobra odpowiedź to nie tylko właściwa treść, ale też forma, w której możesz najlepiej ją wykorzystać." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Spróbuj dobrać format odpowiedzi do konkretnego zadania. Analizując błąd, możesz poprosić AI o przedstawienie diagnostyki w formie drzewa decyzji, które poprowadzi Cię przez kolejne sprawdzenia. Przy analizie kodu przydatny może być diagram przepływu, mapa zależności między modułami lub diagram pokazujący komunikację między poszczególnymi komponentami. Możesz też wykorzystać tabelę hipotez, zestawiając możliwe przyczyny błędu z metodami ich weryfikacji, albo timeline, który pomoże uporządkować zdarzenia z logów.\n\nWykorzystaj AI do przygotowania trzech różnych form przedstawienia tego samego problemu i sprawdź, która rzeczywiście ułatwia Ci jego analizę." }
      ] }
    ]
  },
  4: {
    blocks: [
      { type: "plain", content: "Pierwsza odpowiedź AI nie musi być tą ostateczną. Często jest jedynie punktem wyjścia - może zawierać niepotrzebne informacje, pomijać istotne szczegóły, być zbyt skomplikowana albo po prostu nie trafiać w to, czego oczekujesz.\n\nZamiast zaczynać rozmowę od nowa lub pisać prompt od zera, możesz pracować na tym, co już otrzymałeś. Doprecyzować jeden element, zmienić założenia, wskazać co Ci nie odpowiada i poprosić o poprawę konkretnego fragmentu.\n\nDobra współpraca z AI nie kończy się na zadaniu pytania. Czasami najwięcej wartości pojawia się dopiero w kolejnych wiadomościach." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wróć do planu przygotowań świątecznych z wczorajszego zadania. Nie twórz nowego menu, spróbuj ulepszyć to, które już masz.\n\n1. Przyjrzyj się dotychczasowej odpowiedzi. Zastanów się, co można poprawić. Może plan zawiera zbyt dużo czynności wykonywanych osobno? Może niepotrzebnie angażujesz się w kilka rzeczy jednocześnie? A może kolejność przygotowań nie jest optymalna?\n\n2. Poproś AI o ocenę obecnego rozwiązania." },
        { type: "prompt", content: "Przyjrzyj się przygotowanemu wcześniej menu i planowi przygotowań.\n\nChciałbym go ulepszyć:\n- ograniczyć liczbę czynności wykonywanych osobno,\n- lepiej wykorzystać dostępny czas,\n- uprościć przygotowanie,\n- zachować wszystkie zaproponowane potrawy.\n\nNajpierw wskaż 3 rzeczy, które można poprawić i wyjaśnij, dlaczego.\nNa razie nie przygotowuj nowego planu." },
        { type: "text", content: "Przeczytaj propozycje. Czy zgadzasz się z AI? Czy zauważyło coś, na co sam nie zwróciłeś uwagi?\n\n3. Wybierz poprawki i je wprowadź. Nie musisz akceptować wszystkich propozycji. Wybierz te, które faktycznie mają sens, i kontynuuj rozmowę." },
        { type: "prompt", content: "Wprowadź poprawki nr 1 i 3 z zaproponowanej listy.\n\nZachowaj pozostałe elementy planu bez zmian.\nPrzygotuj jego poprawioną wersję w formie harmonogramu.\n\nNa końcu krótko opisz, co zmieniłeś." },
        { type: "text", content: "Porównaj nowy plan z poprzednim. Czy rzeczywiście jest lepszy? Czy AI poprawiło wskazane elementy, czy przy okazji zmieniło coś, co wcześniej działało dobrze?" }
      ] },
      { type: "plain", className: "takeaway", content: "Nie musisz zaczynać od nowa. Dopracowuj, kwestionuj i poprawiaj - najlepsze rozwiązanie często powstaje dopiero w kolejnych iteracjach." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wykorzystaj dowolną odpowiedź AI, którą otrzymałeś w poprzednich dniach, albo pracuj nad problemem związanym z Twoimi codziennymi zadaniami. Może to być analiza diagnoza problemu na podstawie logów, czy skrypt który chciałbyś uprościć lub zoptymalizować.\n\nSpróbuj przeprowadzić kilka iteracji zamiast prosić AI o przygotowanie wszystkiego od nowa. Np. poprzez ocenę:" },
        { type: "prompt", content: "Nie zaczynaj od przepisywania rozwiązania.\n\nPrzeanalizuj swoją poprzednią odpowiedź pod kątem:\n- poprawności,\n- brakujących informacji,\n- niepotrzebnych elementów,\n- możliwych uproszczeń.\n\nWskaż 3 konkretne rzeczy, które warto poprawić.\nNie wprowadzaj jeszcze żadnych zmian." },
        { type: "text", content: "a następnie ulepszenie:" },
        { type: "prompt", content: "Wprowadź wybrane przeze mnie poprawki:\n[WSTAW, CO CHCESZ ZMIENIĆ]\n\nZachowaj wszystkie pozostałe elementy, które są poprawne.\nNie zmieniaj niczego, co nie jest związane ze wskazanymi poprawkami.\n\nPrzygotuj poprawioną wersję i krótko opisz wprowadzone zmiany." },
        { type: "text", content: "Jeśli pracujesz nad kodem, nie ograniczaj się do zaakceptowania gotowej poprawki. Sprawdź, co się zmieniło, dlaczego AI zaproponowało takie rozwiązanie i czy nie wpłynęło ono na pozostałe elementy. W przypadku skryptów lub zapytań SQL testuj rozwiązanie na bezpiecznych danych i nie uruchamiaj zmian bez wcześniejszej weryfikacji." }
      ] }
    ]
  },
  7: {
    blocks: [
      { type: "plain", content: "Otrzymujesz zgłoszenie, że oświadczenie dotyczące wypłaty transferowej z PPE jest niekompletne i nie przechodzi dalej. Należy ustalić przyczynę niekompletności, wskazać brakujące lub nieprawidłowo uzupełnione informacje oraz określić, które pola wymagają poprawy.\n\nMożna od razu zacząć przeglądać tabele, szukać rekordów i pisać kolejne zapytania SQL. Tylko od czego zacząć? Jakich danych szukać? Co ze sobą powiązać? Które informacje są istotne, a które mogą nas jedynie rozpraszać?\n\nZanim zaczniesz pisać SQL, spróbuj uporządkować problem.\n\nAI może pomóc Ci przełożyć opis zgłoszenia na konkretny plan działania - wskazać, jakich danych potrzebujesz, jakie zależności warto sprawdzić i jak krok po kroku dojść do odpowiedzi.\n\nDzisiaj nie chodzi o wygenerowanie gotowego zapytania. Chodzi o to, aby nauczyć się myśleć o problemie w sposób, który pozwoli Ci to zapytanie zbudować." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "1. Wklej do AI sam opis problemu. Nie dodawaj jeszcze struktury tabel ani szczegółów technicznych." },
        { type: "prompt", content: "Otrzymałem zgłoszenie:\nOświadczenie dotyczące wypłaty transferowej z PPE jest niekompletne. Należy ustalić, dlaczego i jakie informacje są niekompletne lub nieprawidłowe.\n\nNie pisz jeszcze zapytania SQL.\n\nPomóż mi przeanalizować problem i przygotować plan działania.\n\nWskaż:\n- co konkretnie powinniśmy ustalić,\n- jakich danych będziemy potrzebować,\n- jakie obszary systemu warto sprawdzić,\n- jakie możliwe przyczyny należy rozważyć,\n- w jakiej kolejności przeprowadzić analizę.\n\nNie zakładaj struktury bazy ani sposobu działania systemu. Jeśli czegoś nie wiesz, zaznacz to jako niewiadomą." },
        { type: "text", content: "Czy zaproponowało sensowny kierunek? Czy uwzględniło coś, na co sam byś nie wpadł? Czy może założyło sposób działania systemu, którego w rzeczywistości nie zna?\n\n2. Masz już wstępny plan. Teraz spróbuj uporządkować go tak, aby poszczególne punkty można było przełożyć na zapytanie SQL.\n\nNie pozwól AI od razu pisać kodu. Najpierw niech przygotuje logiczną strukturę analizy." },
        { type: "prompt", content: "Na podstawie opisu problemu przygotuj plan analizy danych, który pozwoli ustalić, dlaczego oświadczenie dotyczące wypłaty transferowej z PPE zostało uznane za niekompletne.\n\nChcemy ustalić:\n- jakie pola oświadczenia są wymagane,\n- które z nich zostały uzupełnione,\n- czy występują pola brakujące,\n- czy jakieś dane zostały uzupełnione nieprawidłowo,\n- co decyduje o uznaniu oświadczenia za kompletne lub niekompletne.\n\nNie pisz jeszcze SQL.\n\nPodziel analizę na etapy. Przy każdym etapie wskaż:\n- co sprawdzamy,\n- jakich danych potrzebujemy,\n- czego możemy się dowiedzieć z wyniku.\n\nNie zakładaj, jak działa walidacja w naszym systemie. Jeśli nie znasz reguł lub struktury danych, wskaż, jakich informacji potrzebujesz." },
        { type: "text", content: "Zwróć uwagę, czy AI potrafi rozbić problem na mniejsze, logiczne kroki, zamiast proponować jedno wielkie zapytanie, które ma sprawdzić wszystko jednocześnie.\n\n3. Jeśli przygotowany plan ma sens, przejdź do kolejnego etapu. Poproś AI o przykładowe zapytanie, które będzie realizować zaproponowaną logikę." },
        { type: "prompt", content: "Na podstawie zaakceptowanego planu przygotuj przykładowe zapytanie SQL.\n\nNie znasz rzeczywistej struktury mojej bazy, dlatego:\n- użyj przykładowych nazw tabel i kolumn,\n- zaznacz wyraźnie wszystkie przyjęte założenia,\n- nie wymyślaj reguł biznesowych, których nie podałem.\n\nPodziel zapytanie na logiczne sekcje.\nWyjaśnij, za co odpowiada każda z nich i w jaki sposób realizuje wcześniej ustalony plan.\n\nZależy mi na czytelnym zapytaniu, które będę mógł później dostosować do rzeczywistej struktury bazy." },
        { type: "text", content: "Nie musisz teraz tworzyć działającego zapytania dla swojej bazy. Spróbuj zrozumieć, jak AI przełożyło plan na SQL\n i czy potrafisz powiązać poszczególne fragmenty kodu\n z etapami analizy." }
      ] },
      { type: "plain", className: "takeaway", content: "Zanim zapytasz bazę o odpowiedź, najpierw zrozum, czego właściwie chcesz się dowiedzieć." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Teraz spróbuj zrobić to samo, ale na problemie, który rzeczywiście znasz.\n\nWybierz dowolne zgłoszenie lub przypadek z pracy, w którym musiałeś szukać danych w bazie, aby ustalić przyczynę problemu. Może to być nieprawidłowa wartość wyliczana przez moduł, czy operacja, która nie została wykonana tak, jak oczekiwano.\n\nSpróbuj przejść cały proces samodzielnie, wykorzystując AI jako wsparcie:\n\n1. Opisz problem własnymi słowami.\n2. Poproś AI o przygotowanie planu analizy.\n3. Uzupełnij kontekst, jeśli AI czegoś nie wie.\n4. Podziel analizę na etapy.\n5. Dopiero na końcu poproś o SQL.\n\nMożesz stopniowo dodawać do rozmowy strukturę tabel\n i obserwować, jak zmienia się plan AI." }
      ] }
    ]
  }
};

const challengeDays = new Set(challenges.map(({ day }) => day));

function loadCompletedDays() {
  const storedProgress = localStorage.getItem("december-done");
  if (!storedProgress) return new Set();

  let parsedProgress;
  try {
    parsedProgress = JSON.parse(storedProgress);
  } catch (error) {
    console.warn("Ignoring malformed saved progress in localStorage.", error);
    return new Set();
  }

  if (!Array.isArray(parsedProgress)) {
    console.warn("Ignoring saved progress in localStorage because it is not an array.");
    return new Set();
  }

  const validDays = parsedProgress.filter((day) => Number.isInteger(day) && challengeDays.has(day));
  if (validDays.length !== parsedProgress.length) {
    console.warn("Ignoring invalid day values in saved progress.");
  }
  return new Set(validDays);
}

function preventPolishOrphans(content) {
  return content.replace(/(^|[^\p{L}\p{N}_])([aiouwz]) (?=\p{L})/giu, "$1$2\u00A0");
}

function formatTextNodes(element) {
  for (const child of element.childNodes) {
    if (child.nodeType === 3) {
      child.textContent = preventPolishOrphans(child.textContent);
    } else {
      formatTextNodes(child);
    }
  }
}

const done = loadCompletedDays();
const calendar = document.querySelector("#calendar");
const modal = document.querySelector("#modal");
const garland = document.querySelector(".garland");
let selectedDay;
let modalOpenerDay;

document.querySelectorAll(".hero-intro, .about .intro-copy, .about .muted").forEach(formatTextNodes);

// Progi są przygotowane pod kolejne świąteczne atrakcje.
// Licznik pozostaje wewnętrzny — nie pokazujemy go bezpośrednio na stronie.
const festiveThresholds = [3, 5, 7, 8, 9, 10, 12, 14, 15, 17, 18, 19, 21];

const warsawDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Warsaw",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  second: "numeric",
  hourCycle: "h23"
});

function isChallengeAvailable(day) {
  const parts = warsawDateFormatter.formatToParts(new Date());
  const current = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const nowInWarsaw = Date.UTC(current.year, current.month - 1, current.day, current.hour, current.minute, current.second);
  const unlockTime = Date.UTC(2026, 10, day, 0, 0, 1);
  return nowInWarsaw >= unlockTime;
}

function updateFestiveProgress() {
  const completedCount = done.size;

  festiveThresholds.forEach((threshold) => {
    document.body.classList.toggle(`festive-${threshold}`, completedCount >= threshold);
  });

  // Pierwszy próg uruchamia istniejącą girlandę.
  garland.classList.toggle("off", completedCount < 5);
}

function renderCalendar() {
  const challengeDays = new Map(challenges.map((challenge) => [challenge.day, challenge]));
  const weekdays = ["PON", "WTO", "ŚRO", "CZW", "PIĄ", "SOB", "NIE"];
  const firstDay = new Date(2026, 11, 1).getDay();
  const mondayBasedOffset = firstDay === 0 ? 6 : firstDay - 1;
  const cells = weekdays.map((weekday) => `<div class="weekday">${weekday}</div>`);
  for (let index = 0; index < mondayBasedOffset; index += 1) cells.push('<div class="empty-day" aria-hidden="true"></div>');
  calendar.innerHTML = cells.concat(Array.from({ length: 31 }, (_, index) => index + 1).map((day) => {
    const date = new Date(2026, 11, day);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const challenge = challengeDays.get(day);
    if (!challenge) {
      return `<button class="day-card locked" disabled aria-label="Dzień ${String(day).padStart(2, "0")}, bez zadania"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-status">NIEDOSTĘPNE</span></button>`;
    }
    const isDone = done.has(day);
    const isAvailable = isChallengeAvailable(day);
    if (isWeekend) return `<button class="day-card weekend" disabled aria-label="Dzień ${String(day).padStart(2, "0")}, weekend"><span class="day-number">${String(day).padStart(2, "0")}</span></button>`;
    if (!isAvailable) return `<button class="day-card locked scheduled-locked" disabled aria-label="Dzień ${String(day).padStart(2, "0")}, ${challenge.title}, niedostępne"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">${challenge.title}</span><span class="day-status">NIEDOSTĘPNE</span></button>`;
    return `<button class="day-card ${isDone ? "done" : "open"}" data-day="${day}"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">${challenge.title}</span><span class="day-status">${isDone ? "ZROBIONE" : "DOSTĘPNE"}</span></button>`;
  })).join("");
}

document.addEventListener("click", (event) => {
  const card = event.target.closest(".day-card[data-day]");
  if (card) {
    modalOpenerDay = Number(card.dataset.day);
    openChallenge(modalOpenerDay);
  }
});

function openChallenge(day) {
  selectedDay = challenges.find((item) => item.day === day);
  const { title } = selectedDay;
  const details = challengeDetails[day] || {
    blocks: [
      { type: "text", content: "Treść tego zadania jest jeszcze w przygotowaniu." },
      { type: "text", content: "Szczegóły zadania pojawią się tutaj wkrótce." }
    ],
    pro: "Rozszerz zadanie o własne kryteria, test lub przypadek brzegowy.",
    takeaway: "Zweryfikuj wynik AI, zanim wykorzystasz go w pracy."
  };
  document.querySelector("#modal-day").textContent = `// DZIEŃ ${String(day).padStart(2, "0")}`;
  document.querySelector("#modal-title").textContent = title;
  renderBlocks(details.blocks, document.querySelector("#modal-content"));
  renderBlocks(details.extendedBlocks || (details.pro ? [{ type: "text", content: details.pro }] : []), document.querySelector("#pro-section"));
  renderBlocks(details.takeaway ? [{ type: "plain", className: "takeaway", content: details.takeaway }] : [], document.querySelector("#takeaway-section"));
  document.querySelector("#pro-section").hidden = true;
  document.querySelector(".modal-body").scrollTop = 0;
  document.querySelector("#more-button").textContent = "[ CHCĘ ZROBIĆ WIĘCEJ ]";
  document.querySelector("#done-button").textContent = done.has(day) ? "[ ODZNACZ JAKO ZROBIONE ]" : "[ ZROBIONE ]";
  modal.classList.remove("hidden");
  modal.style.display = "grid";
  modal.focus();
}

function renderBlocks(blocks, container) {
  container.innerHTML = "";
  blocks.forEach((block) => {
    const { type, content, className = "" } = block;
    const section = document.createElement("section");
    const sectionClass = type === "plain" ? "modal-description" : type === "group" ? "" : "challenge-section";
    section.className = `${sectionClass} ${className}`.trim();

    if (type === "group") {
      block.blocks.forEach((child) => appendBlock(section, child));
    } else {
      appendBlock(section, block);
    }

    container.appendChild(section);
  });
}

function appendBlock(container, { type, content }) {
  if (type === "prompt") {
    const entry = document.createElement("div");
    entry.className = "prompt-entry";
    const element = document.createElement("pre");
    element.className = "prompt-box";
    element.textContent = content;

    const copyButton = document.createElement("button");
    copyButton.className = "copy-prompt";
    copyButton.type = "button";
    copyButton.textContent = "[ KOPIUJ ]";
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(content);
        copyButton.textContent = "[ SKOPIOWANO ]";
      } catch (error) {
        console.error("Nie udało się skopiować promptu.", error);
        copyButton.textContent = "[ BŁĄD KOPIOWANIA ]";
      }
    });

    entry.appendChild(element);
    entry.appendChild(copyButton);
    container.appendChild(entry);
    return;
  }

  const element = document.createElement("p");
  element.className = "task-content";
  element.textContent = preventPolishOrphans(content);
  container.appendChild(element);
}

document.querySelector("#done-button").addEventListener("click", () => {
  if (done.has(selectedDay.day)) done.delete(selectedDay.day); else done.add(selectedDay.day);
  localStorage.setItem("december-done", JSON.stringify([...done]));
  updateFestiveProgress();
  renderCalendar();
  closeModal();
});
document.querySelector("#more-button").addEventListener("click", () => {
  const proSection = document.querySelector("#pro-section");
  proSection.hidden = !proSection.hidden;
  document.querySelector("#more-button").textContent = proSection.hidden ? "[ CHCĘ ZROBIĆ WIĘCEJ ]" : "[ UKRYJ ZADANIE DODATKOWE ]";
});
const closeModal = () => {
  if (modal.classList.contains("hidden")) return;
  modal.classList.add("hidden");
  modal.style.display = "none";
  const opener = document.querySelector(`.day-card[data-day="${modalOpenerDay}"]`);
  if (opener) opener.focus();
};
document.querySelector("#close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
modal.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const first = document.querySelector("#close-modal");
  const last = document.querySelector("#done-button");
  if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
updateFestiveProgress();
renderCalendar();
