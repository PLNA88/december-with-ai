const challenges = [
  [1, "AI BASICS", "THE ANATOMY OF A PROMPT", "Zobacz, jak cel, kontekst i oczekiwany format zmieniają odpowiedź AI.", "Porównaj proste polecenie z uporządkowanym promptem do analizy syntetycznego SQL.", "15–30 MIN"],
  [2, "AI BASICS", "CONTEXT IS KING", "AI nie zna środowiska, reguł ani założeń, których mu nie podasz.", "Opisz ten sam problem diagnostyczny najpierw bez kontekstu, a potem z kontekstem. Porównaj wyniki.", "15–30 MIN"],
  [3, "AI BASICS", "CONTROL THE OUTPUT", "Dobra odpowiedź powinna mieć format, którego możesz użyć.", "Poproś AI o tę samą analizę jako tabelę, checklistę i plan diagnostyczny. Wybierz najlepszy format.", "15–30 MIN"],
  [4, "AI BASICS", "DON'T STOP AT THE FIRST ANSWER", "Iteracja pomaga korygować założenia i poprawiać odpowiedzi.", "Weź odpowiedź z wcześniejszego dnia i popraw ją w dwóch iteracjach, używając konkretnych kryteriów.", "15–30 MIN"],
  [7, "DATA & SQL", "SQL TRANSLATOR", "SQL zaczyna się od logiki problemu, nie od składni.", "Opisz problem, a AI niech najpierw rozpisze źródła danych, relacje, filtry i oczekiwany rezultat.", "15–30 MIN"],
  [8, "DATA & SQL", "QUERY DETECTIVE", "Objaw nie jest jeszcze przyczyną.", "Przedstaw syntetyczne query i błąd. Poproś o hipotezy, poziom pewności i minimalne testy.", "15–30 MIN"],
  [9, "DATA & SQL", "THE JOIN TRAP", "JOIN może mnożyć rekordy, gdy kardynalność jest inna niż zakładamy.", "Zbadaj, skąd bierze się nadmiar rekordów. Nie używaj DISTINCT jako pierwszej naprawy.", "15–30 MIN"],
  [10, "DATA & SQL", "SQL CODE REVIEW", "Działające query może mieć błędy logiczne i przypadki brzegowe.", "Poproś AI o review syntetycznego SQL i sposób weryfikacji każdej uwagi.", "15–30 MIN"],
  [11, "DATA & SQL", "THINK BEFORE YOU UPDATE", "Przed zmianą danych trzeba znać zakres, ryzyka i sposób kontroli.", "Na syntetycznym scenariuszu przygotuj SELECT kontrolny, plan zmiany i walidację po zmianie. Niczego nie uruchamiaj produkcyjnie.", "15–30 MIN"],
  [14, "DATA DETECTIVES", "FIND THE STORY", "Lepsze pytanie często rozpoczyna lepszą analizę.", "Na syntetycznych danych znajdź potencjalne wzorce i zaproponuj sposób ich sprawdzenia.", "15–30 MIN"],
  [15, "DATA DETECTIVES", "ANOMALY HUNTER", "Anomalia jest sygnałem do sprawdzenia, nie automatycznie błędem.", "Znajdź podejrzane rekordy i rozdziel potwierdzone naruszenia od przypadków wymagających kontekstu.", "15–30 MIN"],
  [16, "DATA DETECTIVES", "FOLLOW THE DATA", "Śledzenie przepływu pomaga znaleźć etap, na którym powstaje rozjazd.", "Rozpisz syntetyczny proces etapami i przygotuj plan lokalizacji rozbieżności.", "15–30 MIN"],
  [17, "DATA DETECTIVES", "HYPOTHESIS LAB", "Hipoteza jest użyteczna dopiero wtedy, gdy można ją sprawdzić.", "Wygeneruj kilka możliwych przyczyn problemu i do każdej dodaj test potwierdzający oraz obalający.", "15–30 MIN"],
  [18, "DATA DETECTIVES", "FACTS VS. FICTION", "Pewny ton AI nie jest dowodem.", "Podziel odpowiedź AI na fakty, interpretacje, założenia i niewiadome.", "15–30 MIN"],
  [21, "AUTOMATE IT", "PYTHON WITHOUT FEAR", "Skrypt to powtarzalny zestaw instrukcji, który warto rozumieć.", "Z pomocą AI stwórz mały, bezpieczny skrypt i przetestuj go na sztucznych danych.", "15–30 MIN"],
  [22, "AUTOMATE IT", "FILE INTELLIGENCE", "Proste skrypty mogą analizować pliki bez ręcznej pracy.", "Przygotuj odczytowy raport o plikach w wybranym folderze. Niczego nie usuwaj ani nie zmieniaj.", "15–30 MIN"],
  [23, "AUTOMATE IT", "CLEAN IT UP", "Jakość danych decyduje o jakości dalszej analizy.", "Na małym syntetycznym pliku znajdź niespójności i zaprojektuj bezpieczne czyszczenie.", "15–30 MIN"],
  [28, "FINAL / BONUS", "FIND IT", "Wybierz czynność powtarzalną, uciążliwą lub podatną na pomyłki.", "Opisz problem, obecny sposób pracy i efekt, który chciałabyś/chciałbyś osiągnąć.", "15–30 MIN"],
  [29, "FINAL / BONUS", "BUILD IT", "Zaprojektuj pierwszą wersję rozwiązania z pomocą AI.", "Zbuduj mały prototyp. Skup się na działającym minimum, nie na perfekcji.", "15–30 MIN"],
  [30, "FINAL / BONUS", "TEST IT", "Dobre rozwiązanie trzeba sprawdzić także na trudnych przypadkach.", "Przygotuj testy, przypadki brzegowe i poprawki do prototypu.", "15–30 MIN"],
  [31, "FINAL / BONUS", "SHOW IT", "Warto pokazać rezultat, odkrycie albo ciekawą porażkę.", "Dobrowolnie opowiedz na Teams, co powstało, czego się dowiedziałaś/eś lub co warto zachować.", "15–30 MIN"]
];

