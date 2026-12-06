# AI inventering

**Undertitel:** analys av ett tillämpningsområde för AI: AI-stödd utveckling av ekonomiska kalkyl- och beslutsverktyg  
**Fall:** Vindkraftskalkyler, från projektörsperspektiv till flera aktörsperspektiv  
**Kurs:** AI för chefer och ledare, AI101A, Högskolan Kristianstad, delprov 1 (uppgift 1), 1,5 hp, HT 2026  
**Författare:** Kent Lundgren  
**Status:** Arbetsutkast 5b. Inte inlämningsversion.

> **Läsanvisning – tas bort före inlämning:** `[KENT: …]` markerar en fråga eller bedömning som bara Kent kan bekräfta. Ta bort markeringen när frågan är besvarad.

> **Processnotering – tas bort före inlämning:** Utkast 5b är en gallrad kopia av [utkast 5a](utkast-5a.md), som är bevarad oförändrad och innehåller allt det som här har kortats eller tagits bort (begreppsbakgrund, aktörsteori, förklaringen av Git och GitHub, extra källor). Målet är cirka 3 500–4 000 ord i brödtexten, som ett steg mot 6–7 sidor i utkast 5c. Rubrikerna följer [mall version 2](../../delprov1-vindkraftskalkyler/mall/ai-inventering-dokument-uppgift-1-v2.md).

## Sammanfattning

Rapporten inventerar hur generativ AI kan hjälpa Skånes vindkraftsakademi, en ideell förening, att ta fram och förklara kalkyler för vindkraftens ekonomi. Den nya lagen om intäktsdelning från vindkraftsanläggningar (2026:1113) kan ge många närboende ersättning, och frågorna kommer till föreningen. Frågan är hur AI kan bidra till kalkyler som vilken styrelseledamot som helst kan använda och förklara, och vilka risker och vilket ansvar som följer. Inventeringen följer Modlitbas kartläggning av nuläget och går igenom en process på djupet.

Två användningar granskas. Den första är kalkylscenarier för projektören: AI hjälper till att utveckla kod och förklaringar, och kalkyler har redan utvecklats på det sättet. Den andra är att analysera och förklara regler och aktörers perspektiv, vilket har prövats i en bloggtext om intäktsdelning. Ett AI-lager med förklaringar och en källanknuten frågeguide är idéer. Jag placerar arbetet på trappsteget utforskare, på väg mot utövare.

Nyttan är att fler antaganden och konsekvenser blir synliga i ett gemensamt underlag. Risken är att AI ändrar eller hittar på siffror, eller att en tolkning presenteras som gällande regel. Jag bedömer att kalkylerna inte är högrisk enligt AI-förordningen. Skyddet ska bygga på att beräkningarna ligger i en kontrollerbar kalkyl och att förklaringarna granskas av en ekonom och en jurist före publicering.

I en ideell förening handlar ledarskapet om att ge utrymme att pröva och samtidigt sätta en tydlig gräns före publicering. Jag rekommenderar att dokumentera vad AI bidrog med i varje kalkylversion och att införa en kontrollista för formler, antaganden och källor.

## Ämnesord

Generativ AI, ekonomiska kalkyler, beslutsstöd, vindkraft, verksamhetsstyrning, modellrisk. 

## 1. Förberedelse: Verksamhet och Ansvar

Frågor om vindkraftens ekonomi kommer till föreningen från medlemmar, intressenter och närboende. Med de nya reglerna om intäktsdelning (intäktsdelningslagen, 2026:1113) kan vem som helst bli berörd av ersättning till närboende. När någon frågar ska vilken styrelseledamot som helst kunna svara med en kalkyl som är så tydlig att den går att förklara och granska. Jag är den i styrelsen som är ekonomiskt utbildad och driver den här inventeringen, som är ett första steg mot att göra kalkylerna användbara för föreningen.

**Syfte och fråga att besvara:** Syftet är att inventera hur generativ AI kan hjälpa föreningen att ta fram och förklara kalkyler för vindkraftens ekonomi, särskilt ersättning till närboende, och att bedöma nytta, risker och ansvar. Frågan är: hur kan generativ AI bidra till kalkyler som vilken styrelseledamot som helst kan använda och förklara, och vilka risker och vilket ansvar följer med?

### Beskriv din verksamhet kort

