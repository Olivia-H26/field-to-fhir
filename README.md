# Field to FHIR

**Field Impression → Hospital Discharge Disposition**

Field to FHIR is a SMART standalone provider launch app that shows EMS providers what happened to the patients they transported. It compares their field impressions with the hospital discharge diagnoses. EMS providers can also scan a patient's SMART Health Link, open an unidentified patient's transport by triage tag, and share the handoff with the receiving hospital as a SMART Health Link.

- **App:** https://olivia-h26.github.io/field-to-fhir/launch.html
- **Data Loader:** https://olivia-h26.github.io/field-to-fhir/admin-load.html
- **Patient Page:** https://olivia-h26.github.io/field-to-fhir/patient-qr.html

**Standards Used:** HL7 FHIR R4 (4.0.1), HL7 US Core 6.1.0, HL7 SMART App Launch 2.2.0, HL7 International Patient Summary (IPS) 2.0.1, HL7 SMART Health Cards and Links IG 1.0.0 (SMART Health Links only)

**Why IPS 2.0.1 for the Handoff:** EMS data standardization in modern interoperability is practically "uncharted". There is no published HL7 FHIR 4.0.1 implementation guide for an EMS transport handoff to the emergency department. The FHIR IG Registry lists two IHE EMS guides, Paramedicine Care Summary (PCS) and Quality Outcome Reporting for EMS (QORE), and both are FHIR STU3 (3.0.1) trial implementations. The newer IHE Paramedicine Summary of Care (PSC), Revision 3.0, is a draft for public comment. The HL7 EMS Patient Care Report guide is for CDA, not FHIR. So the handoff uses the published standards that apply: an IPS 2.0.1 document of US Core 6.1.0 records, presented in the order the FHIR 4.0.1 Documents page gives, shared as a SMART Health Link, with the NEMSIS section codes from LOINC for the EMS sections.

## Launch Instructions

**First URL to Open:** https://olivia-h26.github.io/field-to-fhir/admin-load.html

**Sandbox:** The SMART Health IT R4 sandbox (launch.smarthealthit.org). It clears uploaded data on a regular basis, so the synthetic data is loaded again before each use.

**Launch Mode:** SMART standalone provider launch, started by **Sign in**.

**Settings to Enter:** None. The client ID (`my_web_app`), the scopes and the sandbox address are already in the app. The sandbox's practice sign-in page accepts any password.

**Step 1: Load the Synthetic Data**

1. Open the Data Loader and select **Sign in (admin)**.
2. Choose **Dr. Albertine Orn**, the EMS Organization's Medical Director. She is the Administrator for the EMS Organization ClearSync, and she is a SMART sandbox default provider, so we can depend on her being there for the admin loads required to load the test patients.
3. Select **Load demo data**. The data file is checked with the HL7 FHIR Validator first. If it reports any error, nothing is loaded. If HL7's online validator (validator.fhir.org) is not responding, the app says so and offers **Try again** or **Use an installed HL7 FHIR Validator (version 7.0.10 or newer)**. Running it again does not create duplicates.

**Success Looks Like:** 0 validator errors, a list of the records created or updated, a line for each of the six cases, and **Next: EMS Provider Sign-In →**.

**Step 2: Sign In as an EMS Provider**

1. Select **Next: EMS Provider Sign-In →**, or open the App link, and select **Sign in**.
2. Choose one of these EMS providers. Each sees only the transports they worked. The transports they led are in bold.

| EMS Provider | Licensure Level | Transports |
| --- | --- | --- |
| Abby Kowalski | Paramedic | **01**, 10, **11** |
| Aaron Hale | Paramedic | 01, **10**, 11 |
| Ada Natarajan | AEMT | **05**, 07 |
| Abel Castillo | AEMT | 05, **07** |
| Adele Whitfield | EMT | **08** |
| Adam Bell | EMT | 08 |

**Success Looks Like:** "Signed in as" with the provider's licensure level and name, and a choice of **Field** or **FHIR**.

**Step 3: FHIR Options, the Completed Loop**

1. Select **FHIR**, then **Outcome Loop**, and choose a transport under **My EMS patients**.
2. Compare the **EMS field impression** with the **Hospital discharge diagnosis**.