const firstWeekDetails = {
  1: {
    knowledge: "Dobry prompt przekazuje nie tylko polecenie, ale też cel, kontekst, zakres i oczekiwany format odpowiedzi.",
    why: "Uporządkowana instrukcja pomaga AI analizować problem zamiast zgadywać, co mamy na myśli.",
    challenge: "Porównaj proste polecenie z uporządkowanym promptem do analizy syntetycznego SQL. Sprawdź, co zmieniło się w odpowiedzi.",
    start: "Przeanalizuj poniższe zapytanie SQL. Wyjaśnij: co robi, z jakich tabel korzysta, jakie ma potencjalne problemy i gdzie mogą wystąpić błędne wyniki. Nie poprawiaj zapytania, dopóki nie przedstawisz analizy.\n\n[WSTAW SQL]",
    pro: "Wymuś analizę etapami: zrozumienie zadania → zależności → ryzyka → diagnostyka → propozycja rozwiązania. Porównaj wynik z prostym promptem.",
    takeaway: "Nie musisz znać odpowiedzi, żeby dobrze poprowadzić AI. Musisz wiedzieć, czego od niego oczekujesz."
  },
  2: {
    knowledge: "AI nie zna środowiska, reguł biznesowych ani założeń, których mu nie podasz. Kontekst zmienia znaczenie problemu.",
    why: "Ten sam objaw może wymagać innej diagnozy zależnie od systemu, ograniczeń i tego, co zostało już sprawdzone.",
    challenge: "Przedstaw ten sam problem diagnostyczny w dwóch wersjach: bez kontekstu i z kontekstem. Porównaj odpowiedzi.",
    start: "Pomóż mi przeanalizować problem. Najpierw podsumuj, co rozumiesz z opisu. Wskaż brakujące informacje i założenia. Nie proponuj rozwiązania, dopóki nie wypunktujesz, czego jeszcze nie wiemy.\n\nProblem: [OPIS]\nKontekst: [SYSTEM / OGRANICZENIA / CO SPRAWDZONO / OCZEKIWANY EFEKT]",
    pro: "Dodawaj kontekst etapami i obserwuj, które informacje najbardziej zmieniają jakość odpowiedzi.",
    takeaway: "Czasem najlepszą poprawą promptu nie jest lepsze pytanie, lecz dodanie brakujących informacji."
  },
  3: {
    knowledge: "Możesz sterować strukturą, długością, odbiorcą, kolejnością analizy i ograniczeniami odpowiedzi.",
    why: "Odpowiedź jest użyteczna dopiero wtedy, gdy da się ją łatwo przeczytać, zweryfikować i wykorzystać w pracy.",
    challenge: "Poproś AI o tę samą analizę w co najmniej dwóch formatach, np. jako tabelę, checklistę i plan diagnostyczny. Wybierz najlepszy.",
    start: "Przeanalizuj problem w formie tabeli z kolumnami: etap, co sprawdzić, dlaczego, wynik/obserwacja, kolejny krok. Nie powtarzaj opisu problemu. Oddziel fakty od hipotez.\n\n[OPIS PROBLEMU]",
    pro: "Dobierz format samodzielnie. Porównaj checklistę, tabelę i krótką instrukcję pod kątem wykonania zadania, nie tylko wyglądu.",
    takeaway: "Dobra odpowiedź to nie tylko poprawna treść — to treść w formie, której możesz użyć."
  },
  4: {
    knowledge: "Pierwsza odpowiedź AI jest punktem wyjścia. Możesz korygować założenia, zawężać problem i wymuszać weryfikację.",
    why: "Iteracja pozwala zauważyć braki i błędy, których nie widać przy jednorazowym pytaniu.",
    challenge: "Weź odpowiedź z wcześniejszego challenge’u i popraw ją w co najmniej dwóch iteracjach, używając konkretnych kryteriów.",
    start: "Oceń swoją poprzednią odpowiedź. Wskaż: co jest niepewne, jakie założenia przyjąłeś, czego nie uwzględniłeś i co może być błędne. Następnie popraw odpowiedź, zachowując poprawne elementy.\n\n[POPRZEDNIA ODPOWIEDŹ]",
    pro: "Poproś najpierw o diagnozę jakości odpowiedzi, potem o plan poprawy, a dopiero na końcu o wersję poprawioną. Porównaj obie wersje.",
    takeaway: "AI jest partnerem w procesie, a nie jednorazowym generatorem odpowiedzi."
  }
};

