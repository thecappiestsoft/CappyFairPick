# CappyFairPick – sprawiedliwe losowanie do odpowiedzi

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyFairPick na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyfairpick/)

**Aplikacja: https://app.cappysoft.pl/CappyFairPick/**

Narzędzie dla nauczyciela. Kapibara kręci kołem, wyciąga los z koszyka albo wskazuje imię łapką. Kto dłużej nie odpowiadał, ma większą szansę, więc każdy dostaje głos podobną liczbę razy.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- **Losowanie:** jedna osoba albo para, obecność, osoby wyłączone z losowania, trzy animacje lub bez animacji.
- **Prędkość:** wolno, średnio albo szybko. Przełącznik jest obok przycisku losowania i na rzutniku, działają też klawisze minus i plus.
- **Dziennik aktywności:** po odpowiedzi jeden klawisz: 1 – dobra, 2 – częściowa, 3 – do poprawy, P – pas, S – pomiń. Spacja losuje dalej.
- **Pasy:** limit na tydzień. Pas nie zabiera kolejki.
- **Rzutnik:** duże imię i kapibara z dymkiem, bez ocen, historii i szans. Może być w osobnym oknie.
- **Cicha lista:** następne osoby widoczne tylko na ekranie nauczyciela.
- **Pytania:** własna lista pytań losowanych razem z osobą.
- **Raport i historia:** dowolny okres, wykres, CSV i wydruk.

## Jak liczona jest szansa

Waga to `1 + liczba losowań od ostatniej odpowiedzi × 0,5`. Mnożnik wyrównuje liczbę odpowiedzi w klasie, pas daje × 1,5, a odpowiedź na tej samej lekcji × 0,1. W symulacji 1000 losowań w klasie 25 osób liczby odpowiedzi różnią się co najmniej 3 razy mniej niż przy zwykłym losowaniu (`tools/test.js`). Pola na kole są zawsze równe.

## Dane uczniów

Imiona i historia zostają w przeglądarce na tym komputerze. Nic nie jest wysyłane. Na inny komputer dane przenosi się plikiem, który można zabezpieczyć hasłem (AES-GCM). „Sesja tymczasowa” nie zostawia niczego po zamknięciu karty.

Lista klasy (format `KapiRoster`) jest wspólna dla narzędzi Kapi otwieranych pod tym samym adresem.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyFairPick/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