**Success Looks Like:** A banner labeled Same, More specific, Related or Different, with the vital signs, EMS interventions, allergies and home medications for that transport. Select **Handoff Summary** to see a transport's handoff summary. The case 01 handoff summary shows the 12-lead ECG.

**Step 4: Field Options, Triage Tag**

1. Sign in as Abby Kowalski or Aaron Hale, select **Field**, then **Scan QR Code or Triage Tag**.
2. Type MI-0107 and select **Look up**, or scan the case 11 tag QR code.

**Success Looks Like:** The case 11 patient opens. Any other EMS provider sees "Triage tag MI-0107 is not on any of your transports." **Create Triage Tag** makes a new tag number, QR code and temporary name, and prints them on a bracelet in the triage color the EMS provider chooses.

**Step 5: The Patient's SMART Health Link**

1. Open the Patient Page. Under **I am**, choose **Taylor Morgan (F2F-07)**, choose a passcode of at least 4 characters, select **Show my QR code**, then **Save QR image**.
2. In the app, signed in as Abel Castillo or Ada Natarajan, select **Field**, **Scan QR Code or Triage Tag**, then **Take or choose photo of QR code**, choose the saved image and enter the passcode.

**Success Looks Like:** Taylor Morgan's transport opens with a panel labeled "Patient-provided summary, shared by the patient through a SMART Health Link. Confirm it with the patient." showing asthma, a peanut allergy, an albuterol inhaler and an epinephrine auto-injector. Cases 05 and 10 work the same way without a passcode. Each link expires after 24 hours, so make new ones on the day of a demo.

**Step 6: Share the Handoff with the Receiving Hospital**

1. Select **Field**, then **Create SMART Link for Handoff**, and choose a transport. Case 08 shows a restricted handoff, and case 01 carries the 12-lead ECG.
2. Choose 10, 30 or 60 minutes and select **Share handoff**. The handoff is built as an IPS 2.0.1 document and checked with the HL7 FHIR Validator first, which can take a minute.

**Success Looks Like:** A QR code with a six digit passcode, the expiration time, the confidentiality label (N, or R for case 08) and 0 validator errors. Scanning it opens `handoff-viewer.html`, which shows the link's label ("EMS handoff, triage tag MI-0107" for case 11), asks for the passcode and shows what the receiving nurse sees.

## Working App and Clear Purpose

**Who It Is For:** Patients and EMS providers intersecting at the point of care in the field.

**Problem It Addresses:** EMS providers rarely learn the hospital outcome for the patients they bring in. The modern interoperability standards facilitate the capacity to include everyone in the communication loop, particularly the patient population Kill the Clipboard is centered around and their providers. Additionally, the need for all providers to have access to quality measures derived from their performance is an important and overlooked aspect of providing care in any setting. This app also highlights the gaps in EMS interoperability workflows and the administrative burden placed on an already taxed and time constrained patient care window at the onset of care, especially for the patients who benefit from the Kill the Clipboard feature. The lack of data consistency and quality at such a pivotal point of care leads to data quality issues downstream.

**What the User Can Do**

- See only their own transports and compare the field impression with the hospital discharge diagnosis and disposition
- Compare vital signs on scene, before handover and on hospital arrival, with the EMS medications, procedures and the patient's response
- See the 12-lead ECG that EMS recorded and carry it into the handoff
- Open an unidentified patient's transport by triage tag
- Create a color-coded triage tag bracelet with a temporary name for an unidentified patient
- Scan a patient's SMART Health Link and review the summary with the patient
- Share the transport with the receiving nurse as a SMART Health Link

**Changes from the Starter App:** The starter app (samoanGuy7/Smart-App) is patient facing, with a patient standalone launch and patient scopes. Field to FHIR is provider facing.

- A provider standalone launch with SMART 2.2.0 user level scopes, PKCE required, and only trusted sign-in servers accepted
- Two sign-in doors, a data loader and an EMS provider dashboard
- Its own six synthetic EMS to hospital cases on US Core 6.1.0, checked by the HL7 FHIR Validator before loading
- A 12-lead ECG image stored as a US Core 6.1.0 DocumentReference, linked from the rhythm reading and carried in the handoff
- A diagnosis comparison using the SNOMED CT hierarchy
- Triage tag lookup, triage tag bracelets, patient SMART Health Link reading, and a handoff SMART Health Link to the receiving hospital

