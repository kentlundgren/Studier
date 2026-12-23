# Så tar vi fram och granskar ett poddavsnitt med AI

Arbetssättet som det såg ut för avsnittet om AI-handlingsplanen, 2026-12-23. Kent bestämmer och publicerar. Claude Code skriver underlag, mäter, transkriberar och jämför. NotebookLM skapar samtalet.

Innehåll: [arbetsgången](#arbetsgangen) · [vad transkribering är](#vad-ar) · [olika sätt](#satt) · [välja sätt](#valja) · [göra det själv](#sjalv) · [tokens och datorkraft](#tokens) · [att tänka på](#tanka) · [ordförklaringar](#ord)

<a id="arbetsgangen"></a>

## Arbetsgången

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

I det här fallet publicerades avsnittet innan utskriften var klar. Ordningen i tabellen, granska först, är den vi rekommenderar.

<a id="vad-ar"></a>

## Vad transkribering är

Att transkribera är att göra text av tal. Ett program med en **taligenkänningsmodell** lyssnar på ljudfilen i korta avsnitt och skriver ned vad den uppfattar, ofta med tidpunkter. Modellen gissar det troligaste ordet. Därför kan den höra fel, och ibland skriva meningar som aldrig sagts.

För det här avsnittet användes tre saker:

| Sak | Vad det är |
|---|---|
| `ffmpeg` | Ett fritt program för ljud och video. Version 9.0 har ett inbyggt filter för taligenkänning. Det fanns redan på datorn |
| `whisper large-v3-turbo` | Modellen, ursprungligen från OpenAI, i en komprimerad fil på 574 MB från [whisper.cpp](https://huggingface.co/ggerganov/whisper.cpp) |
| Ljudfilen | 22 minuter, M4A |

Allt kördes på den egna datorn. Claude Code startade kommandot, men det var inte Claude som lyssnade: Claude kan inte höra ljud.

<a id="satt"></a>

## Olika sätt att transkribera

| Sätt | Ljudet lämnar datorn | Kostnad | Bra att veta | Prövat av oss |
|---|---|---|---|---|
| Whisper på egen dator | Nej | Ingen avgift. Datorkraft och en stor nedladdning | Kräver ett kommando | Ja |
| [Gemini Notebook (NotebookLM)](https://support.google.com/gemininotebook/answer/16215270?hl=en) | Ja, till Google | Ingen extra avgift för den som redan använder det | Ljudfilen läggs till som källa och görs till text vid importen. M4A och svenska stöds | Nej |
| [Word, Transkribera](https://support.microsoft.com/sv-se/word/transcribe-your-recordings) | Ja, till Microsoft | Ingår i Microsoft 365, högst 300 minuter uppladdat ljud i månaden ([engelska sidan](https://support.microsoft.com/en-us/word/transcribe-your-recordings)) | Svenska stöds. Hjälpsidan anger att funktionen just nu bara finns i Word på Windows för organisationskonton, så ett privat abonnemang kanske inte räcker | Nej |
| Betaltjänst i molnet | Ja | Oftast per minut | Kan ofta skilja talare åt | Nej, och inte kontrollerat |
| Skriva ut för hand | Nej | Din tid | Säkrast, men tar flera timmar för 22 minuter | Nej |

Hjälpsidorna är lästa 2026-12-23. Villkoren kan ändras.

<a id="valja"></a>

## Vilket sätt ska jag välja?

- **Materialet får lämna datorn och det ska gå snabbt:** Gemini Notebook.
- **Materialet är känsligt** (personuppgifter, intervjuer, interna möten): Whisper på egen dator.
- **Du vill rätta texten i ett vanligt dokument** och har rätt sorts Microsoft 365-konto: Word.
- **Det handlar om några enstaka citat:** lyssna och skriv själv.

<a id="sjalv"></a>

## Göra det själv i PowerShell

Så här körs det på datorn där `ffmpeg` och modellen redan finns. Byt sökvägen efter `-i` till din ljudfil.

Gå till mappen med modellen:

```powershell
Set-Location D:\Program_Egna\whisper_modeller
```

Transkribera:

```powershell
ffmpeg -i "C:\Users\kentl\OneDrive\AI\Studier\2026_host\AI_for_chefer\NotebookLM\AI-policy_för_Skånes_vindkraftskalkyler.m4a" -vn -ac 1 -ar 16000 -af "whisper=model=ggml-large-v3-turbo-q5_0.bin:language=sv:queue=28:use_gpu=false:format=srt:destination=utskrift.srt" -f null -
```

Resultatet hamnar i `utskrift.srt` i samma mapp, en textfil med tidpunkter som går att öppna i Cursor. Räkna med ungefär lika lång tid som ljudet är.

| Del av kommandot | Betydelse |
|---|---|
| `-vn -ac 1 -ar 16000` | Bara ljud, en kanal, 16 000 mätpunkter per sekund, som modellen vill ha det |
| `language=sv` | Svenska |
| `queue=28` | Hur många sekunder ljud modellen får åt gången |
| `use_gpu=false` | Använd processorn. Med grafikkortet blev texten oanvändbar på den här datorn |
| `format=srt` | Text med tidpunkter. `text` ger bara texten |

**På en ny dator** installeras `ffmpeg` med `winget install Gyan.FFmpeg`, och modellfilen hämtas från länken ovan. Kontrollera sedan filen:

```powershell
Get-FileHash D:\Program_Egna\whisper_modeller\ggml-large-v3-turbo-q5_0.bin
```

Värdet ska vara `394221709CD5AD1F40C46E6031CA61BCE88931E6E088C188294C6D5A55FFA7E2`.

<a id="tokens"></a>

## Tokens och datorkraft

| Moment | Tokens hos Claude | Vad det kostar |
|---|---|---|
| Transkriberingen på egen dator | Inga | Processorn arbetar i drygt 20 minuter |
| Kör du kommandot själv | Inga | Samma sak |
| Claude läser utskriften | Uppskattningsvis 7 000 per genomläsning (cirka 22 000 tecken) | Del av abonnemanget |
| Claude jämför, skriver filer och svarar | Mer än själva läsningen | Del av abonnemanget |

Siffrorna är uppskattningar, inte mätningar. En lång session kostar mer per fråga, eftersom det tidigare samtalet följer med. Vill du spara: kör kommandot själv, och be sedan om jämförelsen i en ny session.

<a id="tanka"></a>

## Att tänka på

- **Prova ett kort utsnitt först.** Lägg till `-t 30` före `-i` så körs bara 30 sekunder.
- **Lita inte på utskriften.** Kontrollera namn, siffror och allt som ska citeras mot ljudet. I vår körning fanns en påhittad mening.
- **Vem som talar syns inte.** Whisper på det här sättet skiljer inte rösterna åt.
- **Tänk på vems röster det är.** Inspelningar av verkliga personer är personuppgifter. Fråga först, och välj var ljudet får behandlas.
- **Spara originalet.** Utskriften är ett arbetsmaterial, ljudfilen är källan.

<a id="ord"></a>

## Ordförklaringar

- **Modell:** en stor fil med det programmet har lärt sig, här att känna igen tal.
- **Token:** den enhet en språkmodell räknar text i, ofta en del av ett ord.
- **SHA-256:** ett digitalt fingeravtryck av en fil. Stämmer det, är filen oförändrad.
- **Grafikkort (GPU):** en processor för många beräkningar på en gång. Brukar vara snabbare, men gav fel resultat här.
- **SRT:** ett textformat för undertexter, med tidpunkter.

