# Aquaculture innovation potential from OD Mekong data in Cambodia

The strongest opportunity is a **Cambodia Aquaculture Resilience and Response Map** that converts OD Mekong’s baseline aquaculture map into decisions about where to send extension support, water and disease monitoring, feed or seed assistance, and anticipatory cash or relief. The OD Mekong data is a useful starting layer, but it is not sufficient on its own for a live warning system because its core observations describe 2011 and the metadata was last modified in 2019. [1]

## The idea

The product would answer one operational question for Fisheries Administration teams, provincial departments, NGOs, and social-protection partners:

> Which aquaculture-dependent places and households should receive support first, what risk is emerging, and what action should be funded or delivered?

The map would combine four layers:

1. **Baseline exposure:** OD Mekong’s provincial aquaculture production, fish consumption, fishing dependence, and related fish-production fields.
2. **Current hazard:** rainfall, drought, flood, heat, water level, salinity where relevant, and weather or hydrological forecasts.
3. **Aquaculture sensitivity:** species, production system, pond or cage location, stocking stage, water-quality observations, disease reports, and dependence on purchased feed or seed.
4. **Response capacity:** farmer groups, hatcheries, extension officers, veterinary or aquatic-animal-health services, emergency stocks, cash-program coverage, and accessible roads or markets.

The output should be a ranked action list rather than a map alone. For example: “Prioritize water-quality testing and feed support in these communes,” “send a disease-response team to these clusters,” or “pre-position cash for registered aquaculture households likely to lose stock after a forecast flood.”

## What the OD Mekong dataset contains

The main record is **Aquaculture production and consumption in Cambodia (2011)**. It is published by Open Development Cambodia and attributes the source to Cambodia’s Fisheries Administration, with data provided through Save Cambodia’s Wildlife’s Atlas Working Group. It is available as GeoJSON, KML, ZIP/Shapefile, JPEG, and WMS. [1]

The downloaded GeoJSON contains **24 provincial records**. The fields include province code and name, aquaculture production in tonnes (`aq_pro`), fishers per 1,000 inhabitants, small-scale fish catch, commercial catch, marine fish catch, total fish catch, fish consumption in grams, coordinates, and a last-update field. I calculated **72,000 tonnes** by summing the available provincial `aq_pro` values. The largest reported aquaculture values are Phnom Penh at 18,000 tonnes and Kandal at 14,560 tonnes, followed by Siem Reap at 4,170 tonnes and Takeo at 4,120 tonnes.

The dataset also has useful companion layers. **Fish production** provides related 2011 production metrics, while **Fish consumption** provides a consumption layer. Both are provincial-scale and tied to the same older data family. [2] [3]

The dataset is therefore well suited to:

- locating the historical concentration of aquaculture activity;
- identifying provinces for a pilot or baseline comparison;
- combining production with food-security or livelihood indicators;
- providing a common geographic reference for agencies that do not share a live aquaculture registry.

It is poorly suited to:

- estimating current farm output;
- predicting disease or flood losses by itself;
- identifying individual farms or vulnerable households;
- releasing cash automatically without a current beneficiary and trigger system;
- measuring trends, because it is a single historical year rather than a time series.

The metadata also contains fields with unclear definitions or units, including `SmallS_F_C`, `Commercial`, `Marine_F`, `TT`, `TMCFi`, `FCFi`, `MCFi`, `PFCFi`, and `PMCFi`. The metadata explicitly marks several of these attributes as unknown. The dataset license is also listed as unspecified and copyright is marked unclear, so a production deployment should confirm reuse and redistribution terms with OD Mekong and the source agencies. [1]

## Cambodian context

Aquaculture matters because Cambodia is simultaneously facing pressure on wild fisheries, high dependence on fish for nutrition, and demand for more reliable aquatic food production. WorldFish reports that fish provides 76% of household protein intake and that Cambodia’s 2022 total fish production was 862,000 metric tonnes, including 330,600 tonnes from aquaculture. [4]

