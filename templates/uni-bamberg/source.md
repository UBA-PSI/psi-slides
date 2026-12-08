---
title: Titel der Vorlesung
subtitle: Untertitel oder Thema der Sitzung
presenter: Prof. Dr. Vorname Nachname
affiliation: Lehrstuhl für …, Otto-Friedrich-Universität Bamberg
contact: vorname.nachname@uni-bamberg.de
lang: de
theme: light-blue
section: rule
cover: masthead
# Mit Logo: die Datei nach assets/logo-uni-bamberg.svg legen (README.md sagt,
# woher) und die drei Zeilen hier aktivieren, cover: masthead oben entfernen.
# cover: above
# cover-ratio: 24
# cover-image: assets/logo-uni-bamberg.svg
course: kurs-kuerzel
lecture: sitzung-01
---

## title: {#title}

## outline: Heute {#agenda}

# Worum es geht {#teil-1}

## principle: Ein Satz, der allein stehen kann {.standard #kernsatz}

**Jeder Abschnitt beginnt mit einem Satz, der für sich steht.** Auf der Folie
erscheinen nur dieser erste Satz und fett gesetzte Wendungen; der Rest dieses
Absatzes steht im Skript, also in `print.html`.

**Fett heißt hier: das kommt auf die Folie.** Was nicht fett ist, liest man
nach.

> note: Sprechernotizen stehen in einem Zitatblock, der mit „note:“ beginnt. Sie erscheinen im Cockpit (speaker.html) und in print-notes.html, nie auf der Projektion.

## definition: Begriff | Was genau gemeint ist {.standard #begriff}

**Ein Begriff ist erst dann definiert, wenn man an einem Fall entscheiden
kann, ob er zutrifft.** Die Definition gehört deshalb neben ein Beispiel.

---

**Mit `---` erscheint der nächste Teil erst auf Tastendruck.** Jede solche
Linie ist ein Klick.

## example: Ein Beispiel mit Code {.wide #beispiel}

**Code wird beim Bauen hervorgehoben, ohne Laufzeit im Browser.**

```python
def begruessung(name):
    return f"Hallo, {name}!"

print(begruessung("Bamberg"))
```

# Zusammenhänge {#teil-2}

## figure: Eine Abbildung, im Markdown gezeichnet {.wide #abbildung}

::: draw frame none
box quelle  "Ihre Notizen" at 0,0 {.tone-2}
box skript  "source.md" right of quelle gap 1.2 {.tone-3}
box sichten "vier Ansichten" right of skript gap 1.2 {.tone-2}
edge quelle -> skript
edge skript -> sichten
:::

**Die Abbildung steht als Text in der Quelle.** Im Browser lässt sie sich mit
dem Editor verschieben; die Änderung landet wieder in `source.md`.

## question: Eine Frage an den Hörsaal {.standard #frage}

**Woran merkt man, dass eine Folie zu viel Text trägt?**

::: expand Antwortskizze
Wenn der erste Satz nicht mehr allein trägt und das Publikum liest, statt
zuzuhören.
:::

# Zum Mitnehmen {#teil-3}

## statement: Merksatz {#merksatz}

**Eine Folie, ein Gedanke.**

## closing: Vielen Dank {#ende}

Fragen und Anmerkungen gern per Mail an vorname.nachname@uni-bamberg.de.