**The Six Cases:** Each crew is two EMS providers of the same licensure level, so each level has at least one transport.

| Case | Scenario | What It Shows |
| --- | --- | --- |
| F2F-01 | Chest pressure at work | A heart attack (STEMI) confirmed, and a 12-lead ECG in the handoff |
| F2F-05 | Confusion | Low blood sugar confirmed, and a patient SMART Health Link |
| F2F-07 | Wheezing and respiratory distress | An asthma attack confirmed, and a patient SMART Health Link with a passcode |
| F2F-08 | Car crash with head impact | A concussion, and a restricted handoff |
| F2F-10 | Sudden slurred speech and weakness | A suspected stroke that the hospital found was low blood sugar, and a patient SMART Health Link |
| F2F-11 | Unresponsive with no ID after a multi vehicle crash | An unidentified patient matched by triage tag and later identified |

## FHIR Data Retrieval and Use

**Sandbox:** The SMART Health IT R4 sandbox, reached through its SMART sign-in. All requests are in `index.html`.

| What the Dashboard Does | Request | Scope Used | Code |
| --- | --- | --- | --- |
| Finds who signed in | The `fhirUser` Practitioner | `openid fhirUser`, `user/Practitioner.rs` | [index.html line 499](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L499) |
| Shows role and agency | `PractitionerRole`, `Organization` | `user/PractitionerRole.rs`, `user/Organization.rs` | [index.html line 488](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L488), [index.html line 501](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L501) |
| Lists only this provider's transports | `Encounter?participant=Practitioner/…` | `user/Encounter.rs` | [index.html line 566](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L566) |
| Reads only those patients | `Patient` read | `user/Patient.rs` | [index.html line 579](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L579) |
| Field impression and symptoms EMS documented | `Condition?patient=…&category=…&encounter=…` | `user/Condition.rs` | [index.html line 1100](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1100) |
| Hospital discharge diagnosis | `Condition` read, from the hospital `Encounter` diagnosis | `user/Condition.rs` | [index.html line 1101](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1101) |
| Vital signs and exam findings | `Observation?patient=…&code=…` | `user/Observation.rs` | [index.html line 1096](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1096) |
| Opens a transport from a triage tag | `Encounter?identifier=…&participant=…` | `user/Encounter.rs` | [index.html lines 648 to 649](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L648-L649) |
| Allergies and home medications | `AllergyIntolerance?patient=…`, `MedicationRequest?patient=…&intent=order,plan` | `user/AllergyIntolerance.rs`, `user/MedicationRequest.rs` | [index.html lines 1138 to 1139](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1138-L1139) |
| Medications EMS gave | `MedicationAdministration?patient=…` | `user/MedicationAdministration.rs` | [index.html line 1141](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1141) |
| Procedures EMS performed | `Procedure?patient=…` | `user/Procedure.rs` | [index.html line 1140](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1140) |
| Documents attached to the transport | `DocumentReference?patient=…` | `user/DocumentReference.rs` | [index.html line 1142](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1142) |
| The destination hospital location | `Location` read | `user/Location.rs` | [index.html line 1157](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1157) |
| Builds the handoff | `Observation?encounter=Encounter/…` | `user/Observation.rs` | [index.html line 1910](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1910) |
| Sends the EMS ePCR Provenance with the handoff | `Encounter?_id=…&_revinclude=Provenance:target` | `user/Encounter.rs`, `user/Provenance.rs` | [index.html line 1911](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1911) |

**Searches:** The dashboard uses the searches the US Core 6.1.0 server CapabilityStatement declares for `Encounter` by identifier, `Encounter` by `_id` with `_revinclude=Provenance:target`, `Patient` by identifier and name, `Observation` by patient and code, `Condition` by patient, category and encounter, `MedicationRequest` by patient and intent, `PractitionerRole` by practitioner, and `AllergyIntolerance`, `Procedure` and `DocumentReference` by patient. Four requests use search parameters that FHIR 4.0.1 defines and US Core 6.1.0 does not declare: `Encounter` by participant, `Observation` by encounter, `Organization` by identifier and `MedicationAdministration` by patient.

