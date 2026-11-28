# December with AI — mapa challenge’ów (robocza)

> To są propozycje i szkice, nie finalne materiały publikacyjne. Dni można modyfikować, zamieniać i skracać. Wszystkie zadania powinny mieścić się w 15–30 minutach, z opcjonalnym dalszym rozwijaniem.

## Kalendarz

| Data | Level | Challenge |
|---|---|---|
| 1 | AI Basics | The Anatomy of a Prompt |
| 2 | AI Basics | Context is King |
| 3 | AI Basics | Control the Output |
| 4 | AI Basics | Don't Stop at the First Answer |
| 7 | Data & SQL | SQL Translator |
| 8 | Data & SQL | Query Detective |
| 9 | Data & SQL | The JOIN Trap |
| 10 | Data & SQL | SQL Code Review |
| 11 | Data & SQL | Think Before You Update |
| 14 | Data Detectives | Find the Story |
| 15 | Data Detectives | Anomaly Hunter |
| 16 | Data Detectives | Follow the Data |
| 17 | Data Detectives | Hypothesis Lab |
| 18 | Data Detectives | Facts vs. Fiction |
| 21 | Automate It | Python Without Fear |
| 22 | Automate It | File Intelligence |
| 23 | Automate It | Clean It Up |
| 24 | Automate It | Automate the Boring |
| 25 | Automate It | Build Your Tool |
| 28 | Final Build | Find It |
| 29 | Final Build | Build It |
| 30 | Final Build | Test It |
| 31 | Final Build | Show It |

---

# LEVEL 1 — AI BASICS (1–4 grudnia)

Cel: nauczyć się świadomie sterować AI: podawać cel, kontekst, wymagania, format i poprawiać odpowiedzi.

## DAY 01 — THE ANATOMY OF A PROMPT
**Concept:** Role, goal, context, task, output. Dobra instrukcja zawiera elementy, które pomagają AI zrozumieć oczekiwanie.

**Challenge:** Porównaj proste polecenie z poleceniem uporządkowanym. Użyj przykładowego SQL (syntetycznego lub bez danych), poproś AI o analizę — nie od razu poprawienie.

**START — prompt starter:**
> Przeanalizuj poniższe zapytanie SQL. Chcę zrozumieć: co ono robi, z jakich tabel korzysta, jakie są potencjalne problemy i gdzie mogą wystąpić błędne wyniki. Wyjaśnij to prostym językiem. Nie poprawiaj zapytania, dopóki nie przedstawisz analizy.
>
> [WSTAW SQL]

**PRO:** Zbuduj prompt, który wymusza etapową analizę: zrozumienie zadania → zależności → potencjalne ryzyka → diagnostyka → dopiero propozycja rozwiązania. Porównaj wynik z prostym promptem.

**Takeaway:** Nie musisz znać odpowiedzi, aby dobrze poprowadzić AI. Musisz wiedzieć, czego od niego oczekujesz.

## DAY 02 — CONTEXT IS KING
**Concept:** AI nie zna środowiska, reguł biznesowych ani założeń, których mu nie podasz. Kontext zmienia odpowiedź.

**Challenge:** Przedstaw AI problem diagnostyczny w dwóch wersjach: bez kontekstu i z kontekstem (system, ograniczenia, oczekiwany rezultat, co już sprawdzono). Porównaj odpowiedzi.

**START — prompt starter:**
> Pomóż mi przeanalizować problem. Najpierw podsumuj, co rozumiesz z opisu. Wskaż brakujące informacje i założenia, które musisz przyjąć. Nie proponuj rozwiązania, dopóki nie wypunktujesz, czego jeszcze nie wiemy.
>
> Problem: [OPIS]
> Kontekst: [SYSTEM / TŁO / CO SPRAWDZONO / OCZEKIWANY EFEKT]

**PRO:** Sam zdecyduj, jaki kontekst jest kluczowy. Zadaj AI problem z ograniczonym kontekstem, a potem dodawaj go etapami. Obserwuj, co najbardziej zmienia jakość odpowiedzi.

