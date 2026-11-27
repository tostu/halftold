# Konzept: Halftold

Arbeitstitel bisher: _Weird Movie Guess_. Dieses Dokument beschreibt Name, Gameplay und Design. Die Recherche zu Twitch-Browsergames (GeoGuessr, Dialed, Size It Up, Rarest Answer / Pointless, Gartic Phone, skribbl.io) liefert die Rahmenbedingungen, aber keine Mechaniken zum Nachbauen.

## 1. Der Kern

**Ein Film wird witzig und bescheuert erklärt, und du errätst, welcher es ist.**

> „Old woman tells a story about jewelry. Everyone knows how it ends." → _Titanic_

Das ist das Spiel. Alles, was später dazukommt, ist eine Variation davon, wer den Film erklärt und wie schlecht.

**Regel für jeden künftigen Modus:** Am Ende steht immer eine dumme, lustige Erklärung eines Films, und jemand rät. Wenn ein Modus ohne schlechte Erklärung funktioniert, gehört er nicht in Halftold.

**Von den Vorbildern übernommen werden nur Prinzipien:**

- Kurze Runden.
- Teilpunkte statt richtig/falsch: Wer früher rät, also bei der dümmeren Erklärung, bekommt mehr.
- Ein spoilerfreies Ergebnis zum Teilen.
- Später: eine tägliche Runde für alle und Chat-Teilnahme ohne Account.

## 2. Name

**Entschieden: Halftold**, Tagline: _Movies, badly told._

- „Halb erzählt": Jede Erklärung erzählt nur die Hälfte, und zwar die falsche Hälfte. Mit jeder Stufe wird es etwas mehr.
- Kurz, englisch (Twitch ist international), gut aussprechbar, fühlt sich wie ein echtes Wort an.
- Kein Spiel, keine App, kein Studio unter dem Namen gefunden. Ähnlich klingen nur Halfling Dale, HalfLight und Halfbrick, alle klar unterscheidbar.
- Läuft als Subdomain, die Domain selbst ist daher zweitrangig. Wichtig ist, dass Google den Namen als eigenen Begriff erkennt.

Verworfen und warum:

| Name | Grund |
|---|---|
| Mistold | Mistold Games, Inc. (Studio für Story-Games): dieselbe Branche, Google-Suchen nach dem Namen gehen an das Studio |
| Plotsam | Google deutet es als „Flotsam" (Aufbauspiel auf Steam/Epic), Seite 1 komplett belegt |
| Botchline | Google deutet es als „Botchling" (Witcher 3) |
| Misflick, Flickfib, Fumblurb | frei, aber wirken gebastelt |
| Whatsitcalled, Sobasically | frei und witzig, aber lang bzw. Meme-artig |

**Noch offen:** Prüfen, ob Google „halftold" zu „half told" korrigiert (Inkognito-Suche), und Marken-Check in den US- und EU-Registern (USPTO, EUIPO). Beides ist bisher nicht gemacht.

## 3. Gameplay

### 3.1 Die Runde

- Ein Film, drei Erklärungen. Die dümmste kommt zuerst, die letzte ist fast eindeutig.
- Nach jedem falschen Tipp kommt die nächste Erklärung. Nach drei falschen Tipps ist die Runde verloren. Aufgeben geht jederzeit.
- Wertung: **100 / 60 / 30** Punkte je nachdem, bei welcher Erklärung man richtig rät, sonst 0.
- Streak (Runden in Folge gewonnen), bester Streak und Gesamtpunkte werden im Browser gespeichert.

**Was eine gute schlechte Erklärung ausmacht:**