The 2021 Cambodia Agriculture Survey provides a more current structural reference than the OD Mekong map. It estimates that 89,050 agricultural household holdings were involved in aquaculture, with 73,097 holdings reporting pond aquaculture. The total area devoted to aquaculture in household holdings was estimated at 1,949 hectares. Striped catfish and catfish were the most common reported species by household holdings. [5]

These figures show why a response product should connect production geography to households and production systems. Provincial output alone cannot tell a response agency whether a shock affects many small pond farmers, a smaller number of intensive farms, cage operators, hatcheries, or households that farm fish mainly for food.

The sector’s policy priorities already match the proposed use case. Cambodia’s National Strategic Plan for Aquaculture Development 2016–2030 calls for better access to quality seed, water, and feed; stronger technical knowledge; disease and environmental management; improved product quality and value; finance; market information; and better coordination among government, development partners, and private firms. [6]

The value-chain evidence also points to data needs that are more practical than a general information portal. Feed and seed are major inputs, many commercial feeds are imported from Vietnam, production estimates have differed substantially across sources, and farmers face competition from imported fish. The analysis identifies weak farmer organization, limited access to information and finance, and environmental risks from feed, waste, and disease transmission. [7]

Climate adds a clear anticipatory-action case. FAO identifies changing rainfall, storms, salinity, temperature, water availability, and weak monitoring as risks for Cambodian aquatic ecosystems and dependent communities. It also notes that fishers’ traditional weather signals have become less reliable and that stakeholders have limited capacity to use climate information for adaptation. [8]

## Data strengths and weaknesses

### Strengths

**It is openly accessible and machine-readable.** The GeoJSON and WFS resources can be connected to a spatial database without manual digitization. [1]

**It provides a national baseline.** The 24-record structure is simple enough for a first prioritization model and covers all provinces represented in the dataset.

**It connects aquaculture with food and livelihood indicators.** Production, fish consumption, and fishing-dependence fields create a starting point for a food-security lens rather than a production-only lens.

**It has clear lineage.** The record names the Fisheries Administration and the Atlas Working Group as the main source chain. That is useful for validation and for identifying the agencies that could help update it. [1]

### Weaknesses

**It is old for operational decisions.** The reference year is 2011. The dataset was uploaded in 2015 and modified in 2019, but those metadata dates do not make the underlying observations current. [1]

**It is too aggregated.** Province-level points or attributes cannot locate farms, ponds, cages, hatcheries, or affected households. Provincial totals can hide large differences between communes.

**It is not a time series.** There is no direct basis for detecting growth, decline, seasonality, or shock impacts.

**Definitions are incomplete.** Several fields have unknown attributes or unknown units. This limits safe use of the catch-related fields and makes automated comparison risky. [1]

**It does not contain causal or predictive signals.** There are no live weather, water-quality, disease, price, feed, seed, credit, road-access, or beneficiary fields.

**Data governance needs confirmation.** The metadata lists the license as unspecified and copyright as unclear for the main dataset. [1]

## Innovation level and impact potential

I would rate the concept as **moderate innovation overall, with high public-value potential**.

The underlying technique is not novel. It is a geospatial data-integration and prioritization system. The innovation comes from linking an open historical baseline to current hazard signals, local aquaculture conditions, and a defined response workflow. That is more useful than building another descriptive dashboard because it creates a path from data to budget allocation or early assistance.

| Dimension | Assessment | Reason |
| --- | --- | --- |
| Novelty of technology | Low to moderate | Maps, scoring models, forecasts, and SMS alerts are established tools. |
| Novelty of application | Moderate | Aquaculture-specific prioritization can join production, climate, disease, and social protection data in one workflow. |
| Feasibility | Moderate | The baseline is accessible, but current farm, hazard, and beneficiary data need agreements and field collection. |
| Potential impact | High | Better targeting can protect food supply, household income, and scarce extension or relief resources. |
| Risk of harm | Moderate | Bad scores could exclude farmers, misdirect cash, expose sensitive locations, or encourage production in unsuitable areas. |