**Takeaway:** Czasem najlepszą poprawą promptu nie jest lepsze pytanie, lecz dodanie brakujących informacji.

## DAY 03 — CONTROL THE OUTPUT
**Concept:** Można kontrolować strukturę, długość, odbiorcę, kolejność analizy i ograniczenia odpowiedzi.

**Challenge:** Poproś AI o analizę problemu w co najmniej dwóch formatach i wybierz ten, który faktycznie ułatwia pracę (np. checklist, tabela, plan diagnostyczny, drzewo decyzji).

**START — prompt starter:**
> Przeanalizuj problem, ale odpowiedź przygotuj w formie tabeli z kolumnami: etap, co sprawdzić, dlaczego, wynik/obserwacja, kolejny krok. Nie powtarzaj opisu problemu. Oddziel fakty od hipotez.
>
> [OPIS PROBLEMU]

**PRO:** Dobierz format do zadania samodzielnie. Porównaj np. checklistę, tabelę i krótką instrukcję. Oceń, który format ułatwia wykonanie, a nie tylko ładnie wygląda.

**Takeaway:** Dobra odpowiedź to nie tylko poprawna treść — to treść w formie, której możesz użyć.

## DAY 04 — DON'T STOP AT THE FIRST ANSWER
**Concept:** Iteracja. AI nie musi odpowiedzieć idealnie za pierwszym razem. Można dopytywać, korygować, zawężać i wymuszać weryfikację.

**Challenge:** Weź odpowiedź z dowolnego wcześniejszego challenge’u i popraw ją w co najmniej dwóch iteracjach. Nie używaj ogólnego „popraw to”; dawaj konkretne kryteria.

**START — prompt starter:**
> Oceń swoją poprzednią odpowiedź. Wskaż: co jest niepewne, jakie założenia przyjąłeś, czego nie uwzględniłeś i co może być błędne. Następnie popraw odpowiedź, ale nie zmieniaj elementów, które były poprawne.
>
> [POPRZEDNIA ODPOWIEDŹ]

**PRO:** Poprowadź AI przez iteracyjny proces. Najpierw poproś o diagnozę jakości odpowiedzi, następnie o plan poprawy, dopiero na końcu o poprawioną wersję. Porównaj wersję początkową i końcową.

**Takeaway:** AI jest partnerem w procesie, a nie jednorazowym generatorem odpowiedzi.

---

# LEVEL 2 — DATA & SQL (7–11 grudnia)

Cel: wykorzystywać AI do rozumienia logiki query, diagnostyki i analizy SQL, nie bezrefleksyjnego przepisywania.

## DAY 05 — SQL TRANSLATOR
**Concept:** Zanim AI napisze query, powinno zrozumieć problem i przełożyć go na logikę: źródła, relacje, filtry, oczekiwane dane.

**Challenge:** Opisz biznesowy/techniczny problem, a AI niech najpierw rozpisze logikę SQL krokami. Dopiero potem może przygotować przykładowe query.

**START — prompt starter:**
> Na podstawie problemu opisz logikę, którą trzeba odwzorować w SQL. Najpierw określ potrzebne dane, tabele, relacje, filtry i oczekiwany rezultat. Nie generuj jeszcze SQL. Wskaż, jakie informacje o strukturach tabel są Ci potrzebne.
>
> Problem: [OPIS]
> Dostępne struktury: [SCHEMATY]

**PRO:** Poproś AI o zaproponowanie kilku podejść do logiki. Porównaj ich założenia, ryzyka i przypadki brzegowe. Wybierz podejście dopiero po analizie.

**Takeaway:** SQL zaczyna się od logiki problemu, nie od składni.

## DAY 06 — QUERY DETECTIVE
**Concept:** Objaw nie jest przyczyną. AI może pomóc zbudować hipotezy diagnostyczne, ale powinno wskazać test, który je potwierdzi.

**Challenge:** Przedstaw błędne lub niedziałające query oraz komunikat błędu (syntetyczny). Poproś o diagnozę bez natychmiastowego przepisywania całego zapytania.

