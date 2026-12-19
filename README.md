# Field to FHIR

**Field Impression → Hospital Discharge Disposition**

Field to FHIR shows EMS providers what happened to the patients they transported. It compares the field impressions with the hospital discharge diagnoses.

- **App:** https://olivia-h26.github.io/field-to-fhir/launch.html
- **Data Loader:** https://olivia-h26.github.io/field-to-fhir/admin-load.html

**Standards Used:** HL7 FHIR R4 (4.0.1), HL7 US Core 6.1.0, HL7 SMART App Launch 2.2.0

## Launch Instructions

**First URL to Open:** https://olivia-h26.github.io/field-to-fhir/admin-load.html

**Sandbox:** The SMART Health IT R4 sandbox (launch.smarthealthit.org), a public test server for SMART on FHIR apps. It provides a practice sign in and a FHIR R4 server, so the app can be demonstrated without any real patient system. The sandbox clears uploaded data on a regular basis, so the synthetic data has to be loaded again before each use.

**Launch Mode:** SMART standalone provider launch. The app starts the launch itself when you select **Sign in**.

**Settings to Enter:** None. The client ID (`my_web_app`), the scopes and the sandbox address are already in the app. The sandbox's practice sign in page accepts any password.

**Step 1: Load the Synthetic Data**

In a real EMS organization, its own systems would supply this data. In this demonstration the EMS Organization Medical Director, Dr. Albertine Orn, acts as the administrator. She is one of the sandbox's own sample practitioners, so she is still there after the sandbox is cleared, while the app's EMS providers exist only after the data is loaded. She is the closest example the sandbox allows of an EMS organization managing its data.

1. Open https://olivia-h26.github.io/field-to-fhir/admin-load.html and select **Sign in (admin)**.
2. On the sandbox sign in page choose **Dr. Albertine Orn**. Anyone else is turned away.
3. Select **Load demo data**. The page sends the whole synthetic data file to the HL7 FHIR Validator first. If the validator reports any error, nothing is loaded. If it reports no errors, the page creates the records that are missing and updates any that are out of date. Running it again does not create duplicates.

**Success Looks Like:** The page reports 0 validator errors, lists the records it created or updated, and shows **Next: EMS crew sign-in →**.

**Step 2: Sign In as an EMS Provider**

Each EMS provider sees only the transports they worked. The table shows each provider's transports, with the transports they led in bold.

1. Select **Next: EMS crew sign-in →**, or open https://olivia-h26.github.io/field-to-fhir/launch.html.
2. Select **Sign in**.
3. On the sandbox sign in page choose one of these EMS providers.

| EMS Provider | Transports |
| --- | --- |
| Abby Kowalski | **01**, 03, **09**, 10, **11** |
| Aaron Hale | 01, **03**, 09, **10**, 11 |
| Ada Natarajan | **02**, **05**, 07 |
| Abel Castillo | 02, 05, **07** |
| Adele Whitfield | **04**, 06, **08** |
| Adam Bell | 04, **06**, 08 |

**Success Looks Like:** The top of the dashboard says "Signed in as" with the provider's licensure level and name, and **My EMS patients** lists only that provider's transports.

**Step 3: Review the Transports**

Each transport shows the patient, the EMS providers on the transport, the receiving hospital, the EMS field impression, the hospital discharge diagnosis and disposition, and the vital signs from the scene and from hospital arrival.

1. Under **My EMS patients**, select a transport.
2. Compare the **EMS field impression** with the **Hospital discharge diagnosis**.

**Success Looks Like:** A banner labeled Same, More specific, Related or Different says how the hospital diagnosis compares with the EMS field impression.

**Step 4: Try the Triage Tag**

Case 11 is a patient who arrived unidentified. The transport shows triage tag MI-0107 as a QR code.

1. Sign in as Abby Kowalski or Aaron Hale and open case 11.
2. Scan the QR code with a phone camera, or select **Scan triage tag** in the dashboard and point the camera at it. In that same window you can also type MI-0107 and select **Look up**.

**Success Looks Like:** The case 11 patient opens. Signed in as any other EMS provider, the dashboard says "Triage tag MI-0107 is not on any of your transports."

## Purpose

