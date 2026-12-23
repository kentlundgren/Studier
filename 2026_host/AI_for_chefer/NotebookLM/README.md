# Poddar med NotebookLM, AI101A

Här ligger underlaget för poddar i kursen [AI för chefer och ledare](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/README.md). Den senaste är avsnittet om AI-handlingsplanen i delprov 2.

## Avsnittet om AI-handlingsplanen

Uppgiften i [Canvas](https://hkr.instructure.com/courses/9408/assignments/114855) är att göra en ljudfil utifrån handlingsplanen, som kollegor kan lyssna på. Den ingår i VG och ska vara inne senast 5 januari 2027 kl. 23.59.

### Läget 2026-12-23

- [x] Handlingsplanen inlämnad ([PDF](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/Analys/delprov2/Kent_Lundgrens_AI_handlingsplan_G_04_261223.pdf))
- [x] Instruktion till NotebookLM skriven
- [x] Ljudfilen genererad ([M4A, 22 minuter, 16 MB](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/AI-policy_f%C3%B6r_Sk%C3%A5nes_vindkraftskalkyler.m4a))
- [x] Avsnittsbild och text till Spotify framtagna
- [x] Ljudfilen [transkriberad](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/transkribering-podd-handlingsplan.md) och [jämförd med planen](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/jamforelse-podd-handlingsplan.md)
- [x] [Avsnittet publicerat](https://open.spotify.com/episode/5Eq0KD2xUkIxFNaZGnWJM5) på [#AIpodd](https://open.spotify.com/show/5haU3OgZTLS2d18XySVdq0)
- [ ] Ljudfilen inlämnad i Canvas

### Så har det gått till

1. Kent lämnade in handlingsplanen och valde NotebookLM, som han har använt för poddavsnitt förut.
2. Före genereringen bestämdes lyssnare, underlag, längd, inledning och publicering. Claude Code ställde frågorna med förslag, och Kent svarade.
3. Claude Code skrev [instruktionen, kontrollistan och texterna](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/notebooklm-podd-handlingsplan-delprov2.md).
4. Kent skapade anteckningsboken i NotebookLM med PDF:en som enda källa och tog fram ljudfilen.
5. Claude Code mätte filen och hämtade, efter Kents ja, en modell för taligenkänning till den egna datorn.
6. Claude Code ritade [avsnittsbilden](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/avsnittsbild-podd-handlingsplan.png).
7. Kent publicerade [avsnittet på Spotify](https://open.spotify.com/episode/5Eq0KD2xUkIxFNaZGnWJM5). Stegen står i poddunderlaget.
8. Claude Code transkriberade filen lokalt och [jämförde den med planen](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/jamforelse-podd-handlingsplan.md). Avsnittet var då redan publicerat.

## På meta-nivå

Ett AI-verktyg skapar samtalet, ett annat hjälper till att kontrollera det, och en människa bestämmer vad som publiceras. Det är samma ordning som handlingsplanen själv föreslår: AI får hjälpa till att förklara, men någon granskar före publicering.

Tre saker har visat sig under arbetet:

- **Instruktionen styr inte allt.** Vi bad om 6–10 minuter och fick 22.
- **Claude Code kan inte höra ljudet.** Kontrollen går via en utskrift, och den kan i sin tur vara fel.
- **Ett kort prov lönar sig.** Den första utskriften, gjord med grafikkortet, blev oanvändbar. Ett försök på ett kort utsnitt visade att processorn gav rätt text.

Arbetsgången steg för steg, med vem som gör vad, står i [arbetssatt-ljudfil.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/arbetssatt-ljudfil.md).

## Filer

| Fil | Vad den är |
|---|---|
| [notebooklm-podd-handlingsplan-delprov2.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/notebooklm-podd-handlingsplan-delprov2.md) | Instruktion, inledning, kontrollista, Spotify-text och publiceringssteg |
| [transkribering-podd-handlingsplan.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/transkribering-podd-handlingsplan.md) | Maskinell utskrift av ljudfilen |
| [jamforelse-podd-handlingsplan.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/jamforelse-podd-handlingsplan.md) | Avvikelser mellan podden och planen |
| [arbetssatt-ljudfil.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/arbetssatt-ljudfil.md) | Arbetssättet, och hur man transkriberar: olika sätt, kommandot och tokens |
| [AI-policy_för_Skånes_vindkraftskalkyler.m4a](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/AI-policy_f%C3%B6r_Sk%C3%A5nes_vindkraftskalkyler.m4a) | Ljudfilen från NotebookLM |
| [avsnittsbild-podd-handlingsplan.png](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/avsnittsbild-podd-handlingsplan.png) | Bild till avsnittet, 3000 × 3000 pixlar |
| [notebooklm-prompt-ai101a-litteraturpodd.md](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/NotebookLM/notebooklm-prompt-ai101a-litteraturpodd.md) | Instruktion för en tidigare tänkt podd om kurslitteraturen |

Relaterat: [bildspelet om handlingsplanen](https://kentlundgren.github.io/Studier/2026_host/AI_for_chefer/delprov2-vindkraftskalkyler/bildspel/).

## Repo

- GitHub: <https://github.com/kentlundgren/Studier/tree/main/2026_host/AI_for_chefer/NotebookLM>
- Lokal sökväg: `C:\Users\kentl\OneDrive\AI\Studier\2026_host\AI_for_chefer\NotebookLM`