**START — prompt starter:**
> Przeanalizuj query i komunikat błędu. Nie przepisuj całego SQL. Najpierw:
> 1. wyjaśnij komunikat,
> 2. wskaż najbardziej prawdopodobne przyczyny,
> 3. oznacz poziom pewności,
> 4. zaproponuj minimalne testy, które pozwolą potwierdzić przyczynę,
> 5. dopiero później zaproponuj poprawkę.
>
> [SQL + BŁĄD]

**PRO:** Nie podawaj AI dokładnej przyczyny. Poproś o diagnostyczny plan krok po kroku, a następnie sprawdź, czy proponowane testy faktycznie rozróżniają hipotezy.

**Takeaway:** Dobra diagnoza prowadzi do testu, nie tylko do zgadywania.

## DAY 07 — THE JOIN TRAP
**Concept:** JOIN może mnożyć rekordy, jeśli relacje mają inną kardynalność, niż zakładamy. Duża liczba wyników nie zawsze oznacza błąd w danych źródłowych.

**Challenge:** Query zwraca więcej rekordów niż oczekiwano. Zidentyfikuj potencjalne relacje 1:N / N:M i zaprojektuj diagnostykę.

**START — prompt starter:**
> Query zwraca więcej rekordów, niż oczekiwaliśmy. Nie poprawiaj go od razu. Przeanalizuj relacje pomiędzy tabelami, możliwą kardynalność JOIN, miejsca potencjalnego powielania danych oraz zaproponuj query diagnostyczne, które pozwoli potwierdzić hipotezę.
>
> [SCHEMATY + SQL]

**PRO:** Opisz tylko symptom, bez wskazania, że podejrzewasz JOIN. Niech AI zbuduje hipotezy, uszereguje je i zaproponuje testy. Sprawdź, czy nie próbuje „naprawiać” duplikatów przez DISTINCT bez wyjaśnienia przyczyny.

**Takeaway:** DISTINCT może ukryć objaw. Zrozum relację, zanim usuniesz wynik.

## DAY 08 — SQL CODE REVIEW
**Concept:** Query może działać i jednocześnie zawierać logiczne błędy, nieobsłużone NULL-e, niejednoznaczne warunki, problemy z wydajnością lub przypadkami brzegowymi.

**Challenge:** Poproś AI o code review SQL. Porównaj jego uwagi z własną analizą.

**START — prompt starter:**
> Wykonaj code review poniższego SQL. Nie przepisuj go od razu. Podziel uwagi na: możliwe błędy logiczne, NULL/edge cases, relacje i duplikaty, czytelność, wydajność oraz elementy wymagające potwierdzenia w środowisku. Każdą uwagę uzasadnij i podaj sposób weryfikacji.
>
> [SQL]

**PRO:** Użyj checklisty code review stworzonej samodzielnie lub przez AI. Poproś AI o analizę w dwóch przebiegach: najpierw logika, później wydajność i utrzymywalność. Zweryfikuj co najmniej jedną uwagę.

**Takeaway:** Code review AI jest źródłem hipotez — nie automatycznym wyrokiem.

## DAY 09 — THINK BEFORE YOU UPDATE
**Concept:** Zmiany danych wymagają rozumienia zakresu, warunków, skutków i możliwości kontroli. AI może pomóc przygotować bezpieczny plan.

**Challenge:** Na syntetycznym scenariuszu zaplanuj UPDATE lub INSERT. Nie wykonuj go w realnym środowisku. Przygotuj plan weryfikacji przed i po zmianie.

**START — prompt starter:**
> Pomóż mi zaplanować zmianę danych na podstawie poniższego scenariusza. Nie wykonuj ani nie sugeruj uruchomienia zmian w ciemno. Najpierw:
> - opisz zakres rekordów,
> - zaproponuj SELECT pokazujący rekordy objęte zmianą,
> - określ warunki i ryzyka,
> - przygotuj plan weryfikacji przed/po,
> - wskaż sposób ograniczenia zakresu i możliwość wycofania, jeśli środowisko to wspiera.
> Dopiero potem przygotuj przykładową składnię UPDATE/INSERT dla syntetycznych danych.
>
> [SCENARIUSZ + SCHEMAT]