**Who It Is For and the Problem It Addresses:** EMS providers rarely learn the hospital outcome for the patients they bring in. This app gives EMS providers in the field a read only view of their own transports, with the hospital discharge diagnosis next to their field impression.

**What the User Can Do**

- See only their own transports
- Compare their field impression with the hospital discharge diagnosis and disposition
- Compare vital signs from the scene and from hospital arrival
- See the EMS provider they worked with on each transport
- Open an unidentified patient's transport by triage tag

**Features**

- A SMART standalone provider launch with user level scopes
- Two sign in doors with different permissions, one for loading data and one for EMS providers
- A data loader that checks every record with the HL7 FHIR Validator before anything is saved
- Eleven synthetic EMS to hospital cases built on US Core 6.1.0 profiles
- A comparison of the EMS and hospital diagnosis codes using the SNOMED CT hierarchy
- US Core Provenance for the clinical records
- Restricted diagnoses that are counted but never shown
- An unidentified patient case matched by triage tag, with a QR code

**Changes from the Starter App:** The class starter app (samoanGuy7/Smart-App) is a patient facing app. A patient signs in with a patient standalone launch, sees a summary of their own sandbox record, and can share it as a SMART Health Link. Field to FHIR is provider facing and changes it in these ways.

- A provider standalone launch instead of a patient launch, with SMART 2.2.0 user level scopes instead of patient scopes
- PKCE required, and only trusted sign in servers accepted
- Two sign in doors, a data loader and an EMS provider dashboard
- Its own synthetic EMS and hospital data, checked by the HL7 FHIR Validator before it is loaded
- Everything listed under Features

## FHIR Data Retrieval and Use

**Sandbox:** The SMART Health IT R4 sandbox, reached through its SMART sign in.

**Requests and the Scopes They Use** (EMS provider door, all in `index.html`)

| What the Dashboard Does | Request | Scope Used |
| --- | --- | --- |
| Finds who signed in | The `fhirUser` Practitioner | `openid fhirUser`, `user/Practitioner.rs` |
| Shows each provider's role and agency | `PractitionerRole`, `Organization` | `user/PractitionerRole.rs`, `user/Organization.rs` |
| Lists only this provider's transports | `Encounter?participant=Practitioner/…` | `user/Encounter.rs` |
| Reads only those patients | `Patient` read | `user/Patient.rs` |
| Shows the EMS field impression and the hospital discharge diagnosis | `Condition?identifier=…` | `user/Condition.rs` |
| Counts restricted diagnoses without reading them | `Condition?…&_security=…\|R&_summary=count` | `user/Condition.rs` |
| Shows vital signs | `Observation?patient=…&code=…` (only the codes shown) | `user/Observation.rs` |
| Opens a transport from a triage tag | `Encounter?identifier=…&participant=…` | `user/Encounter.rs` |

The diagnosis comparison asks the HL7 terminology server (tx.fhir.org) whether one SNOMED CT code includes the other (`CodeSystem/$subsumes`). No patient information is sent, only the two codes.

**How the Resources Relate and How the App Uses Them**

- `Encounter` (the EMS transport and the hospital visit) points to the `Patient`, the EMS providers (`Practitioner`) and the `Organization`.
- `Condition` (field impression or discharge diagnosis) and `Observation` (vital signs and labs) point to the `Patient` and the `Encounter`.
- `PractitionerRole` links each EMS provider to the EMS agency and records their licensure level. NUCC has no separate code for the Advanced EMT (AEMT) level, so AEMT providers are coded with NUCC 146M00000X Intermediate Emergency Medical Technician and the app shows them as AEMT.
- `Provenance` points to the clinical records it covers.

The app starts from the signed in provider, finds that provider's EMS transports, then reads only the patients, diagnoses and vital signs connected to those transports.

**EMS Providers and the Cases:** Each transport has two EMS providers of the same licensure level, paired on purpose to show each level and the partner on the transport. The lead on the transport is recorded as the primary performer (PPRF) and the partner as the secondary performer (SPRF). The lead typically cares for the patient during transport and completes the patient care report, so the lead is also the author in that transport's Provenance. Licensure levels follow the 2019 National EMS Scope of Practice Model (NHTSA, NASEMSO), which NREMT certifies to. Each state licenses EMS providers within its borders.

