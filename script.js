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

const done = new Set(JSON.parse(localStorage.getItem("december-done") || "[]"));
const calendar = document.querySelector("#calendar");
const modal = document.querySelector("#modal");
let selectedDay;

function renderCalendar() {
  const challengeDays = new Map(challenges.map((challenge) => [challenge[0], challenge]));
  const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
  const firstDay = new Date(2026, 11, 1).getDay();
  const mondayBasedOffset = firstDay === 0 ? 6 : firstDay - 1;
  const cells = weekdays.map((weekday) => `<div class="weekday">${weekday}</div>`);
  for (let index = 0; index < mondayBasedOffset; index += 1) cells.push('<div class="empty-day" aria-hidden="true"></div>');
  calendar.innerHTML = cells.concat(Array.from({ length: 31 }, (_, index) => index + 1).map((day) => {
    const date = new Date(2026, 11, day);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const challenge = challengeDays.get(day);
    if (!challenge) {
      return `<button class="day-card locked" disabled aria-label="Day ${String(day).padStart(2, "0")}, no challenge"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">NO CHALLENGE</span><span class="day-status">LOCKED</span></button>`;
    }
    const title = challenge[2];
    const isDone = done.has(day);
    if (isWeekend) return `<button class="day-card weekend" disabled aria-label="Day ${String(day).padStart(2, "0")}, weekend"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">WEEKEND</span><span class="day-status">LOCKED</span></button>`;
    return `<button class="day-card ${isDone ? "done" : "open"}" data-day="${day}"><span class="day-number">${String(day).padStart(2, "0")}</span><span class="day-title">${title}</span><span class="day-status">${isDone ? "DONE" : "OPEN"}</span></button>`;
  })).join("");
  calendar.querySelectorAll(".day-card").forEach((card) => card.addEventListener("click", () => openChallenge(Number(card.dataset.day))));
}

function openChallenge(day) {
  selectedDay = challenges.find((item) => item[0] === day);
  const [, level, title, description, task, time] = selectedDay;
  document.querySelector("#modal-level").textContent = `// DAY ${String(day).padStart(2, "0")} / ${level}`;
  document.querySelector("#modal-title").textContent = title;
  document.querySelector("#modal-description").textContent = description;
  document.querySelector("#modal-task").textContent = task;
  document.querySelector("#modal-time").textContent = `TIME: ${time}`;
  document.querySelector("#done-button").textContent = done.has(day) ? "[ MARK AS OPEN ]" : "[ I DID IT ]";
  modal.classList.remove("hidden");
}

document.querySelector("#done-button").addEventListener("click", () => {
  if (done.has(selectedDay[0])) done.delete(selectedDay[0]); else done.add(selectedDay[0]);
  localStorage.setItem("december-done", JSON.stringify([...done]));
  renderCalendar(); openChallenge(selectedDay[0]);
});
document.querySelector("#close-modal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (event) => { if (event.target === modal) modal.classList.add("hidden"); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") modal.classList.add("hidden"); });
renderCalendar();
