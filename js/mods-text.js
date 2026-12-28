// Words of /mods in German and Polish. English is the text in mods/index.html itself.
(function (global) {
    'use strict';

    const LANGS = ['en', 'de', 'pl'];
    const STORAGE_KEY = 'misza.one.lang';

    const TEXT = {
        de: {
            'title': 'Mods für Arma Reforger · misza.one',
            'skip': 'Zu den Mods springen',
            'spaces': 'Mods',
            'theme': 'Farben',
            'h1': 'Mods für Arma Reforger',
            'intro': 'Ich fliege Hubschrauber in Arma Reforger und baue, was mir dort fehlt: Visiere nach echtem Vorbild, eine Flugabwehr, die Nachschub braucht, einen schweren Anhänger, der ihn bringt, und ein Stream Deck, das weiß, worin du gerade sitzt.',
            'state': 'Alle vier sind in Entwicklung und noch nicht im Workshop. Die Szenen stammen aus dem Spiel.',
            'needs': 'Braucht',
            'server': 'Mehrspieler',
            'source': 'Quellcode',
            'film.title': 'Eine Minute im Spiel, mit Ton und englischen Titeln',
            'sight.short': 'Visiere, Radar und Bildschirme im Cockpit',
            'sight.lead': 'Visiere nach echtem Vorbild, Radar und Cockpit-Bildschirme für Kampfhubschrauber.',
            'sight.text': 'Das Visier zeigt, wo deine Raketen und Geschosse einschlagen, wenn du jetzt feuerst. Es rechnet mit Geschwindigkeit, Neigung, Wind, Gelände, Gebäuden und Bäumen. Du siehst es dort, wo der echte Hubschrauber es hat: auf der Scheibe der Mi-24 und der AH-1S, im HUD der Ka-52, vor dem Auge in der AH-64D.',
            'sight.1': 'Feuersperre: Du hältst den Abzug, und die Waffe wartet, bis der Schuss treffen würde.',
            'sight.2': 'Ka-52: Radar, bewegliche Karte, Bugkamera mit Wärmebild, Abwehr- und Systemseite auf den Bildschirmen im Cockpit.',
            'sight.3': 'Pilot und Schütze teilen sich Radar und Markierungen, und jeder hat sein eigenes Ziel.',
            'sight.4': 'Die Kanone des Schützen stellt Entfernung und Vorhalt selbst ein.',
            'sight.needs': 'keinen anderen Mod; gemacht für die Hubschrauber von WCS',
            'sight.server': 'der Server muss ihn laden',
            'sight.note': 'Die Anzeigen folgen Fotos, Filmen und Handbüchern. Wo ich keine Quelle fand, etwa für die Radarseite, ist das Aussehen von mir.',
            'air.short': 'Igla-Stellung und S-125-Batterie',
            'air.lead': 'Flugabwehr, die deine Seite baut und versorgen muss.',
            'air.text': 'Beide Stellungen kommen aus dem Baulaster und können überall stehen, wo er hinkommt. Ohne Nachschub bleibt das Radar stehen, und es kommen keine neuen Raketen.',
            'air.1': 'Igla-Stellung, 400 Vorräte: ein Radar, ein Lager und vier Soldaten. Das Radar sagt ihnen, wohin sie schauen müssen.',
            'air.2': 'S-125-Batterie, 1.500 Vorräte: Radar, Lager und ein Werfer mit vier Schienen. Sie braucht keine Soldaten.',
            'air.3': 'Hügel, Wald und niedriger Flug verbergen dich vor dem Radar. Jedes Teil lässt sich zerstören.',
            'air.4': 'Abschüsse zählen für den Spieler, der die Stellung gebaut hat.',
            'air.5': 'Obergrenzen, Verbrauch und jede Funktion lassen sich in einer Datei auf dem Server ändern.',
            'air.side': 'Seite',
            'air.soviet': 'bisher nur die sowjetische',
            'air.note': 'Eigene Modelle der S-125, nach Fotos vermessen. Reichweiten, Zeiten und Preise sind für das Spiel gewählt.',
            'trailer.short': 'M1076 mit drei Achsen',
            'trailer.lead': 'Trägt 4.500 Vorräte, dreimal so viel wie der Laster davor.',
            'trailer.text': 'Der amerikanische M1076 mit Bordwänden, ein eigenes Modell nach Handbüchern und Fotos. Jeder Ural-4320 und jeder M923A1 kann ihn ziehen.',
            'trailer.1': 'Von Hand gekuppelt: Haken öffnen, an die Deichsel zurücksetzen, Haken schließen. Danach sind Ketten, Luftleitungen und Lichter verbunden.',
            'trailer.2': 'Wiegt voll 15 t und bremst mit dem Laster: Das ganze Gespann mit 27 t steht aus 62 km/h nach 33 m.',
            'trailer.3': 'Beide Laster bekommen einen stärkeren Motor und eine Geländeuntersetzung. Der Ural kann sein Mittendifferenzial sperren, der M923A1 seine Vorderachse zuschalten.',
            'trailer.4': 'In Conflict im Depot für schwere Fahrzeuge für 150 Vorräte zu bestellen, auf beiden Seiten.',
            'trailer.needs': 'keinen anderen Mod',
            'trailer.note': 'In Wirklichkeit zieht ein PLS-Lkw diesen Anhänger, kein Ural und kein M923A1.',
            'deck.short': 'Stream Deck für jedes Fahrzeug',
            'deck.title': 'Wähle einen Platz, die Tasten wechseln',
            'deck.lead': 'Ein Stream Deck, das mit Fahrzeug und Sitzplatz wechselt.',
            'deck.text': 'Der Mod meldet dem Deck, worin du sitzt und was eingeschaltet ist. Die 15 Tasten zeigen nur, was dieser Platz kann, mit laufenden Werten für Tempo, Sprit, Vorräte und Munition.',
            'deck.1': 'Plätze, Waffen, Luken und Lichter liest der Mod aus dem Fahrzeug, neue gehen deshalb sofort.',
            'deck.2': 'Russische Hubschrauber haben die Beschriftung ihres Cockpits.',
            'deck.3': 'Steigst du aus oder wechselst das Fenster, ist deine eigene Seite wieder da.',
            'deck.needs': 'Stream Deck mit 15 Tasten, StreamController (Linux)',
            'seats': 'Sitzplatz',
            'seat.ka52p': 'Ka-52, Pilot',
            'seat.ka52g': 'Ka-52, Schütze',
            'seat.ah64p': 'AH-64D, Pilot',
            'seat.lavd': 'LAV-25, Fahrer',
            'seat.lavg': 'LAV-25, Schütze',
            'seat.ural': 'Ural-4320 mit Anhänger',
            'shot.screens': 'Ka-52: Radar mit markierten Zielen, Systeme, Bugkamera',
            'shot.hud': 'Ka-52: HUD in der Nachtfarbe',
            'shot.mi24': 'Mi-24: Kreuz und Entfernungsbogen auf der Scheibe',
            'shot.ah64': 'AH-64D: Zielkreuz vor dem Auge',
            'shot.gunner': 'Ka-52, Schütze: Die Kamera hält das Ziel',
            'shot.battery': 'S-125-Batterie: Werfer, Radar, Kabine, Generator',
            'shot.post': 'Igla-Stellung: Radar und Lager',
            'shot.trailer': 'Ural-4320 mit vollem Anhänger',
            'shot.drawbar': 'Deichsel, Ketten und Luftleitungen',
            'shot.m923': 'M923A1 mit demselben Anhänger',
            'foot': 'Inoffiziell, ohne Verbindung zu Bohemia Interactive, zum WCS-Team oder zu Elgato. Die Hubschrauber auf den Bildern stammen aus den Mods von WCS.',
            'prev': 'zurück',
            'next': 'weiter',
            'close': 'schließen'
        },
        pl: {
            'title': 'Mody do Arma Reforger · misza.one',
            'skip': 'Przejdź do modów',
            'spaces': 'Mody',
            'theme': 'Kolory',
            'h1': 'Mody do Arma Reforger',
            'intro': 'Latam śmigłowcami w Arma Reforger i buduję to, czego mi tam brakuje: celowniki wzorowane na prawdziwych, obronę przeciwlotniczą, która potrzebuje zapasów, ciężką przyczepę do ich wożenia i Stream Deck, który wie, w czym siedzisz.',
            'state': 'Wszystkie cztery są w trakcie prac i nie ma ich jeszcze na Workshopie. Sceny są z gry.',
            'needs': 'Wymaga',
            'server': 'Na serwerze',
            'source': 'Kod źródłowy',
            'film.title': 'Minuta z gry, z dźwiękiem i angielskimi napisami',
            'sight.short': 'celowniki, radar i ekrany w kokpicie',
            'sight.lead': 'Celowniki jak w prawdziwych, radar i ekrany w kokpicie śmigłowców bojowych.',
            'sight.text': 'Celownik pokazuje, gdzie spadną rakiety i pociski, jeśli strzelisz teraz. Uwzględnia prędkość, pochylenie, wiatr, teren, budynki i drzewa. Widzisz go tam, gdzie ma go prawdziwy śmigłowiec: na szybce Mi-24 i AH-1S, na HUD Ka-52, przed okiem w AH-64D.',
            'sight.1': 'Blokada ognia: trzymasz spust, a broń czeka, aż strzał trafi.',
            'sight.2': 'Ka-52: radar, ruchoma mapa, kamera w nosie z termowizją, strona obrony i stan maszyny na ekranach w kokpicie.',
            'sight.3': 'Pilot i strzelec mają wspólny radar i znaczniki, a każdy własny cel.',
            'sight.4': 'Działko strzelca samo ustawia odległość i wyprzedzenie.',
            'sight.needs': 'żadnego innego moda; zrobiony do śmigłowców WCS',
            'sight.server': 'musi go mieć serwer',
            'sight.note': 'Wskaźniki są wzorowane na zdjęciach, filmach i instrukcjach. Gdzie nie znalazłem źródła, jak przy stronie radaru, wygląd jest mój.',
            'air.short': 'posterunek z Igłami i bateria S-125',
            'air.lead': 'Obrona przeciwlotnicza, którą Twoja strona buduje i musi zaopatrywać.',
            'air.text': 'Jedno i drugie stawia się z ciężarówki budowniczej, więc może stać wszędzie, gdzie ona dojedzie. Bez zapasów radar staje i nie przybywa nowych rakiet.',
            'air.1': 'Posterunek z Igłami, 400 zapasów: radar, skład i czterech żołnierzy. Radar mówi im, gdzie patrzeć.',
            'air.2': 'Bateria S-125, 1500 zapasów: radar, skład i wyrzutnia z czterema szynami. Nie potrzebuje żołnierzy.',
            'air.3': 'Wzgórza, las i niski lot chowają Cię przed radarem. Każdą część można zniszczyć.',
            'air.4': 'Zestrzelenia liczą się graczowi, który to postawił.',
            'air.5': 'Limity, zużycie i każdą funkcję można zmienić w pliku na serwerze.',
            'air.side': 'Strona',
            'air.soviet': 'na razie tylko radziecka',
            'air.note': 'Własne modele S-125, wymiary zmierzone ze zdjęć. Zasięgi, czasy i ceny są dobrane do gry.',
            'trailer.short': 'trzyosiowa M1076',
            'trailer.lead': 'Wiezie 4500 zapasów, trzy razy tyle co ciężarówka przed nią.',
            'trailer.text': 'Amerykańska M1076 z burtami, własny model według instrukcji i zdjęć. Ciągnie ją każdy Ural-4320 i M923A1.',
            'trailer.1': 'Zaczepiana ręcznie: otwórz hak, cofnij do dyszla, zamknij hak. Łańcuchy, przewody powietrza i światła są wtedy podłączone.',
            'trailer.2': 'Pełna waży 15 t i hamuje razem z ciężarówką: cały zestaw, 27 t, staje z 62 km/h na 33 metrach.',
            'trailer.3': 'Obie ciężarówki dostają mocniejszy silnik i reduktor. Ural może zablokować środkowy mechanizm różnicowy, M923A1 dołączyć przedni most.',
            'trailer.4': 'W trybie Conflict zamawia się ją w składzie ciężkich pojazdów za 150 zapasów, po obu stronach.',
            'trailer.needs': 'żadnego innego moda',
            'trailer.note': 'W rzeczywistości tę przyczepę ciągnie ciężarówka PLS, a nie Ural ani M923A1.',
            'deck.short': 'Stream Deck do każdego pojazdu',
            'deck.title': 'Wybierz miejsce, klawisze się zmienią',
            'deck.lead': 'Stream Deck, który zmienia się z pojazdem i miejscem.',
            'deck.text': 'Mod mówi deckowi, w czym siedzisz i co jest włączone. 15 klawiszy pokazuje tylko to, co da się zrobić z tego miejsca, z bieżącą prędkością, paliwem, zapasami i amunicją.',
            'deck.1': 'Miejsca, bronie, włazy i światła mod czyta z pojazdu, więc nowe działają od razu.',
            'deck.2': 'Rosyjskie śmigłowce mają napisy ze swojego kokpitu.',
            'deck.3': 'Wysiadasz albo przechodzisz do innego okna i wraca Twoja własna strona.',
            'deck.needs': 'Stream Deck z 15 klawiszami, StreamController (Linux)',
            'seats': 'Miejsce',
            'seat.ka52p': 'Ka-52, pilot',
            'seat.ka52g': 'Ka-52, strzelec',
            'seat.ah64p': 'AH-64D, pilot',
            'seat.lavd': 'LAV-25, kierowca',
            'seat.lavg': 'LAV-25, strzelec',
            'seat.ural': 'Ural-4320 z przyczepą',
            'shot.screens': 'Ka-52: radar z oznaczonymi celami, stan maszyny, kamera w nosie',
            'shot.hud': 'Ka-52: HUD w kolorze nocnym',
            'shot.mi24': 'Mi-24: krzyż i łuk odległości na szybce',
            'shot.ah64': 'AH-64D: krzyż przed okiem',
            'shot.gunner': 'Ka-52, strzelec: kamera trzyma cel',
            'shot.battery': 'Bateria S-125: wyrzutnia, radar, kabina, agregat',
            'shot.post': 'Posterunek z Igłami: radar i skład',
            'shot.trailer': 'Ural-4320 z pełną przyczepą',
            'shot.drawbar': 'Dyszel, łańcuchy i przewody powietrza',
            'shot.m923': 'M923A1 z tą samą przyczepą',
            'foot': 'Projekt nieoficjalny, bez związku z Bohemia Interactive, zespołem WCS ani Elgato. Śmigłowce na zdjęciach pochodzą z modów WCS.',
            'prev': 'poprzednie',
            'next': 'następne',
            'close': 'zamknij'
        }
    };

    function saved() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function pick() {
        const wanted = [new URLSearchParams(location.search).get('lang'), saved()].concat(navigator.languages || []);
        for (const name of wanted) {
            const short = String(name || '').slice(0, 2).toLowerCase();
            if (LANGS.includes(short)) return short;
        }
        return 'en';
    }

    function keep(lang) {
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
    }

    global.ModsText = { TEXT, LANGS, pick, keep };
})(window);