**PRO:** Zbuduj checklistę bezpieczeństwa dla zmian danych i poproś AI o review planu. Uwzględnij zakres, warunki, NULL, duplikaty, liczbę rekordów, transakcję/rollback — tylko jeśli właściwe dla środowiska — oraz walidację wyniku.

**Takeaway:** Zanim zmienisz dane, wiesz dokładnie które, dlaczego i jak sprawdzisz rezultat.

## DAY 10 — FIND THE STORY
**Concept:** Dane mogą zawierać wzorce, które nie są widoczne na pierwszy rzut oka. AI pomaga generować pytania i kierunki analizy.

**Challenge:** Na syntetycznych danych poproś AI o 3 obserwacje i 3 pytania, które warto zbadać. Sam sprawdź, czy wynik jest poparty danymi.

**START — prompt starter:**
> Zapoznaj się ze strukturą i danymi. Nie wyciągaj jeszcze wniosków. Zaproponuj 5 pytań, na które te dane mogą odpowiedzieć. Następnie wybierz 3 potencjalnie interesujące wzorce i wskaż, jakie obliczenia lub zestawienia są potrzebne, by je sprawdzić.
>
> [CSV / DANE]

**PRO:** Sam określ cel analizy, poproś AI o hipotezy, ale wymagaj podania metody weryfikacji i wskazania, których danych brakuje.

**Takeaway:** Największa wartość analizy często zaczyna się od lepszego pytania.

## DAY 11 — ANOMALY HUNTER
**Concept:** AI może pomóc wyszukiwać nietypowe rekordy, ale „nietypowy” nie zawsze oznacza „błędny”.

**Challenge:** Przygotować dataset z ukrytymi anomaliami, np. duplikatami, brakującymi datami, nieoczekiwanymi wartościami, błędną kolejnością operacji, niezgodnością rejestrów, nieprawidłowym statusem.

**START — prompt starter:**
> Zbadaj dane pod kątem jakości i potencjalnych anomalii. Najpierw poznaj strukturę i możliwe reguły. Następnie przedstaw podejrzane rekordy wraz z uzasadnieniem. Rozdziel: potwierdzone naruszenia reguł, podejrzane przypadki oraz rekordy wymagające dodatkowego kontekstu. Nie zakładaj, że każda wartość odstająca jest błędna.
>
> [DANE]

**PRO:** Zaprojektuj reguły anomalii i sposób wykrywania, zanim pokażesz AI dane. Porównaj własne reguły z tym, co AI wykryje. Oceń false positives i false negatives.

**Takeaway:** Anomalia jest sygnałem do sprawdzenia, nie automatycznie błędem.

## DAY 12 — FOLLOW THE DATA
**Concept:** W procesie wieloetapowym warto prześledzić dane od wejścia do wyniku i ustalić, na którym etapie pojawia się rozjazd.

**Challenge:** Syntetyczny proces (np. wpłata → walidacja → księgowanie → rejestr → wypłata) z rozbieżnością na jednym etapie. AI pomaga przygotować mapę przepływu i plan sprawdzeń.

**START — prompt starter:**
> Na podstawie opisu procesu rozpisz przepływ danych etapami. Dla każdego etapu określ: wejście, operację, wynik, możliwe warunki odrzucenia i dane, które warto zweryfikować. Następnie zaproponuj, jak zlokalizować etap, na którym powstaje rozbieżność. Nie wskazuj przyczyny bez dowodów.
>
> [OPIS PROCESU]

**PRO:** Nie wskazuj AI, na którym etapie występuje rozjazd. Przygotuj symptom i dostępne ślady/logi, a AI niech zaproponuje plan lokalizacji. Oceń, czy plan pozwala odróżnić możliwe przyczyny.

**Takeaway:** Śledź przepływ i weryfikuj etapy, zamiast zgadywać przyczynę końcowej różnicy.

## DAY 13 — HYPOTHESIS LAB
**Concept:** AI jest dobrym generatorem hipotez. Warto jednak wymagać od każdej hipotezy testu i dowodów.

