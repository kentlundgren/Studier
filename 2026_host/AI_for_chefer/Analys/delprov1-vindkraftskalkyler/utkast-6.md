# AI inventering

**Undertitel:** analys av ett tillämpningsområde för AI: AI-stödd utveckling av ekonomiska kalkyl- och beslutsverktyg  
**Fall:** Vindkraftskalkyler, från projektörsperspektiv till flera aktörsperspektiv  
**Kurs:** AI för chefer och ledare, AI101A, Högskolan Kristianstad, delprov 1 (uppgift 1), 1,5 hp, HT 2026  
**Författare:** Kent Lundgren  
**Status:** Utkast 6. 5c med ändringar efter granskning av ChatGPT och Grok. Avsedd som inlämningsversion efter Kents genomläsning.

## Sammanfattning

Rapporten inventerar hur generativ AI kan hjälpa Skånes vindkraftsakademi, en ideell förening, att ta fram och förklara kalkyler för vindkraftens ekonomi. Den nya lagen om intäktsdelning från vindkraftsanläggningar (2026:1113) kan ge många närboende ersättning, och frågorna kommer till föreningen. Frågan är hur AI kan bidra till kalkyler som vilken styrelseledamot som helst kan använda och förklara, och vilka risker och vilket ansvar som följer. Inventeringen följer Modlitbas kartläggning av nuläget och går igenom en process på djupet.

Två användningar granskas. Den första är kalkylscenarier för projektören: AI hjälper till att utveckla kod och förklaringar, och kalkyler har redan utvecklats på det sättet. Den andra är att analysera och förklara regler och aktörers perspektiv, vilket har prövats i en bloggtext om intäktsdelning. Ett AI-lager med förklaringar och en källanknuten frågeguide är idéer. Jag placerar arbetet på trappsteget utforskare, på väg mot utövare.

Nyttan är att fler antaganden och konsekvenser blir synliga i ett gemensamt underlag. Risken är att AI ändrar eller hittar på siffror, eller att en tolkning presenteras som gällande regel. Jag bedömer att kalkylerna inte är högrisk enligt AI-förordningen. Skyddet ska bygga på att beräkningarna ligger i en kontrollerbar kalkyl och att förklaringarna granskas av en ekonom och en jurist före publicering.

I en ideell förening handlar ledarskapet om att ge utrymme att pröva och samtidigt sätta en tydlig gräns före publicering. Jag rekommenderar att dokumentera vad AI bidrog med i varje kalkylversion och att införa en kontrollista för formler, antaganden och källor.

## Ämnesord

Generativ AI, ekonomiska kalkyler, beslutsstöd, vindkraft, verksamhetsstyrning, modellrisk.

## 1. Förberedelse: Verksamhet och Ansvar

Frågor om vindkraftens ekonomi kommer till Skånes vindkraftsakademi från medlemmar, intressenter och närboende. Med de nya reglerna om intäktsdelning kan vem som helst bli berörd av ersättning till närboende, och vilken styrelseledamot som helst ska kunna svara med en kalkyl som går att förklara och granska. **Frågan som inventeringen ska besvara:** hur kan generativ AI bidra till sådana kalkyler, och vilka risker och vilket ansvar följer med?

### Beskriv din verksamhet kort

