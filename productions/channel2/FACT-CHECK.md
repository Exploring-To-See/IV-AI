# Fact check: channel 2, video 1 (India's chip map)

Read on **26 Oct 2026**. Every number and claim that appears on screen is below, with the page I opened and its status. "Opened" means the page or file text was read in this session. "Search extract" means I only saw a search-engine summary of a page I could not open; those items are **not** treated as verified. The as-of date for every project status is 26 Oct 2026.

**Status words:** `VERIFIED-PRIMARY` (official government, company or standards-body text read), `VERIFIED-SECONDARY` (a news page quoting an official statement, read), `OUR-ARITHMETIC` (calculated from two sourced numbers, shown with the working), `NOT-OPENED` (extract only; **verify before publish**), `CONTESTED` (sources disagree; not shown on screen).

## 1. Source ledger

| ID | Source | Date | What I did | Status |
|---|---|---|---|---|
| S1 | PIB Research, "Manufacturing Momentum: Building a Self-Reliant India", https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc2026814958601.pdf | 14 Aug 2026 (printed on the page; file metadata also 14 Aug 2026) | Downloaded the PDF with the reader, extracted the text with pdftotext, read all of it. Its footer lists the PIB press releases it draws on (for example PRID 2291171, 2284789); those individual pages returned HTTP 403 to my reader and were **not** opened. | Opened, official (PIB) |
| S2 | PIB Research, "India Semiconductor Mission 2.0: A ₹1,000 Crore Budget Push towards Semiconductor Self-Reliance", https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc202627782101.pdf | 7 Feb 2026 (printed; metadata 7 Feb 2026) | Same method; read all 9 pages. | Opened, official (PIB) |
| S3 | Micron, "Micron Celebrates Opening of India's First Semiconductor Assembly and Test Facility", https://investors.micron.com/news/press-release/2026/Micron-Celebrates-Opening-of-Indias-First-Semiconductor-Assembly-and-Test-Facility-02-28-2026/default.aspx | 28 Feb 2026 | Opened; quoted lines taken from the reader's extraction of the page. (The GlobeNewswire copy returned 403.) | Opened, company |
| S4 | PMO statement as quoted by Organiser, https://organiser.org/2026/02/28/342234/bharat/gujarat-pm-modi-inaugurates-microns-semiconductor-atmp-facility-commercial-production-of-home-grown-module-begins/amp/ | 28 Feb 2026 | Opened. The PMO's own page returned 403, so this is a news copy of the statement. | Opened, secondary |
| S5 | ASML Holding N.V., annual report FY2024 (SEC Form 6-K), https://www.sec.gov/Archives/edgar/data/937966/000093796625000011/a2024annualreportbasedon.htm | FY2024 | Opened; the reader returned the first 100,000 of 943,204 characters, which contained both quoted sentences. | Opened, company filing |
| S6 | ASML, "EUV lithography systems", https://www.asml.com/en/products/euv-lithography-systems | undated (copyright "2019-2026") | Opened. | Opened, company |
| S7 | SIA, "How are semiconductors made?", https://www.semiconductors.org/semiconductors-101/how-are-semiconductors-made/ | undated | Opened. | Opened, industry body |
| S8 | SIA, stage 3 front-end manufacturing, https://www.semiconductors.org/semiconductors-101/how-are-semiconductors-made/stage-3-front-end-manufacturing/ | undated | Opened. | Opened, industry body |
| S9 | SIA, stage 4 back-end manufacturing, https://www.semiconductors.org/semiconductors-101/how-are-semiconductors-made/stage-4-back-end-manufacturing/ | undated | Opened. | Opened, industry body |
| S10 | Tata Electronics home page, https://www.tataelectronics.com | read 26 Oct 2026; headlines dated 18 Sep 2026 | Opened; the page shows three press-release headlines (Kelington; Sojitz and NRS; Sumitomo Chemical). The release texts themselves were not opened here. | Opened, company (headlines only) |
| S11 | Tata Electronics and Kelington release as reprinted by BIS Infotech, https://www.bisinfotech.com/tata-electronics-and-kelington-collaborate-to-accelerate-operational-readiness-of-dholera-fab/ | article dated 24 Sep 2026 | Opened. A reprint, not the company's own page. | Opened, secondary |
| S12 | PTI via The Week, "First chip from Tata's Dholera plant to be out in Dec 2026: Vaishnaw", https://www.theweek.in/wire-updates/business/2024/03/13/del21-biz-chip-vaishnaw.html | 13 Mar 2024 | Opened. | Opened, secondary (news agency quoting the minister) |
| S14 | Wikipedia pages for Sanand, Dholera, Jagiroad, Veldhoven (coordinates) | read 26 Oct 2026 | Opened. | Opened, reference (not official) |
| S15 | Cabinet decision on two more units (Crystal Matrix, Suchi Semicon), 5 May 2026 | reported dates 5 May 2026 (one source says 15 May) | Only search extracts (Statesman, Newsdrum, India Shipping News and others). The PMO page returned 403. | **NOT-OPENED** |
| S16 | CG Semi start of commercial production and inauguration, 4 Jul 2026 | 4 Jul 2026 (extracts) | Search extracts only (Fone Arena, Superkalam, Drishti). | **NOT-OPENED** |
| S17 | Kaynes Semicon start of operations, 31 Mar 2026 | 31 Mar 2026 (extracts) | Search extracts only (CRN Asia, Outlook Business). One extract says H2 2026, which conflicts. | **NOT-OPENED, CONTESTED** |
| S20 | Rajya Sabha Unstarred Question 1496, MeitY, "Progress under semiconductor mission", https://sansad.in/getFile/annex/269/AU1496_caPGhe.pdf?source=pqars | answered 12 Dec 2025 | Downloaded and read in full. | Opened, official (Parliament) |