**Challenge:** Przedstaw AI problem i poproś o kilka możliwych przyczyn. Następnie wybierz jedną i zaprojektuj test.

**START — prompt starter:**
> Na podstawie opisu problemu wygeneruj 3–5 możliwych hipotez. Dla każdej podaj: co ją wspiera, czego brakuje, test potwierdzający, test obalający oraz poziom pewności. Nie wybieraj jednej przyczyny jako pewnej bez dowodów.
>
> [PROBLEM]

**PRO:** Sam stwórz plan testowania hipotez. AI ma być reviewerem planu, nie głównym diagnostą. Porównaj własne podejście z jego sugestiami.

**Takeaway:** Hipoteza jest użyteczna dopiero wtedy, gdy wiemy, jak ją sprawdzić.

## DAY 14 — FACTS VS. FICTION
**Concept:** W odpowiedziach AI mogą mieszać się fakty, interpretacje, założenia i brakujące informacje.

**Challenge:** Poproś AI o analizę problemu, a następnie oznaczenie każdego twierdzenia jako fakt z danych, interpretacja, założenie lub niewiadoma.

**START — prompt starter:**
> Przeanalizuj swoją odpowiedź i podziel zawarte w niej stwierdzenia na cztery kategorie: fakty potwierdzone dostarczonymi informacjami, interpretacje, założenia i niewiadome. Przy faktach wskaż, z czego wynikają. Przy niewiadomych zaproponuj, jak je sprawdzić.
>
> [PROBLEM + ODPOWIEDŹ AI]

**PRO:** Wykorzystaj odpowiedź AI do analizy dowolnego problemu, a sam zidentyfikuj jej niepoparte twierdzenia. Dopiero potem poproś AI o self-review i porównaj wyniki.

**Takeaway:** Pewny ton nie jest dowodem.

---

# LEVEL 4 — AUTOMATE IT (21–25 grudnia)

Cel: pokazać, że AI może pomóc zbudować małe, powtarzalne narzędzia. Python jest środkiem do celu, nie osobnym kursem.

## DAY 15 — PYTHON WITHOUT FEAR
**Concept:** Skrypt to zestaw instrukcji, które można uruchamiać ponownie. AI może pomóc go stworzyć i wyjaśnić.

**Challenge:** Stwórz prosty skrypt dla małej, bezpiecznej czynności. Użytkownik powinien rozumieć input, output i działanie programu.

**START — prompt starter:**
> Chcę stworzyć prosty skrypt Python, ale nie mam doświadczenia z tym językiem. Prowadź mnie krok po kroku. Najpierw zaproponuj najprostsze rozwiązanie, wyjaśnij wymagania i sposób uruchomienia. Generując kod, wyjaśnij jego działanie. Nie zakładaj, że mam zainstalowane dodatkowe biblioteki. Uwzględnij test na przykładowych danych.
>
> Cel skryptu: [OPIS]

**PRO:** Określ input, output, warunki brzegowe i testy. Poproś AI o minimalną implementację, a potem przejrzyj kod, dodaj test i spróbuj go zmodyfikować.

**Takeaway:** Nie chodzi o to, by znać cały Python. Chodzi o rozumienie i kontrolę stworzonego narzędzia.

## DAY 16 — FILE INTELLIGENCE
**Concept:** AI może pomóc automatyzować powtarzalną analizę folderów i plików.

**Challenge:** Stwórz skrypt, który przygotuje raport o plikach w wybranym folderze: nazwy, rozszerzenia, rozmiary, liczba plików, opcjonalnie podejrzane duplikaty nazw. Operacja tylko odczytowa — nic nie usuwać ani zmieniać.

**START — prompt starter:**
> Pomóż mi stworzyć Python, który analizuje wybrany folder w trybie tylko odczytu. Powinien listować pliki, rozszerzenia, rozmiary, sumaryczny rozmiar i duplikaty nazw. Niczego nie usuwaj, nie zmieniaj i nie przenoś. Zacznij od prostego rozwiązania, wyjaśnij je i pokaż, jak bezpiecznie przetestować na osobnym folderze.
>
> [OPIS / ŚRODOWISKO]