Jag arbetar som controller med ekonomistyrning och analys av konkurrenskraft, vilket också var temat i min licentiatavhandling ([Lundgren, 1998](https://portal.research.lu.se/en/publications/f%C3%B6rnyelsebara-energib%C3%A4rares-nuvarande-och-framtida-konkurrenskraf/)). Jag är dessutom styrelsesuppleant i Skånes vindkraftsakademi ([Skånes vindkraftsakademi, u.å.b](https://skanesvindkraftsakademi.se/om-oss/styrelsen-kansli/)), ett regionalt forum för vindkraftsfrågor som bildades 2009. Rapporten är min egen analys och uttrycker inte akademins ståndpunkt.

Som fall använder jag en lönsamhetskalkyl för vindkraft som jag har utvecklat i flera steg. Den tidiga kalkylen utgick från projektörens ekonomi ([Lundgren, 2025](https://kentlundgren.se/kalkyler/vindkraftskalkyl.html)). Den nyare versionen, *Vindkraftens ekonomi – fem perspektiv*, är ett utkast och visar ekonomin för projektören, markägaren, kommunen, andelsägare och närboende ([Lundgren, 2026a](https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl.html)).

### Identifiera ansvar

I dag är jag kalkylernas enda användare, ägare och förvaltare, och jag granskar kod och resultat. Tanken är att akademin i framtiden ska kunna använda kalkylerna, och inventeringen är ett led i att göra det möjligt. Det kräver att akademin tar ansvar för att de räknar rätt, vilket jag inte kan besluta om ensam: verksamhetsledaren beslutar på styrelsens uppdrag vad som läggs på akademins hemsida.

### Enhet, process eller tjänst

Jag inventerar en enda process: kommunikationen om vindkraftens ekonomi, generellt och vid lokala etableringar. Fokus är hur generativ AI kan hjälpa när kalkyl- och beslutsverktyg byggs, förbättras och förklaras.

Som huvudexempel har jag valt ersättning till ägare av bostadsbyggnader nära vindkraftsanläggningar enligt [lag (2026:1113) om intäktsdelning från vindkraftsanläggningar](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20261113-om-intaktsdelning-fran_sfs-2026-1113/), som trädde i kraft den 1 juli 2026. Jag har gjort en prototyp för den planerade vindparken Långhult ([Lundgren, 2026d](https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl_langhult.html)) med uppgifter ur en konsultrapport ([Kaufmann & Westander, 2026](https://fredolsenrenewables.com/media/1gpjqw0l/pm-intaektsdelning-vindpark-laanghult_gislaved.pdf)). Parken har ännu inte fått tillstånd ([Fred. Olsen Renewables, u.å.](https://fredolsenrenewables.com/all-projects/laanghult/)), så prototypen är ett räkneexempel. Konsulterna uppskattar att cirka 200 bostadsbyggnader (20 verk, 132 MW) tillsammans får cirka 3,6 miljoner kronor per år vid ett elpris på 50 öre per kWh.

### Metod och underlag

Arbetet är mitt eget initiativ, utan styrelsebeslut, men öppet och utan personuppgifter. Underlaget är mina egna kalkylversioner, lagtexten, konsultrapporten och bloggtexten som redovisas här och i kapitel 2. En användning räknas som prövad när jag har använt AI i arbetet och resultatet finns i en publicerad kalkyl eller text, annars som idé. Bedömningarna av nytta, effekt och ansträngning är mina egna och kvalitativa.

**AI-deklaration.** Jag använder generativ AI genom Claude, ChatGPT och AI-stöd i Cursor för struktur, textutkast, språklig bearbetning, källsökning och förslag till analys. Jag bidrar med erfarenheter, sakuppgifter och bedömningar och granskar ändringarna. Jag arbetar enligt den process jag kallar Claude-kompassen ([Lundgren, 2026e](https://kentlundgren.github.io/AI-teknik/AI_modeller/Claude/olika_Claude_modeller/#claude)). AI föreslår, bygger och testar, medan jag granskar, bestämmer och publicerar och ansvarar för innehållet. Utkastet har även granskats av ChatGPT och Grok, och jag har själv bedömt vilka synpunkter som ska med.

## 2. Kartläggning av AI-användning

[Modlitba (2025, s. 73–79)](https://www.nok.se/titlar/laromedel-b2/vad-fan-ska-vi-med-ai-till/4fca71ea-b8d7-4940-871a-332c9dc68acf) beskriver kartläggning av nuläget som första steget i en AI-transformation, med fem områden: AI-användningar, kompetens och resurser, data och infrastruktur, affärsmål samt kultur och mognad. Jag använder dem som lins. Användningar och mognad redovisas i det här kapitlet, affärsmål i kapitel 3, data i kapitel 4, kompetens och resurser i kapitel 5 och kultur i kapitel 7.

### Lista användningar

1. **Att utveckla och förklara kalkylscenarier för projektören.** AI hjälper till med kod och förklaringar utifrån kalkylens formler, indata och antaganden, så att ett ändrat antagande, till exempel elpris, ger ett synligt utslag i lönsamheten. Prövad. Idé: ett AI-lager med förklaringar för olika användare.
2. **Att analysera och förklara juridiska regler och aktörers perspektiv.** AI hjälper till att strukturera källor och skilja gällande regel från antagande och förslag. Prövad i bloggtexten om intäktsdelning ([Lundgren, 2026c](https://controllerutangranser.wordpress.com/2026/11/11/besked-fore-beslut-att-forbattra-intaktsdelningen-fran-vindkraft-till-narboende/)). Idé: en källanknuten frågeguide för närboende och projektörer.

### Bedöm mognad

Del 1a (kalkylutveckling) och 2a (regelanalys och bloggtext) är prövade i eget arbete. Del 1b (AI-lager), 2b (frågeguide) och 2c (återkommande eller automatiserad tjänst) är idéer. Enligt Modlitbas trappmodell (2025, s. 79–81) står jag på steget utforskare och är på väg mot utövare.

## 3. Enkel Inventeringstabell

### Nyttobedömning

I fall 1 kan AI-stödet tydliggöra sambandet mellan antagande, beräkning och resultat. I fall 2 kan det förklara vad en regel betyder för olika aktörer.

Modlitba (2025, s. 83–86) föreslår att idéer sorteras efter effekt och ansträngning. Effekt är här ökad förståelse och granskningsmöjlighet, ansträngning är tid, kunskap, granskning och risk.

| Del | Effekt | Ansträngning | Ruta |
|---|---|---|---|
| 1a. Kalkylutveckling | Hög för mitt arbete | Låg | **Ja** |
| 1b. AI-lager med förklaringar | Potentiellt hög | Medel till hög | **Kanske**: i etapper |
| 2a. Regelanalys och bloggtext | Medel till hög | Låg till medel | **Ja** |
| 2b. Frågeguide | Hög om den används | Hög | **Kanske**: i etapper |
| 2c. Automatiserad tjänst | Oklar | Mycket hög: backend, databas, rättsliga risker | **Nej**, tills vidare |

Processen är strategiskt viktig för akademin, som vill belysa tekniska, ekonomiska och lokala aspekter på ett balanserat sätt ([Skånes vindkraftsakademi, u.å.a](https://skanesvindkraftsakademi.se/)). En kalkyl som flera parter kan granska stärker förtroendet, och om föreningen kan ta över kalkylerna hänger kunskapen inte bara på mig.

| AI användning | Syfte | Data | Ansvarig | Risk/Åtgärd |
|---|---|---|---|---|
| 1. Kalkylscenarier för projektören | Göra effekten av ändrade antaganden begriplig | Formler, indata, antaganden, tidigare versioner. Inga personuppgifter | Jag granskar och förvaltar | Risk: AI ändrar eller hittar på siffror. Åtgärd: beräkning i en kontrollerbar kalkyl, jämförd med äldre versioner |
| 2. Regler och aktörsperspektiv | Skilja regel från antagande och förslag | Rättskällor ([SFS 2026:1113](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20261113-om-intaktsdelning-fran_sfs-2026-1113/)), bloggtexten | Jag väljer källor och granskar tolkningar | Risk: tolkning presenteras som regel. Åtgärd: visa källornas datum, skilj regel från förslag |

## 4. Risk, Juridik och Etik

### Risknivå

Fler perspektiv ger fler antaganden och samband, och en avancerad presentation kan få resultat att se säkrare ut än vad underlaget medger. AI-förordningen ([Europaparlamentet och Europeiska unionens råd, 2024](https://data.europa.eu/eli/reg/2024/1689/oj)) delar in AI efter risk, och bilaga III räknar upp högriskanvändningarna, till exempel rekrytering och prövning av rätten till offentliga förmåner. Kalkylerna är vanliga beräkningsverktyg: AI har använts för att utveckla dem, men de är webbsidor utan koppling till någon AI-funktion eller backend. Varken utvecklingsstödet eller ett framtida AI-lager (del 1b) motsvarar något högriskområde i bilaga III, eftersom kalkylerna visar hur antaganden och regler påverkar aktörers ekonomi och inte fattar beslut om enskilda personer. Jag bedömer därför att de inte är högrisk. Enligt artikel 50.4 ska AI-genererad text som publiceras för att informera allmänheten märkas, om inte en person har granskat den och har redaktionellt ansvar. Det blir aktuellt om AI-genererade förklaringar publiceras, och de ska därför granskas av en ekonom och en jurist före publicering, och kalkylen ska visa vem som ansvarar.

Regeringens AI-strategi ([Regeringskansliet, 2026](https://www.regeringen.se/informationsmaterial/2026/02/sveriges-ai-strategi/)) är inte bindande men anger att den som använder AI ansvarar för både avsiktliga och oavsiktliga konsekvenser (s. 15). Skyddet behöver därför byggas in av mig: synliga antaganden, källdatum och granskade förklaringar.

### Data och integritet

I dag är kalkylen en webbsida utan databas, så inga personuppgifter lagras. Får den en backend, till exempel för användarkonton, måste personuppgifter skyddas enligt dataskyddsförordningen ([Europaparlamentet och Europeiska unionens råd, 2016](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:32016R0679), artikel 32), och det behöver avgöras innan något byggs. Även det en AI-modell läser i mina filer skickas till leverantören, och hur det används beror på avtalet ([Anthropic, u.å.](https://code.claude.com/docs/en/data-usage)). Personuppgifter bör därför inte läggas in i filer som AI läser, och inte heller annat som ännu inte är offentligt, till exempel antaganden och underlag som inte har publicerats. Villkoren för lagring och modellträning skiljer sig mellan tjänster och abonnemang och behöver kontrolleras för var och en.

### Etik

Den största etiska risken är att ett uträknat belopp tas för ett besked. Förklaringarna skiljer därför mellan gällande regel, antagande och mina egna förslag, och resultaten redovisas som uppskattningar.

### Mänsklig kontroll

Jag kontrollerar projektörsdelen av den nya kalkylen genom att jämföra den med den äldre ([Lundgren, 2025](https://kentlundgren.se/kalkyler/vindkraftskalkyl.html)), som bygger på ännu äldre kalkyler, så att jag ser att den räknar på samma sätt. Det visar att de räknar lika, inte att den äldre är felfri. Kontrollen har tre delar: formler och kod, antaganden mot källorna och juridisk granskning av förklaringarna. Genomförd är jämförelsen för projektörsdelen, och ingen annan än jag har granskat kalkylerna. Kalkylen i fall 2 har jag ännu inte granskat, och juristgranskningen återstår.

### Stoppsignal

AI ska inte avgöra någons rätt till ersättning, och det ska framgå i kalkylen. En tjänst med inloggning (del 2c) kräver att stoppsignaler och dataskydd finns på plats först.

## 5. Kompetens och Styrning

### AI-kompetens

Artikel 4 i AI-förordningen kräver åtgärder som stöder AI-kunnigheten hos dem som arbetar med AI. För en liten förening räcker små åtgärder: en ekonom granskar kalkylen, en jurist regelförklaringarna, och granskarna känner till vanliga AI-fel som påhittade siffror.

### Styrning

Erfarenheterna kan bli en enkel AI-policy med ramar för data, granskning och publicering, förankrad hos verksamhetsledaren och ordföranden.

### Ledningsfråga

Ska kalkylerna ligga på akademins hemsida behöver jag som ledare få tre saker beslutade och förankrade hos verksamhetsledaren och styrelsen. Den första är ansvaret vid fel: vem tar emot en felrapport, vem rättar, och hur meddelas användarna att en kalkyl har ändrats. Datum för senaste ändring och versionsnummer ska framgå tydligt i kalkylen. Den andra är vem som får föreslå och göra ändringar, vem som kontrollerar dem och när en uppdatering är säker nog att publicera. Den tredje gäller inloggning: ska användare skapa egna konton och spara egna kalkyler måste dataskyddet vara löst innan det byggs.

### Dokumentation

Inventering, riskbedömning och ansvarsfördelning sparas i samma Git-repo som kalkylerna.

## 6. Slutsats och prioriterad handlingsplan i korthet

Generativ AI har hittills hjälpt mig att bygga och förklara kalkylerna och att analysera den nya lagen i en bloggtext. Idéerna, ett AI-lager och en frågeguide, kan ge störst nytta men kräver mest granskning och dataskydd. Därför rekommenderar jag att åtgärderna nedan tas före en publicering på akademins hemsida. Den fullständiga handlingsplanen görs i delprov 2.

| Prio | Åtgärd | Motivering | Ansvarig | Första steg | Uppföljning |
|---|---|---|---|---|---|
| 1 | Dokumentera vad AI bidrog med i varje kalkylversion | Strategin lyfter transparens och spårbarhet (Regeringskansliet, 2026, s. 13) | Jag | En notering per version i versionshistoriken | AI-bidrag kan särskiljas från egna beslut |
| 2 | Kontrollista för formler, antaganden, källor och AI-genererad kod | Användaren ansvarar för konsekvenserna (Regeringskansliet, 2026, s. 15) | Jag, med ekonom och jurist som granskare | Utgå från jämförelsen med äldre kalkyler: listan tar upp formler, antaganden med källa, AI-genererad kod och förklaringar | Listan är ifylld och sparad före varje publicering |
| 3 | Välj nästa utvecklingssteg efter användarbehov och risk | Ett AI-lager och en frågeguide kräver granskning och dataskydd | Jag, förankrat hos verksamhetsledaren | Fråga akademin vilka användare och frågor kalkylen ska besvara | Beslut i styrelsen |

## 7. Individuell reflektion

Att använda färdiga generativa AI-verktyg kräver mer eget arbete än ordet ”användare” antyder. Jag behöver utveckla och underhålla instruktioner i filer som CLAUDE.md och skills och utforma rutiner för granskning. Med McKinseys indelning, som Modlitba (2025, s. 87) hänvisar till, tolkar jag mitt arbetssätt som en kombination av taker och shaper: jag använder befintliga modeller men anpassar hur de ingår i mitt arbete ([McKinsey & Company, 2023](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/technologys-generational-moment-with-generative-ai-a-cio-and-cto-guide)).

I en ideell förening kan ingen beordra någon att använda AI på ett visst sätt. Ledarskapet blir i stället att skapa utrymme och trygghet att pröva. Utan gemensamma ramar kan varje ledamot göra på sitt sätt, och fel upptäcks sent. Som ledare skulle jag därför vilja ha tre saker: en enkel regel om vem som granskar innan något publiceras, att ledamöterna delar vad de har provat och vad som gick fel, och en tydlig gräns, nämligen att AI får testas fritt så länge resultatet inte publiceras eller påverkar enskilda.

Inventeringen har lärt mig två saker. Data är svårare än koden: AI kan skriva och förklara en kalkyl, men var gränsen går för vad en modell får läsa kräver ett eget ställningstagande varje gång. Och beräkningen ska ligga i en kalkyl som går att kontrollera, inte i ett AI-svar.

## Referenser

Anthropic (u.å.) *Data usage* [dokumentation för Claude Code]. Tillgänglig på: https://code.claude.com/docs/en/data-usage (Hämtad: 3 december 2026). (*Anthropics beskrivning av vilka data Claude Code skickar, hur länge de sparas och när de används för träning, skilt för privatkunder och företagsavtal.*)

Europaparlamentet och Europeiska unionens råd (2016) *Förordning (EU) 2016/679 om skydd för fysiska personer med avseende på behandling av personuppgifter och om det fria flödet av sådana uppgifter och om upphävande av direktiv 95/46/EG (allmän dataskyddsförordning).* Europeiska unionens officiella tidning, L 119, 4 maj. Tillgänglig på: https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:32016R0679 (Hämtad: 18 november 2026). (*EU:s dataskyddsförordning, allmänt kallad GDPR, i den lydelse som antogs 2016. Artikel 4.1 definierar personuppgift, artikel 25 anger inbyggt dataskydd och artikel 32 kräver lämpliga tekniska och organisatoriska säkerhetsåtgärder, bland annat kryptering; används för att visa att personuppgifter måste skyddas om kalkylen får en backend.*)

Europaparlamentet och Europeiska unionens råd (2024) *Förordning (EU) 2024/1689 om harmoniserade regler för artificiell intelligens (AI-förordningen).* Europeiska unionens officiella tidning, L 2024/1689. Tillgänglig på: https://data.europa.eu/eli/reg/2024/1689/oj (Hämtad: 11 november 2026). Konsoliderad lydelse 27 juli 2026: [https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:02024R1689-20260727](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:02024R1689-20260727) (Hämtad: 16 november 2026). (*EU:s rättsakt för den rättsliga analysen; artikel 4 används för kopplingen mellan AI-kunnighet, användningssammanhang och berörda personer, artikel 40 för harmoniserade standarder, artikel 50 för transparens och bilaga III för högriskområdena. Tillämpningen på kalkylarbetet är min egen reflektion.*)

Fred. Olsen Renewables (u.å.) *Långhult* [projektsida]. Tillgänglig på: https://fredolsenrenewables.com/all-projects/laanghult/ (Hämtad: 18 november 2026). (*Bolagets beskrivning av vindparken: högst 20 verk med 270 meters totalhöjd, delområdena Långhult och Lunnarsbo, tillståndsansökan till Länsstyrelsen i juni 2025.*)

Kaufmann, W. & Westander, H. (2026) *Intäktsdelning och ersättningar: Vindpark Långhult. En samlad bild av ersättning till och intäktsdelning med Gislaveds kommun, den lokala bygden och närboende.* Westander Klimat och Energi, 20 april. Tillgänglig på: https://fredolsenrenewables.com/media/1gpjqw0l/pm-intaektsdelning-vindpark-laanghult_gislaved.pdf (Hämtad: 17 november 2026). (*Konsultrapport på 20 sidor som ligger på Fred. Olsen Renewables webbplats. Uppskattar ersättningen till kommun, bygd och närboende vid vindparken Långhult med regeringens proposition som underlag, före lagens beslut; används som exempel på en befintlig beräkning av ersättning till närboende.*)

Lundgren, K. (1998) *Förnyelsebara energibärares nuvarande och framtida konkurrenskraft: föreställningar om konkurrenskraft.* Licentiatavhandling, Lunds universitet. https://doi.org/10.13140/RG.2.2.19213.23528. (*Bakgrund till Kents miljöekonomiska perspektiv.*)

Lundgren, K. (2025) *Vindkraftskalkyl* [interaktiv kalkyl]. Tillgänglig på: https://kentlundgren.se/kalkyler/vindkraftskalkyl.html (Hämtad: 11 november 2026). (*Senare kalkylversion som används för att följa modellens utveckling.*)

Lundgren, K. (2026a) *Vindkraftens ekonomi – fem perspektiv* [interaktivt verktyg]. Tillgänglig på: https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl.html (Hämtad: 11 november 2026). (*Fallmaterial för den nyare kalkylen med flera aktörsperspektiv.*)

Lundgren, K. (2026c) ‘Besked före beslut: att förbättra intäktsdelningen från vindkraft till närboende’. Blogginlägg, 11 november. Tillgänglig på: https://controllerutangranser.wordpress.com/2026/11/11/besked-fore-beslut-att-forbattra-intaktsdelningen-fran-vindkraft-till-narboende/ (*Författarens analys och förbättringsförslag, framtagen tillsammans med generativ AI. Används som fallmaterial, inte som primärkälla för gällande rätt eller belägg för observerade ersättningseffekter.*)

Lundgren, K. (2026d) *Vindkraftskalkyl, fall Långhult* [interaktiv kalkyl]. Version 2026-11-05. Tillgänglig på: https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl_langhult.html (Hämtad: 17 november 2026). (*Prototyp som räknar projektets ekonomi och närboendes ersättning för vindparken Långhult med uppgifter ur Kaufmann & Westander (2026); varje tal är märkt med källa eller som antagande.*)

Lundgren, K. (2026e) *Claude-kompassen: hur jag jobbar med Claude, Cursor och GitHub* [webbsida]. Publicerad 29 juli. Tillgänglig på: https://kentlundgren.github.io/AI-teknik/AI_modeller/Claude/olika_Claude_modeller/#claude (Hämtad: 18 november 2026). (*Min egen beskrivning av arbetsprocessen i fyra faser, från kravdokument till publicering, som jag följer oavsett AI-modell; används som underlag för metodbeskrivningen.*)

McKinsey & Company (2023) *Technology’s generational moment with generative AI: A CIO and CTO guide*. 11 juli. Tillgänglig på: https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/technologys-generational-moment-with-generative-ai-a-cio-and-cto-guide (Hämtad: 16 november 2026). (*Artikeln som Modlitba (2025, s. 87) hänvisar till för indelningen taker, shaper och maker; används för reflektionen om anpassning av AI-arbetssätt och integration, som inte förutsätter modellträning.*)

Modlitba, P. (2025) *Vad fan ska vi med AI till? Affärsutveckling & innovation med AI*. 1 uppl. Stockholm: Natur & Kultur. E-bok (Epub3), ISBN 9789127470422. Tillgänglig på: https://www.nok.se/titlar/laromedel-b2/vad-fan-ska-vi-med-ai-till/4fca71ea-b8d7-4940-871a-332c9dc68acf (Hämtad 2026-11-16). (*Kursbok; kapitel 2 beskriver en AI-resa som börjar med kartläggning av nuläget och val av ett första användningsområde, och används som ram för inventeringen. Populär facklitteratur, inte en forskningsöversikt.*)

Regeringskansliet (2026) *Sveriges AI-strategi.* Publicerad 20 februari 2026, uppdaterad 26 februari 2026. Tillgänglig på: https://www.regeringen.se/informationsmaterial/2026/02/sveriges-ai-strategi/ (Hämtad: 16 november 2026). (*Regeringens strategiska inriktning för AI, med bilagan Handlingsplan för Sveriges AI-strategi. Anger riktning, inte bindande regler; används för att sätta kalkylarbetet i ett nationellt sammanhang.*)

SFS 2026:1113. *Lag om intäktsdelning från vindkraftsanläggningar.* Tillgänglig på: https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20261113-om-intaktsdelning-fran_sfs-2026-1113/ (Hämtad: 11 november 2026). (*Primärkälla för rapportens konkreta exempel om intäktsdelning till närboende.*)

Skånes vindkraftsakademi (u.å.a) *Skånes vindkraftsakademi* [webbplats, startsida]. Tillgänglig på: https://skanesvindkraftsakademi.se/ (Hämtad: 15 november 2026). (*Föreningens egen beskrivning som regionalt forum för vindkraftsfrågor i Skåne; belägger beskrivningen av den miljö inventeringen avser.*)

Skånes vindkraftsakademi (u.å.b) *Styrelsen & Kansli* [webbsida]. Tillgänglig på: https://skanesvindkraftsakademi.se/om-oss/styrelsen-kansli/ (Hämtad: 15 november 2026). (*Anger styrelsens sammansättning, där Kent Lundgren står som suppleant, och föreningens verksamhet.*)