Mitt arbete ligger i skärningen mellan två roller. Som controller arbetar jag med ekonomistyrning och analys av konkurrenskraft, vilket också var temat i min licentiatavhandling ([Lundgren, 1998](https://portal.research.lu.se/en/publications/f%C3%B6rnyelsebara-energib%C3%A4rares-nuvarande-och-framtida-konkurrenskraf/)). Jag är dessutom styrelsesuppleant i Skånes vindkraftsakademi (Skånes vindkraftsakademi, [u.å.a](https://skanesvindkraftsakademi.se/); [u.å.b](https://skanesvindkraftsakademi.se/om-oss/styrelsen-kansli/)), ett regionalt forum för vindkraftsfrågor i Skåne som bildades 2009. Rapporten är min egen analys och uttrycker inte akademins ståndpunkt.

När vindkraftverk ska byggas väcks ofta många åsikter, och då behövs tydliga och kontrollerbara uppgifter om vad som gäller ekonomiskt för olika parter. Hur närboende kan få besked om ersättning före beslut har jag tagit upp i ett blogginlägg som jag tog fram tillsammans med generativ AI ([Lundgren, 2026c](https://controllerutangranser.wordpress.com/2026/11/11/besked-fore-beslut-att-forbattra-intaktsdelningen-fran-vindkraft-till-narboende/)).

Ekonomiska kalkyler är ett kärnverktyg i verksamhetsstyrning: de omvandlar antaganden om framtiden till jämförbara nyckeltal som beslut kan vila på. Som fall använder jag en investerings- och lönsamhetskalkyl för vindkraft som jag har utvecklat i flera steg. Den tidiga kalkylen utgick från projektörens ekonomi ([Lundgren, 2024](https://kentlundgren.se/kalkyler/vindkraftskalkyl_old.html); [2025](https://kentlundgren.se/kalkyler/vindkraftskalkyl.html)). Den nyare versionen, *Vindkraftens ekonomi – fem perspektiv*, är ett utkast och redovisar perspektiven för projektören (kallad investeraren i verktyget), markägaren, kommunen/samhället, andelsägare och närboende ([Lundgren, 2026a](https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl.html)). Fler perspektiv ger ett bredare underlag, men ökar också modellens komplexitet och kan göra fel svårare att upptäcka.

### Identifiera ansvar

I dag är jag kalkylernas enda användare, ägare och förvaltare, och jag granskar kod och resultat. Tanken är att kalkylerna i framtiden ska kunna användas av Skånes vindkraftsakademi, och inventeringen är ett led i att göra det möjligt. Det skulle kräva att akademin tar ansvar för att kalkylerna fungerar och räknar rätt, vilket jag inte kan besluta om ensam: det är verksamhetsledaren som på styrelsens uppdrag beslutar vad som ska finnas på akademins hemsida.

### Enhet, process eller tjänst

Den process jag inventerar är kommunikationen om vindkraftens ekonomi, både generellt och vid konkreta lokala etableringar. Fokus är hur generativ AI kan hjälpa till när kalkyl- och beslutsverktyg byggs, förbättras och förklaras. Det är en fokuserad inventering av en enda process. Jag har valt den därför att intäktsdelning är ett aktuellt ämne som kan beröra många närboende. Samma tabell och samma frågor kan användas för nästa process, och en organisation som vill ha en total inventering kan börja bredare, till exempel med Modlitbas kartläggning (2025, s. 76–79).

Som huvudexempel har jag valt ersättning till ägare av bostadsbyggnader nära vindkraftsanläggningar enligt [lag (2026:1113) om intäktsdelning från vindkraftsanläggningar](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20261113-om-intaktsdelning-fran_sfs-2026-1113/), som trädde i kraft den 1 juli 2026. För att visa hur en kalkyl som tagits fram tillsammans med generativ AI kan se ut har jag gjort en prototyp för den planerade vindparken Långhult ([Lundgren, 2026d](https://kentlundgren.github.io/Vindkraft/vindkraftskalkyl/vindkraftskalkyl_langhult.html)), med uppgifter ur en konsultrapport av [Kaufmann & Westander (2026)](https://fredolsenrenewables.com/media/1gpjqw0l/pm-intaektsdelning-vindpark-laanghult_gislaved.pdf). Det som inte står i rapporten är markerat som antagande. Parken har ännu inte fått tillstånd ([Fred. Olsen Renewables, u.å.](https://fredolsenrenewables.com/all-projects/laanghult/)), så prototypen är ett räkneexempel.

Eftersom lagen är ny har inga ersättningar betalats ut ännu. Konsulterna uppskattar att cirka 200 bostadsbyggnader vid Långhult (20 verk, 132 MW) tillsammans får cirka 3,6 miljoner kronor per år vid ett elpris på 50 öre per kWh, drygt 18 000 kronor per bostadsbyggnad (Kaufmann & Westander, 2026). Rapporten bygger på regeringens proposition, alltså på ett förslag, och visar hur ersättningen ändras med avstånd och elpris. Det är sambandet mellan antagande och utfall som kalkylen vill göra synligt.

### Metod och underlag

Arbetet är ett bottom-up-initiativ av en styrelseledamot: jag har byggt prototypen på eget initiativ, utan styrelsebeslut. Det liknar det som kallas skugg-AI, användning av AI-verktyg utan formellt godkännande från organisationen ([IBM, 2024](https://www.ibm.com/think/topics/shadow-ai)). Skillnaden är att arbetet är öppet, med kod, dokumentation och blogginlägg publicerade, och att inga personuppgifter hanteras.

Jag använder generativ AI som stöd för att utveckla kalkyler och förklara deras antaganden. Med *harness* avser jag den programvara runt modellen som organiserar körningen: verktygsanrop, kontext, sparat arbetsläge och kontroller ([Anthropic, 2025](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents)). Inventeringen beskriver faktiskt använda funktioner och skiljer dem från möjliga framtida. Versionshanteringen i Git och GitHub gör att jag kan följa och jämföra kalkylens versioner, och att andra kan granska dem. För inventeringens upplägg stöder jag mig på [Modlitba (2025)](https://www.nok.se/titlar/laromedel-b2/vad-fan-ska-vi-med-ai-till/4fca71ea-b8d7-4940-871a-332c9dc68acf), som beskrivs i kapitel 2.

#### AI-deklaration

I arbetet med rapporten använder jag generativ AI genom Claude, ChatGPT och AI-stöd i Cursor. AI hjälper till med struktur, textutkast, språklig bearbetning, källsökning och förslag till analys. Jag bidrar med egna erfarenheter, sakuppgifter, bedömningar och ändringar, granskar ändringarna och hanterar versionshistorik och publicering via Cursor. Jag ansvarar för rapportens innehåll, källornas användning och den slutliga bedömningen. Mitt sätt att arbeta är detsamma när jag skriver en rapport och när jag bygger en kalkyl, oavsett AI-modell. Jag har beskrivit det som en arbetsprocess som jag kallar Claude-kompassen ([Lundgren, 2026e](https://kentlundgren.github.io/AI-teknik/AI_modeller/Claude/olika_Claude_modeller/#claude)): den börjar med ett samtal och ett kravdokument, går vidare till filer med instruktioner och regler, och slutar med versionshantering och publicering. AI föreslår, bygger och testar, medan jag granskar, bestämmer och publicerar.

## 2. Kartläggning av AI-användning

Modlitba (2025, s. 73–75) beskriver en AI-transformation som en strukturerad förändringsprocess där första steget är en kartläggning av nuläget. Hon går igenom fem områden: nuvarande AI-användningar, AI-kompetens och resurser, data och infrastruktur, affärsmål och strategisk inriktning samt organisatorisk kultur och AI-mognad (s. 76–79). Jag använder dem som lins för inventeringen. Hur de täcks sammanfattas i kapitel 6.

### Lista användningar

Inventeringen omfattar två användningar, uppdelade efter uppgift:

1. **Att utveckla och förklara kalkylscenarier för projektören.**
2. **Att analysera och förklara juridiska regler och olika aktörers perspektiv.**

Den gemensamma frågan är hur jag, tillsammans med generativ AI, kan göra vindkraftens ekonomiska konsekvenser och deras förutsättningar mer begripliga och granskningsbara för olika aktörer. Kartläggningen omfattar även informell användning, skugg-AI. Modlitba (2025, s. 75) påpekar att många organisationer redan har AI-initiativ utan att kalla dem det, och att medarbetare som själva börjat utforska tekniken kan bli värdefulla förändringsambassadörer.

### Beskriv varje användning

| Fall | Konkret arbetsuppgift och underlag | Befintligt arbete och möjlig fortsättning | Ansvar och kontroll |
|---|---|---|---|
| **1. Utveckla och förklara kalkylscenarier för projektören** | Utveckla kod och förklaringar utifrån kalkylens formler, indata och antaganden. Visa hur ett ändrat antagande, till exempel elpris eller investeringskostnad, påverkar projektörens lönsamhet. | Kalkyler har redan utvecklats tillsammans med generativ AI. Idé: förklaringar anpassade till olika användare, som ett AI-lager i webbverktyget. | Jag formulerar frågorna, väljer antaganden och granskar kod och resultat. Beräkningar sker i en kontrollerbar kalkyl och prövas mot kända exempel. AI:s förklaring får inte ändra eller hitta på siffror. |
| **2. Analysera och förklara juridiska regler och aktörsperspektiv** | Strukturera källor, jämföra perspektiv och formulera begripliga förklaringar om intäktsdelning: vad följer av reglerna, hur påverkas olika aktörer och vad är antagande eller eget förslag? Underlag: rättskällor, kalkylens aktörsperspektiv och min bloggtext (Lundgren, 2026c). | Bloggtexten har tagits fram tillsammans med generativ AI. Idé: en källanknuten frågeguide för närboende och projektörer. | Jag väljer frågor och källor, granskar tolkningar och ansvarar för slutsatserna. Förklaringar skiljer gällande regel från policyförslag och visar källornas datum. AI avgör inte någons rätt till ersättning. |

Skillnaden ligger i huvuduppgiften: fall 1 gäller om projektet är lönsamt för projektören under angivna antaganden, fall 2 hur regler och olika aktörers perspektiv ska förstås. Intäktsdelningen är en kostnad för projektören i fall 1 och en ersättning till närboende i fall 2. Fall 2 kräver kalkylens fem aktörsperspektiv, som har sitt ursprung i min licentiatavhandling, där olika aktörer bedömer konkurrenskraft på olika sätt (Lundgren, 1998). Fall 1 behåller ett enda perspektiv.

### Bedöm mognad

Mognadsgraden skiljer mellan det som har gjorts och det som är en idé.

| Fall | Del | Mognad |
|---|---|---|
| 1 | Kalkylutveckling tillsammans med generativ AI | Prövad i eget arbete |
| 1 | AI-lager med förklaringar för olika användare | Idé |
| 2 | Regelanalys och bloggtext tillsammans med generativ AI | Prövad i eget arbete |
| 2 | Källanknuten frågeguide | Idé |
| 2 | Återkommande eller automatiserad tjänst | Idé |

[KENT: bekräfta att ”prövad i eget arbete” stämmer för de två delarna.]

Modlitba (2025, s. 79–81) beskriver en trappmodell från nybörjare via utforskare, utövare och professionell till ledare. Jag bedömer att jag, och det här projektet, står på trappsteget ”utforskare” av generativ AI och är på väg mot ”utövare”.

## 3. Enkel Inventeringstabell

### Nyttobedömning

Att tekniskt kunna läsa en lag eller en tabell på webben är inte detsamma som att kunna förstå och granska den. I fall 1 kan AI-stödet tydliggöra sambandet mellan antagande, beräkning och resultat. I fall 2 kan det tolka en regel och förklara vad olika aktörer behöver veta. Den möjliga nyttan är att fler antaganden och ekonomiska konsekvenser blir synliga i ett gemensamt beslutsunderlag. Nyttan kan prövas genom att låta läsare besvara några konkreta frågor: kan de hitta rätt, förstå vad som påverkar utfallet och skilja ett förslag från ett besked om faktisk ersättning?

Ett exempel: vad får en närboende inom 1 350 meter från ett verk i ersättning, och hur ändras det med elpriset? Konsultrapporten svarar med en fast tabell, 22 300 kronor per år och verk vid 50 öre per kWh (Kaufmann & Westander, 2026, s. 16). Den bredare modellen kan låta användaren välja elpriset och samtidigt se hur projektörens ekonomi påverkas.

Modlitba (2025, s. 83–86) rekommenderar att börja där teknisk genomförbarhet möter verklig verksamhetsnytta och att sortera idéerna i en fyrfältare efter effekt och ansträngning. I min verksamhet ligger nyttan främst i bättre förståelse och nya tjänster. Jag läser därför effekt som hur mycket en del ökar berörda parters förståelse och möjlighet att granska, och ansträngning som tid, kunskap, granskning och risk.

| Del | Effekt | Ansträngning | Ruta |
|---|---|---|---|
| 1a. Kalkylutveckling med generativ AI | Hög för mitt eget arbete | Låg, eftersom kalkylen finns | **Ja** |
| 1b. AI-lager med förklaringar | Potentiellt hög | Medel till hög: granskning, kostnad och risk för fel | **Kanske**: dela upp i etapper |
| 2a. Regelanalys och bloggtext | Medel till hög, eftersom nya regler behöver förklaras | Låg till medel, arbetet är redan gjort | **Ja** |
| 2b. Källanknuten frågeguide | Hög om närboende och projektörer använder den | Hög: källor, granskning och uppdatering | **Kanske**: dela upp i etapper |
| 2c. Återkommande eller automatiserad tjänst | Oklar | Mycket hög: backend, databas och rättsliga risker | **Nej**, tills vidare |

Processen är strategiskt viktig för akademin eftersom frågorna om ersättning kommer från medlemmar, kommuner och närboende, och eftersom akademin vill belysa tekniska, ekonomiska och lokala aspekter på ett balanserat sätt (Skånes vindkraftsakademi, u.å.a). En kalkyl som flera parter kan granska stärker det förtroendet, och om föreningen kan ta över kalkylerna hänger kunskapen inte bara på mig. Målet är att ge akademins medlemmar ett sätt att själva pröva kalkylerna. [KENT: bekräfta den strategiska bedömningen.] Om varje medlem skulle kunna logga in och ändra i sin egen kalkyl (del 1b och 2c) krävs en backend och därmed dataskydd enligt kapitel 4.

### Inventeringstabell

| AI användning | Syfte | Data | Ansvarig | Risk/Åtgärd |
|---|---|---|---|---|
| 1. Utveckla och förklara kalkylscenarier för projektören | Göra ändrade antaganden och deras effekt på projektörens lönsamhet begripliga | Kalkylens formler, indata, antaganden och tidigare versioner. Inga personuppgifter | Jag granskar kod och resultat och förvaltar kalkylen | Risk: AI-förklaring ändrar eller hittar på siffror. Åtgärd: beräkningar sker i en kontrollerbar kalkyl som jämförs med äldre versioner |
| 2. Analysera och förklara juridiska regler och aktörsperspektiv | Skilja gällande regler från antaganden och förslag och förklara vad de betyder för olika aktörer | Rättskällor ([SFS 2026:1113](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20261113-om-intaktsdelning-fran_sfs-2026-1113/)) och bloggtexten (Lundgren, 2026c) | Jag väljer frågor och källor och granskar tolkningar | Risk: tolkning presenteras som regel, eller AI avgör en enskild persons rätt. Åtgärd: visa källornas datum och skilj regel från förslag |

## 4. Risk, Juridik och Etik

### Risknivå

När kalkylen går från ett perspektiv till flera ökar antalet antaganden och samband, och modellen kan bli svårare att kontrollera än en enkel kalkyl i Excel. En avancerad presentation kan också få resultat att se säkrare ut än vad indata och antaganden medger. Modlitba (2025, s. 79) nämner bristande insyn, hantering av personuppgifter och risk för diskriminering som risker att identifiera.

AI-förordningen (förordning (EU) 2024/1689; [Europaparlamentet och Europeiska unionens råd, 2024](https://data.europa.eu/eli/reg/2024/1689/oj)) är den bindande ramen. Den delar in AI-användning efter risk. Bilaga III räknar upp högriskanvändningarna, till exempel rekrytering, bedömning av studenters resultat och prövning av rätten till offentliga förmåner. Kalkylerna i fall 1 och 2 finns inte bland dem: de visar hur antaganden och regler påverkar olika aktörers ekonomi och fattar inga beslut om enskilda personer. Jag bedömer därför att de inte är högrisk.

Artikel 50.4 gäller transparens: AI-genererad text som publiceras för att informera allmänheten i frågor av allmänintresse ska märkas, om inte en person har granskat texten och har redaktionellt ansvar för den. Kalkylens förklaringar kan vara sådan text. De ska därför granskas av en ekonom och en jurist före publicering, och kalkylen ska visa vem som har granskat och vem som ansvarar.

Regeringens AI-strategi ([Regeringskansliet, 2026](https://www.regeringen.se/informationsmaterial/2026/02/sveriges-ai-strategi/)) är inte bindande men anger en riktning: AI ska ge samhällsnytta, hållbar utveckling och konkurrenskraft (s. 7), och den som använder AI ansvarar för både avsiktliga och oavsiktliga konsekvenser (s. 15). Det stämmer med att användarna ansvarar för hur de använder kalkylen och att jag ansvarar för att förklaringarna är granskade. Fall 2 ligger också i linje med strategins tanke att regler ska tillgängliggöras i maskinläsbara format så att AI kan öka förståelsen för reglerna (s. 9). Någon särskild lag för en kalkyl som min finns inte, och skyddet för användarna behöver i hög grad byggas in av mig: synliga antaganden, källdatum och granskade förklaringar.

### Data och integritet

I dag sparas inga uppgifter i kalkylen. Den är en webbsida utan databas, så inga personuppgifter lagras eller förs vidare. Om kalkylen får en backend, till exempel för användarkonton, ändras det: då måste namn, lösenord och andra personuppgifter skyddas med lämpliga säkerhetsåtgärder enligt EU:s dataskyddsförordning, GDPR ([Europaparlamentet och Europeiska unionens råd, 2016](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:32016R0679), artikel 32). Dataskyddsfrågan behöver avgöras innan en backend byggs.

Det finns också data som lämnar mig när jag arbetar med AI. Ett verktyg som Claude Code läser filer på min dator, men det modellen läser skickas till leverantören. Hur den datan används beror på avtalet: för privatkunder kan användaren välja om data får användas för träning, medan företagsavtal som huvudregel inte ger träning ([Anthropic, u.å.](https://code.claude.com/docs/en/data-usage)). Personuppgifter och känsliga uppgifter bör därför inte läggas in i instruktioner eller filer som AI läser. Infrastrukturen är enkel: kalkylen publiceras som en webbsida via GitHub Pages och versionshanteras i Git.

### Etik

Kalkylens största etiska risk är att närboende och andra kan tro att ett uträknat belopp är ett besked. Därför skiljer förklaringarna mellan gällande regel, antagande och mina egna förbättringsförslag. De fem perspektiven ska visas lika öppet, så att kalkylen inte i tysthet tar parti för projektören eller för närboende. Jag avstår från att låta AI avgöra någons rätt, och jag redovisar att resultaten är uppskattningar. [KENT: bekräfta etikresonemanget.]

### Mänsklig kontroll

Kontrollfrågan är vem som granskar AI-genererade formler, kod och förklaringar. Jag kontrollerar projektörsdelen av den nya kalkylen genom att jämföra den med den äldre kalkylen ([Lundgren, 2025](https://kentlundgren.se/kalkyler/vindkraftskalkyl.html)), som i sin tur bygger på ännu äldre kalkyler, så att jag ser att den räknar på samma sätt. Kalkylen i fall 2 har jag ännu inte granskat. Inledningsvis är det jag som förvaltar kalkylerna, och utvecklas användningen kan idén överföras till en riksförening för vindkraft.

### Stoppsignal

AI ska inte avgöra en enskild persons rätt till ersättning, och det ska framgå tydligt i kalkylen. Den samlade avvägningen är att den bredare modellen ger nytta genom fler synliga antaganden, att fler antaganden ger fler risker, och att riskerna kan minskas genom dokumentation, mänsklig kontroll och tydlig redovisning av osäkerhet. Utveckling till en tjänst med inloggning (del 2c) kräver att stoppsignaler och dataskydd finns på plats först.

## 5. Kompetens och Styrning

### AI-kompetens

Den som leder arbetet behöver kunna bedöma både verksamhetsbehovet och hur beräkningar, antaganden och AI-bidrag ska granskas. Kalkylens information kan lätt misstolkas, och om kalkylerna blir allmänt tillgängliga och väcker många frågor behöver föreningen kunna svara medlemmarna. Modlitba (2025, s. 77 och 82–83) menar att kompetensen behöver kartläggas hos enskilda och i organisationen, och att styrelse och ledning bör få relevant kunskap.

Artikel 4 i AI-förordningen ([konsoliderad lydelse](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:02024R1689-20260727)) kräver åtgärder som stöder AI-kunnigheten hos dem som arbetar med AI för verksamhetens räkning, anpassade till förkunskaper och sammanhang. För en liten ideell förening är det rimligt att åtgärderna blir små. Det som väger tyngst är att kalkylen granskas av en ekonom, att regelförklaringarna granskas av en jurist som kan läsa intäktsdelningslagen (2026:1113), och att granskarna känner till vanliga AI-fel som påhittade siffror och tolkningar som presenteras som regel. För egen del behöver jag kunna granska AI-genererad kod, kontrollera källor och bedöma om förklaringar kan vilseleda. Instruktionsfiler och skills kan stödja arbetet.

### Styrning

Erfarenheterna från min kalkylutveckling kan ligga till grund för en enkel AI-policy, med ramar för data, granskning och publicering. Används arbetssättet inom akademin behöver verksamhetsledaren och ordföranden involveras och ansvar förankras. Instruktionsfiler och skills kan omsätta policyn i rutiner, och upptäckta fel används för att förbättra både rutinerna och policyn.

### Ledningsfråga

Om kalkylerna ska ligga på akademins hemsida behöver jag som ledare få tre saker beslutade och förankrade hos verksamhetsledaren och styrelsen. Den första är ansvaret vid fel: vem tar emot en felrapport, vem rättar, och hur meddelas användarna att en kalkyl har ändrats **(tanke: det är viktigt att datum när sista ändring gjordes, och versionsnummer, framgår tydligt)**. Den andra är vem som får föreslå och göra ändringar, vem som kontrollerar dem och när en uppdatering är säker nog att publicera. Den tredje gäller inloggning: om användare ska skapa egna konton och spara egna kalkyler måste dataskyddet vara löst innan det byggs (se kapitel 4). Jag följer upp genom versionshistoriken och de felrapporter som kommer in. [KENT: stämmer detta med hur du tänker? **Ja , det stämmer med hur jag tänker]**

### Dokumentation

Inventering, riskbedömning, beslut och ansvarsfördelning sparas i samma Git-repo som kalkylerna, så att ändringar går att följa. Rekommendationen i kapitel 6 att dokumentera vilka AI-verktyg som användes och vad de bidrog med i varje kalkylversion hör hit.

## 6. Slutsats och prioriterad handlingsplan i korthet

### Slutsats

Generativ AI har hittills hjälpt mig att bygga och förklara kalkylerna och att analysera den nya lagen i en bloggtext, och det är det som faktiskt har prövats. Det som ännu bara är idéer, ett AI-lager med förklaringar och en frågeguide, kan ge störst nytta men kräver mest granskning och dataskydd. De risker som kräver kontroll är påhittade siffror, tolkningar som ser ut som regel och användare som förlitar sig på resultat de inte kan granska. Som nästa steg rekommenderar jag att dokumentera AI:s bidrag och införa en kontrollista innan något publiceras på akademins hemsida. Då kan inventeringen bli ett led i att göra kalkylerna användbara för föreningen. [KENT: bekräfta slutsatsen.]

Tabellen sammanfattar hur kartläggningens fem områden (Modlitba, 2025, s. 76–79) täcks.

| Område | Vad inventeringen visar | Var |
|---|---|---|
| 1. Nuvarande AI-användningar | Två fall med generativ AI: kalkylutveckling och regelanalys. AI-lager, frågeguide och tjänst är idéer | Kapitel 2 och 3 |
| 2. AI-kompetens och resurser | Jag granskar i dag själv. Granskare behövs: ekonom och jurist | Kapitel 5 |
| 3. Data och infrastruktur | Offentlig webbsida med versionshistorik i Git. Inga personuppgifter i dag | Kapitel 1 och 4 |
| 4. Affärsmål och strategisk inriktning | Transparenta kalkyler som visar flera parters ekonomi, i linje med akademins syfte | Kapitel 1, 3 och 6 |
| 5. Organisatorisk kultur och AI-mognad | Utforskare på väg mot utövare; frihet att pröva, men gränser före publicering | Kapitel 2, 5 och 7 |

### Prioriterad handlingsplan i korthet

Prioriteringen följer nyttobedömningen: hög effekt och låg ansträngning först (Modlitba, 2025, s. 85–86). Den fullständiga handlingsplanen görs i delprov 2.

| Prioritet | Åtgärd | Motivering | Ansvarig | Första steg | Uppföljning |
|---|---|---|---|---|---|
| 1 | Dokumentera vilka AI-verktyg som användes och vad de bidrog med i varje kalkylversion | Strategin lyfter transparens och spårbarhet (Regeringskansliet, 2026, s. 13) | Jag | En notering per kalkylversion i versionshistoriken från nästa ändring | AI-bidrag kan särskiljas från egna beslut |
| 2 | Skapa en kontrollista för formler, antaganden, källor och AI-genererad kod | Användaren ansvarar för konsekvenserna (Regeringskansliet, 2026, s. 15) | Jag, med ekonom och jurist som granskare | Utgå från jämförelsen med äldre kalkyler och kända exempel | Listan ifylld före varje publicering |
| 3 | Välj nästa utvecklingssteg efter användarbehov och risk | Ett AI-lager och en frågeguide ger nytta men kräver granskning och dataskydd | Jag, förankrat hos verksamhetsledaren | Fråga akademin vilka användare och frågor kalkylen ska hjälpa till att besvara | Beslut i styrelsen |

[KENT: välj vilka förslag du står bakom och ändra ansvarig och första steg vid behov.]

## 7. Individuell reflektion

Min erfarenhet är att användning av färdiga generativa AI-verktyg kräver mer eget arbete än ordet ”användare” antyder. Jag behöver utveckla och underhålla instruktioner i filer som CLAUDE.md och skills, ge relevant projektkontext och utforma rutiner för granskning och återkoppling. Med McKinseys indelning, som Modlitba (2025, s. 87) hänvisar till, tolkar jag mitt arbetssätt som en kombination av taker och shaper: jag använder befintliga modeller men anpassar hur de ingår i mitt arbete ([McKinsey & Company, 2023](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/technologys-generational-moment-with-generative-ai-a-cio-and-cto-guide)). För min nyttobedömning innebär det att även tiden för att utveckla, testa och underhålla arbetssättet behöver räknas med. [KENT: lägg in ett eget exempel: ett fel som AI gjorde och hur du upptäckte det, och något du inte lämnar över till AI.]

Ledarskap i en ideell förening ser annorlunda ut än i en organisation med anställda. Ledamöterna arbetar ideellt eller på sin arbetstid, och ingen kan beordra någon att använda AI på ett visst sätt. Ledarskapet blir i stället att skapa utrymme och trygghet. I mindre organisationer finns frihet att testa, leka och lära tillsammans med generativ AI. Friheten har ett pris: utan gemensamma ramar kan varje ledamot göra på sitt sätt, och fel upptäcks sent. Som ledare skulle jag därför vilja ha tre saker: en enkel regel om vem som granskar innan något publiceras, att ledamöterna delar vad de har provat och vad som gick fel, och en tydlig gräns, nämligen att AI får testas fritt så länge resultatet inte publiceras eller påverkar enskilda. Jag kan också använda strategisk framsyn genom att följa utvecklingen inom AI, energipriser och regelverk och pröva olika framtidsscenarier i kalkylerna.

## Referenser

Anthropic (2025) *Effective harnesses for long-running agents*. 26 november. Tillgänglig på: https://www.anthropic.com/research/effective-harnesses-for-long-running-agents (Hämtad: 11 november 2026). (*Beskriver hur programvara runt modellen stödjer arbetsläge, kontinuitet och kontroll vid längre agentuppgifter.*)

Anthropic (u.å.) *Data usage* [dokumentation för Claude Code]. Tillgänglig på: https://code.claude.com/docs/en/data-usage (Hämtad: 3 december 2026). (*Anthropics beskrivning av vilka data Claude Code skickar, hur länge de sparas och när de används för träning, skilt för privatkunder och företagsavtal.*)

Europaparlamentet och Europeiska unionens råd (2016) *Förordning (EU) 2016/679 om skydd för fysiska personer med avseende på behandling av personuppgifter och om det fria flödet av sådana uppgifter och om upphävande av direktiv 95/46/EG (allmän dataskyddsförordning).* Europeiska unionens officiella tidning, L 119, 4 maj. Tillgänglig på: https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:32016R0679 (Hämtad: 18 november 2026). (*EU:s dataskyddsförordning, allmänt kallad GDPR, i den lydelse som antogs 2016. Artikel 4.1 definierar personuppgift, artikel 25 anger inbyggt dataskydd och artikel 32 kräver lämpliga tekniska och organisatoriska säkerhetsåtgärder, bland annat kryptering; används för att visa att personuppgifter måste skyddas om kalkylen får en backend.*)

Europaparlamentet och Europeiska unionens råd (2024) *Förordning (EU) 2024/1689 om harmoniserade regler för artificiell intelligens (AI-förordningen).* Europeiska unionens officiella tidning, L 2024/1689. Tillgänglig på: https://data.europa.eu/eli/reg/2024/1689/oj (Hämtad: 11 november 2026). Konsoliderad lydelse 27 juli 2026: [https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:02024R1689-20260727](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX:02024R1689-20260727) (Hämtad: 16 november 2026). (*EU:s rättsakt för den rättsliga analysen; artikel 4 används för kopplingen mellan AI-kunnighet, användningssammanhang och berörda personer, artikel 40 för harmoniserade standarder, artikel 50 för transparens och bilaga III för högriskområdena. Tillämpningen på kalkylarbetet är min egen reflektion.*)

Fred. Olsen Renewables (u.å.) *Långhult* [projektsida]. Tillgänglig på: https://fredolsenrenewables.com/all-projects/laanghult/ (Hämtad: 18 november 2026). (*Bolagets beskrivning av vindparken: högst 20 verk med 270 meters totalhöjd, delområdena Långhult och Lunnarsbo, tillståndsansökan till Länsstyrelsen i juni 2025.*)

IBM (2024) *What is shadow AI?* IBM Think, 25 oktober. Tillgänglig på: https://www.ibm.com/think/topics/shadow-ai (Hämtad: 17 november 2026). (*Företagsinriktad artikel som definierar skugg-AI som användning av AI-verktyg utan formellt godkännande eller tillsyn från IT-avdelningen; används för begreppet och för jämförelsen med bottom-up-arbete i en förening.*)

Kaufmann, W. & Westander, H. (2026) *Intäktsdelning och ersättningar: Vindpark Långhult. En samlad bild av ersättning till och intäktsdelning med Gislaveds kommun, den lokala bygden och närboende.* Westander Klimat och Energi, 20 april. Tillgänglig på: https://fredolsenrenewables.com/media/1gpjqw0l/pm-intaektsdelning-vindpark-laanghult_gislaved.pdf (Hämtad: 17 november 2026). (*Konsultrapport på 20 sidor som ligger på Fred. Olsen Renewables webbplats. Uppskattar ersättningen till kommun, bygd och närboende vid vindparken Långhult med regeringens proposition som underlag, före lagens beslut; används som exempel på en befintlig beräkning av ersättning till närboende.*)

Lundgren, K. (1998) *Förnyelsebara energibärares nuvarande och framtida konkurrenskraft: föreställningar om konkurrenskraft.* Licentiatavhandling, Lunds universitet. https://doi.org/10.13140/RG.2.2.19213.23528. (*Bakgrund till Kents miljöekonomiska perspektiv.*)

Lundgren, K. (2024) *Vindkraftskalkyl* [interaktiv kalkyl]. Tillgänglig på: https://kentlundgren.se/kalkyler/vindkraftskalkyl_old.html (Hämtad: 11 november 2026). (*Äldre webbkalkyl med huvudsakligt fokus på projektörens ekonomi.*)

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