The highest-value impact is likely to come from **better targeting**, not from prediction claims. A defensible first product can rank places for verification and support. It should not claim to forecast farm losses until it has enough current observations and has been tested against actual events.

## Priority users and decisions

**Fisheries Administration and provincial fisheries departments** could use the system to prioritize extension visits, disease surveillance, water-quality testing, and support to hatcheries or farmer groups.

**Ministry of Agriculture, Forestry and Fisheries planners and development partners** could use it to allocate pilot funds, climate-adaptation resources, feed or seed support, and technical assistance across provinces or communes.

**Social-protection and humanitarian agencies** could use a verified trigger layer to identify where anticipatory cash or in-kind relief should be considered after a flood, drought, heat, or disease event. The product should support case review rather than make final eligibility decisions automatically.

**Farmer organizations and NGOs** could use localized advisories and service directories. They should receive simple actions, not the full internal risk score.

**Researchers and data journalists** could use the open baseline for analysis, provided historical and current data are clearly separated.

## Risks and safeguards

**Stale-data risk:** A 2011 provincial value may be mistaken for current production. Display the observation year on every chart and prevent the system from presenting the baseline as a current estimate.

**Exclusion risk:** Unregistered farms, women farmers, small-scale operators, cage farmers, and households outside formal programs may be missed. Use community verification and publish coverage metrics.

**False-alert risk:** A weather or water threshold may trigger an alert without actual farm damage. Use alerts to initiate verification, then record whether the event was confirmed.

**Privacy risk:** Farm locations and beneficiary records can expose households or commercially sensitive operations. Keep household-level data access-controlled and publish only aggregated public layers.

**Environmental risk:** A production-expansion score could encourage aquaculture in locations with water-quality, biodiversity, disease, or land-tenure problems. Add environmental and water-use constraints before recommending expansion.

**Data-definition risk:** Unknown units and inconsistent names can produce invalid rankings. Maintain a data dictionary, unit tests, provenance fields, and a manual sign-off process for every indicator used in the score.

**Institutional risk:** A tool that does not fit an existing budget or response process will become a map without users. Define one decision owner, one response protocol, and one recurring update cycle before building advanced features.

## Recommended MVP

### MVP name

**Aquaculture Resilience Prioritization Pilot**

### Pilot geography

Start with **Kandal, Phnom Penh, and Kampong Thom**. Kandal and Phnom Penh are high-value locations in the OD Mekong baseline. Kampong Thom is a useful test of a rural, fisheries-dependent setting with active community fisheries and aquaculture work documented by WorldFish. [1] [4]

A second selection option is to replace Phnom Penh with a coastal province if the intended program is marine or brackish aquaculture. The first pilot should not mix very different production systems without separate scoring rules.

### MVP users and decisions

Choose one lead user group, preferably provincial Fisheries Administration teams working with one NGO or development partner. The MVP should support three decisions:

1. Which communes should receive the next extension or water-quality visit?
2. Which farmer groups should be checked before or during a forecast shock?
3. Which locations should be proposed for anticipatory cash or relief after verification?

### MVP data package

- OD Mekong 2011 aquaculture production and consumption baseline.
- Commune boundaries and population or agricultural-household counts.
- A simple current aquaculture registry collected through provincial teams or farmer groups.
- Farm type, species, pond/cage status, approximate location, household size, and dependence on aquaculture income or food.
- Seven-day and seasonal rainfall, temperature, flood, drought, and water-level indicators from an agreed public source.
- Weekly or event-based field reports on mortality, disease symptoms, water quality, feed or seed disruption, and market access.
- A response directory showing extension staff, laboratories, hatcheries, farmer groups, cash-program contacts, and relief stocks.

