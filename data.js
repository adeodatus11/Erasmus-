/* Dane bazowe: zapis ustaleń 30.11.2026 i dwie oferty przekazane przez użytkownika.
   Nie jest to baza zatwierdzonych projektów ani zweryfikowanych partnerów. */
window.ERASMUS_DATA = {
  projects: [
    { id: 'VET-01', sector: 'VET', title: 'Praktyki i kompetencje zawodowe uczniów', description: 'Mobilności uczniów powiązane z rzeczywistymi zadaniami zawodowymi i efektami uczenia się.', audience: 'Uczniowie', activity: 'Praktyki zawodowe', color: '', glyph: '▧', needs: ['Diagnoza kompetencji i barier uczniów', 'Kierunki kształcenia i efekty uczenia się', 'Liczba uczestników, czas trwania i zasady rekrutacji', 'Konkretni pracodawcy, mentorzy i program praktyk'], note: 'Możliwe połączenie z VET-02 w jednej koncepcji VET. Budżet i liczba uczestników nie zostały ustalone.' },
    { id: 'VET-02', sector: 'VET', title: 'Job shadowing i dydaktyka zawodowa kadry', description: 'Obserwacja pracy i rozwój metod nauczania zawodowego z planem wdrożenia w szkole.', audience: 'Kadra zawodowa', activity: 'Job shadowing', color: 'green', glyph: '◎', needs: ['Potrzeby rozwojowe nauczycieli zawodowych', 'Instytucje i osoby prowadzące obserwację', 'Program dnia i oczekiwane efekty', 'Plan zastosowania nowych metod i dzielenia się wiedzą'], note: 'To koncepcja działania kadry, nie przesądzony osobny wniosek. Do rozważenia w ramach wspólnego projektu z VET-01.' },
    { id: 'SCH-01', sector: 'SCH', title: 'Kompetencje kluczowe i nowe metody pracy', description: 'Rozwój kompetencji uczniów i metod pracy nauczycieli w obszarze edukacji ogólnej.', audience: 'Uczniowie i kadra', activity: 'Do doprecyzowania', color: 'peach-art', glyph: '✳', needs: ['Dane egzaminacyjne i diagnoza potrzeb', 'Kwalifikowalność właściwej jednostki w SCH', 'Cele SMART i adekwatne formaty mobilności', 'Szkoła goszcząca, program i plan ewaluacji'], note: 'Nie przesądzono liczby uczestników, programu ani partnera. Dopasowanie musi wynikać z potrzeb edukacji ogólnej.' }
  ],
  timeline: [
    ['2026-12-15', '15 grudnia 2026', 'Dane i uprawnienia', 'Akredytacja, OID, historia projektów, reprezentacja i dane szkoły.'],
    ['2027-01-08', '08 stycznia 2027', 'Diagnoza i oferty', 'Potrzeby uczniów i kadry, bariery oraz możliwi partnerzy.'],
    ['2027-01-22', '22 stycznia 2027', 'Cele, działania i partnerzy', 'Spójny zakres koncepcji i mierzalne rezultaty.'],
    ['2027-02-05', '05 lutego 2027', 'Pierwsze wersje i budżety', 'Treści wniosków oraz kalkulacja oparta na realnych działaniach.'],
    ['2027-02-12', '12 lutego 2027', 'Recenzja i załączniki', 'Korekty, komplet dokumentów i sprawdzenie danych.'],
    ['2027-02-16', '16 lutego 2027', 'Złożenie z buforem', 'Proponowany wewnętrzny termin przed zamknięciem naboru.']
  ],
  checks: [
    ['accreditation', 'Akredytacja w sektorach VET i SCH', 'Status właściwych jednostek; decyzja o ścieżce KA121 lub KA122.'],
    ['oid', 'OID i dane jednostek', 'Pełne nazwy, identyfikatory, dane rejestrowe i kwalifikowalność.'],
    ['history', 'Historia dotacji i projektów KA122', 'Liczba projektów, okresy realizacji i ograniczenia danego konkursu.'],
    ['authority', 'Reprezentacja i pełnomocnictwa', 'Osoby uprawnione, podpisy i wymagane załączniki.'],
    ['school', 'Dane o uczniach, kadrze i kierunkach', 'Rzeczywiste liczby oraz profile kształcenia objęte projektem.'],
    ['diagnosis', 'Diagnoza potrzeb i barier', 'Wyniki egzaminów, głos uczniów i kadry, zasoby oraz potrzeby włączenia.'],
    ['goals', 'Cele SMART i mierniki', 'Powiązanie diagnozy, działań, rezultatów i sposobów ich potwierdzenia.'],
    ['partners', 'Partnerzy, program i opieka', 'Weryfikacja miejsc uczenia się, mentorów, dostępności i bezpieczeństwa.'],
    ['budget', 'Budżet i organizacja mobilności', 'Czas, uczestnicy, transport, zakwaterowanie i brak podwójnego finansowania.'],
    ['quality', 'Rekrutacja, uznanie i wdrożenie efektów', 'Przygotowanie, mentoring, ewaluacja, upowszechnienie i trwałość rezultatów.']
  ],
  sources: [
    ['Terminy naborów 2027', 'FRSE · sprawdzono 30.11.2026', 'https://erasmusplus.org.pl/aktualnosci/erasmus-2027-przewodnik-po-programie-informacje-o-naborach-kluczowe-terminy'],
    ['Przewodnik Erasmus+', 'Komisja Europejska · sprawdź wersję 2027', 'https://erasmus-plus.ec.europa.eu/pl/erasmus-programme-guide'],
    ['Mobilność VET', 'Komisja Europejska · zasady sektora', 'https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-1/mobility-vet'],
    ['Mobilność SCH', 'Komisja Europejska · zasady sektora', 'https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-1/mobility-school'],
    ['Dokumenty FRSE', 'Narodowa Agencja · dokumentacja konkursu', 'https://erasmusplus.org.pl/dokumenty'],
    ['Jak złożyć wniosek', 'FRSE · proces wnioskowania', 'https://erasmusplus.org.pl/jak-zlozyc-wniosek-o-projekt'],
    ['FERS VET-2', 'FRSE · odrębne warunki', 'https://www.frse.org.pl/fers-vet-2025-2027'],
    ['FERS – edukacja szkolna', 'FRSE · odrębne warunki', 'https://www.frse.org.pl/fers-edukacja-szkolna-2025-2027'],
    ['Standardy jakości', 'Komisja Europejska · dokumenty i wytyczne', 'https://erasmus-plus.ec.europa.eu/resources-and-tools/documents-and-guidelines'],
    ['Formularze i składanie wniosków', 'Komisja Europejska · portal wnioskodawcy', 'https://webgate.ec.europa.eu/erasmus-esc/index/']
  ],
  offers: [
    {
      id: 'P-001', name: 'Work Experience Agency Ltd', country: 'Irlandia · deklarowane kierunki w Europie', sector: 'VET + SCH', role: 'Agencja wspierająca / pośrednik — zakres do ustalenia', type: 'Praktyki, job shadowing, kursy i wymiany', participants: 'Nie podano liczby ani wieku uczestników', dates: '2027; dostępność zimą i wiosną według maila, bez konkretnych dat', cost: 'Brak cennika; deklarowana bezpłatna wizyta przygotowawcza — zakres kosztów nieznany', source: 'https://www.workexperienceagency.com/', date: '',
      program: 'Deklaracje z maila: praktyki zawodowe, job shadowing, wymiany szkolne, kursy, seminaria, STEM i języki; doświadczenie w robotyce, kompetencjach cyfrowych, zielonych, przedsiębiorczości i włączeniu. Deklarowana obsługa w języku polskim. Szczegółowego programu, mentorów i miejsc praktyk nie podano.',
      conditions: 'Deklarowana pomoc w lotach, zakwaterowaniu, transporcie i programie kulturowym. Wizyta przygotowawcza reklamowana jako bezpłatna — trzeba ustalić, czy obejmuje lot, nocleg i wyżywienie oraz czy wiąże się z zobowiązaniem. WEA zaprasza też do współpracy KA2; nie jest to potwierdzone konsorcjum.',
      destinations: 'Dublin, Palermo, Kraków, Madryt, Ryga, Osijek, Helsinki, Porto, Wiedeń, Malta, Nicea, Malaga, Martynika; także Londyn, Bristol i Plymouth — wyłącznie lista deklarowana w mailu. Kraków nie stanowi zagranicznego kierunku wyjazdu dla ZSZ nr 5. Status Wielkiej Brytanii i warunki każdego kierunku sprawdzić dla konkretnej akcji w 2027; bez założenia wykluczenia lub automatycznej kwalifikowalności.',
      verified: 'Na witrynie agencji odnaleziono opis doradztwa i realizacji projektów oraz współpracy międzynarodowej; publiczna strona kontaktowa podaje dane zgodne z mailem. Nie potwierdza to jakości konkretnych praktyk, dostępności miejsc, warunków bezpłatnej wizyty ani formalnego statusu rejestrowego.',
      assessment: 'Wstępne dopasowanie: VET-01 (praktyki) i VET-02 (job shadowing), jeśli zostaną wskazane konkretne branże, firmy i mentorzy. SCH-01 tylko po otrzymaniu programu i właściwej szkoły/instytucji goszczącej. Sama wycieczka lub pakiet turystyczny nie wykazuje zgodności z celami mobilności edukacyjnej.',
      notes: 'Poprosić o nazwę rejestrową i OID, jeżeli dotyczy; ofertę dla kierunków szkoły; nazwy pracodawców i szkół; rozdzielenie roli pośrednika i gospodarzy; program, efekty, mentoring i uznanie; wiek i poziom języka; ceny z zakresem; terminy; ubezpieczenie, opiekę nad niepełnoletnimi, dostępność, procedury alarmowe; rezygnację i referencje z kontaktami do szkół. Nie punktujemy bez danych.',
      status: 'Do wyjaśnienia', provenance: 'Mail przekazany przez użytkownika 30.11.2026; data nadania nieznana. Sprawdzenie witryny: 30.11.2026.', links: [['Strona agencji', 'https://www.workexperienceagency.com/'], ['Publiczne dane kontaktowe', 'https://www.workexperienceagency.com/contact']], projectIds: ['VET-01','VET-02','SCH-01']
    },
    {
      id: 'P-002', name: 'Tenerife Job Training', country: 'Hiszpania · Teneryfa', sector: 'VET / SCH warunkowo', role: 'Pośrednik — wprost zadeklarowano w mailu', type: 'Praktyki VET; staff weeks / outdoor learning', participants: 'Uczniowie VET i kadra; liczby i wiek nieustalone', dates: 'Propozycja rozmowy o KA1 na 2027; brak konkretnych terminów', cost: 'Brak cennika i zakresu świadczeń', source: 'https://tenerifejobtraining.com/', date: '',
      program: 'Deklaracje z maila: turystyka, budownictwo, wellness, opieka nad dziećmi, moda, projektowanie i makijaż, w tym współpraca z projektantami karnawału. Deklarowane 16 lat działalności oraz staff weeks oparte na outdoor learning. Udział w KA2 AWA Active While Ageing jest deklaracją z maila, bez sprawdzonego identyfikatora projektu.',
      conditions: 'Nie podano konkretnych firm dla grupy ZSZ nr 5, mentorów, programu godzinowego, kosztów, warunków opieki, zakwaterowania, rezygnacji ani dostępności. Kontakt nawiązany po spotkaniu w Paryżu — według przekazanego maila. Doświadczenie historyczne nie gwarantuje miejsc w 2027.',
      destinations: 'Teneryfa, Hiszpania. Szczegółowe lokalizacje praktyk i zakwaterowania nie zostały ustalone.',
      verified: 'W odczytanych materiałach własnych organizatora są opisy mobilności uczniów, m.in. fryzjerstwa i beauty. Wpis z 02.03.2026 opisuje udział ponad 40 uczniów w działaniach związanych z karnawałem i wymienia współpracujących projektantów. Dział dla kadry opisuje szkolenia, m.in. sustainability i outdoor learning. Potwierdzono publikację tych opisów; nie przeprowadzono niezależnego audytu jakości ani weryfikacji 16 lat działalności.',
      assessment: 'Najbardziej konkretne wstępne powiązanie: VET-01, po dopasowaniu do rzeczywistych zawodów szkoły i zadań praktycznych. VET-02 tylko po wykazaniu programu rozwoju kadry zawodowej; staff week nie jest automatycznie job shadowing. SCH-01 warunkowo przy związku z edukacją ogólną i potrzebami kadry. Outdoor learning samo w sobie nie przesądza o kwalifikowalności kursu.',
      notes: 'Poprosić o pełną nazwę prawną, numer rejestrowy i OID, jeśli dotyczy; propozycje pracodawców dla konkretnych zawodów; potwierdzony program, czas i efekty uczenia; mentorów i uznanie rezultatów; zakres kursu outdoor i rozdzielenie szkolenia od turystyki; terminy 2027, ceny i świadczenia; język, opiekę nad niepełnoletnimi, transport lokalny, ubezpieczenie, dostępność, anulację; referencje oraz numer projektu AWA. Bez tych informacji brak podstaw do punktacji.',
      status: 'Do wyjaśnienia', provenance: 'Druga oferta: mail od Tenerife Job Training przekazany 30.11.2026; data nadania nieznana. Materiały własne organizatora odczytano 30.11.2026.', links: [['Doświadczenia uczniów', 'https://tenerifejobtraining.com/blog/categoria/students-experiences/1.html'], ['Karnawał 2026', 'https://tenerifejobtraining.com/blog_articulo/erasmus-tenerife-carnival-2026.html'], ['Szkolenia kadry', 'https://tenerifejobtraining.com/blog/categoria/teachers-training-courses/1.html']], projectIds: ['VET-01','VET-02','SCH-01']
    }
  ]
};
