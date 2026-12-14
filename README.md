<p align="center">
  <img src="assets/systole-icon.svg" alt="" width="96" height="96">
</p>

<h1 align="center">Systole</h1>

<p align="center">
  Software for cardiopulmonary exercise testing (CPET), made for the PEDAL Network.<br>
  <strong>Calculate · Report · Prescribe</strong>
</p>

<p align="center">
  <a href="../../releases/latest"><strong>Download</strong></a> ·
  <a href="https://hansenje.github.io/systole-releases/"><strong>User guide</strong></a> ·
  <a href="https://hansenje.github.io/systole-releases/02-quick-start.html">Quick start</a> ·
  <a href="https://hansenje.github.io/systole-releases/19-whats-new.html">What's new</a>
</p>

---

Systole is a desktop application for CPET labs. You bring in a test from your metabolic cart or
enter it by hand, review the breath-by-breath data, compare the results with predicted values,
write the report and an exercise prescription, and send the test to the PEDAL REDCap database.
Patient data stays on your computer.

![Systole's breath-by-breath view: the Wasserman 9-panel plot for a demo patient, with the averaging method buttons above it](assets/systole-bxb.png)

## What Systole does

- Imports Breeze `.sum` and `.pedal` files, one at a time or a folder at once, and reads tests
  directly from a MedGraphics BreezeSuite database. Each test is matched to its patient, and Systole
  asks you when the match is uncertain.
- Shows the breath-by-breath data as a Wasserman 9-panel plot, with a choice of averaging methods
  and an anaerobic threshold you can drag into place.
- Compares the results with predicted values from eight published equations for children and
  adults (Cooper, Burstein, Blanchard, Fernie, Amedro, Jones, Hansen/Wasserman and FRIEND), as
  z-scores and percent predicted.
- Drafts the clinical impression and the narrative, charts trends across a patient's tests, and
  builds an exercise prescription from the FORCE and Budts risk criteria.
- Tracks each test from preliminary to verified. Changing a verified test needs a reason, which
  is recorded. Exports to the PEDAL REDCap database keep track of what was sent and what has
  changed since.

## Getting started

### 1. Download

Open the [Releases page](../../releases) and download the newest version for your computer. A
version marked **Pre-release** is a test build. A site using Systole for patient care should
install the newest version without that label, unless the study team has asked otherwise.

| Your computer | Download | Needs |
|---|---|---|
| Mac | `Systole-<version>-arm64.dmg` | Apple silicon (M1 or later), macOS 13 Ventura or later |
| Windows | `Systole-Setup-<version>.exe` | 64-bit Windows 10 or later |

### 2. Install

- **Mac:** open the `.dmg` and drag **Systole** into **Applications**. Systole is signed and
  notarized by Apple, so it opens without a security warning.
- **Windows:** run the installer, then start Systole from the Start menu. If Windows SmartScreen
  appears, choose **More info**, then **Run anyway**.

### 3. Explore in Demo mode

Systole opens in **Demo mode** the first time, with a small set of fictional patients and tests.
Nothing you do in Demo mode affects real data.

### 4. Set up your site

When you're ready for real patients, switch to **Clinical** mode (**Settings → Application Mode**),
enter the license key from the coordinating center (**Settings → License**), and set your PEDAL
Site ID and protocol mappings. The [Quick start](https://hansenje.github.io/systole-releases/02-quick-start.html)
walks you through these steps and your first test.

### 5. Stay up to date

Systole checks for a new version about once a day. When one has downloaded, a banner offers
**Restart to update**. Systole saves your work and backs up the database before it installs.

## User guide

The full guide is under **Help** in Systole and online at
**[hansenje.github.io/systole-releases](https://hansenje.github.io/systole-releases/)**. Use the
search box at the top left to find any topic.

## Privacy

Systole keeps all patient data in a database on your computer and sends none of it over the
internet. The optional MedGraphics connection reads from your institution's own BreezeSuite
database. Files you export (`.pedal`, REDCap `.csv`) are saved where you choose. Handle them
according to your institution's data policies.

## Reporting a problem

This repository is for downloads only, and its Issues are turned off. Report problems and
requests to your site coordinator or the study team (Jesse Hansen), with:

- the Systole version (in **Settings → Software Updates**, or the About box)
- your site
- what happened, and the steps that led to it

> [!WARNING]
> Never include patient information in a report: no names, MRNs, dates of birth, or screenshots
> that show patient data.

---

<p align="center"><sub>© 2026 The Regents of the University of Michigan. All rights reserved.<br>
Systole is developed for the <a href="https://pedalnetwork.org">PEDAL Network</a>.</sub></p>