**PRO:** Dodaj jedną funkcję: filtrowanie po rozszerzeniu, eksport raportu CSV/TXT, sortowanie, wykrywanie identycznych plików po hash — jeśli uczestnik rozumie i potrafi przetestować.

**Takeaway:** Automatyzacja zaczyna się od bezpiecznego odczytu i raportu — nie od modyfikowania plików.

## DAY 17 — CLEAN IT UP
**Concept:** Przed analizą warto ocenić jakość danych: braki, duplikaty, formaty, niespójności.

**Challenge:** Przeanalizuj syntetyczny CSV. AI ma wykryć problemy i zaproponować cleaning plan; nie nadpisywać źródła.

**START — prompt starter:**
> Sprawdź jakość tego CSV. Zidentyfikuj brakujące wartości, duplikaty, nieprawidłowe formaty, niespójne daty i wartości odstające. Najpierw przygotuj raport, nie modyfikuj danych. Następnie zaproponuj reguły czyszczenia i pokaż przykłady, jak zmieniłyby się rekordy. Zachowaj oryginalny plik.
>
> [CSV]

**PRO:** Stwórz własną checklistę jakości danych. Poproś AI o wygenerowanie skryptu raportującego i (opcjonalnie) czyszczącego kopię pliku. Przetestuj na kilku błędnych rekordach i zweryfikuj, czy reguły nie usuwają poprawnych danych.

**Takeaway:** Najpierw raport i reguły, później transformacja — zawsze zachowuj oryginał.

## DAY 18 — AUTOMATE THE BORING
**Concept:** Najlepszy kandydat do automatyzacji to czynność powtarzalna, przewidywalna i z jasnym rezultatem.

**Challenge:** Wybierz jedną drobną czynność wykonywaną regularnie. Opisz obecny sposób i zaprojektuj z AI wersję automatyczną lub półautomatyczną.

**START — prompt starter:**
> Pomóż mi znaleźć sposób na usprawnienie tej powtarzalnej czynności. Najpierw rozpisz obecny proces i wskaż, które kroki są powtarzalne. Zaproponuj 2–3 poziomy automatyzacji, od najprostszego do bardziej zaawansowanego. Uwzględnij ograniczenia, ryzyko i czas potrzebny do wdrożenia.
>
> Czynność: [OPIS]

**PRO:** Sam zaprojektuj workflow. Zdecyduj, co automatyzować, co powinno pozostać pod kontrolą człowieka, i poproś AI o review.

**Takeaway:** Automatyzuj nudne i powtarzalne kroki, ale nie automatyzuj niejasnego procesu.

## DAY 19 — BUILD YOUR TOOL
**Concept:** Połączenie promptowania, analizy i prostego kodu w mini narzędzie.

**Challenge:** Zbuduj niewielkie narzędzie, które może przydać się w pracy lub ułatwić jedną powtarzalną czynność.

Pomysły:
- porównywarka dwóch plików,
- analizator syntetycznych logów,
- walidator CSV,
- generator raportu,
- konwerter dokumentu Word → Markdown,
- SQL explainer / formatter,
- generator checklisty diagnostycznej.

**START — prompt starter:**
> Chcę zbudować małe narzędzie do [CEL]. Pomóż mi rozbić projekt na najmniejsze kroki. Nie generuj całego rozwiązania od razu. Najpierw zaproponuj wersję minimalną, określ input/output, ograniczenia i testy. Potem prowadź mnie przez implementację, tłumacząc kod. Po każdym kroku sprawdź, czy rozumiem i czy rozwiązanie działa.

**PRO:** Sam wybierz narzędzie i określ wymagania. Wykorzystaj AI do planowania, code review, testów i poprawy. Dodaj przynajmniej jedną funkcję, którą uznasz za realnie przydatną.

**Takeaway:** Najbardziej wartościowe AI nie zawsze jest tym, które daje odpowiedź — czasem jest tym, które pomaga stworzyć narzędzie do kolejnych problemów.

---

