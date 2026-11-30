# Erasmus+ i FERS · ZSZ nr 5 we Wrocławiu

Responsywny panel planowania mobilności na konkurs 2027, oparty na ustaleniach projektu z 30 listopada 2026 r. To etap koncepcyjny — nie baza zatwierdzonych projektów.

## Uruchomienie

**Prosty widok informacyjny:** otwórz [`erasmus-informacje.html`](erasmus-informacje.html) bezpośrednio w przeglądarce. To jeden samodzielny plik z porównaniem partnerów, projektami, terminami, brakującymi informacjami i źródłami. Działa bez serwera i bez dostępu do sieci (poza otwieraniem zewnętrznych źródeł). Zawiera wyszukiwanie ofert oraz format do wydruku/PDF. Po zmianie `data.js` odśwież go poleceniem `node scripts/build-info.mjs`.

Strona nie wymaga instalacji zależności ani budowania. Otwórz `index.html` lub uruchom z katalogu projektu:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Następnie otwórz `http://127.0.0.1:8080`. Używanie stałego adresu serwera pozwala zachować ten sam zakres zapisu przeglądarki.

## Zawartość

- Przegląd, trzy hipotezy projektowe VET/SCH, filtry i szczegóły.
- Oficjalne terminy i osobno proponowany harmonogram pracy.
- Dwie oferty bazowe: P-001 Work Experience Agency, P-002 Tenerife Job Training. Deklaracje, sprawdzone publikacje, wstępne dopasowanie i braki są rozdzielone.
- Własne oferty i checklista z lokalnym zapisem oraz eksportem/importem JSON.
- Zasady finansowania, kryteria wewnętrzne, dokumenty źródłowe i [zapis ustaleń](docs/ustalenia.md).
- [Karty i porównanie partnerów](docs/partnerzy.md).

## Dane i ograniczenia

`data.js` zawiera dane wspólne wersjonowane w repozytorium. Zmiany własnych ofert i checklisty zapisują się w localStorage, wyłącznie w bieżącej przeglądarce i dla bieżącego adresu strony. Nie są wysyłane do GitHuba, stron ChatGPT ani na serwer. Użyj eksportu do przenoszenia lub archiwizowania danych. Eksport obejmuje własne oferty i checklistę; oferty bazowe są częścią kodu. Import łączy dane, zachowuje zaznaczenia i pomija identyczne oferty. Nie podawaj danych osobowych uczniów.

Brak logowania, zdalnej bazy i automatycznych aktualizacji regulaminów. Zaznaczenie checklisty nie jest audytem. Kwalifikowalność, ceny i dostępność ofert nie zostały potwierdzone. Nie publikujemy nazwisk i danych kontaktowych z korespondencji, pełnych wiadomości źródłowych, adresu odbiorcy ani linków śledzących. Karty zawierają nazwy organizacji, zakres propozycji, źródła publiczne oraz analizę.

## Pliki

| Plik | Przeznaczenie |
|---|---|
| `index.html` | Sekcje panelu i formularze |
| `styles.css` | Układ responsywny i wygląd |
| `data.js` | Projekty, oferty, terminy, źródła i punkty checklisty |
| `app.js` | Nawigacja, filtrowanie, okna szczegółów, lokalny zapis i transfer danych |
| `docs/` | Ustalenia i analiza ofert |

## Publikacja na własnym hostingu

Wystarczy skopiować pliki do katalogu strony. Dla GitHub Pages w ustawieniach repozytorium wybierz **Settings → Pages → Deploy from a branch → main → /(root)**. Ta konfiguracja nie jest automatycznie włączana przez dodanie plików do repozytorium. Wszystkie zasoby używają ścieżek względnych, więc strona działa również pod `/Erasmus-/`.

## Weryfikacja

Sprawdzenie składni: `node --check app.js` i `node --check data.js`. Interakcje wymagają nowoczesnej przeglądarki obsługującej `dialog` i localStorage. Brak zewnętrznych bibliotek, fontów, trackerów i zależności sieciowych potrzebnych do działania interfejsu.
