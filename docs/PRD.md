# Vaada: Product Requirements

**Vaada** (वादा, "promise") compares what an insurance salesperson *said* with what the policy document *says*, and shows both side by side.

| | |
|---|---|
| Event | Sarvam Year-End Hackathon, 25–30 December 2026 |
| Track | 03, Save More Money |
| Status | Draft 2, 25 December 2026. Project setup in progress |
| Companion | [ARCHITECTURE.md](./ARCHITECTURE.md) |

## 1. Problem

A salesperson says "guaranteed 12% returns" in Hindi. The policy says "non-guaranteed, illustrative only" in English, on page 7. The buyer signs, and finds out years later.

- Mis-selling grievances against Indian life insurers rose 14.3% to **26,667** in FY25 ([Business Standard, citing IRDAI's annual report](https://www.business-standard.com/finance/insurance/misselling-grievances-against-life-insurers-up-14-in-fy25-says-irdai-126010101087_1.html)).
- Buyers have a way out, but it is short. A life policy with a term of one year or more can be returned within **30 days of receiving the document**, and the premium is refunded less permitted deductions ([Business Today](https://www.businesstoday.in/personal-finance/story/life-insurance-policy-not-what-you-expected-heres-how-to-cancel-it-during-the-30-day-free-look-period-564757-2026-10-31)).

The promise is spoken, in one language. The contract is written, in another. Nobody puts the two next to each other while there is still time to act.

## 2. Who it is for

| User | Situation | What they need |
|---|---|---|
| **Primary: the recent buyer** | Bought a policy in the last 30 days, more comfortable in Hindi than in legal English | "Is this what I was told? Can I still return it?" |
| **Secondary: the family helper** | Son or daughter checking a parent's policy | Evidence they can show the parent and the insurer |
| **Secondary: the careful buyer** | Has a brochure or sample policy and hasn't signed | Questions to ask before paying |

## 3. What success looks like

**The demo moment.** Click a promise. Hear the salesperson say it at 1:42. Page 7 opens with the contradicting clause highlighted.

| Goal | Measure | Target by 30 December |
|---|---|---|
| Never accuse wrongly | "Contradicted" verdicts that a human labelled otherwise | 0 on the 30-pair test set |
| Catch real contradictions | Labelled contradictions that Vaada shows as contradicted | At least 60%; the rest must land in "ask in writing" |
| Point to the right place | Verdicts whose highlighted clause is the correct one | At least 85% |
| Be quick to try | Time for a judge to see the sample result | Under 10 seconds, no sign-in |

Zero errors in 30 pairs does not mean a zero error rate. The README will publish the counts, not a claim like "100% accurate".

## 4. Scope

**In:** life insurance policies, one policy at a time. Pitch in Hindi, Hinglish or English. Policy in English. Explanation in Hindi or English. Google sign-in for live checks, so each case belongs to one person.

**Out for this build:** loans, rent and coaching contracts · live advice during a pitch · other sign-in methods, profiles and shared accounts · sending letters for the user · legal advice · ratings of agents or insurers · mobile apps.

## 5. User flow

1. **Try the sample** (one click, no sign-in), or sign in with Google to start a new check.
2. **Add the promise.** Upload the recording, or choose *"I don't have a recording"* and say what you were told.
3. **Add the policy.** PDF or photos. Optionally enter the date you received it.
4. **Confirm the speaker.** "Is this the salesperson?" with a short clip to play.
5. **See the promises**, each with one of three results (section 6).
6. **Open one** to hear the clip and see the clause.
7. **Listen** to a spoken summary.
8. **Act.** Copy the questions to ask, or download a cancellation letter to review and send yourself.

## 6. The three results

| Result | Shown when | Wording |
|---|---|---|
| **Matches** | A clause clearly supports the promise | "The document says this too." |
| **Doesn't match** | A clause clearly contradicts it | "The document says something different." |
| **Ask in writing** | Anything else: vague promise, no clause found, or low confidence | "We couldn't confirm this. Ask them to put it in writing." |

"Ask in writing" is a useful answer, not a failure. It tells the buyer the exact question to send.

**Language rules**
- Never say "fraud", "lie", "cheated" or "safe to buy".
- Say "we couldn't find this in the document", never "this isn't in the document". The search can miss things.
- Every "doesn't match" shows its evidence: the clip and the clause. No evidence, no verdict.

## 7. Requirements

**P0: must ship**

| ID | Requirement | Done when |
|---|---|---|
| P0-1 | One-click sample case | Opens from saved results with no sign-in and no Sarvam calls |
| P0-2 | Upload a pitch recording (up to 15 minutes) | Shows a transcript with speakers and times |
| P0-3 | Upload a policy (up to 60 pages) | Every paragraph has a page number and position |
| P0-4 | List the promises | Each links to the exact words and time in the transcript |
| P0-5 | Match each promise to clauses | Each promise gets one of the three results |
| P0-6 | Evidence view | Clicking a promise plays the clip and highlights the clause |
| P0-7 | Accuracy report | One command scores the 30 labelled pairs and prints counts |
| P0-8 | Delete my case | Removes local files and results immediately, and says what Sarvam still keeps |
| P0-9 | Sign in with Google | A signed-in user can open and delete only their own cases; everyone else sees "not found" |

**P1: should ship**

| ID | Requirement | Done when |
|---|---|---|
| P1-1 | No-recording mode | Spoken recollection becomes promises labelled "from memory" |
| P1-2 | Spoken summary | Plays in Hindi or English, under 60 seconds |
| P1-3 | Questions to ask | One clear question per unconfirmed promise |
| P1-4 | Cancellation letter | Offered only when the policy qualifies and the window is open |

**P2: only if everything else is finished:** more languages · photos of paper policies taken at an angle · sharing a result with family.

**If time runs out, cut in this order:** P1-4, P1-2, P1-1. Never cut P0-7.

## 8. Rules for the cancellation letter

- Plain code works out the dates. The language model never does.
- Offered only if the user confirms a life policy with a term of one year or more, **and** enters a received date within the last 30 days.
- The letter lists facts and requests cancellation. It makes no allegation.
- The user reviews it and sends it. Vaada never contacts anyone.
- Before launch, check the rule against IRDAI's own text, not only press coverage.

## 9. Trust, privacy and safety

- **Recording:** the user confirms they took part in the conversation. Vaada does not advise on whether a recording is lawful or usable as evidence.
- **From memory is not proof.** Results based on recollection carry that label everywhere, including in the letter.
- **Case data** is deleted from Vaada's storage and database after 24 hours, or at once on request. Rows live in a hosted PostgreSQL database (Neon), whose backups may keep deleted rows for longer. See open decision 4.
- **Sign-in data:** Firebase Authentication holds the user's Google name, email and photo link. Vaada's database stores only the Firebase user ID, never the email. Deleting a case doesn't delete the sign-in account. See open decision 5.
- **Sarvam's copy:** its docs give two retention periods for Document AI, 8 days on one page and 45 on another. We tell users "up to 45 days" until Sarvam confirms.
- **Demo data:** a made-up insurer, a scripted pitch and voices recorded with consent. No real company or person.
- **Not legal or financial advice**, stated on every result page.

## 10. How Sarvam is used

| Product | Job in Vaada | Without it |
|---|---|---|
| Saaras v4 (batch) | Transcribes Hinglish with speakers and times | No clip to play |
| Document AI Parse | Turns the policy into paragraphs with positions | No clause to highlight |
| Sarvam 105B | Lists promises, finds candidate clauses, writes the summary | No comparison |
| Sarvam Prism | Gives a calibrated probability for each promise and clause | No safe way to say "not sure" |
| Bulbul v4 Flash | Speaks the result | Excludes people who don't read English easily |
| Dictate | Cleans up the spoken recollection | No path without a recording |

## 11. Risks

| Risk | Response |
|---|---|
| **Most buyers have no recording** | The no-recording mode. The pitch must say this openly |
| A wrong "doesn't match" | High threshold, evidence always shown, accuracy published |
| The right clause is missed | Falls to "ask in writing", never to "doesn't match" |
| Processing takes minutes | Sample case is instant; live runs show each step as it finishes |
| Credits run out (₹100 free per user) | Every API result is saved and reused; live uploads have a daily cap |
| One person, five days | Cut order in section 7 |
| Sign-in puts people off, or breaks during judging | The sample never needs it. Google is the only method, so there is one flow to test |

## 12. Plan

| Day | Goal | Finished when |
|---|---|---|
| Fri 25 Dec | Decide whether Vaada works | The go/no-go test below passes |
| Sat 26 Dec | Read both inputs | Sign-in works; transcript and policy paragraphs saved for the sample |
| Sun 27 Dec | Compare them | All sample promises have a result; accuracy command runs |
| Mon 28 Dec | Evidence view | Click to hear, click to highlight |
| Tue 29 Dec | Summary, questions, deploy | A stranger can use the public link unaided |
| Wed 30 Dec | Submit | Video, README and feedback form in, hours before the deadline |

**Go/no-go test, 25 December.** Use a 3-minute scripted Hinglish pitch with 8 promises and a 10-page sample policy.

- At least 6 of 8 promises found, each with the right time.
- At least 6 of 8 matched to the right page.
- No wrong contradiction at or above 90% probability.

If it fails, switch projects that day.

## 13. Open decisions

| # | Decision | Default until decided |
|---|---|---|
| 1 | **When exactly do we say "doesn't match"?** Thresholds, and what happens when two clauses disagree | 90% or higher, and no clause strongly supporting the promise |
| 2 | Is the summary in Hindi only, or Hindi and English? | Both |
| 3 | Can anyone upload on the public link, or only people with a code? | Sample for everyone. Uploads need sign-in and a code given to judges |
| 4 | How long do database backups keep deleted cases, and what do we tell users? | Use the shortest restore window Neon offers, and state it next to "Delete my case" |
| 5 | How does a user delete their sign-in account? | On request, until there is a button for it |
