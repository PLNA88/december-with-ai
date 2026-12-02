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
        { type: "text", content: "Wróć do jednej z odpowiedzi, które otrzymałeś wcześniej - podczas naszych zadań lub w swojej codziennej rozmowie z AI. Zastanów się, co można w niej poprawić. Czy jest zbyt długa, mało konkretna, pomija ważny szczegół, a może nie do końca odpowiada temu, czego potrzebujesz?\n\nPoproś AI o zmianę jednego konkretnego elementu np.:" },
        { type: "prompt", content: "Skróć odpowiedź, ale zachowaj najważniejsze informacje." },
        { type: "prompt", content: "Rozwiń punkt 3, podając konkretny przykład." },
        { type: "prompt", content: "Uwzględnij dodatkowy warunek, o którym wcześniej nie wspomniałem." },
        { type: "prompt", content: "Zmień proponowane rozwiązanie, tak aby nie wymagało ingerencji w inne elementy systemu." },
        { type: "text", content: "Porównaj obie odpowiedzi. Czy zmiana rzeczywiście poprawiła wynik? Czy AI skupiło się na tym, o co prosiłeś, nie zmieniając przy okazji pozostałych elementów?\n Jeśli efekt nadal nie jest satysfakcjonujący, spróbuj doprecyzować polecenie i ponownie poprawić odpowiedź." }
      ] },
      { type: "plain", className: "takeaway", content: "Nie musisz zaczynać od nowa. Dopracowuj, kwestionuj i poprawiaj - najlepsze rozwiązanie często powstaje dopiero w kolejnych iteracjach." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Spróbuj zmienić kierunek odpowiedzi AI, nie tracąc przy tym elementów, które już dobrze się sprawdzają. W kolejnych wiadomościach wprowadzaj nowe wymagania, zmieniaj priorytety lub narzucaj ograniczenia. Spróbuj też cofnąć jedną z wcześniejszych zmian albo połączyć kilka różnych oczekiwań.\n\nCzy uda Ci się doprowadzić do rezultatu, który znacząco różni się od początkowego, ale nadal spełnia wszystkie ustalone wymagania?" }
      ] }
    ]
  },
  7: {
    blocks: [
      { type: "plain", content: "Zanim napiszemy zapytanie, musimy wiedzieć, czego właściwie szukamy. Opis problemu nie zawsze od razu przekłada się na konkretne warunki, które można sprawdzić w danych. AI może pomóc uporządkować wymagania i przełożyć je na logiczne kroki, zanim przejdziemy do kodu." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Pojawiło się zgłoszenie: 'Otrzymaliśmy oświadczenie dotyczące wypłaty transferowej z PPE, ale nie możemy go zrealizować. Chcemy wiedzieć, czy plik zawiera wszystkie informacje wymagane do obsługi.'\n\nPoproś AI, aby pomogło Ci ustalić, jak podejść do takiego problemu:" },
        { type: "prompt", content: "Otrzymaliśmy oświadczenie dotyczące wypłaty transferowej z PPE, ale nie możemy zrealizować dyspozycji. Chcemy ustalić, czy dokument zawiera wszystkie informacje wymagane do obsługi procesu.\n\nPomóż mi zaplanować analizę danych, która pozwoli zidentyfikować takie przypadki. Rozpisz krok po kroku, jak podejść do problemu, na co zwrócić uwagę i jakich danych będziemy potrzebować." },
        { type: "text", content: "Kiedy logika będzie już jasna, poproś AI o przygotowanie np. przykładowego zapytania SQL na podstawie przyjętych założeń." }
      ] },
      { type: "plain", className: "takeaway", content: "Zrozumienie problemu i ustalenie, jakich danych potrzebujesz, to pierwszy krok do znalezienia właściwego rozwiązania." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Teraz spróbuj zrobić to samo, ale na problemie, który rzeczywiście znasz. Wybierz dowolne zgłoszenie lub przypadek z pracy, w którym np. należało ustalić przyczynę nieprawidłowej wartości wyliczonej przez moduł lub operacji, która nie została wykonana zgodnie z oczekiwaniami.\n\nSpróbuj przejść cały proces samodzielnie, wykorzystując AI jako wsparcie:\n\n1. Opisz problem własnymi słowami.\n2. Poproś AI o przygotowanie planu analizy.\n3. Uzupełnij kontekst, jeśli AI czegoś nie wie.\n4. Podziel analizę na etapy i przechodź przez nie kolejno.\n\nMożesz stopniowo dodawać do rozmowy informacje o modułach, kodach lub działaniu procesu i obserwować, jak zmienia się plan analizy AI." }
      ] }
    ]
  },
  8: {
    blocks: [
      { type: "plain", content: "AI potrafi szybko wskazać błędy np. w zapytaniu SQL, ale sama poprawka nie zawsze oznacza, że rozumiesz przyczynę problemu. Warto najpierw ustalić, co zapytanie faktycznie robi, dlaczego zwraca nieoczekiwane wyniki i jak potwierdzić diagnozę." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Przeanalizuj poniższą tabelę oraz zapytanie SQL. Chcemy znaleźć wszystkie zamówienia zrealizowane, których wartość przekracza 100 zł, ale otrzymane wyniki nie odpowiadają naszym oczekiwaniom.\n\nTabela ORDERS:" },
        { type: "table", headers: ["ORDER_ID", "CUSTOMER_ID", "AMOUNT", "STATUS"], rows: [
          ["101", "573945", "250 zł", "Completed"],
          ["102", "203456", "80 zł", "Completed"],
          ["103", "583745", "150 zł", "Completed"],
          ["104", "984565", "320 zł", "Completed"],
          ["105", "223453", "120 zł", "Pending"],
          ["106", "583745", "90 zł", "Completed"]
        ] },
        { type: "code", content: "SELECT\n    ORDER_ID,\n    CUSTOMER_ID,\n    AMOUNT,\n    STATUS\nFROM\n    ORDERS\nWHERE\n    AMOUNT > 100\n    AND CUSTOMER_ID = 583745;" },
        { type: "text", content: "Otrzymany wynik:" },
        { type: "table", headers: ["ORDER_ID", "CUSTOMER_ID", "AMOUNT", "STATUS"], rows: [
          ["103", "583745", "150 zł", "Completed"]
        ] },
        { type: "text", content: "Poproś AI o analizę zapytania. Niech wyjaśni, co ono robi, dlaczego otrzymany wynik może być nieprawidłowy i jak zweryfikować przyczynę. Dopiero na końcu poproś o propozycję poprawki.\n\nPorównaj otrzymaną diagnozę z własnymi obserwacjami." }
      ] }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Tym razem otrzymujesz nieco więcej informacji. Problem dotyczy zamówień oraz powiązanych z nimi płatności. Dane pochodzą z dwóch tabel, a wyniki analizy nie do końca zgadzają się z tym, czego się spodziewamy.\n\nTabela PAYMENTS:" },
        { type: "table", headers: ["PAYMENT_ID", "CUSTOMER_ID", "AMOUNT", "PAYMENT_STATUS"], rows: [
          ["501", "573945", "250 zł", "Paid"],
          ["502", "573945", "80 zł", "Failed"],
          ["503", "203456", "150 zł", "Paid"],
          ["504", "583745", "320 zł", "Pending"]
        ] },
        { type: "text", content: "Przygotowano zapytanie, które miało pomóc zweryfikować status płatności dla poszczególnych zamówień. Otrzymane wyniki sugerują jednak, że wszystkie zamówienia zostały opłacone.\n\nTwoim zadaniem jest ustalić, czy rzeczywiście możemy wyciągnąć taki wniosek.\n\nWykorzystaj AI do przeprowadzenia analizy. Nie wskazuj od razu, co Twoim zdaniem jest nieprawidłowe. Przedstaw dostępne dane i poproś o:\n- analizę możliwych przyczyn rozbieżności,\n- wskazanie informacji, których brakuje do potwierdzenia diagnozy,\n- zaplanowanie kolejnych kroków weryfikacji,\n- określenie, jakie dodatkowe dane lub testy pozwolą odróżnić poszczególne hipotezy.\n\nStopniowo uzupełniaj kontekst i obserwuj, czy AI potrafi zmienić kierunek analizy, gdy pojawiają się nowe informacje. Na koniec poproś o podsumowanie ustaleń oraz propozycję rozwiązania." }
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
const festiveThresholds = [3, 7, 12, 14, 15, 16, 17, 21];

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

// Lokalny podgląd pozwala testować wszystkie przygotowane okienka.
// Na produkcji dostępność nadal wynika wyłącznie z daty odblokowania.
const isLocalPreview = location.protocol === "file:" || ["localhost", "127.0.0.1", "::1"].includes(location.hostname);

function isChallengeAvailable(day) {
  if (isLocalPreview) return true;

  const parts = warsawDateFormatter.formatToParts(new Date());
  const current = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const nowInWarsaw = Date.UTC(current.year, current.month - 1, current.day, current.hour, current.minute, current.second);
  const unlockTime = Date.UTC(2026, 11, day, 0, 0, 1);
  return nowInWarsaw >= unlockTime;
}

function updateFestiveProgress() {
  const completedCount = done.size;

  festiveThresholds.forEach((threshold) => {
    document.body.classList.toggle(`festive-${threshold}`, completedCount >= threshold);
  });

  document.querySelectorAll(".pixel-tree-bottom").forEach((tree) => {
    tree.style.opacity = completedCount >= 13 ? "1" : "0";
    tree.style.display = completedCount >= 13 ? "block" : "none";
  });
  document.querySelectorAll(".gifts-top-extra").forEach((gifts) => {
    gifts.style.opacity = completedCount >= 16 ? "1" : "0";
    gifts.style.display = completedCount >= 16 ? "block" : "none";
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

function appendBlock(container, { type, content, headers, rows }) {
  if (type === "table") {
    const table = document.createElement("table");
    table.className = "data-table";
    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    headers.forEach((header) => {
      const cell = document.createElement("th");
      cell.textContent = header;
      headerRow.appendChild(cell);
    });
    head.appendChild(headerRow);
    table.appendChild(head);

    const body = document.createElement("tbody");
    rows.forEach((row) => {
      const tableRow = document.createElement("tr");
      row.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        tableRow.appendChild(cell);
      });
      body.appendChild(tableRow);
    });
    table.appendChild(body);
    container.appendChild(table);
    return;
  }

  if (type === "code") {
    const element = document.createElement("pre");
    element.className = "code-block";
    element.textContent = content;
    container.appendChild(element);
    return;
  }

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