| Case | Scenario | EMS Providers | What It Shows |
| --- | --- | --- | --- |
| F2F-01 | Chest discomfort | Abby Kowalski, Paramedic (PPRF); Aaron Hale, Paramedic (SPRF) | A suspected STEMI confirmed by the hospital |
| F2F-02 | Shortness of breath and fever | Ada Natarajan, AEMT (PPRF); Abel Castillo, AEMT (SPRF) | A suspected respiratory infection found to be pneumonia |
| F2F-03 | Sudden facial droop and weakness | Aaron Hale, Paramedic (PPRF); Abby Kowalski, Paramedic (SPRF) | A suspected stroke confirmed as an ischemic stroke |
| F2F-04 | Fall with severe hip pain | Adele Whitfield, EMT (PPRF); Adam Bell, EMT (SPRF) | A suspected hip fracture confirmed, discharged to a skilled nursing facility |
| F2F-05 | Confusion | Ada Natarajan, AEMT (PPRF); Abel Castillo, AEMT (SPRF) | Low blood sugar confirmed |
| F2F-06 | Right lower abdominal pain | Adam Bell, EMT (PPRF); Adele Whitfield, EMT (SPRF) | Suspected appendicitis confirmed |
| F2F-07 | Wheezing and respiratory distress | Abel Castillo, AEMT (PPRF); Ada Natarajan, AEMT (SPRF) | An asthma attack confirmed |
| F2F-08 | Car crash with head impact | Adele Whitfield, EMT (PPRF); Adam Bell, EMT (SPRF) | A concussion, plus a restricted diagnosis that is counted but never shown |
| F2F-09 | Fever, weakness and confusion | Abby Kowalski, Paramedic (PPRF); Aaron Hale, Paramedic (SPRF) | Suspected sepsis confirmed |
| F2F-10 | Sudden slurred speech and weakness | Aaron Hale, Paramedic (PPRF); Abby Kowalski, Paramedic (SPRF) | A suspected stroke that the hospital found was low blood sugar |
| F2F-11 | Unresponsive with no ID after a multi vehicle crash | Abby Kowalski, Paramedic (PPRF); Aaron Hale, Paramedic (SPRF) | An unidentified patient matched by triage tag and later identified |

The full scenarios are in `synthetic-patient-cases.json` and every record is in `field-to-fhir-data.json`.

**Provenance:** The data includes US Core 6.1.0 Provenance for the clinical records, one Provenance per documentation activity, 52 in all.

- **EMS (One per Transport):** The transport, field impressions and symptoms, and field measurements. The author is the EMS provider completing the ePCR, on behalf of the EMS agency. The transmitter is the EMS agency. Recorded at transfer of care.
- **Hospital (One per Activity):** Arrival measurements, procedures, diagnoses, and the visit at discharge. The author is the hospital. Recorded when each was documented.

Patients, practitioners, roles and organizations have no Provenance. FHIR R4 Provenance has no identifier, so the data loader finds an existing Provenance by its first target (`Provenance?target=`).

**Unidentified Patients (Mass Casualty Incident):** When a patient is unresponsive with no ID and cannot be identified, the record uses a temporary alias name (FHIR `name.use = temp`) instead of "John Doe," and gender is recorded as unknown rather than assumed.

The triage tag ID from the scene is stored on both the EMS transport and the hospital visit, so the outcome matches without a name. The dashboard shows the tag as a QR code. It holds only the app's sign in address and the triage tag number (for example MI-0107, with a state prefix as NASEMSO recommends), with no name and no health information. Scanning it, with the phone camera or the dashboard's Scan triage tag button, asks the server only for the signed in EMT's own transports with that triage tag identifier (`Encounter?identifier=…&participant=…`) and opens the patient if there is one. Anyone else sees that the tag is not on any of their transports, without learning whether it exists.

Once the hospital identifies the patient, the alias record points to the identified record with a FHIR `Patient.link` of type `replaced-by`, which in FHIR means the alias record must no longer be used and the identified record is used in its place. The dashboard follows that link and shows the identified name.

## SMART Workflow and Settings

**Library:** The app uses the fhirclient JavaScript library, version 3.0.1.

