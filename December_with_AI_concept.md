# December with AI — koncept projektu

## 1. Idea i cel

**December with AI** to wewnętrzny, praktyczny kalendarz rozwoju kompetencji AI dla zespołu serwisantów. Nie ma być zbiorem oderwanych demonstracji ani kursem promptowania dla samej teorii.

Główny cel:
> Nauczmy się rozwiązywać nasze problemy lepiej, szybciej i bardziej świadomie, wykorzystując AI.

Kalendarz ma łączyć:
- krótką edukację,
- praktyczne zadania nawiązujące do realnej pracy serwisantów,
- samodzielne eksperymentowanie z AI,
- integrację i dobrowolne dzielenie się ciekawymi rezultatami,
- rozwijanie umiejętności, które pozostaną zespołowi po zakończeniu projektu.

Organizatorka pełni rolę inicjatorki, mentorki i osoby przygotowującej materiały. Uczestnicy mają samodzielnie pracować ze swoim AI: pytać, doprecyzowywać, testować, poprawiać i rozumieć otrzymane rozwiązania — nie tylko bezrefleksyjnie kopiować wygenerowany kod.

## 2. Odbiorcy

- 5 obecnych osób + 2 nowe osoby dołączające 1 grudnia.
- Poziom AI jest mieszany: większość na poziomie średnim/zaawansowanym, jedna osoba początkująca; poziom nowych osób nieznany.
- Narzędzie: GitHub Copilot w Visual Studio Code.
- Zadania mają być dostępne dla wszystkich, bez formalnego dzielenia zespołu.

## 3. Zasady projektowania zadań

- Każdy dzień ma wspólny temat i dwa warianty trudności.
- **START**: prowadzący prompt starter, wyraźne kroki, niski próg wejścia.
- **PRO**: mniej gotowych instrukcji, więcej samodzielnego projektowania podejścia, analizy, weryfikacji lub rozszerzenia.
- PRO oznacza przede wszystkim większą samodzielność, niekoniecznie trudniejszy technicznie temat.
- W miarę upływu kalendarza maleje ilość gotowego promptu i podpowiedzi; rośnie samodzielność.
- Zadanie powinno zajmować około 15–30 minut. Dodatkowe dłubanie jest mile widziane, ale opcjonalne.
- Można pominąć dzień i wrócić do niego później; kalendarz nie powinien wywoływać presji ani wymagać nadrobienia.
- Uczestnicy mogą wykorzystywać bieżące Service Desk / interwencje, gdy temat dnia naturalnie pasuje do problemu. Nie należy wymuszać sztucznych zastosowań.
- Wspólne zadanie, indywidualne przykłady i problemy.
- Bez rywalizacji, rankingu, punktów czy presji.
- Zachęcać do pokazywania rezultatów, które uczestnicy sami uznają za ciekawe lub użyteczne.

## 4. Kontekst techniczny i zawodowy

Praca serwisantów obejmuje m.in.:
- analizę błędów i szukanie ich przyczyn,
- analizowanie logów,
- rozumienie dużych zapytań SQL z wieloma JOIN-ami,
- analizowanie kodu modułów napisanego w SQL,
- diagnozowanie rozjazdów i wieloetapowych procesów,
- tworzenie powtarzalnych skryptów/interwencji manualnych,
- operacje na danych w bazach (INSERT/UPDATE) — z naciskiem na analizę, planowanie i walidację.

Środowisko bazodanowe: Ingres, zbliżony w pracy do PostgreSQL (szczegóły dialektów i możliwości należy potwierdzać, nie zakładać automatycznie zgodności).

Kontekst produktowy może służyć jako realistyczne tło, ale kalendarz nie ma uczyć analizy funduszy. Przykłady scenariuszy:
- IKE i roczny limit wpłat, wykrywanie przekroczenia oraz zwrot nadwyżki;
- PPE, wpłaty pracodawcy, nabywanie jednostek na rejestrach, późniejszy zwrot i warunki wypłaty;
- IKE, IKZE, PPE, PPK, PSO, rejestry zwykłe oraz nowy produkt OKI.
Scenariusze powinny być syntetyczne, uproszczone i edukacyjne — nie odtwarzać realnych danych klientów ani produkcyjnych rekordów.