**How the Resources Relate:** `Encounter` (the EMS transport and the hospital visit) points to the `Patient`, the EMS providers (`Practitioner`) and the `Organization`. `Condition`, `Observation`, `AllergyIntolerance`, `MedicationRequest`, `MedicationAdministration` and `Procedure` point to the `Patient` and the `Encounter`. `PractitionerRole` links each EMS provider to the agency and their licensure level. `DocumentReference` holds the 12-lead ECG image and points to the `Patient` and the EMS `Encounter`, and the rhythm `Observation` points to it (`derivedFrom`). `Provenance` points to the records EMS documented on the transport (`target`), with the lead EMS provider as author on behalf of ClearSync EMS Organization and the agency as transmitter.

**How the App Uses Them:** It starts from the signed-in provider, finds that provider's transports, then reads only the patients and records connected to those transports. The diagnosis comparison asks the HL7 terminology server (tx.fhir.org) whether one SNOMED CT code includes the other (`CodeSystem/$subsumes`), sending only the two codes. The ECG image is read from the `DocumentReference` attachment and included in the handoff's Results section. The handoff carries the transport's EMS ePCR `Provenance` unchanged, with every record it points to, because the FHIR 4.0.1 Documents page describes a document as the Composition, the resources referenced from it, and "Provenance Resources that have a target of Composition or another resource included in the document". The mobility aid and home oxygen findings go in the IPS 2.0.1 Results section, whose entries allow any Observation.

## SMART Workflow and Settings

**Library:** fhirclient JavaScript library, version 3.0.1.

```mermaid
sequenceDiagram
    autonumber
    actor U as EMS provider
    participant A as Field to FHIR in the browser
    participant Z as Sandbox authorization server
    participant F as Sandbox FHIR server (iss)
    U->>A: Select Sign in on launch.html
    rect rgb(235, 243, 255)
    Note over A,F: Discovery
    A->>F: GET [iss]/.well-known/smart-configuration
    F-->>A: authorization_endpoint and token_endpoint
    end
    rect rgb(235, 250, 240)
    Note over U,Z: Authorization request
    A->>Z: GET authorization endpoint<br>response_type, client_id, redirect_uri,<br>scope, state, aud,<br>code_challenge, code_challenge_method S256
    Z-->>U: Sign in page and Authorize App Launch screen
    U->>Z: Choose the EMS provider and Approve
    Z-->>A: Redirect to index.html with code and state
    end
    rect rgb(255, 246, 232)
    Note over A,Z: Token request
    A->>Z: POST token endpoint<br>grant_type, code, redirect_uri,<br>code_verifier, client_id
    Z-->>A: access_token, token_type Bearer,<br>scope and id_token
    end
    rect rgb(245, 238, 255)
    Note over A,F: FHIR requests
    A->>F: GET Practitioner for fhirUser, then searches<br>Authorization Bearer access_token
    F-->>A: Only what the granted scopes allow
    end
```

| Setting | EMS Provider Door | Data Loader Door |
| --- | --- | --- |
| Launch type | Standalone provider launch, started by Sign in | Standalone provider launch, started by Sign in (admin) |
| FHIR server (iss) | The SMART Health IT R4 sandbox, from `js/smart-config.js` | The same sandbox, with a sign-in list of Dr. Albertine Orn only |
| Client ID | `my_web_app` | `my_web_app` |
| Redirect URI | `index.html` | `admin-load.html` |
| PKCE | Required | Required |

**FHIR Server Base URL (iss):** SMART App Launch 2.2.0 defines `iss` as the launch parameter that "Identifies the EHR's FHIR endpoint". FHIR 4.0.1 calls that address the Service Base URL (`[base]`), the FHIR server that holds the resources and their RESTful endpoints. Every request in the app is made against it. In this app the iss is the SMART Health IT R4 sandbox address in `js/smart-config.js`, and `launch.html` accepts a different iss only when it is on its trusted list.

**Server Discovery:** fhirclient sends `GET [iss]/.well-known/smart-configuration` to find the server's authorization and token endpoints.

**Client ID, Client Secret and Access Token:** The client ID names the app and is public. A client secret would be a password for the app, and this app has none because it is a public client in the browser. The access token is the temporary key the sandbox gives the app after sign-in.

**Scopes**