| Setting | EMS Provider Door | Data Loader Door |
| --- | --- | --- |
| Launch type | Standalone provider launch, started by Sign in | Standalone provider launch, started by Sign in (admin) |
| FHIR server (iss) | The SMART Health IT R4 sandbox, from `js/smart-config.js` | The same sandbox, with a sign in list of Dr. Albertine Orn only |
| Client ID | `my_web_app` | `my_web_app` |
| Redirect URI | `index.html` | `admin-load.html` |
| PKCE | Required | Required |

**How the App Finds the Sign In Server:** fhirclient reads the server's `.well-known/smart-configuration` to find its authorization and token addresses.

**Client ID, Client Secret and Access Token:** The client ID names the app and is public. A client secret would be a password for the app, and this app has none because it is a public client that runs in the browser. The access token is the temporary key the sandbox gives the app after sign in, and it is what lets the app request FHIR data.

**Scopes**

```text
EMS provider door
openid fhirUser
user/Organization.rs user/Practitioner.rs user/PractitionerRole.rs
user/Patient.rs user/Encounter.rs user/Condition.rs user/Observation.rs

Data loader door
openid fhirUser
user/Organization.crus user/Practitioner.crus user/PractitionerRole.crus user/Patient.crus
user/Encounter.crus user/Condition.crus user/Observation.crus user/Procedure.crus
user/Provenance.crus
```

- `openid` and `fhirUser` tell the app who signed in, as a FHIR Practitioner.
- `user/[Type].rs` allows reading and searching that resource type, as the signed in user. The EMS provider door needs each type listed for the requests listed under FHIR Data Retrieval and Use.
- `user/[Type].crus` allows creating, reading, updating and searching, with no delete. The data loader needs these to load and refresh the synthetic data.
- The server can grant fewer scopes than the app asks for. Each door's sandbox sign in address sets the most the sandbox will grant, so the EMS provider door can never get more than read and search.

**Redirect URI:** After sign in, the sandbox sends the browser back only to the exact redirect URI the app sent. That is how the authorization code reaches this app and no other page.

**The Sign In, Step by Step**

1. The sign in page calls `FHIR.oauth2.authorize()` with the client ID, scopes, redirect URI, iss and PKCE.
2. The sandbox shows its sign in page and the permissions being asked for. The app never sees a password.
3. The sandbox sends the browser back to the redirect URI with an authorization code.
4. The page calls `FHIR.oauth2.ready()`, which trades the authorization code and the PKCE code verifier for an access token.
5. The app reads who signed in, then sends every FHIR request with the access token, and the sandbox answers only what the granted scopes allow.

There is no patient launch context, because an EMS provider is not tied to one patient. The app finds the provider's own transports instead.

The EMS provider door accepts only two sign in servers. One is the sandbox. The other is Inferno's SMART App Launch STU2.2 test server, used only to test this app.

## How the App Handles Missing Information

- A missing value is shown as missing, never as normal. A vital sign that was not recorded shows a blank mark, and a missing birth date shows "Birth date unknown."
- A diagnosis record that cannot be found shows "Not found," not "none."
- If the terminology server cannot be reached, the dashboard says the codes could not be checked and asks the reader to compare the two diagnoses, instead of guessing.
- Diagnoses the hospital labeled restricted are never requested. The dashboard shows only how many exist.
- US Core 6.1.0 requires a gender on every patient. When it is not known, as for the unidentified patient in case 11, it is recorded as unknown rather than left out or guessed.
- When something cannot be loaded, the dashboard says what failed instead of showing a blank page.

## Development

**Synthetic Data:** Every patient, provider and organization in this app is synthetic. Never put real patient information into this app or the sandbox.

I created all eleven cases, the patients, the EMS providers and the organizations myself. The case scenarios are in `synthetic-patient-cases.json`, and `field-to-fhir-data.json` is built from them. Every record uses a US Core 6.1.0 profile on FHIR R4 4.0.1 and passes the HL7 FHIR Validator before it is loaded.

**How the Data Was Built:** I built this data by hand instead of generating it with a tool such as Synthea, so each case could show a specific EMS to hospital situation. I first developed the patients, the EMS agency, the three receiving hospitals and the EMS providers on the public HAPI FHIR test server, following the implementation guides this use case requires, FHIR R4 4.0.1 and US Core 6.1.0. When the sandbox reset, the app could no longer find the providers, because their server IDs had changed. Following my instructor's fix steps, I revised the data so the app finds every record by its own identifier, coded the diagnoses with an encoder, set separate permissions for each sign in door, and added records for specific cases to demonstrate the use case. The full dataset is one FHIR transaction Bundle in `field-to-fhir-data.json`. That file is the master copy. The data loader sends it to the sandbox, and it can be loaded again at any time.