# LEVEL 5 — THE FINAL BUILD (28–31 grudnia)

To projekt finałowy i symboliczne domknięcie kalendarza. Nie ma presji, aby każdy stworzył aplikację. Rezultat może być promptem, checklistą, workflow, skryptem lub pomysłem z prototypem.

## DAY 20 — FIND IT (28 grudnia)
**Challenge:** Znajdź jedną czynność, która jest powtarzalna, irytująca, czasochłonna lub podatna na pomyłki.

**START:** Poproś AI, by przeprowadziło krótką rozmowę i pomogło znaleźć 3 potencjalne problemy do usprawnienia.

**PRO:** Sam opisz pain point: częstotliwość, obecny proces, czas, ryzyka, oczekiwany rezultat.

**Deliverable:** Jedno zdanie opisujące problem i propozycja, co można usprawnić.

## DAY 21 — BUILD IT (29 grudnia)
**Challenge:** Wykorzystaj AI, aby stworzyć rozwiązanie.

Może być prompt/workflow, skrypt, SQL helper, analizator logów, konwerter, checker, raport lub mini tool.

**START:** AI pomaga etapami: wymagania → plan → minimalne rozwiązanie → wyjaśnienie → test.

**PRO:** Sam projektujesz workflow i używasz AI jako partnera do planowania, implementacji i code review.

**Deliverable:** Prototyp, prompt, skrypt lub workflow.

## DAY 22 — TEST IT (30 grudnia)
**Challenge:** Przetestuj rozwiązanie. Spróbuj je zepsuć.

Sprawdź:
- nieoczekiwane dane,
- brakujące dane,
- skrajne przypadki,
- błędne wejście,
- czy rezultat jest poprawny,
- czy AI nie dopowiada nieistniejących informacji.

**START:** Poproś AI o checklistę testów i przeprowadź co najmniej 2 testy.

**PRO:** Zaprojektuj własne testy, w tym test negatywny lub edge case. Poproś AI o review testów i sprawdź co najmniej jeden test niezależnie.

**Deliverable:** Poprawione rozwiązanie i krótka informacja, co test wykazał.

## DAY 23 — SHOW IT (31 grudnia)
**Challenge:** Dobrowolnie pokaż, co udało Ci się stworzyć, odkryć lub usprawnić.

Można podzielić się:
- rozwiązaniem,
- promptem,
- skryptem,
- workflow,
- pomysłem,
- oszczędnością czasu,
- odkryciem,
- błędem AI i lekcją,
- projektem, którego nie udało się ukończyć.

Bez prezentacji, rankingu i presji. Krótki post, zrzut ekranu lub kilka zdań wystarczy.

**Takeaway / closing:** Kalendarz kończy się nie egzaminem, ale wspólną kolekcją rzeczy, które zespół może wykorzystać dalej. To również pożegnanie organizatorki i przekazanie inicjatywy zespołowi.

---

## Pomysły na dodatkowe formaty / dni light

Nie wszystkie dni muszą być pełnymi challenge’ami. W razie potrzeby można zamienić część na krótkie:
- Prompt swap — porównanie dwóch promptów do tego samego zadania.
- AI blind spot — znajdź błąd w odpowiedzi AI.
- SQL mini puzzle — krótka zagadka dotycząca JOIN, NULL, GROUP BY itp.
- 5-minute experiment — sprawdź, co zmienia jeden element promptu.
- Tool discovery — odkryj jedną funkcję Copilot/AI, której wcześniej nie używałeś.
- Christmas wish — poproś AI o pomysł na automatyzację konkretnej uciążliwej czynności.
- Prompt surgery — popraw prompt, który daje słabe wyniki.
- Red team — znajdź przypadek, w którym wygenerowane rozwiązanie może zawieść.

## Uwaga do numeracji

Powyżej program jest rozpisany jako 23 aktywne dni (1–4, 7–11, 14–18, 21–25, 28–31). W challenge’ach Level 3/4/5 należy używać dat kalendarzowych jako głównego oznaczenia, a nie numerów DAY 10–23, jeśli mini-strona ma otwierać okienka według dat.