**Pages that refused my reader or did not load, and what I did:** the PIB press-release pages (HTTP 403), ism.gov.in (403), pmindia.gov.in (403), globenewswire.com (403), deccanherald.com (403), investors.micron.com listing (404), the Intel "From Sand to Silicon" post (a redirect chain that ended on a search page), tataelectronics.com/news (404). I did not try to get around any block. The PIB Research PDFs on `static.pib.gov.in` did open and carry the same figures the press releases do.

## 2. Claims shown on screen

| # | Claim as shown | Shot | Source and exact support | Status |
|---|---|---|---|---|
| C1 | 99.2% of mobile phones used in India are made domestically | 0.1 | S1: "99.2% of mobile phones used in India are now made domestically." | VERIFIED-PRIMARY |
| C2 | 12 approved units, investment over ₹1.64 lakh crore, as of July 2026 | 4.1, 4.2 | S1: "As of July 2026, twelve manufacturing units have been approved with investments exceeding ₹1.64 lakh crore." | VERIFIED-PRIMARY |
| C3 | Of the 12: 1 silicon fab, 1 silicon carbide fab, 1 integrated gallium nitride micro-LED display fab, 9 packaging units | 4.2 | S1, same paragraph. | VERIFIED-PRIMARY |
| C4 | Micron, Kaynes and CG Semi have started commercial production; one more is expected in 2026 (name not given) | 4.3, 6.1, 6.4 | S1: "three companies, Micron, Kaynes and CG Semi have already started commercial production. One more company is expected to begin operations in 2026." | VERIFIED-PRIMARY. The document's own date is 14 Aug 2026, so "producing" is as of that date. |
| C5 | All three are in Gujarat | 4.3 | S2 project list: Micron, CG Power and Kaynes are each "in Gujarat". | VERIFIED-PRIMARY |
| C6 | Kaynes and CG Semi are at Sanand (three pins at Sanand on the map, 4.11) | 4.11 | Press extracts: "Kaynes Semicon starts production at Sanand OSAT facility" (CRN Asia), "PM Modi inaugurates CG SEMI OSAT facility in Sanand" (Fone Arena). Micron at Sanand is in S3. | **NOT-OPENED for Kaynes and CG. Verify, or draw one pin plus "+2 in Gujarat".** |
| C7 | Semicon 1.0 approved Dec 2021, ₹76,000 crore; Semicon 2.0 approved July 2026, ₹1,27,500 crore | 6.3 | S1: "approved in December 2021 with an outlay of ₹76,000 crore ... Semicon 2.0 has been approved in July, 2026 with a total budget outlay of ₹1,27,500 crore." | VERIFIED-PRIMARY |
| C8 | Dec 2025: 10 projects, ₹1.60 lakh crore, 6 states | 4.1 | S2: "As of December 2025, 10 projects with a total investment of ₹1.60 lakh crore have been approved across 6 states." | VERIFIED-PRIMARY |
| C9 | The ten amounts add up to ₹1,60,365 crore | 4.1 | S2 list: 22,516 + 91,526 + 27,120 + 7,584 + 3,307 + 3,706 + 1,943 + 2,066 + 117 + 480 = 1,60,365. Matches "₹1.60 lakh crore". | OUR-ARITHMETIC (inputs VERIFIED-PRIMARY) |
| C10 | Adding the two May units (about ₹3,936 crore together) gives 1,64,301, matching "over ₹1.64 lakh crore" | 4.1 | 1,60,365 + 3,936 = 1,64,301. The 3,936 figure is from press extracts (S15). | OUR-ARITHMETIC; 3,936 is **NOT-OPENED**. If it is wrong, the check line is removed from 4.1. |
| C11 | About 20% of approved investment is in the three producing projects; about 56% is the Dholera fab | 4.5 | (22,516 + 3,307 + 7,584) = 33,407; 33,407 ÷ 1,64,301 = 20.3%. 91,526 ÷ 1,64,301 = 55.7%. Using the rounder 1.64 lakh crore gives 20.4% and 55.8%. Inputs from S2 and S1. | OUR-ARITHMETIC. Caveat on screen: approved investment is not money spent. |
| C12 | Taiwan makes over 60% of the world's semiconductors and nearly 90% of the most advanced chips | 2.5 | S2: "Taiwan alone produces over 60 per cent of the world's semiconductors and nearly 90 per cent of the most advanced chips." PIB gives no underlying source in the note. | VERIFIED-PRIMARY as a government statement; the underlying data is not checked |
| C13 | ASML is the world's only maker of EUV systems; EUV wavelength 13.5 nm | 2.3, 2.4 | S5: "ASML is currently the world's only manufacturer of EUV lithography systems." and "Using EUV light at a wavelength of 13.5 nm". S6: "prints microchips using light with a wavelength of just 13.5 nm". | VERIFIED-PRIMARY (the company's own statement) |
| C14 | ASML is in Veldhoven, Netherlands | 2.3 | S14: Veldhoven "is home to the headquarters of" the lithography manufacturer; coordinates 51°25′N 5°24′E. | VERIFIED-SECONDARY |
| C15 | Chip stages: design, front-end (fabrication), back-end (assemble, test, package) | 1.1 | S7: "Front-end manufacturing—also known as fabrication—transforms wafers into complex integrated circuits." "Back-end manufacturing assembles, tests, and packages chips". "Chip design is the process whereby engineers create the blueprints for semiconductor chips." | VERIFIED-PRIMARY (industry body) |
| C16 | Fab steps: deposition, photolithography, etching, doping, repeated "several hundred times" | 2.1, 2.2 | S8: steps "can be repeated several hundred times". | VERIFIED-PRIMARY |
| C17 | A wafer can yield "as many as tens of thousands of ready-to-use chips" | 1.5 | S9. | VERIFIED-PRIMARY |
| C18 | Back-end has five steps: dicing, die attach, bonding, encapsulation, testing | 3.1 | S9. | VERIFIED-PRIMARY |
| C19 | About 20% of global semiconductor design manpower is in India (industry estimates) | 1.2 | S20: "As per industry estimates, around 20% of global semiconductor design manpower is in India." | VERIFIED-PRIMARY as an estimate quoted by the ministry |
| C20 | ATMP / OSAT = Assembly, Testing, Marking, Packaging / Outsourced Semiconductor Assembly and Test; support up to 50% | 3.2 | S2 scheme list ("Compound Semiconductors and ATMP/OSAT Scheme ... up to 50 per cent capital assistance"; table row spells out ATMP). | VERIFIED-PRIMARY |
| C21 | Mohali SCL: 56 chips fabricated at 180 nm, from designs by more than 46 universities | 2.6 | S2 ("chip designers from more than 46 universities have designed and fabricated 56 chips at the Semiconductor Laboratory in Mohali"; "56 chips fabricated at 180 nm"). S20 repeats the 56 chips. | VERIFIED-PRIMARY. I describe it as "small scale" and "not one of the 12"; both are my reading, not the source's words. |
| C22 | Micron Sanand opened 28 Feb 2026; converts DRAM and NAND wafers from Micron's global manufacturing network into finished products; first shipment to Dell | 0.3, 3.3 | S3 (quoted in the VO and on the quote card). | VERIFIED-PRIMARY |
| C23 | "Tens of millions" of chips in 2026, "hundreds of millions" in 2027 | 3.4 | S3: "tens of millions of chips at Sanand in 2026, scaling to hundreds of millions in 2027". Shown as the company's expectation. | VERIFIED-PRIMARY (a forecast) |
| C24 | About $2.75 billion combined (Micron and government partners); ₹22,516 crore | 3.5 | S3 and S2. | VERIFIED-PRIMARY |
| C25 | PMO called them "first made-in-India semiconductor memory modules"; the statement mentions no wafers or fab | 3.6 | S4 (the article's quotation of the PMO text). | VERIFIED-SECONDARY |
| C26 | Micron planned capacity about 14 million units per week | 4.4 | S2. | VERIFIED-PRIMARY (planned) |
| C27 | Kaynes ₹3,307 crore, more than 6.33 million chips a day (planned); CG ₹7,584 crore, JV with Renesas Electronics America Inc. (USA) and STARS Microelectronic (Thailand) | 4.4 | S2. | VERIFIED-PRIMARY (planned capacity) |
| C28 | Rajya Sabha, 12 Dec 2025: asked about funds actually disbursed and utilised; the written reply gives no figure | 4.6 | S20: the question (a) asks for it; the reply paragraphs list the strategy, "ten (10) units", talent figures and no disbursement number. | VERIFIED-PRIMARY. I describe the reply as not stating a figure; I do not claim it was evasive. |
| C29 | Tata Electronics, Assam: ₹27,120 crore, 48 million units a day (planned) | 4.7 | S2. | VERIFIED-PRIMARY |
| C30 | Vama Sundari (Delhi), Uttar Pradesh: ₹3,706 crore, 36 million chips a month (planned) | 4.7 | S2. | VERIFIED-PRIMARY |
| C31 | 3D Glass Solutions, Odisha: ₹1,943 crore; SiCSem, Odisha: ₹2,066 crore, 5,000 wafers a month plus 8 million packaged units a month (planned) | 4.8 | S2. | VERIFIED-PRIMARY |
| C32 | CDIL, Punjab: ₹117 crore, expansion; ASIP, Andhra Pradesh: ₹480 crore | 4.9 | S2. | VERIFIED-PRIMARY |
| C33 | Crystal Matrix (GaN display fab, Dholera) and Suchi Semicon (OSAT, Surat), about ₹3,936 crore together, approved 5 May 2026 | 4.9, 4.10 | S15 only. | **NOT-OPENED. Verify on an official page.** |
| C34 | Dholera fab: ₹91,526 crore, PSMC (Taiwan) partner, 50,000 wafer starts a month (planned) | 5.1 | S2. | VERIFIED-PRIMARY |
| C35 | Planned investment US$11 billion; 12-inch (300 mm) fab | 5.4, 5.6 | S11 (reprint of the company release). I did not convert between ₹ and $ and do not say they are equal. | VERIFIED-SECONDARY |
| C36 | "The first chip from Dholera plant will be out in December 2026." (Vaishnaw, 13 Mar 2024) | 5.2 | S12, dated 13 Mar 2024 (PTI). | VERIFIED-SECONDARY (quote), as a past promise |
| C37 | Tata, Sept 2026: Kelington to support critical infrastructure and systems so the fab reaches "operational readiness for silicon wafer production" | 5.4 | S11. The reprint does not state a construction status or a first-chip date. | VERIFIED-SECONDARY |
| C38 | Tata partnerships dated 18 Sep 2026: Sojitz Corporation and NRS Corporation on a semiconductor materials supply chain for Dholera Fab; MoU with Sumitomo Chemical | 5.5 | S10, headlines only; the texts were not opened. | VERIFIED-PRIMARY for the headlines |
| C39 | Sanand and Dholera are in Ahmedabad district; about 84 km apart in a straight line | 4.11 | S14 (coordinates 22.98 N 72.38 E and 22.248 N 72.195 E; Dholera "Ahmedabad district"; the Sanand page places it in Ahmedabad district). Haversine distance 83.6 to 84.0 km depending on rounding of the coordinates. | OUR-ARITHMETIC (inputs from a non-official reference) |
| C40 | Status stamps: 3 चालू, 1 बन रहा है, 8 पता नहीं | 4.10, 6.1 | चालू from C4. बन रहा है for Dholera from C37 (the company says it is working toward "operational readiness") plus C34 (no production claimed). पता नहीं means I found no official page stating status. | A judgement from VERIFIED sources; the eight unknowns are the main item to verify (section 4) |

## 3. Claims I did **not** use, and why

| Claim | Where I saw it | Why it is not on screen |
|---|---|---|
| Dholera will start at 90 nm, not 28 nm; commercial output mid-2028 per the minister on 15 Jul 2026 | TechTimes, 17 Jul 2026 (opened) | One critical article; it gives no link for the minister's statement and the Tata spokesperson quote has no source. I could not tie it to an official page. It is the reason for the VERIFY beat 5.3. |
| First chip from Dholera in December 2026, as the current target | Outlook Business (opened; dated 11 Jun 2025) and dholera.news | A restatement of the March 2024 promise, not new information. |
| "Typical fab timeline 3 to 4 years" (Vaishnaw) | Search extract of Deccan Herald (403) | Not opened. |
| Kaynes commercial operations from 31 Mar 2026; first shipment of about 900 modules to AOS; CG Semi shipped to Renesas on 19 Jun 2026 | Search extracts | Not opened; dates conflict (one extract says H2 2026 for Kaynes). No date is shown for either company. |
| Micron cleanroom "more than 500,000 square feet" | A search extract of the same Micron release | The page text I read returned "one of the world's largest single-floor assembly and test cleanrooms" but not the number. |
| Intel's wafer size, ingot weight and 99.9999% purity | Intel 2012 blog (search extract only) | The page did not open. Only the fab's own "12-inch (300 mm)" statement (S11) is used. |
| SiCSem is the silicon carbide fab | Name only | S1 says there is one SiC fab; S2 does not label which of the ten it is. The video does not say it. |
| Vama Sundari makes display driver chips | Search extract | S2 gives capacity but no product; not said. |
| India's "first" made-in-India chip | Several press pieces | "First" is used differently by different sources (Micron modules, Kaynes' multi-chip module, Mohali chips). Not used in the title or VO beyond quoting the PMO's own words (C25). |