```text
EMS provider door
openid fhirUser
user/Organization.rs user/Practitioner.rs user/PractitionerRole.rs
user/Patient.rs user/Encounter.rs user/Condition.rs user/Observation.rs
user/AllergyIntolerance.rs user/MedicationRequest.rs user/MedicationAdministration.rs
user/Procedure.rs user/DocumentReference.rs user/Location.rs user/Provenance.rs

Data loader door
openid fhirUser
user/Organization.crus user/Location.crus user/Practitioner.crus user/PractitionerRole.crus
user/Patient.crus user/Encounter.crus user/Condition.crus user/Observation.crus
user/Procedure.crus user/ServiceRequest.crus user/AllergyIntolerance.crus
user/MedicationRequest.crus user/MedicationAdministration.crus
user/DocumentReference.crus user/Provenance.crus
```

- `openid` and `fhirUser` tell the app who signed in, as a FHIR Practitioner.
- `user/[Type].rs` allows reading (`r`) and searching (`s`) that resource type, for the data the signed-in user can access.
- `user/[Type].crus` allows creating (`c`), reading (`r`), updating (`u`) and searching (`s`), with no delete (`d`), for loading the data.
- The server can grant fewer scopes than the app asks for. Each door's sandbox sign-in address sets the most the sandbox will grant, so the EMS provider door can never get more than read and search.

**Scopes and HTTP Methods:** SMART App Launch 2.2.0 scope suffixes are a subset of `.cruds`. Each letter matches a FHIR 4.0.1 RESTful interaction and its HTTP method.

