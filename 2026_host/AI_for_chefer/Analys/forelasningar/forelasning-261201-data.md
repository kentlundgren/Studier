# Föreläsning 2026-12-01: data för AI i den egna organisationen

**Kurs:** AI101A, AI för chefer och ledare (HKR) · **Tid:** kl. 10–12, Zoom · **Seminariets sidfot:** ”AI & Data för chefer och ledare | Seminarium & Workshop”

**Webbsida:** [Föreläsningar, AI101A](https://kentlundgren.github.io/Studier/2026_host/AI_for_chefer/Analys/forelasningar/)

**Underlag:** 23 bilder från föreläsningen, numrerade 1–24 (nummer 16 var en dubblett). Det som rör hanteringen av generativ AI återges utförligt, övriga bilder i en rad var. Sammanfattningen återger det som står på bilderna, inte det som sades muntligt. Ordförklaringar märkta *(förklaring)*, och citatblock som börjar med ”Tillagt” eller ”Jämfört med”, är tillagda och står inte på bilderna.

**Tema enligt [kursschemat](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/kursplan/Schema/SchemaICAL.ics):** Vilken data har du i din organisation? Hur använder du den idag? Hur skulle du vilja använda den?

## Kärnan hittills

Det avgörande för om AI ger värde är vilken data systemet får, var resultatet används och om ett fel går att spåra tillbaka till källan. Inventeringen bör därför beskriva dataflöden, och workshopen prövar användningsfallen efter kvalitet, risk och ägarskap. Bild 4 visar att det mellan indata och utdata finns både en lagringsdel och olika sätt att dra slutsatser. Vad som är bra data beror på typen av AI, och bild 6 lyfter aktualitet, enhetlighet och fullständighet. Varje datakälla behöver också en ansvarig i verksamheten, och det behöver vara bestämt när en människa ska granska (bild 23).

## Bild 3: block 1, ”Sluta inventera verktyg – börja kartlägga dataflöden”

[Visa bild 3](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_03.jpg)

Bilden kallar det ett perspektivskifte: utgå från datans väg genom verksamheten i stället för från listan över verktyg.

1. **Data in (indata och källor).** Vilken data matar systemet, exakt? Skilj på strukturerade databaser (ERP/CRM) och ostrukturerade filer (PDF, SharePoint, e-post, mötesanteckningar).
2. **Data ut (resultat och påverkan).** Var hamnar resultatet? Används det som internt utkast som en människa granskar, eller styr det beslut som påverkar kunder och anställda?
3. **Dataspårbarhet (data lineage).** Om AI:n ger en felaktig rekommendation i morgon: går det att spåra exakt vilket dokument, kalkylblad eller system som lärde den det?

**Varning för leverantörsfällan:** demonstrationer körs på städad exempeldata. I den egna verksamheten avgör interna dokument, silor och behörigheter om AI:n levererar värde eller gissar.

*(förklaring)* **ERP** (enterprise resource planning) är affärssystem för till exempel ekonomi, inköp och lager. **CRM** (customer relationship management) är system för kundrelationer. **SharePoint** är Microsofts plattform för delade dokument och intranät. En **silo** är data som ligger avskild i en del av organisationen och inte delas med andra.

## Bild 4: från indata via AI till utdata

[Visa bild 4](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_04.jpg)

Bilden visar flödet **indata → AI → utdata**, med AI som ett kretslopp.

| Del | Innehåll på bilden |
|---|---|
| Indata | Strukturerad och ostrukturerad data |
| AI, kretsloppets övre del | Databas, kunskapsbas, intern eller extern lagring |
| AI, kretsloppets nedre del | Inferens: deduktion (regler, symbolisk AI), induktion (mönster, maskininlärning, ML) och abduktion |
| Utdata | Inget förtydligande på bilden |

*(förklaring)* **Inferens** betyder att dra slutsatser. **Deduktion** går från regler till en slutsats som följer av dem. **Induktion** går från många exempel till ett allmänt mönster, som kan visa sig vara fel. **Abduktion** går från en iakttagelse till den mest rimliga förklaringen. **Symbolisk AI** bygger på uttryckligt formulerade regler och begrepp, medan **maskininlärning** lär sig mönster ur data.

### Deduktion och induktion i praktiken *(förklaring)*

| | Deduktion | Induktion |
|---|---|---|
| Riktning | Från regel till enskilt fall | Från många enskilda fall till ett mönster |
| Vem formulerar kunskapen? | En människa skriver regeln | Modellen lär sig mönstret ur data |
| Exempel i en vindkraftskalkyl | Intäkt = elproduktion × elpris: med givna värden följer resultatet | En modell uppskattar kommande elproduktion ur många års mätdata om vind och produktion |
| Hur säkert? | Lika säkert som regeln och indata | Sannolikt, och kan slå fel i lägen som liknar träningsdata dåligt |
| Spåra ett fel | Gå tillbaka till regeln och indatavärdet | Svårare, eftersom mönstret bygger på många dataposter samtidigt |

Generativ AI bygger på maskininlärning och hör därför till den induktiva sidan. Ett svar kan se ut som ett logiskt steg-för-steg-resonemang utan att vara garanterat riktigt. System kan kombinera sidorna, till exempel när en språkmodell anropar en kalkyl med fasta formler.

## Bild 5: vad är RAG?

[Visa bild 5](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_05.jpg)

- **RAG** (retrieval-augmented generation, på bilden ”hämtningsförstärkt generering”) är en AI-arkitektur där stora språkmodeller (LLM) hämtar relevant information från externa källor innan de formulerar ett svar.
- I stället för att bara förlita sig på det modellen tränats på används aktuella dokument, databaser eller kunskapsbaser som underlag.
- Bilden har orden ”Trasa” och ”Sveper rent!” samt två cirklar, ”Local” inuti ”Global”, med texten ”Zoom in/zoom out”.

*(förklaring)* ”Trasa” anspelar troligen på att *rag* betyder trasa på engelska.

## Bild 6: block 2, vad är ”bra” data? Bedömning med SS-EN ISO/IEC 5259

[Visa bild 6](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_06.jpg)

| Typ av AI | Krav på data enligt bilden |
|---|---|
| Traditionell prediktiv AI och maskininlärning | Stora volymer historisk, strukturerad tabelldata, till exempel för prognoser och kundbortfall. Känslig för luckor och avvikande mätvärden. |
| Generativ AI och RAG (”sökbaserad generering”) | Fungerar på mindre mängder text och dokument, förutsatt att gamla dubbletter är rensade och att läsbehörigheterna är rätt satta. |

**Tre snabba kvalitetsmått för chefer** (enligt bilden från SS-EN ISO/IEC 5259 och ISO 25012):

1. **Aktualitet (currentness).** Är datan uppdaterad? Kopplas en AI-assistent till SharePoint, hittar den då tre motstridiga versioner av samma policy från 2019, 2022 och 2026?
2. **Enhetlighet (consistency).** Definierar sälj, ekonomi och produktion samma begrepp likadant i sina system, till exempel ”aktiv kund” eller ”bruttomarginal”? Bilden framhäver ordet ”Definitioner”.
3. **Fullständighet (completeness).** Saknas avgörande fält, fritextkommentarer eller metadata, så att AI:n måste gissa sammanhanget?

*(förklaring)* **Metadata** är uppgifter om datan, till exempel datum, ursprung och enhet.

## Bild 7: dataisolering och informationsklassning

[Visa bild 7](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_07.jpg)

Block 3, om säkerhet, GDPR och skugg-AI. På bilden står också ”Egen erfarenhet över tid”, med pilar mot de tre nivåerna.

**Tre nivåer av data, enligt bild 7**

| Nivå | Data och exempel | Risk och krav |
|---|---|---|
| 1. Öppen eller publik | Sammanfattning av publika marknadsrapporter, lagtext och öppna webbsidor | Låg risk |
| 2. Intern och konfidentiell affärsdata | Styrelsematerial, prismodeller, offerter och källkod | Medel till hög risk. I publika gratisverktyg är det skugg-AI |
| 3. Personuppgifter och högriskbeslut | Rekrytering, prestation, hälsa eller kreditbedömning | Hög risk. Kräver strikt lagstöd och behörighetskontroll |

**Dataläckage eller dataisolering** (bilden hänvisar till ISO 27001/27701): i gratis konsumentkonton kan inmatad data användas för att träna publika modeller. I godkända företagsmiljöer (enterprise tenants) stannar datan inom organisationens säkerhetsgräns och behörigheter.

> Tillagt, står inte på bilden: vad som gäller för träning, lagring och åtkomst beror på avtal och inställningar för just den tjänsten och kontotypen, även för betalda konton. Bildens nivåer klassar data. AI Act klassar framför allt hur ett AI-system ska användas, så personuppgifter gör inte ensamma ett system till högrisk.

*(förklaring)* **GDPR:** EU:s dataskyddsförordning. **enterprise tenants:** Organisationens egen avgränsade del av en molntjänst.

## Bild 23: IT äger tekniken, verksamheten ansvarar för datan

[Visa bild 23](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_23.jpg)

Rubriken säger att IT äger infrastrukturen och verksamheten datans sanning. På bilden står också ”Identifiera ansvar”.

- **Affärsmässig dataägare:** varje rad i AI-inventeringen behöver en namngiven ansvarig i verksamheten, inte på IT, som ser till att rutiner, policydokument och produktdata hålls aktuella.
- **Mänsklig kontroll (human-in-the-loop):** bestäm var granskning och signering är obligatorisk innan AI-genererat material skickas externt eller påverkar en enskild person.
- **Förvaltning:** enligt bilden blir en AI-inventering inaktuell på tre månader. Koppla den till uppföljning varje kvartal i ledningsgruppen, enligt principerna i SS-ISO/IEC 42001.
- **Standarder ersätter inte chefens omdöme:** det krävs en utpekad ägare i verksamheten för varje datakälla.

> Reflektion i kurschatten från en deltagare, JM: ”tydliga roller och ansvar” är väldigt problematiskt när verksamheter blir komplexa, och med AI blir det lätt komplext.

*(förklaring)* **human-in-the-loop:** En människa ingår i flödet och kontrollerar eller godkänner.

## Övriga bilder i korthet

- [Bild 1](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_01.jpg): Föreläsarens datalandskap och innovation 2013–2021, med VoxelNET (dataintegration inom gruvdrift) hos CSIRO som exempel.
- [Bild 2](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_02.jpg): Agendan: dataflöden, bra data för AI, styrning och regler samt en workshop där 2–3 användningsfall poängsätts efter kvalitet, risk och ägarskap.
- [Bild 8](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_08.jpg): Strukturerad data har ett fast format, ofta rader och kolumner, till exempel budget och utfall.
- [Bild 9](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_09.jpg): Ostrukturerad data är fri text, bilder, ljud eller video, till exempel mötesanteckningar och kundmejl.
- [Bild 10](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_10.jpg): Data kan klassas efter struktur, innehåll, mätnivå, källa, tid och känslighet.
- [Bild 11](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_11.jpg): Skalsvar kan visa hur många som upplever något och fritext vad de beskriver som orsaker. AI:s mönster behöver granskas av människor.
- [Bild 12](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_12.jpg): Datatyper som tal, text, datum, listor och null (värde saknas).
- [Bild 13](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_13.jpg): Databastyper för olika behov, från relationsdatabaser till datalager och datasjöar.
- [Bild 14](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_14.jpg): En kunskapsbas beskriver även betydelse, samband och ibland regler. Exemplet med en obetald faktura är deduktion.
- [Bild 15](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_15.jpg): Standarder som stöd i AI-inventeringen: 5259, 42001, AI Act artikel 10, standarder om bias samt 27001 och 27701. Bilden säger ”felfri” om data, men artikel 10.3 i 2024 års text säger ”så långt som möjligt fria från fel”.
- [Bild 17](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_17.jpg): SIS sida om SS-EN ISO/IEC 5259-1:2025, del 1 om datakvalitet. Bokmärkesfältet är övertäckt.
- [Bild 18](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_18.jpg): SIS förklarar vad en standard är: bland annat får köpare och leverantörer ett gemensamt språk.
- [Bild 19](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_19.jpg): Råd till chefer om att kräva att projekt och leverantörer följer 5259 och 42001. Beteckningen SS-EN visar inte ensam det rättsliga stöd mot AI Act som artikel 40 ger harmoniserade standarder.
- [Bild 20](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_20.jpg): ISO:s startsida. Bokmärkesfältet är övertäckt.
- [Bild 21](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_21.jpg): ISO:s främsta AI-standarder. ISO/IEC 22989 om begrepp visades utan kostnad. Bokmärkesfältet är övertäckt.
- [Bild 22](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_22.jpg): ISO/IEC 42001 gäller hur organisationen styr och löpande förbättrar sitt AI-arbete.
- [Bild 24](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_24.jpg): En livscykel för programvarutestning. För mina kalkyler: kör samma tester igen när AI har ändrat en formel eller kod.

Jämförelserna med AI Act bygger på [kursens PDF med 2024 års text](../../litteratur/AI_act_2024_SV_TXT.pdf), utan ändringarna från 2026.

## Frågor att ta med till vindkraftskalkylerna

Bildens tre frågor, ställda till caset i delprov 1 och 2 (förslag för eget arbete, inget svar är givet):

- **Data in:** vilka värden i kalkylerna kommer från vilken källa, och vilka är antaganden?
- **Data ut:** är resultatet ett diskussionsunderlag, eller påverkar det beslut för till exempel närboende, markägare eller kommuner?
- **Spårbarhet:** går ett felaktigt resultat att följa tillbaka till ett visst indatavärde, en viss formel eller en viss källa?

---

[↩ Till kursens README](../../README.md)
