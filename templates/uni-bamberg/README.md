# Vorlage: Universität Bamberg

Ein kurzes Beispieldeck auf Deutsch, das als Ausgangspunkt für eine
Vorlesung an der Universität Bamberg gedacht ist: Titelfolie mit Logo,
Agenda, drei Teile mit je einer typischen Folie, Abschlussfolie.

## Benutzen

```bash
cp -r templates/uni-bamberg ~/vorlesungen/sitzung-01
node build.js ~/vorlesungen/sitzung-01/source.md --present
```

`--present` baut die vier Ansichten, beobachtet die Datei und öffnet das
Cockpit. Ohne Logo baut die Vorlage so, wie sie ist.

## Das Logo

**Das Logo der Universität liegt nicht bei.** Es darf nicht mit psi-slides
weitergegeben werden, deshalb holt es sich jede und jeder selbst. Am besten
als SVG: Es bleibt in jeder Größe scharf und wird beim Bauen als Vektor in
die Ansichten eingebettet. Ein PNG geht auch.

Beschäftigte finden das Logo im Intranet, im Kurs „Corporate Design“ der
Universität Bamberg.

Die Website der Universität eignet sich nicht als Quelle: Dort gibt es das
Logo nur als weißes PNG mit 352×116 Pixeln für den dunklen Seitenkopf, auf
Papier unsichtbar und für eine Titelfolie zu klein.

Dann:

1. Die Datei als `assets/logo-uni-bamberg.svg` neben `source.md` legen
   (`.gitignore` hält sie aus einem Git-Repository heraus).
2. Im Kopf von `source.md` die Zeile `cover: masthead` löschen und die drei
   Zeilen `cover: above`, `cover-ratio: 24` und `cover-image: …` aktivieren.

Auf der Projektion steht das Logo dann zentriert über dem Titel,
`cover-ratio` sagt, wie viel Prozent der Folienhöhe es bekommt. Im Druck
steht es über dem Titelblock, vollständig und auf Briefkopfgröße begrenzt.

## Weiter

Die Folientypen, Direktiven und Notizen erklärt `lectures/tutorial/`,
Abbildungen `lectures/diagrams/`, Titelfolien, Trenner und Karten
`lectures/decoration/`.