## 4. Verify before publish (needs a human with a browser)

1. **Eight statuses.** Open the PIB and MeitY pages (PRIDs 2291171 and 2284789 are listed in S1's footer; the ISM site; the Parliament answers) and the companies' own pages. For each of Tata (Assam), Vama Sundari, 3D Glass, SiCSem, CDIL, ASIP, Crystal Matrix and Suchi Semicon, record: building, producing, or no news. Re-stamp the board (shots 4.10, 6.1, 6.2) and the thumbnail ("8 का पता नहीं" will change).
2. **The fourth company** PIB says will start in 2026 (S1). Name it or keep it unnamed.
3. **Beat 5.3.** Find an official statement of Dholera's current first-chip or first-wafer date and node. Choose line A (no official new date) or line B (the official date and source). Check The Hindu BusinessLine, MeitY and Tata's own newsroom only as pointers; the line must rest on a ministry or company page.
4. **Kaynes and CG at Sanand** (C6), and whether to show their start dates.
5. **The two May 2026 units** (C33) and the ₹3,936 crore figure (C10).
6. **Re-read S1 and S2's linked PIB press releases** to confirm the PIB Research backgrounders match the original releases word for word on C2 to C5.
7. **If the video publishes after 26 Oct 2026:** update every status and the title date; check whether the 12-unit count has changed (it went from 10 to 12 in 2026).
8. **Legal:** no investment advice; Kaynes and CG Power are listed companies; do not describe any company as failing or misleading. The VO says the PMO and the company are not wrong, and means it. A person with legal or editorial judgement reads shots 3.6, 4.6 and 5.5 before publish.