## 5. Bezpieczeństwo i dane

Do challenge’ów przygotowywać:
- syntetyczne dane,
- struktury tabel bez rzeczywistych rekordów,
- przykładowe logi,
- sztuczne query i fragmenty kodu.

Nie używać prawdziwych danych klientów, danych osobowych, haseł, tokenów, poufnych logów ani innych informacji, których nie wolno przekazywać do AI. Przy zadaniach z UPDATE/INSERT podkreślać najpierw analizę, plan, warunki, kontrolę zakresu i testy — nie uruchamiać zmian „w ciemno”.

## 6. Program i progresja

### Level 1 — AI BASICS (1–4 grudnia)
Podstawy świadomej pracy z AI:
- konstrukcja promptu,
- kontekst,
- kontrola formatu odpowiedzi,
- iteracja i doprecyzowanie.

### Level 2 — DATA & SQL (7–11 grudnia)
AI jako partner w rozumieniu i diagnozowaniu SQL:
- przekład problemu na logikę query,
- diagnoza błędów,
- JOIN i kardynalność,
- code review,
- bezpieczne planowanie zmian danych.

### Level 3 — DATA DETECTIVES / ANALYTICS (14–18 grudnia)
Praca z danymi i rozumowanie:
- znajdowanie wzorców,
- anomalie,
- śledzenie danych przez proces,
- hipotezy i testowanie,
- oddzielanie faktów, interpretacji i niewiadomych.

### Level 4 — AUTOMATE IT (21–25 grudnia)
Praktyczne wprowadzenie do automatyzacji:
- Python bez strachu,
- analiza plików,
- jakość i czyszczenie danych,
- automatyzacja powtarzalnej czynności,
- mini narzędzie.

Python nie ma być kursem programowania. Celem jest pokazanie użyteczności i bezpiecznego tworzenia/rozumienia prostych skryptów. Przykład: powtarzalna konwersja dokumentu Word z analizą do Markdown, zachowująca nagłówki/listy/tabele, aby plik był łatwiejszy do dalszego użycia przez AI, a proces był powtarzalny i potencjalnie mniej kosztowny tokenowo.

### Level 5 — THE FINAL BUILD (28–31 grudnia)
Cztery dni projektu finałowego:
- Find it: wybrać realną, powtarzalną lub uciążliwą czynność.
- Build it: zaprojektować rozwiązanie i stworzyć je z pomocą AI.
- Test it: testy, przypadki brzegowe, błędy, poprawki.
- Show it: dobrowolnie pokazać rezultat, odkrycie lub nawet nieudany eksperyment, który czegoś nauczył.

Finał jest też symbolicznym pożegnaniem organizatorki, która kończy pracę 31 grudnia. Ma pozostawić zespołowi inspirację, rozwiązania i bibliotekę wiedzy — nie dodatkowy obowiązek.

## 7. Format pojedynczego dnia

W miarę możliwości spójny szablon:
- DAY / LEVEL / nazwa challenge’u
- TODAY’S KNOWLEDGE — krótka teoria, ok. 2–3 min
- WHY IT MATTERS — praktyczny kontekst
- TODAY’S CHALLENGE — konkretne zadanie
- START — prompt starter / wskazówki
- PRO — samodzielniejsza wersja
- BONUS / EXTRA — opcjonalne rozszerzenie
- TAKEAWAY — jedno zdanie do zapamiętania

Format może być elastyczny: nie każdy dzień musi zawierać wszystkie sekcje. Czasem challenge może być quizem, SQL puzzle, mini datasetem, logiem, eksperymentem lub krótkim testem.

## 8. Integracja i dzielenie się

Bez obowiązkowego raportowania. Wspólna przestrzeń typu **Christmas AI Wall / Workshop** na dobrowolne publikowanie:
- Nice Prompt — prompt, który zadziałał;
- Built Something — narzędzie lub skrypt;
- Interesting Discovery — ciekawe odkrycie;
- Time Saver — usprawnienie;
- AI Failed — interesująca pomyłka AI;
- Gift to the Team — coś przydatnego innym.

