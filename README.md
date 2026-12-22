<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="CISDash">
  </picture>
</p>
<!-- /logo -->

# CISDash

A dashboard for the 18 CIS Controls. Tick 59 short checks and it shows the state of each control, a score, the checks still open and how far the work takes you in PCI DSS 4.0.1, ISO/IEC 27001:2022, SWIFT CSCF v2026 and the framework of the Central Bank of Kuwait (CORF 1.0). It runs in the browser, in English and Arabic, and nothing you enter leaves the page.

Use it at https://siteq8.github.io/cisdash/

![The overview with example answers: one ring for each of the 18 controls, and the score above them](about/shot-en.webp)

## What it shows

- **Overview.** One ring for each control, which fills as its checks are ticked. Below are the figures for the other frameworks and the assessments you saved before.
- **Checklist.** Three or four checks for each control. Search it, or show only the controls in one state.
- **Other frameworks.** Every requirement that the controls touch, with its title and the controls behind it, so that one piece of work counts wherever it applies.
- **Report.** The score and the open checks on a page to print or save as PDF, a CSV table, and a JSON file with all your work. The page stores nothing by itself: open the file at the next assessment and the overview shows how the score has moved.

An example fills the dashboard with made up answers, for a first look.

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
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CISDash is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). The checks here follow every revision of the CIS Controls, and what the book says about self-assessment follows the checks. It adds:

- One control that serves several requirements, so that the work is done once (chapter 4, Laws, Regulations, and Standards)
- A score followed from one assessment to the next, not read once and forgotten (chapter 5, Principles of Security Engineering and Risk)
- The CIS Controls set against what is asked of banks in Kuwait (chapter 17, Financial Services Security)

The [About page](https://siteq8.github.io/cisdash/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

لوحة متابعة تجيب فيها عن 59 بندا قصيرا من ضوابط CIS، فترى إلى أين وصلت مؤسستك في PCI DSS وISO/IEC 27001 وSWIFT وإطار بنك الكويت المركزي.

الأداة من إعداد [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

ما يتغير من بنود هذه اللوحة بعد كل تعديل في ضوابط CIS يتغير كذلك في قوائم التحقق في آخر فصول الكتاب.

- متابعة النتيجة من تقييم إلى الذي يليه بدل تقييم سنوي يقرأ وينسى (الفصل 3، إدارة المخاطر)
- ضابط واحد يخدم أكثر من متطلب، فيطبق مرة ويحسب مرات (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- ما يقابل ضوابط CIS في المتطلبات المفروضة على البنوك في الكويت (الفصل 4، الحوكمة والسياسات والأطر والامتثال)

في [صفحة عن الأداة](https://siteq8.github.io/cisdash/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). CIS Controls, PCI DSS, ISO/IEC 27001, SWIFT CSCF and CORF belong to their owners. This project is independent and is not affiliated with any of them.
