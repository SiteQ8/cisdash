# <img src="about/mark.svg" width="36" height="36" alt="" align="center"> CISDash

<!-- film -->
![Ten seconds of CISDash: three ticks on one control, then what they come to in PCI DSS, ISO 27001, SWIFT and the CBK framework](about/flow.gif)

Answer once on the CIS Controls and see how much of PCI DSS, ISO 27001, SWIFT and the CBK framework that covers.

**[Open it](https://siteq8.github.io/cisdash/)** | [How it works](https://siteq8.github.io/cisdash/about/) | [بالعربية](#بالعربية)
<!-- /film -->

A dashboard for the 18 CIS Controls. Tick 59 short checks and it shows the state of each control, a score, the checks still open and how far the work takes you in PCI DSS 4.0.1, ISO/IEC 27001:2022, SWIFT CSCF v2026 and the framework of the Central Bank of Kuwait (CORF 1.0). It runs in the browser, in English and Arabic, and nothing you enter leaves the page.

## What it shows

- **Overview.** One ring for each control, which fills as its checks are ticked. Below are the figures for the other frameworks and the assessments you saved before.
- **Checklist.** Three or four checks for each control. Search it, or show only the controls in one state.
- **Other frameworks.** Every requirement that the controls touch, with its title and the controls behind it, so that one piece of work counts wherever it applies.
- **Report.** The score and the open checks on a page to print or save as PDF, a CSV table, and a JSON file with all your work. The page stores nothing by itself: open the file at the next assessment and the overview shows how the score has moved.

An example fills the dashboard with made-up answers, for a first look.

## How the figures are worked out

| State | When | Counts as |
|---|---|---|
| In place | every check is ticked | 100% |
| Partly in place | at least half of them | 50% |
| Not in place | fewer than half | 0% |
| Not assessed | none | 0% |

You can set the state yourself, and the next tick works it out again. The score is the average of the 18 controls. The figure of a requirement is the average of the controls that serve it, and the figure of a framework is the average of its requirements in the list.

## Run it locally

```bash
git clone https://github.com/SiteQ8/cisdash.git
cd cisdash
python3 -m http.server 8000
```

Then open http://localhost:8000. There is no build step and nothing to install. The checks and the framework numbers are in [data.js](data.js).

## Limits

- This is a short list. To record the state of all 153 safeguards use the [CIS Audit Tool](https://siteq8.github.io/CIS-Audit-Tool/).
- The numbers and short titles of the frameworks are those of the [Sadu](https://sadu.3li.info/) register, which holds the CBK framework in full. Those of CORF are areas of its cyber resilience baselines.
- The comparison with the CIS Controls is the author's own analysis, not an official mapping by any of these bodies, and it lists only the requirements that the controls touch. CIS publishes [mappings of its own](https://www.cisecurity.org/cybersecurity-tools/mapping-compliance/mapping-and-compliance-with-the-cis-controls), safeguard by safeguard, PCI DSS and ISO/IEC 27001 among them. The figures do not measure compliance.

<!-- about -->
## In my textbook

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="280" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

Chapter 4 of my textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/), calls this the crosswalk and follows a bank in Kuwait that answers to nine regimes. In Exercise 4.2 readers build one part of it by hand.

CISDash is the work of [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait. [My other tools](https://github.3li.info/)

<br clear="both">

<div dir="rtl">

## بالعربية

<!-- film-ar -->
![عشر ثوان من CISDash، ثلاث علامات أمام ضابط واحد ثم أثرها في PCI DSS وISO 27001 وSWIFT وإطار بنك الكويت المركزي](about/flow-ar.gif)

أجب مرة واحدة عن ضوابط CIS، وانظر كم تغطي من PCI DSS وISO 27001 وSWIFT وإطار بنك الكويت المركزي.

**[افتحها](https://siteq8.github.io/cisdash/)** | [شرحها](https://siteq8.github.io/cisdash/about/ar/)
<!-- /film-ar -->

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="280" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

الفصل الرابع من كتابي [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/) يشرح الربط بين الأطر، ومثاله ضابط المصادقة متعددة العوامل الذي يطبق مرة ويثبت لأكثر من جهة.

&rlm;CISDash من عمل [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات في الكويت، و[هذه بقية أدواتي](https://github.3li.info/ar/).

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). CIS Controls, PCI DSS, ISO/IEC 27001, SWIFT CSCF and CORF belong to their owners. This project is independent and is not affiliated with any of them.
