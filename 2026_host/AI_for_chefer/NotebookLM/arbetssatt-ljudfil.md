# Så tar vi fram och granskar ett poddavsnitt med AI

Arbetssättet som det såg ut för avsnittet om AI-handlingsplanen, 2026-12-23. Kent bestämmer och publicerar. Claude Code skriver underlag, mäter, transkriberar och jämför. NotebookLM skapar samtalet.

| Steg | Vad som händer | Vem | Vad det ger |
|---|---|---|---|
| 1. Fastställ källan | Den [inlämnade handlingsplanen](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/Analys/delprov2/Kent_Lundgrens_AI_handlingsplan_G_04_261223.pdf) blir enda källa | Kent | Samtalet kan kontrolleras mot ett dokument |
| 2. Besluta om ramarna | Lyssnare, längd, inledning och publicering, som frågor med förslag | Claude frågar, Kent väljer | Besluten är tagna före genereringen |
| 3. Skriv instruktionen | Vad samtalet ska ta upp och vad det inte får påstå | Claude | [Poddunderlaget](notebooklm-podd-handlingsplan-delprov2.md) |
| 4. Generera | Ljudöversikt i NotebookLM | Kent | En ljudfil, 22 minuter |
| 5. Mät | Längd, format och volym med ffmpeg | Claude | Längre än de 6–10 minuter vi siktade på |
| 6. Transkribera lokalt | Modellen whisper large-v3-turbo på den egna datorn, kontrollerad med SHA-256 | Claude, efter Kents ja | En utskrift med tidpunkter |
| 7. Granska | Utskriften jämförs med planen | Claude | En lista över ställen att lyssna på |
| 8. Lyssna | De utpekade ställena och helheten | Kent | Beslut: publicera eller generera om |
| 9. Publicera | Spotify och sedan Canvas | Kent | Ett avsnitt och en inlämning |

## Vad vi har lärt oss

- **Claude kan inte höra.** Allt om innehållet går via en utskrift.
- **Titta på utskriften tidigt.** Med grafikkortet blev den full av fel ord och upprepningar. Med bara processorn blev de första 56 sekunderna i stort sett felfria. Det märktes genom att prova ett kort utsnitt på båda sätten innan hela filen kördes om.
- **En utskrift är inte facit.** Namn och facktermer kan höras fel. Det som ser fel ut kontrolleras mot ljudet.
- **Instruktionen styr inte allt.** Vi bad om 6–10 minuter och fick 22.