The first version can work with a structured mobile form and a lightweight web map. It does not need a machine-learning model.

### Scoring logic

Use a transparent score with four components:

`Priority = exposure + current hazard + sensitivity − response capacity`

Keep each component explainable. For example, exposure can use baseline aquaculture production and the number of registered aquaculture households. Hazard can use forecast rainfall or heat against locally agreed thresholds. Sensitivity can use species, production stage, water access, and household dependence. Response capacity can include distance to extension or testing services and whether support has already been delivered.

The score should produce three outputs:

- a ranked list of communes for field verification;
- a recommended action and responsible organization;
- a confidence label showing data freshness and coverage.

### Anticipatory cash or relief workflow

The product should not pay households directly in the first release. It should support a controlled workflow:

1. A forecast or field report crosses a published threshold.
2. The system identifies exposed aquaculture locations and affected program areas.
3. Staff verify the event through a short mobile form or phone-based confirmation.
4. The responsible agency approves a response package.
5. Cash, feed, seed, water-quality support, or relief is delivered through the existing program.
6. The outcome is recorded so the threshold and score can be evaluated.

This design connects data to concrete action while keeping financial decisions accountable.

### Success measures after one production cycle

The pilot should be judged by operational results:

- percentage of priority locations with current data less than 90 days old;
- time from alert to field verification;
- share of verified alerts that led to a useful action;
- cost per verified household or farmer group reached;
- agreement between the ranking and expert field judgment;
- number of excluded or newly identified households found through community validation;
- reduction in avoidable response delay or duplicated visits;
- farmer-reported usefulness of the advice or support.

## Final recommendation

Proceed with the idea as a **decision-support and response-prioritization pilot**, not as a standalone aquaculture dashboard or a predictive-loss product. OD Mekong supplies a credible open baseline and geographic starting point, while the 2021 Agriculture Survey, climate information, field reports, and a controlled beneficiary workflow can make the system current enough to support real decisions. [1] [5]

The most important investment is not a more complex map. It is an update mechanism that gives provincial teams a simple way to report current farms, hazards, actions, and outcomes. If the pilot can show that those updates improve the timing and targeting of extension visits or verified assistance, the same infrastructure can later support anticipatory cash, disease surveillance, and climate-resilient aquaculture planning.

## References

[1]: https://data.opendevelopmentmekong.net/en/dataset/map_aquaculture_production "Aquaculture production and consumption in Cambodia (2011), OD Mekong Datahub"
[2]: https://data.opendevelopmentmekong.net/en/dataset/map-fish-production "Fish production, OD Mekong Datahub"
[3]: https://data.opendevelopmentmekong.net/en/dataset/map_fish_consumption "Fish consumption, OD Mekong Datahub"
[4]: https://www.worldfishcenter.org/where-we-work/asia/cambodia "Cambodia country profile, WorldFish"
[5]: https://nis.gov.kh/wp-content/uploads/2026/06/CAS-2021-%E2%80%93-Report-4-%E2%80%93-Aquaculture-and-Capture-Fishing-%E2%80%93-ENG.pdf "Cambodia Agriculture Survey 2021: Aquaculture & Capture Fishing"
[6]: https://www.fao.org/faolex/en/documents/LEX-FAOC235912/national-strategic-plan-for-aquaculture-development-in-cambo-khm-2017 "National Strategic Plan for Aquaculture Development in Cambodia (2016–2030)"
[7]: https://www.kit.nl/wp-content/uploads/2019/05/VCA4D-9-Cambodia-Aquaculture.pdf "Aquaculture value chain analysis in Cambodia"
[8]: https://openknowledge.fao.org/server/api/core/bitstreams/f2d3b9a7-ce34-403a-af3f-eff4e0db7eac/content "Climate adaptation and resilience in Cambodia’s coastal fishery-dependent communities"
