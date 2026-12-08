const challenges = [
  { day: 1, title: "THE BETTER PROMPT" },
  { day: 2, title: "CONTEXT IS KING" },
  { day: 3, title: "CONTROL THE OUTPUT" },
  { day: 4, title: "DON'T STOP AT THE FIRST ANSWER" },
  { day: 7, title: "PROBLEM SOLVER" },
  { day: 8, title: "QUERY DETECTIVE" },
  { day: 9, title: "CONNECT THE DOTS" },
  { day: 10, title: "CODE REVIEW" },
  { day: 11, title: "UNDER PRESSURE" },
  { day: 14, title: "???" },
  { day: 15, title: "???" },
  { day: 16, title: "???" },
  { day: 17, title: "???" },
  { day: 18, title: "???" },
  { day: 21, title: "???" },
  { day: 22, title: "???" },
  { day: 23, title: "???" },
  { day: 28, title: "???" },
  { day: 29, title: "???" },
  { day: 30, title: "???" },
  { day: 31, title: "???" }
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
      ] },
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
        { type: "text", content: "Pojawiło się zgłoszenie: 'Otrzymaliśmy oświadczenie dotyczące wypłaty transferowej z PPE, ale nie możemy go zrealizować. Chcemy wiedzieć, czy oświadczenie z pliku zawiera wszystkie informacje wymagane do obsługi.'\n\nPoproś AI, aby pomogło Ci ustalić, jak podejść do takiego problemu:" },
        { type: "prompt", content: "Otrzymaliśmy oświadczenie dotyczące wypłaty transferowej z PPE, ale nie możemy zrealizować dyspozycji. Chcemy ustalić, czy dokument zawiera wszystkie informacje wymagane do obsługi procesu.\n\nPomóż mi zaplanować analizę danych, która pozwoli zidentyfikować takie przypadki. Rozpisz krok po kroku, jak podejść do problemu, na co zwrócić uwagę i jakich danych będziemy potrzebować." },
        { type: "text", content: "Kiedy logika będzie już jasna, poproś AI o przygotowanie np. wstępnego zapytania SQL na podstawie przyjętych założeń." }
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
      { type: "plain", content: "AI potrafi szybko wskazać błędy, np. w zapytaniu SQL, ale znalezienie poprawki to nie wszystko. Warto najpierw zrozumieć, co kod faktycznie robi, skąd biorą się nieoczekiwane wyniki i jak zweryfikować przyczynę problemu." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Przeanalizuj poniższą tabelę oraz zapytanie SQL. Chcemy znaleźć wszystkie zrealizowane zamówienia, których wartość przekracza 100 zł, ale otrzymane wyniki nie odpowiadają naszym oczekiwaniom.\n\nTabela ORDERS:" },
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
      ] },
      { type: "plain", className: "takeaway", content: "Nie każda prawdopodobna odpowiedź jest poprawna. Dobra analiza wymaga nie tylko znalezienia hipotezy, ale również sprawdzenia, czy ma ona potwierdzenie w faktach." }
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
  },
  9: {
    blocks: [
      { type: "plain", content: "W systemach rzadko coś dzieje się w oderwaniu od reszty. Jedno zdarzenie uruchamia kolejne, a wynik końcowy często zależy od wielu powiązanych ze sobą elementów.\n\nAI może pomóc prześledzić taki ciąg zdarzeń, zrozumieć zależności i zobaczyć, jak poszczególne działania prowadzą do określonego rezultatu." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wysyłasz list do Świętego Mikołaja. Kilka dni później pod drzewkiem czeka na Ciebie wymarzony prezent. Ale co wydarzyło się pomiędzy?" },
        { type: "prompt", content: "Zarządzasz fabryką Świętego Mikołaja. Pomóż mi prześledzić cały proces realizacji prezentu: od momentu otrzymania listu aż po dostarczenie paczki pod choinkę.\n\nRozpisz kolejne etapy procesu i pokaż:\n- jakie zdarzenia uruchamiają następne działania,\n- jakie informacje są przekazywane między poszczególnymi etapami,\n- które działania zależą od wcześniejszych,\n- co może się wydarzyć, jeśli jeden z etapów się opóźni lub nie zostanie wykonany.\nPrzedstaw to jako logiczny ciąg powiązanych ze sobą zdarzeń." },
        { type: "text", content: "Co się stanie, jeśli na etapie pakowania okaże się, że brakuje jednego elementu prezentu? Poproś AI o analizę, na które kolejne etapy wpłynie ta zmiana i jakie mogą być jej konsekwencje." }
      ] },
      { type: "plain", className: "takeaway", content: "Jedno zdarzenie może uruchomić cały łańcuch kolejnych działań. Zrozumienie tych powiązań pomaga zobaczyć nie tylko pojedynczy element, ale działanie całego systemu." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wybierz problem ze swojej pracy, którego rozwiązanie może zależeć od kilku elementów systemu. Przedstaw AI różne obserwacje, fragmenty kodu, wyniki lub informacje z procesu, nawet jeśli nie masz pewności, czy są ze sobą powiązane.\n\nMożesz celowo dodać informacje, które nie mają znaczenia dla analizowanego problemu, aby sprawdzić, czy AI potrafi oddzielić istotne dane od szumu informacyjnego.\n\nPoproś AI o przeanalizowanie możliwych zależności i pokazanie, jak poszczególne elementy mogą na siebie wpływać. Następnie zmień jeden z nich i sprawdź, jakie konsekwencje może to wywołać w pozostałych częściach systemu.\n\nNie zakładaj, że wszystkie informacje muszą być ze sobą powiązane. Sprawdź, czy AI potrafi odróżnić rzeczywiste zależności od przypuszczeń." }
      ] }
    ]
  },
  10: {
    blocks: [
      { type: "plain", content: "Kod może działać, ale niekoniecznie robić dokładnie to, co powinien. Może zawierać ukryte błędy, nie obsługiwać nietypowych przypadków albo działać nieoptymalnie, zużywając niepotrzebnie zasoby.\n\nAI może pełnić rolę dodatkowego recenzenta: analizować kod, wskazywać potencjalne problemy i proponować usprawnienia. Nie oznacza to jednak, że każda uwaga jest słuszna. Warto nauczyć się nie tylko prosić o CR, ale też weryfikować jego wyniki." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Przygotowujesz raport zawierający zlecenia, dane klientów, informacje o wykonanych operacjach oraz ostatni status każdego zlecenia. Sprawdzasz poniższe zapytanie:" },
        { type: "code", content: "SELECT\n    o.order_id,\n    c.client_name,\n    c.client_type,\n    o.order_date,\n    o.status,\n    COUNT(op.operation_id) AS operation_count,\n    SUM(op.amount) AS total_amount,\n    MAX(h.change_date) AS last_status_change,\n    CASE\n        WHEN SUM(op.amount) > 10000 THEN 'HIGH'\n        WHEN SUM(op.amount) > 5000 THEN 'MEDIUM'\n        ELSE 'LOW'\n    END AS order_category\nFROM orders o\nJOIN clients c ON o.client_id = c.client_id\nLEFT JOIN operations op ON o.client_id = op.client_id\nLEFT JOIN order_status_history h ON o.order_id = h.order_id\nWHERE o.order_date >= '2026-01-01'\n    AND o.status <> 'CANCELLED'\n    AND o.client_id IN (\n        SELECT client_id\n        FROM clients\n        WHERE country = 'PL'\n    )\n    AND op.amount > 0\nGROUP BY\n    o.order_id,\n    c.client_name,\n    c.client_type,\n    o.order_date,\n    o.status\nORDER BY\n    total_amount DESC,\n    last_status_change DESC;" },
        { type: "text", content: "Twoim zadaniem jest wykorzystanie AI do przeprowadzenia szczegółowego code review. Przygotuj własne polecenie, w którym określisz:\n- jaki cel ma realizować zapytanie,\n- jakie obszary AI powinna przeanalizować (np. logika, relacje między tabelami, agregacje, wydajność, przypadki brzegowe),\n- jak powinna przedstawić wykryte problemy i uzasadnić swoje uwagi,\n- czego oczekujesz przed zaproponowaniem ewentualnych poprawek.\n\nWybierz jeden z problemów wskazanych przez AI. Poproś o pokazanie na przykładowych danych, jak on wpływa na wynik raportu. Następnie uzyskaj propozycję poprawki i wyjaśnienie najważniejszych zmian." }
      ] },
      { type: "plain", className: "takeaway", content: "Kod, który działa, nie zawsze jest kodem, który działa dobrze. Naucz się wykorzystywać AI, żeby dostrzegać problemy, których łatwo nie zauważyć na pierwszy rzut oka." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Wybierz fragment kodu ze swojej codziennej pracy, niezależnie od języka programowania czy technologii.\n\nPrzygotuj prompt do AI, zlecając kompleksowy code review. Możesz wskazać obszary, które szczególnie Cię interesują, np. logikę, wydajność, obsługę błędów, bezpieczeństwo lub przypadki brzegowe.\n\nNie przyjmuj wszystkich uwag bezkrytycznie. Poproś o uzasadnienie, przykłady sytuacji, w których problemy mogą wystąpić oraz sposób ich zweryfikowania." }
      ] }
    ]
  },
  11: {
    blocks: [
      { type: "plain", content: "Nie każde działanie warto wykonywać od razu. Czasem pozornie niewielka zmiana może mieć konsekwencje dla wielu innych elementów. Dlatego przed podjęciem działania warto zastanowić się, czego dokładnie dotyczy, co może na nie wpłynąć i co stanie się później.\n\nAI może pomóc zaplanować kolejne kroki, przewidzieć potencjalne problemy i przygotować sposób weryfikacji rezultatów." },
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "Święty Mikołaj przygotowuje się do rozdania prezentów. W ostatniej chwili okazuje się, że część paczek ma błędne etykiety adresowe. Trzeba je poprawić, ale nie można dopuścić do sytuacji, w której prezenty trafią do niewłaściwych osób, zostaną pominięte albo wysłane dwukrotnie.\n\nTwoim zadaniem jest zaplanowanie bezpiecznego przeprowadzenia takiej operacji." },
        { type: "prompt", content: "W fabryce Świętego Mikołaja wykryto błędne etykiety adresowe na części przygotowanych paczek. Musimy poprawić dane przed wysyłką.\n\nPomóż mi zaplanować tę operację tak, aby uniknąć pomyłek i niepożądanych konsekwencji.\n\nUwzględnij:\n- jak ustalić, których paczek dotyczy problem,\n- jak zweryfikować poprawność nowych adresów,\n- jakie inne elementy procesu mogą być zależne od tych danych,\n- w jakiej kolejności przeprowadzić zmiany,\n- jak sprawdzić, czy wszystko zostało poprawnie zaktualizowane.\n\nNie przechodź od razu do realizacji. Najpierw przedstaw plan działania, możliwe ryzyka i sposób kontroli na poszczególnych etapach." },
        { type: "text", content: "Przeanalizuj alternatywne scenariusze, np. co się stanie, jeśli część paczek została już wysłana albo nowe adresy okażą się nieprawidłowe? Czy zaproponowany plan nadal będzie bezpieczny?" }
      ] },
      { type: "plain", className: "takeaway", content: "Dobre rozwiązanie to nie tylko takie, które osiąga cel, ale również takie, które nie powoduje nieprzewidzianych problemów po drodze." }
    ],
    extendedBlocks: [
      { type: "group", className: "task-prompt-box", blocks: [
        { type: "text", content: "W fabryce Świętego Mikołaja sytuacja staje się coraz bardziej skomplikowana:\n- część paczek jest już zapakowana i czeka w saniach,\n- część znajduje się w drodze do sortowni,\n- niektóre prezenty mają wspólne adresy dostawy,\n- poszczególne działy korzystają z różnych wersji listy adresowej,\n- niektóre paczki mogą nie dotrzeć na czas, jeśli zostaną ponownie skierowane do poprawy.\n\nDo Wigilii zostało niewiele czasu. Obowiązuje nas SLA - prezenty muszą dotrzeć przed rozpoczęciem świątecznej kolacji. Nie możemy po prostu zatrzymać całego procesu i zacząć od nowa.\n\nPoprowadź z AI analizę sytuacji. Nie przedstawiaj wszystkich komplikacji od razu, dodawaj je stopniowo, obserwując, jak AI aktualizuje swoje rekomendacje.\n\nPoproś o:\n- ocenę ryzyka poszczególnych problemów i ich wpływu na realizację całego procesu,\n- określenie, które sytuacje można jeszcze naprawić, a które mogą wymagać zaakceptowania straty,\n- ustalenie priorytetów i wskazanie, na czym warto skupić ograniczone zasoby,\n- zaproponowanie alternatywnych scenariuszy działania,\n- ocenę, jakie konsekwencje może mieć opóźnienie lub rezygnacja z naprawy wybranych problemów.\n\nNa koniec przygotuj rekomendowany plan działania, uwzględniający ograniczenia czasowe, ryzyka i możliwe straty.\n\nWażne: nie szukaj rozwiązania, w którym wszystko kończy się idealnie. Czasami najlepszą decyzją jest ograniczenie strat i uratowanie tego, co jeszcze można uratować." }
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
const finaleModal = document.querySelector("#finale-modal");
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
  const beforeCompletion = done.size;
  if (done.has(selectedDay.day)) done.delete(selectedDay.day); else done.add(selectedDay.day);
  localStorage.setItem("december-done", JSON.stringify([...done]));
  updateFestiveProgress();
  renderCalendar();
  closeModal();
  const allChallengesCompleted = challenges.length === challenges.filter(({ day }) => done.has(day)).length;
  if (beforeCompletion < challenges.filter(({ day }) => done.has(day)).length && allChallengesCompleted) openFinale();
});
document.querySelector("#more-button").addEventListener("click", () => {
  const proSection = document.querySelector("#pro-section");
  proSection.hidden = !proSection.hidden;
  document.querySelector("#more-button").textContent = proSection.hidden ? "[ CHCĘ ZROBIĆ WIĘCEJ ]" : "[ UKRYJ ZADANIE DODATKOWE ]";
});
const openFinale = () => {
  finaleModal.classList.remove("hidden");
  finaleModal.style.display = "grid";
  finaleModal.focus();
};
const closeFinale = () => {
  if (finaleModal.classList.contains("hidden")) return;
  finaleModal.classList.add("hidden");
  finaleModal.style.display = "none";
  const opener = document.querySelector('.day-card[data-day="31"]');
  if (opener) opener.focus();
};
document.querySelector("#finale-button").addEventListener("click", closeFinale);
finaleModal.addEventListener("click", (event) => { if (event.target === finaleModal) closeFinale(); });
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
finaleModal.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const controls = [...finaleModal.querySelectorAll("button")];
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!finaleModal.classList.contains("hidden")) closeFinale();
  else closeModal();
});
updateFestiveProgress();
renderCalendar();