- Sie ist **technisch richtig**, aber betont das Falsche („Family dispute over real estate. Uncle is not nice." → _The Lion King_).
- Sie klingt **gelangweilt oder ahnungslos**, nie wie ein Rätsel.
- Stufe 1 ist absurd, Stufe 2 nennt das Setting, Stufe 3 nennt ein ikonisches Detail oder Zitat.
- Keine Namen von Figuren oder Schauspielern vor Stufe 3.

### 3.2 MVP-Umfang

Im ersten deploybaren Stand ist enthalten:

- Endlos-Modus mit den vorhandenen 30 Filmen, kein Film doppelt, bevor alle dran waren
- Neue Wertung 100 / 60 / 30
- Neues Design (Abschnitt 4)
- Ergebnis jeder Runde als Ticket mit Teilen-Button

Nicht im MVP: tägliche Runde, Streamer-Modus, weitere Spielvarianten. Die kommen nach dem ersten Deploy und werden dann ausgearbeitet.

### 3.3 Teilen

Nach jeder Runde lässt sich das Ergebnis als Text kopieren:

```
HALFTOLD 🎟️ 60 pts
▮▮▯ guessed on description 2
🔥 Streak 4
halftold.<deine-domain>
```

Spoilerfrei: kein Filmtitel. Bei einer verlorenen Runde steht `✖✖✖`.

### 3.4 Später

- **Tägliche Runde**: für alle derselbe Film (Seed = Datum), mit eigenem Ticket zum Teilen. Braucht deutlich mehr Filme als die heutigen 30.
- **Streamer-Modus**: Chat rät über den Twitch-IRC mit (`!g titanic`), Streamer gegen Chat, Spoilerschutz, OBS-Ansicht `/stream`. Dazu „Erzähl's schlecht": Der Streamer erklärt selbst einen Film bescheuert, der Chat rät.
- **Community-Erklärungen**: Spieler reichen schlechte Erklärungen ein, die besten wandern in den Pool.
- Weitere Varianten nach der Regel aus Abschnitt 1. Sie werden ausgearbeitet, wenn das MVP läuft.

## 4. Design

### 4.1 Leitidee: das alte Kino

Das bestehende Design (Papier `#f6efe0`, Tinte `#1b1a17`, Akzent `#ff4d2e`, Fraunces und Space Grotesk, harte Schatten) bleibt und bekommt ein klares Motiv: **das alte Kino**. Es wirkt wie ein gedrucktes Programmheft, Abreißtickets und Leuchtbuchstaben an der Fassade.

- **Die Erklärung ist der Star**: Der Text steht groß in der Mitte, in Schreibmaschinenschrift, und erscheint Zeichen für Zeichen. Er muss sich laut vorlesen lassen, weil Streamer ihn vorlesen.
- **Leuchtbuchstaben**: Der Name „HALFTOLD" ist im Header wie eine Kinofassade gesetzt. „HALF" leuchtet ruhig, „TOLD" leuchtet auch, aber zwei seiner Birnen sind fast durchgebrannt und stottern alle paar Sekunden kurz. Dezent, nicht Disco. Das Logo kriegt den Namen selbst nur halb erzählt.
- **Runde als Ticket**: Jede Runde ist ein Kinoticket mit gestanzten Kerben und Abrisslinie. Die drei Erklärungen stehen darauf untereinander.
- **Ergebnis als Ticketstub**: Am Ende wird der Abschnitt unter der Abrisslinie zum Stub mit Filmtitel, Punkten und Stempel. Das ist der Screenshot-Moment.

### 4.2 Farben

| Token | Wert | Einsatz |
|---|---|---|
| paper | `#f6efe0` | Hintergrund (hell) |
| ink | `#1b1a17` | Text, Ränder, Schatten |
| accent | `#ff4d2e` | Fehler, Aktion, Stempel „NOPE" |
| good | `#1f8a4c` | Richtig, Stempel „ADMIT ONE" |
| neu: gold | `#e8b23a` | Punkte, Leuchtbuchstaben |
| neu: velvet | `#5b1a2a` | später: Streamer-Modus, Kinosaal-Hintergrund |

Dunkles Theme folgt `prefers-color-scheme`: Samtrot `velvet` wird dann zur Fläche, Papier zur Textfarbe, Gold für Punkte.

### 4.3 Typo

- Fraunces (Display): Logo, Filmtitel, Punktzahlen
- Space Grotesk (UI): Buttons, Labels
- Neu: JetBrains Mono für die Erklärungen

### 4.4 Feedback-Momente

- Nächste Erklärung: Die neue Zeile wird darunter getippt, die alten bleiben stehen.
- Richtig: Stempel „ADMIT ONE" in Grün, die Punkte zählen hoch.
- Falsch: Der Rateversuch wird durchgestrichen.
- Verloren: Stempel „NOPE" in Rot, die Lösung steht auf dem Stub.
- Alle Animationen respektieren `prefers-reduced-motion`.

## 5. Technik (Überblick)

- SvelteKit auf Cloudflare Workers (`wrangler.jsonc`, Worker-Name `halftold`), Deploy über `wrangler deploy` nach `bun run build`.
- Daten in `src/lib/data/movies.ts`: `id`, `title`, `year`, `descriptions` (3 Stück, dümmste zuerst).
- Kein Backend nötig. Spielstand in `localStorage` unter `halftold:v1` (alter Stand `weirdmovieguess:v1` wird übernommen).
- **Inhalte sind der Engpass**: Für die tägliche Runde braucht es Hunderte Filme. Plan: mit KI vorschreiben lassen und von Hand nachschärfen, später Community-Erklärungen.

## 6. Reihenfolge

1. MVP (Abschnitt 3.2) bauen und deployen
2. Filmpool auf 100+ erweitern
3. Tägliche Runde mit Ticket
4. Streamer-Modus mit Chat-Anbindung, dann „Erzähl's schlecht"
5. Weitere Varianten ausarbeiten