const done = new Set(JSON.parse(localStorage.getItem("december-done") || "[]"));
const calendar = document.querySelector("#calendar");
const modal = document.querySelector("#modal");
let selectedDay;

const garland = document.querySelector(".garland");
if (new Date() >= new Date(2026, 11, 6)) garland.classList.remove("off");

function isChallengeAvailable(day) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23"
  }).formatToParts(new Date());
  const current = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  const nowInWarsaw = Date.UTC(current.year, current.month - 1, current.day, current.hour, current.minute, current.second);
  const unlockTime = Date.UTC(2026, 11, day, 0, 0, 1);
  return nowInWarsaw >= unlockTime;
}

function renderCalendar() {
  const challengeDays = new Map(challenges.map((challenge) => [challenge[0], challenge]));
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
    const title = challenge[2];
    const isDone = done.has(day);
    const isAvailable = isChallengeAvailable(day);
    if (isWeekend) return `<button class="day-card weekend" disabled aria-label="Dzień ${String(day).padStart(2, "0")}, weekend"><span class="day-number">${String(day).padStart(2, "0")}</span></button>`;
    if (!isAvailable) return `<button class="day-card locked scheduled-locked" disabled aria-label="Dzień ${String(day).padStart(2, "0")}, ${title}, niedostępne"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">${title}</span><span class="day-status">NIEDOSTĘPNE</span></button>`;
    return `<button class="day-card ${isDone ? "done" : "open"}" data-day="${day}"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">${title}</span><span class="day-status">${isDone ? "ZROBIONE" : "DOSTĘPNE"}</span></button>`;
  })).join("");
  calendar.querySelectorAll(".day-card[data-day]").forEach((card) => {
    card.onclick = () => openChallenge(Number(card.dataset.day));
  });
}

document.addEventListener("click", (event) => {
  const card = event.target.closest(".day-card[data-day]");
  if (card) openChallenge(Number(card.dataset.day));
});

function openChallenge(day) {
  selectedDay = challenges.find((item) => item[0] === day);
  const [, level, title, description, task, time] = selectedDay;
  const details = firstWeekDetails[day] || {
    knowledge: description,
    why: "Zastosuj ćwiczenie na syntetycznym przykładzie i sprawdź, czy wynik jest użyteczny w praktyce.",
    challenge: task,
    start: "Zacznij od opisu problemu lub danych wskazanych w challenge’u.",
    pro: "Rozszerz zadanie o własne kryteria, test lub przypadek brzegowy.",
    takeaway: "Zweryfikuj wynik AI, zanim wykorzystasz go w pracy."
  };
  document.querySelector("#modal-day").textContent = `// DZIEŃ ${String(day).padStart(2, "0")}`;
  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-description").textContent = `${details.knowledge} ${details.why}`;
  document.querySelector("#modal-task").textContent = details.challenge || task;
  ["start", "pro", "takeaway"].forEach((key) => {
    document.querySelector(`#modal-${key}`).textContent = details[key];
  });
  document.querySelector("#pro-section").hidden = true;
  document.querySelector("#more-button").textContent = "[ CHCĘ ZROBIĆ WIĘCEJ ]";
  document.querySelector("#done-button").textContent = done.has(day) ? "[ OZNACZ JAKO DOSTĘPNE ]" : "[ ZROBIONE ]";
  modal.classList.remove("hidden");
  modal.style.display = "grid";
}

document.querySelector("#done-button").addEventListener("click", () => {
  if (done.has(selectedDay[0])) done.delete(selectedDay[0]); else done.add(selectedDay[0]);
  localStorage.setItem("december-done", JSON.stringify([...done]));
  renderCalendar(); openChallenge(selectedDay[0]);
});
document.querySelector("#more-button").addEventListener("click", () => {
  const proSection = document.querySelector("#pro-section");
  proSection.hidden = !proSection.hidden;
  document.querySelector("#more-button").textContent = proSection.hidden ? "[ CHCĘ ZROBIĆ WIĘCEJ ]" : "[ UKRYJ ZADANIE DODATKOWE ]";
});
const closeModal = () => { modal.classList.add("hidden"); modal.style.display = "none"; };
document.querySelector("#close-modal").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeModal(); });
renderCalendar();