| Letter | SMART App Launch 2.2.0 | FHIR 4.0.1 Request | Used in This App |
| --- | --- | --- | --- |
| `c` | Type level create | `POST [base]/[type]` | Data loader creates records, [admin-load.html line 296](https://github.com/Olivia-H26/field-to-fhir/blob/main/admin-load.html#L296) |
| `r` | Instance level read, vread and history | `GET [base]/[type]/[id]` | Both doors read records, such as the hospital diagnosis, [index.html line 1101](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L1101) |
| `u` | Instance level update and patch | `PUT [base]/[type]/[id]`, `PATCH [base]/[type]/[id]` | Data loader updates records with `PUT`, [admin-load.html line 312](https://github.com/Olivia-H26/field-to-fhir/blob/main/admin-load.html#L312) |
| `d` | Instance level delete | `DELETE [base]/[type]/[id]` | Not requested by either door |
| `s` | Type level search | `GET [base]/[type]?…`, or `POST [base]/[type]/_search` | Both doors search, such as the provider's transports, [index.html line 566](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L566) |

**Redirect URI:** The sandbox sends the browser back only to the exact redirect URI the app sent, so the authorization code reaches only this app.

**The Sign-In, Step by Step**

1. **Request:** `GET [iss]/.well-known/smart-configuration`. fhirclient finds the authorization and token endpoints.
2. **Request:** `FHIR.oauth2.authorize()` sends the browser to the authorization endpoint with `response_type=code`, `client_id`, `scope`, `redirect_uri`, `state`, `aud` and the S256 `code_challenge`, [launch.html lines 106 to 112](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L106-L112).
3. The sandbox shows its sign-in page. The app never sees a password.
4. **Request:** The sandbox redirects the browser to `index.html` with the authorization `code` and the `state`.
5. **Request:** `FHIR.oauth2.ready()` sends `POST` to the token endpoint with `grant_type=authorization_code`, the code, `redirect_uri`, `code_verifier` and `client_id`, [index.html line 496](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L496). The response holds the access token, `token_type` Bearer and the granted `scope`.
6. **Request:** Every FHIR request carries `Authorization: Bearer` with the access token, starting with `GET [base]/Practitioner/[id]` for the `fhirUser`, [index.html line 499](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L499). The sandbox answers only what the granted scopes allow.

**Code References**

| SMART Component | Code |
| --- | --- |
| Launch type, standalone, started by Sign in | [launch.html line 119](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L119) |
| FHIR server base URL (iss) | [js/smart-config.js line 1](https://github.com/Olivia-H26/field-to-fhir/blob/main/js/smart-config.js#L1), trusted list [launch.html lines 82 to 95](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L82-L95) |
| Client ID | [launch.html line 61](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L61) |
| Scopes | [launch.html lines 63 to 80](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L63-L80) |
| Redirect URI | [launch.html line 62](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L62) |
| Starting authorization, `FHIR.oauth2.authorize()` | [launch.html lines 106 to 112](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html#L106-L112) |
| Completing authorization, `FHIR.oauth2.ready()` | [index.html line 496](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L496) |
| Granted scopes read from the token response | [index.html line 512](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L512) |
| Sign out erases the session | [index.html lines 406 to 409](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html#L406-L409) |
| Data loader authorize and ready | [admin-load.html line 98](https://github.com/Olivia-H26/field-to-fhir/blob/main/admin-load.html#L98), [admin-load.html line 125](https://github.com/Olivia-H26/field-to-fhir/blob/main/admin-load.html#L125) |

There is no patient launch context, because an EMS provider is not tied to one patient. The app finds the provider's own transports instead.

## Accurate and Understandable Information

**How Information Is Presented:**

- The Outcome Loop shows the EMS field impression next to the hospital discharge diagnosis. Each one shows its verification status, such as provisional or confirmed, and its SNOMED CT code. In all six cases the EMS field impression is provisional and the hospital discharge diagnosis is confirmed. A banner then says in words whether the two are the Same, More specific, Related or Different.
- Vital signs are shown in a table: EMS on scene, EMS before handover and hospital arrival, with the units recorded in the data.
- Each medication EMS gave shows when it was given, the dose, who gave it, the standing order protocol and the patient's response.
- The 12-lead ECG is shown in the handoff under Results, as an image with its document type, title, recorded time and status.
- The handoff carries the EMS ePCR Provenance, which names the lead EMS provider as author on behalf of ClearSync EMS Organization, the agency as transmitter, and the time the ePCR was recorded at transfer of care.
- The handoff is presented in the order the FHIR 4.0.1 Documents page gives: the patient narrative, then the document header narrative, then each section's narrative. They are labeled Document Subject, Document Details and Document Content, the labels on HL7's IPS 2.0.1 example. Each section shows its narrative first, then its records, and the narratives write times as they were recorded.

**Missing Data:**

- A missing value is shown as missing, never as normal. A vital sign not recorded shows a blank mark, and a missing birth date shows "Birth date unknown."
- A value recorded with a reason it is missing (FHIR `dataAbsentReason`) shows that reason, such as Unknown, instead of a number.
- A diagnosis that cannot be found shows "Not found," not "none."
- When a transport has no allergy or home medication record, the dashboard says this does not mean the patient has no known allergies or takes no medications. No known allergy and No known medications are shown only when the patient said so.
- When EMS gave no medication or performed no procedure on a transport, the dashboard says so for that transport.
- For the unidentified patient, anything that could not be known is marked unknown, never guessed.
- The unidentified patient in case 11 is shown as `UNIDENTIFIED, Copper Heron`, a temporary name (`Patient.name.use` = `temp`). The last name shows that the patient is unidentified, and the first and middle names are random words. The format is based on the AHIMA 2026 Patient Naming Framework, with the unique number kept separately as the triage tag number. After identification, the temporary record links to the patient's identified record (`Patient.link`).
- For case 11, the triage tag bracelet is at the top of the handoff the receiving nurse opens and of the EMS provider's Handoff Summary. The patient's identified name is shown only in the Outcome Loop, because it was not known at handoff.
- In the handoff, the three sections IPS 2.0.1 requires (Problems, Allergies and Intolerances, and Medication Summary) are never left out. A required section with no records carries an empty reason (`emptyReason: unavailable`), its narrative says "No information available," and the handoff viewer shows the empty reason.
- A handoff patient with no birth date carries the FHIR data absent reason extension (`unknown`) on the birth date, as IPS 2.0.1 directs for a required element with no data.

**Limitations Shown to the User:**

- Each allergy shows whether it is confirmed or unconfirmed.
- When the two diagnoses cannot be compared, the banner says why: a diagnosis was not found, has no SNOMED CT code, the hospital diagnosis is not confirmed yet, or the EMS impression was marked refuted.
- If the terminology server cannot be reached, the dashboard says the codes could not be checked instead of guessing.
- A scanned patient summary is labeled as patient provided and to be confirmed with the patient. An expired link, a wrong passcode, or a file that is not an IPS document is shown as an error, never as an empty summary. A summary that does not match exactly one of the provider's transports is not opened, and neither is an EMS handoff link.
- A triage tag bracelet cannot be printed until the EMS provider chooses a color: Red (Immediate), Yellow (Delayed), Green (Minor) or Black (Deceased / Expectant). The color is also printed as a word. On the handoff, the color comes from the final patient acuity EMS recorded.
- A new triage tag says it is not saved to any record, and a tag that is not on any of the provider's transports says so.
- Diagnoses the hospital labeled restricted are never requested, and the dashboard does not show whether any exist.
- If the HL7 FHIR Validator reports an error or cannot be reached, no data is loaded, no handoff or patient link is made, and the app says why.
- HL7's online validator is always tried first. If it is not responding, the user can choose an installed copy of the same HL7 validator, running on their own computer at `http://localhost:8082`. The app checks that it is version 7.0.10 or newer, runs the same checks, and shows which validator was used. The check is never skipped.

## Responsible Development

**Synthetic Data:** Every patient, provider and organization is synthetic, created by me for this project, and every record carries the HL7 test data label (`HTEST`). The 12-lead ECG in case 01 is a synthetic tracing drawn for this project, and the image itself is labeled as fictional test data. Never put real patient information into this app or the sandbox.

**AI Assistance:** This app was developed with the help of Claude Opus 5.6, an AI tool made by Anthropic. It helped write and test the code.

**Sensitive Information:** Every handoff carries a confidentiality label. HL7 defines normal (`N`) as the protection level for health information such as HIPAA protected health information, and restricted (`R`) for potentially stigmatizing information such as substance abuse. FHIR 4.0.1 says a Bundle is as confidential as its most confidential record, so a handoff is labeled `N`, or `R` with the sensitivity label `ETH` when it holds a restricted record. In case 08, the odor of alcohol EMS noted is labeled `R` and `ETH`, so that handoff is restricted. The EMS provider giving the handoff provides the passcode to the nurse. The SHL Design Overview describes this as the Data Sharer giving the Data Recipient a PIN out of band. Restricted hospital diagnoses are never requested, and the dashboard does not show whether any exist, following FHIR 4.0.1's security guidance that withheld data should look the same as no data.

**Privacy, Confidentiality and Security**

- The dashboard requests only the EMS transports the signed-in provider worked, then reads only those patients. Users who are not this agency's EMS providers see no patients.
- Measurements are requested only for the codes the dashboard shows.
- Diagnoses the hospital labeled restricted (HL7 confidentiality code R) are never requested, and the dashboard does not show whether any exist.
- The triage tag QR code holds only the sign-in address and the tag number, with no name and no health information. It opens a patient only after sign-in, and only for the EMS providers on that transport.
- The handoff link's label is "EMS handoff", or "EMS handoff, triage tag MI-0107" for an unidentified patient, so the receiving nurse can match the tag on the patient before entering the passcode. The label holds no name and no health information.
- Each sign-in door's permissions are limited by the sandbox itself, and the EMS provider door is read and search only.
- A scanned patient summary is never saved, and reading it sends no access token to the SMART Health Links server.
- The dashboard counts a user as an EMS provider only when their PractitionerRole belongs to the EMS agency, so the hospital doctors in the data cannot open transports, triage tags or patients' SMART Health Links.

**Secret Protection**

- The app is a public client, so there is no client secret, password or key in this repository or its history.
- The access token is kept only in the browser tab while signed in. Sign-out erases it, and the app never displays it.
- Each SMART Health Link gets a new encryption key made on the device. Only the encrypted file is stored on the SMART Health Links demo server, and the key is only inside the QR code. The handoff passcode is never written into the QR code.

**Limitations**

- The sandbox clears uploaded data, so the data must be loaded again before each use.
- In a real system each EMS provider would sign in with their own account instead of choosing from a list, and the authorization server would enforce that only the administrator can load data.
- The EMS provider door is read and search only, so nothing confirmed in the field is saved yet.
- The outcome comparison uses SNOMED CT codes only.
- The patient page has no sign-in and reads its summaries from a file. In real use, the patient's own health app would build the summary after a SMART patient sign-in.
- SMART Health Links use the demo server (api.vaxx.link), a test server.
- There is no hospital system to bring the handoff into a hospital record or record that the nurse accepted it.
- The sandbox does not enforce security labels, so restricted records are kept from view by the app's own requests.
- The app needs an internet connection.

**Planned Improvements**

- A hospital system that receives the handoff and records that the nurse accepted it
- A single use handoff link that turns off once the receiving hospital opens it
- Working with no signal until the connection returns
- Saving the triage tag number and what the EMS provider confirms from a patient's summary, if write scopes are approved
- Sections for other responders, such as fire departments and public safety officers
- Hospital admission, discharge and transfer (ADT) event notifications to EMS, so the outcome reaches the EMS provider without the app asking for it
- Dark mode, as a future feature to explore

## Kill the Clipboard

Field to FHIR is provider facing. Its Kill the Clipboard feature is on the receiving side, where the EMS provider reads the patient's own health summary from their SMART Health Link instead of asking the patient to recall and repeat it.

**What It Uses or Shares:** The patient's International Patient Summary (IPS 2.0.1) with problems, allergies and intolerances, and medications, plus name and birth date, shared as a SMART Health Link.

**How It Works**

1. On the patient page, the patient selects **Show my QR code**. The summary is checked with the HL7 FHIR Validator, encrypted on the device, and stored on the SMART Health Links demo server for 24 hours.
2. The EMS provider scans it. The dashboard asks for the passcode if needed, decrypts the summary in the browser, and checks that it is an IPS document.
3. When exactly one of the provider's transports matches the summary's name and birth date, it shows the summary on that transport. Otherwise the summary is not opened and the dashboard says why. Nothing is saved.

**How It Reduces Repeated Data Entry:** The patient does not have to recall their conditions, allergies and medications with exact names and doses, and the EMS provider does not have to ask for them and write them down. This matters most when the patient cannot answer well, such as case 05 (low blood sugar) and case 10 (slurred speech).

**What Works and What Is Planned:** Patient SMART Health Links for cases 05, 07 and 10, a passcode on case 07, and reading them in the dashboard work now. The patient's own health app making the link, and saving what the EMS provider confirms, are planned.

**What the Recipient Can Open:** The EMS provider opens the summary in the dashboard. The receiving nurse opens the handoff in `handoff-viewer.html` with the passcode.

**Why It Matters for EMS:** The potential to streamline this point of care is already built into the EMS workflow. EMS providers report the social determinants of health they see on scene, bring parts of the patient's personal health record into the medical record, and are change agents for the community by design. This untapped potential lines up with the CMS Kill the Clipboard initiative and the ONC Data Liquidity priority. Much like interoperability as a whole, EMS will be a constant standardization focus, and we need to start somewhere to get these standards in place.

## Files

| File | Purpose |
| --- | --- |
| [`launch.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/launch.html) | EMS provider sign-in |
| [`index.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/index.html) | EMS provider dashboard |
| [`patient-qr.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/patient-qr.html) | Patient page, a demo stand-in for the patient's own health app |
| [`handoff-viewer.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/handoff-viewer.html) | Handoff viewer for the receiving nurse |
| [`admin-load.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/admin-load.html) | Data loader |
| [`health.html`](https://github.com/Olivia-H26/field-to-fhir/blob/main/health.html) | Hosting check |
| [`js/smart-config.js`](https://github.com/Olivia-H26/field-to-fhir/blob/main/js/smart-config.js) | Sandbox sign-in address for the EMS provider door |
| [`js/validator.js`](https://github.com/Olivia-H26/field-to-fhir/blob/main/js/validator.js) | HL7 FHIR Validator check used by the data loader, the handoff and the patient page |
| [`field-to-fhir-data.json`](https://github.com/Olivia-H26/field-to-fhir/blob/main/field-to-fhir-data.json) | Synthetic data for the six cases, as a FHIR transaction Bundle |
| [`synthetic-patient-cases.json`](https://github.com/Olivia-H26/field-to-fhir/blob/main/synthetic-patient-cases.json) | Synthetic case scenarios |
| [`patient-qr-summaries.json`](https://github.com/Olivia-H26/field-to-fhir/blob/main/patient-qr-summaries.json) | Synthetic patient summaries (IPS 2.0.1) |