Zachęcać do udostępniania, ale nie oceniać i nie porównywać uczestników.

## 9. Mierzenie sukcesu

Proste, lekkie metryki:
- liczba osób, które podjęły challenge,
- liczba wykonanych zadań,
- liczba dobrowolnie udostępnionych rozwiązań,
- pomysły na wykorzystanie AI w pracy,
- usprawnienia/automatyzacje,
- narzędzia lub workflow stworzone przez uczestników.

Nie śledzić tokenów ani nie oceniać produktywności indywidualnej. Celem jest rozwój, samodzielność i efektywność.

## 10. Platforma

Możliwy układ:
- **mini-strona** jako doświadczenie kalendarza,
- **Teams** do komunikacji i dzielenia się,
- **Confluence** jako trwałe archiwum i biblioteka rozwiązań.

Strona może być statyczna, bez logowania i backendu, np. hostowana na Vercel, jeśli firmowe zasady na to pozwalają. Funkcje: kalendarz/okienka, challenge, START/PRO, progres bez rankingu, Christmas AI Wall.

## 11. Kierunek wizualny — Retro Terminal / BIOS / IBM

Nowy kierunek graficzny: **retro-techniczny interfejs inspirowany BIOS-em, IBM, starymi konsolami i wyglądem aplikacji bazodanowej zespołu**. Świąteczny klimat ma być subtelny, nie przesadnie dekoracyjny.

### Paleta
- tło: ciemny granat zamiast czystej czerni,
- tekst: biel / jasny szary,
- akcenty: stonowana zieleń,
- opcjonalnie oszczędne ciepłe światło/amber dla statusów,
- kontrastowe, czytelne elementy.

### Motywy
- monospace / terminalowe fonty,
- ramki ASCII,
- znaki klawiatury w powtarzalnym, stałym formacie,
- piksele i proste retro ikony,
- delikatne linie, separatory, statusy, prompt-like labels,
- dyskretne świąteczne elementy: pixel tree, światełka, śnieg, prezenty, gwiazda,
- interfejs przypominający systemową konsolę lub ekran aplikacji bazodanowej.

### Klimat
- elegancki, nostalgiczny, techniczny,
- nie „gamingowy neon”,
- nie przesadnie pixel-artowy,
- nie typowy czerwono-zielony świąteczny landing page,
- świąteczność w detalach i mikrointerakcjach.

### Przykładowy język wizualny
```
┌──────────────────────────────────────────────────────────────┐
│ DECEMBER WITH AI                       [SYSTEM: READY]      │
│ ────────────────────────────────────────────────────────── │
│                                                          │
│   > DAY 01                                                │
│   > THE ANATOMY OF A PROMPT                               │
│                                                          │
│   [ START ]                         [ PRO ]                │
│                                                          │
│   STATUS: CHALLENGE AVAILABLE                              │
│   TIME: 15–30 MIN                                          │
│                                                          │
│ ────────────────────────────────────────────────────────── │
│  [01] [02] [03] [04] ...                                  │
└──────────────────────────────────────────────────────────────┘
```

Można też rozważyć serię znaków ASCII/Unicode w stałej szerokości, np. terminalowe ramki `┌ ─ ┐ │ └ ┘`, statusy `READY`, `LOCKED`, `OPEN`, `DONE`, ale zachować umiar i czytelność.

## 12. Wstępne przykłady challenge’ów

Szczegółowe, robocze przykłady na poszczególne dni znajdują się w osobnym pliku `daily-challenges.md`. Nie są zatwierdzonym scenariuszem — stanowią bazę do dalszego dopracowania.

## 13. Co nie jest celem

- teoria AI dla teorii,
- wielogodzinne zadania,
- wymaganie nadrabiania dni,
- rywalizacja i ranking,
- zadania oderwane od pracy,
- bezrefleksyjne kopiowanie kodu,
- traktowanie Pythona jako obowiązkowego kursu programowania,
- analizowanie produktów finansowych jako celu samego w sobie,
- wymuszanie codziennego publikowania rezultatów.

**Projekt ma być zaproszeniem do eksperymentowania, a nie kolejnym obowiązkiem.**
