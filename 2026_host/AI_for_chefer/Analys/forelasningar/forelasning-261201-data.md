# Föreläsning 2026-12-01: data för AI i den egna organisationen

**Kurs:** AI101A, AI för chefer och ledare (HKR) · **Tid:** kl. 10–12, Zoom · **Seminariets sidfot:** ”AI & Data för chefer och ledare | Seminarium & Workshop”

**Webbsida:** [Föreläsningar, AI101A](https://kentlundgren.github.io/Studier/2026_host/AI_for_chefer/Analys/forelasningar/)

**Underlag:** sex föreläsningsbilder från block 1 och början av block 2. Sammanfattningen återger det som står på bilderna, inte det som sades muntligt. Ordförklaringar märkta *(förklaring)* är tillagda och står inte på bilderna.

**Tema enligt [kursschemat](https://github.com/kentlundgren/Studier/blob/main/2026_host/AI_for_chefer/kursplan/Schema/SchemaICAL.ics):** Vilken data har du i din organisation? Hur använder du den idag? Hur skulle du vilja använda den?

## Bild 1: Sennerstens datalandskap och innovation i det (2013–2021)

[Visa bild 1](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_01.jpg)

- Rubriken kopplar föreläsarens datalandskap och innovationsarbete till perioden 2013–2021.
- Bilden visar en webbsida från CSIRO, på sidan beskriven som Australiens nationella forskningsmyndighet, om **VoxelNET**, en ”4D data integration platform” inom gruvdrift.
- Enligt sidan skapar VoxelNET virtuella, datarika avbildningar av verkliga processer och platser och kör simuleringar på dem. Insikterna ska kunna förbättra gruvdriften, bland annat processernas effektivitet.
- Illustrationerna visar drönare över ett dagbrott och i en gruvmiljö som delvis återges som kuber, samt en jordglob indelad i rutor.
- Sidans adress på bilden: `https://www.csiro.au/en/work-with-us/industries/mining-resources/Mining` (sidan gick inte att hämta, så bara det som syns på bilden återges).

*(förklaring)* En voxel är en volympunkt, den tredimensionella motsvarigheten till en pixel. 4D brukar avse tre rumsdimensioner och tid.

## Bild 2: agenda, ”Två timmar från inventering till handlingsplan”

[Visa bild 2](../../Bilder/261201/F%C3%B6rel%C3%A4sning_261201_bild_02.jpg)

| Tid | Block | Innehåll |
|---|---|---|
| 10.00–10.25 | 1. Från verktygslista till dataflöden | Varför AI-initiativ stannar av på grund av rörig data. Dataspårbarhet (data lineage) och affärsmässigt dataägarskap. |
| 10.25–10.55 | 2. Vad är ”bra” data för AI? | Strukturerad och ostrukturerad data, behörighetsstyrning vid RAG, bedömning av datakvalitet med SS-EN ISO/IEC 5259. |
| 10.55–11.10 | Paus | |
| 11.10–11.35 | 3. Styrning, integritet och regelefterlevnad | Skugg-AI, informationssäkerhet (ISO 27001/27701), ledningssystem för AI (SS-ISO/IEC 42001), riskklasser i EU:s AI-förordning. |
| 11.35–12.00 | 4. Workshop: stresstesta er AI-inventering | Välj 2–3 användningsfall ur den egna inventeringen och poängsätt dem efter kvalitet, risk och ägarskap. |

*(förklaring)* **RAG** (retrieval-augmented generation) innebär att AI-systemet först hämtar relevant material, till exempel interna dokument, och bygger svaret på det. Behörighetsstyrningen avgör vem som får få svar byggda på vilka dokument. **Skugg-AI** är AI-användning i arbetet som organisationen inte har godkänt eller inte känner till. **ISO** och **IEC** är internationella standardiseringsorganisationer, och **SS** respektive **SS-EN** visar att en standard är fastställd som svensk respektive europeisk och svensk standard. EU:s AI-förordning och dess riskklasser behandlas i [analysen av AI Act](../litteratur/ai_act_2024_analys.md).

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

## Kärnan hittills

Det avgörande för om AI ger värde är vilken data systemet får, var resultatet används och om ett fel går att spåra tillbaka till källan. Inventeringen bör därför beskriva dataflöden, och workshopen prövar användningsfallen efter kvalitet, risk och ägarskap. Bild 4 visar att det mellan indata och utdata finns både en lagringsdel och olika sätt att dra slutsatser. Vad som är bra data beror på typen av AI, och bild 6 lyfter aktualitet, enhetlighet och fullständighet.

## Frågor att ta med till vindkraftskalkylerna

Bildens tre frågor, ställda till caset i delprov 1 och 2 (förslag för eget arbete, inget svar är givet):

- **Data in:** vilka värden i kalkylerna kommer från vilken källa, och vilka är antaganden?
- **Data ut:** är resultatet ett diskussionsunderlag, eller påverkar det beslut för till exempel närboende, markägare eller kommuner?
- **Spårbarhet:** går ett felaktigt resultat att följa tillbaka till ett visst indatavärde, en viss formel eller en viss källa?

---

[↩ Till kursens README](../../README.md)
