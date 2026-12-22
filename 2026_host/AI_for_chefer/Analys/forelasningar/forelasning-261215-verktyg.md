# Föreläsning 2026-12-15: AI-verktyg och praktiska tillämpningar

**Kurs:** AI101A, AI för chefer och ledare (HKR) · **Tid:** kl. 10–12, Zoom · **Lärare:** Martin Ågren (AI-lärare, AI-konsult vid HKR, [aispecialisten.se](https://aispecialisten.se))

**Presentationen:** [AI-undervisning, 261215 Verktyg & Tillämpning](https://sites.google.com/view/ai-undervisning/presentation/261215) (hämtad 2026-12-15, sidan uppdaterades 2026-12-10)

**Underlag:** texten på presentationssidan och det som sades om lokala modeller, AutoHotkey och Projekt-funktioner i ChatGPT, Claude och Grok. Bilderna finns inte som bildfiler i repot. Det som sades muntligt utöver detta är inte nedtecknat. Under rubriken "Bonus" listar sidan bara rubriker (Fastbots, Verktyg, Agent, Tidsförlust först, Resa, Open weights), utan text, så de återges bara som rubriker.

**Ordförklaringar** märkta *(förklaring)* är tillagda och står inte på sidan.

## Så kan jag använda föreläsningen i slutuppgiften

Slutuppgiften (delprov 2) är en handlingsplan i fyra delar enligt kursens mall. Föreläsningen ger mest till **del 2, planerad AI-användning**, och en del till **del 3, åtgärdstabellen**, och **del 4, reflektionen**.

**Tabell 1. Vad föreläsningen ger till varje del av handlingsplanen** <a id="tabell-1"></a>

| Del i mallen | Det jag kan hämta från föreläsningen |
|---|---|
| 1. Verksamhet och ansvar | Ordna användningen efter fyra system: AI-assistent, AI-agent, AI-automation och automation utan AI. Då blir det tydligt vem som ansvarar när AI:n får agera själv. |
| 2. Planerad AI-användning | Verktygsval per uppgift: chattbot för text och analys, NotebookLM och Perplexity för research, Make och AutoHotkey för återkommande moment. Välj verktyg efter vilken data som får användas (se Tabell 2). |
| 3. Prioriterad åtgärdstabell | Införa stegvis: ledningsgrupp, kunniga och tekniska, entusiaster som hittar buggar och testar. Räkna med tidsförlust först. En gemensam systemprompt med några fasta regler är en billig första åtgärd. |
| 4. Reflektion som chef och ledare | Hur mycket självständighet en agent ska få är ett ledarbeslut. Sidan frågar om "computer use" är en "acceptabel risk". |

**Tabell 2. Verktyg på sidan, och vilken data de passar för** <a id="tabell-2"></a>

Kolumnen "Passar för" är min tolkning med informationsklasserna från Quiz 3 (K1 offentlig, K2 intern, K3 begränsad, K4 känslig). Klassernas exakta namn och gränser ska kontrolleras mot MSB innan de används.

| Verktyg | Vad sidan säger | Passar för (tolkning) |
|---|---|---|
| ChatGPT | Online och som skrivbordsprogram, ingen inloggning krävs | K1, och K2 med ett företagsavtal |
| Claude | Liknar ChatGPT, inloggning krävs. Claude Code nämns som populär kodagent | K1, och K2 med ett företagsavtal |
| Microsoft Copilot | Inbyggd i Microsoft 365. Sidan frågar om organisationen redan har avtal | K2, om avtalet och behörigheterna finns |
| Mistral Vibe (förut Le Chat) | Franskt bolag, "möjligtvis intressant ur ett suveränitetsperspektiv" | K1–K2, om dataplatsen är viktig |
| LM Studio och lokal inferens | Språkmodell hämtas via programmet och körs på den egna datorn | K3–K4, där datan inte får lämna organisationen |
| Skräddarsydd lösning | Leverantör sätter upp en server med flera grafikkort i organisationens egen miljö, eller en hybrid mellan lokal AI och externa API-anrop | K3–K4 i större skala |
| Gemini Notebook (NotebookLM) | Podcast, pedagogisk video och mindmap av egna källor | K1–K2, beroende på avtal |
| Perplexity | Sökmotor med AI, ingen inloggning krävs | K1 |
| Make | Plattform för AI-automationer, LLM:er via API | Beror på vilka system flödet kopplas till |
| AutoHotkey | Globala kortkommandon i Windows, "prompta går snabbt" | Själva verktyget hanterar ingen data. Det som klistras in styrs av klassen på prompten |

*(förklaring)* **Inferens** är att köra en färdig modell för att få svar. **Suveränitet** betyder här att data och teknik hålls under egen eller europeisk kontroll. **API-anrop** är när ett program ber en tjänst om ett svar.

## Fyra system som ofta blandas ihop

Sidan visar skillnaden som flöden.

**Tabell 3. AI-assistent, AI-agent, AI-automation och automation utan AI** <a id="tabell-3"></a>

| System | Flöde enligt sidan | Vad det betyder för ansvaret (min tolkning) |
|---|---|---|
| AI-assistent | Chatt + verktyg för uppgifter | Människan styr varje steg och granskar svaret |
| AI-agent | Input → autonomt steg → autonomt steg → mål | Människan anger målet. Stegen på vägen går inte alltid att granska i efterhand, så man behöver bestämma var en människa ska titta |
| AI-automation | Trigger → regel → AI → regel → slut | AI:n är en del i ett fast flöde. Reglerna runt den sätter gränserna |
| Automation utan AI | Trigger → regel → regel → slut | Helt förutsägbar. Kan ändå skrivas med hjälp av generativ AI, till exempel som py-fil eller BAT-fil som uppdaterar alla WinGet-baserade appar |

Sidans poäng är att det är fyra olika sorters system. Ju längre till höger i tabellen, desto mindre granskar en människa löpande, och desto viktigare blir att bestämma vad som sker innan flödet startar.

## ChatGPT-funktioner som visades

Sidan säger att liknande funktioner ofta finns i andra chattbottar.

**Tabell 4. Funktioner i ChatGPT** <a id="tabell-4"></a>

| Funktion | Vad sidan säger | Möjlig användning i handlingsplanen |
|---|---|---|
| Reglage för resonemangsnivå | Väljer nivå, hastighet och modell, till exempel instant eller Extra High | Låg nivå för utkast, hög för analys som granskas |
| Work-läge | ChatGPT agerar som autonom agent och fattar egna beslut mot ett mål | Se Tabell 3. Kräver tydlig gräns för vad agenten får göra |
| Projekt-assistent | Anpassad assistent per projektmapp med eget beteende, information och kommandon | Ett projekt per kalkylfall, med fasta instruktioner |
| Deep research | Söker online och i uppladdad fil och skapar en rapport | Underlag för omvärldsbevakning. Källorna behöver kontrolleras |
| Intern webbläsare | Work-läge ser det man ser och agerar på sidor, kräver skrivbordsprogrammet | Hög risk, se "computer use" |
| Schemalagda aktiviteter | Till exempel "AI-nyheter varje dag" inifrån en projektmapp | Återkommande bevakning |
| Dot(s) | Proaktiv agent som kan aktivera sig själv, via ChatGPT Business | Läraren använder den via ChatGPT Business. Kan väcka frågan om vem som ansvarar när den agerar själv |
| Skills | Återanvändbara instruktioner, kombineras med projekt-assistent | Standardiserade arbetssätt som kan delas |
| Plugins | Kopplar på Drive, Gmail och Kalender, med val mellan läs och skriv | Åtkomst är ett riskbeslut: börja med läsrättighet |
| Computer use | Kräver att man slår på "Any app". Sidan frågar: acceptabel risk? | Exempel på en funktion som en chef behöver ta ställning till |
| Sites | Enkel webbapp eller webbplats som hostas hos OpenAI | Prototyper, inte kalkyler som beslut bygger på |
| Workspace agents | Delas med kollegor, unika plugins, kan anropas av Make | Kräver en ansvarig för agenten |
| Codex-läge | Kodagent, jämförs med Codex-tillägget i VS Code, plugins för GitHub och GitLab | Hjälp att skriva och testa kalkylkod |

## Systemprompt: regler och kommandon

Sidan visar en mall med regler som en chattbot ska följa i varje ny chatt, och en lista med kommandon som börjar med `--`. Mallen får kopieras.

**Några regler som kan användas som fasta organisationsregler:**

- Efter en sökning på nätet ska svaret börja med "I searched online". Det visar läsaren när svaret bygger på källor och när det inte gör det.
- Matematik ska alltid räknas med Python, inte med språkmodellens egen uträkning. Det hör ihop med att generativ AI är induktiv (se Quiz 3 och föreläsningen 1 december).
- Telefonnummer ska börja med +46, med klickbar länk.
- En viktig regel kan åsidosättas om uppgiften kräver det: "en mening" gäller inte när flera meningar ska översättas.

**Kommandon på sidan** (urval): `--short` (högst en mening), `--cot` (steg för steg och en slutsats), `--www` (flera pålitliga webbplatser, med länk), `--q` (ordagrant citat ur källan), `--tell` (säg vad som ska ändras, skriv inte om texten), `--table`, `--ul`, `--swe`, `--eng`, `--grammar`, `--spell`, `--link`, `--url`, `--date`, `--commands`.

Kommandona kan läggas som textgenvägar i AutoHotkey (hotstrings), så att `--short` skrivs ut var som helst i Windows. Kommandon har högsta företräde om de krockar med andra instruktioner.

## Så kopplar jag det till mina vindkraftskalkyler

- **Räkna i fasta regler, låt AI skriva runt.** Kalkylens formler, som elproduktion gånger elpris, ska ligga i vanlig kod eller Excel. Generativ AI kan hjälpa till att skriva koden och förklara resultatet, men räknar inte själv (regeln om Python ovan). Det motsvarar flödet "automation utan AI" i Tabell 3.
- **Ett AI-steg mitt i ett fast flöde.** Exemplet från Make (WordPress-inlägg som trigger, en språkmodell kortar ner texten, ett LinkedIn-inlägg som slut) kan översättas till en kalkyl: nya indata → fast beräkning → AI skriver en förklaring i klartext → människan granskar innan den används.
- **Verktyg efter datans klass.** Kalkylerna bygger mest på offentliga uppgifter och egna antaganden (K1). Då räcker en vanlig chattbot. Kommer interna eller känsliga uppgifter in, byt till ett verktyg med avtal eller en lokal modell.
- **Stegvis införande för åtgärdstabellen.** Börja med de kunniga och intresserade, låt dem hitta fel, och räkna in att de första veckorna går åt till att lära sig verktyget.

## Bilderna en rad var

1. Info om föreläsningen: inspelad, digital hand för frågor, chatten läses inte, två timmar med rast.
2. AI-lärare Martin Ågren: legitimerad lärare med behörighet i AI, arbetar vid HKR, 85 hp AI-studier.
3. Martins LinkedIn: [linkedin.com/in/martin-agren-stockholm](https://www.linkedin.com/in/martin-agren-stockholm), med ett meddelande när man lägger till honom.
4. Agenda: AI-verktyg, paus, funktionalitet i ChatGPT, frågor och diskussion.
5. Paus, tio minuter.
6. Frågor och diskussion, med bonusrubrikerna Fastbots, Verktyg, Agent, Tidsförlust först, Resa och Open weights.
7. Tips: videon går att spola fram till 08:10.
8. Exempel på arbetsflöde på en "MF-avdelning" (förkortningen förklaras inte på sidan): generera innehåll till webbplatsen med en skill som översätter en ny webbsida från svenska till engelska.

## Källor

- Ågren, M. (2026) *AI-undervisning, 261215 Verktyg & Tillämpning* [Google Sites]. Tillgänglig: [https://sites.google.com/view/ai-undervisning/presentation/261215](https://sites.google.com/view/ai-undervisning/presentation/261215) (Hämtad 2026-12-15). *(Föreläsningens egen presentation. Bär alla uppgifter om verktyg, funktioner, systemprompt och kommandon.)*
- Ågren, M. (u.å.) *AI-specialist Martin Ågren i Stockholm* [webbplats]. Tillgänglig: [https://aispecialisten.se](https://aispecialisten.se) (Hämtad 2026-12-15). *(Lärarens egen webbplats, visar vem som föreläser.)*