Each server gives a record its own ID when the record is saved, and that ID changes whenever the record is saved again after a reset. The app never depends on those IDs. Every record carries its own identifier from the data file, such as F2F-01-EMS, and the app always looks records up by that identifier. Inside the file, records point to each other with temporary `urn:uuid` addresses, and the server connects those links to its own IDs when the file is loaded. The loader goes through the file twice, so a hospital visit can link to a diagnosis that comes later in the file.

**Sources Used**

| What | Source |
| --- | --- |
| Hospital diagnoses and procedures | ICD-10-CM and ICD-10-PCS, coded in an encoder and checked against the official coding guidelines |
| EMS field impressions and provider roles | SNOMED CT, checked on the HL7 terminology server (tx.fhir.org) |
| Vital signs and lab results | LOINC, with units in UCUM |
| EMS licensure levels and the ambulance agency | NUCC Health Care Provider Taxonomy |
| Hospital discharge disposition | NUBC patient discharge status codes, checked against the CMS Blue Button code list (https://bluebutton.cms.gov/fhir/CodeSystem/BENE-PTNT-STUS-CD/) |
| Race, ethnicity and language | CDC Race and Ethnicity codes and BCP 47 language codes, as US Core requires |
| Restricted diagnoses | HL7 confidentiality code R |
| Unidentified patient naming | AHIMA guidance, using a temporary alias instead of "John Doe" |
| Triage tag number | NASEMSO, with a state prefix |

**Secret Protection**

- The app is a public client, so there is no client secret, password or key in this repository or its history.
- The access token is kept only in the browser tab while the user is signed in. Sign out erases it, it is never saved to the repository, and the app never displays it.
- The data loader sends only synthetic data to the public HL7 FHIR Validator.

**Privacy, Confidentiality and Security**

- The dashboard requests only the EMS transports the signed in provider worked, then reads only those patients. Users who are not this agency's EMS providers see no patients.
- Measurements are requested only for the codes the dashboard shows.
- Diagnoses the hospital labeled restricted (HL7 confidentiality code R) are never requested. The dashboard asks the server only how many exist, then shows a notice.
- The triage tag QR code holds only the sign in address and the tag number, with no name and no health information. It opens a patient only after sign in, and only for the EMS providers on that transport.
- Each sign in door's permissions are limited by the sandbox itself, and the EMS provider door is read and search only.

**Limitations**

- The sandbox clears uploaded data, so the data must be loaded again before each use.
- The sandbox sign in list shows only some of its practitioners, so on some days an EMS provider may not appear in the list.
- The check that only Dr. Albertine Orn can load data runs in the browser. In a real system the authorization server would enforce it.
- The HL7 FHIR Validator cannot find the NUBC code system, so it gives a warning and cannot check the discharge disposition codes. These codes were checked against the CMS Blue Button code list instead.
- The sandbox is a test server. Its capability statement does not declare US Core, so some Inferno US Core server tests fail because of the server, not the data.
- In a real system each EMS provider would sign in with their own account instead of choosing from a list.

## Kill the Clipboard

Not applicable. Field to FHIR is a provider facing app, so the Kill the Clipboard feature for patient facing apps does not apply.

## Files

| File | Purpose |
| --- | --- |
| `launch.html` | EMS provider sign in page. Starts a SMART standalone provider launch with PKCE and accepts only trusted sign in servers. |
| `index.html` | Dashboard after sign in. Shows only the signed in EMS provider's own transports. |
| `admin-load.html` | Data loader. Signs in Dr. Albertine Orn only and loads the synthetic data after it passes the HL7 FHIR Validator. |
| `health.html` | Hosting check. |
| `js/smart-config.js` | The sandbox sign in address for the EMS provider door, with its scope limit. |
| `field-to-fhir-data.json` | The synthetic data, as one FHIR transaction Bundle. |
| `synthetic-patient-cases.json` | The synthetic case scenarios the data is built from. |
