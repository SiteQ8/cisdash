<!-- logo -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="about/logo-dark.svg">
    <img src="about/logo.svg" height="84" alt="CISDash">
  </picture>
</p>
<!-- /logo -->

# CISDash

A dashboard for the 18 CIS Controls. Tick 59 short checks and it shows the state of each control, a score, the checks still open and how far the work takes you in PCI DSS 3.2.1 and ISO/IEC 27001:2013. It runs in the browser, in English and Arabic, and nothing you enter leaves the page.

Use it at https://siteq8.github.io/cisdash/

![The overview with example answers: one ring for each of the 18 controls, and the score above them](about/shot-en.webp)

## What it shows

- **Overview.** One ring for each control, which fills as its checks are ticked. Below are the figures for the other frameworks and the assessments you saved before.
- **Checklist.** Three or four checks for each control. Search it, or show only the controls in one state.
- **Other frameworks.** Every requirement in the list with the controls that serve it, so that one piece of work counts wherever it applies.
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
- The framework numbers belong to the two editions named above, which PCI DSS 4.0.1 and ISO/IEC 27001:2022 have replaced. The current numbers, with those of SWIFT and of the Central Bank of Kuwait, are in the [Sadu](https://sadu.3li.info/) register.
- The figures for the frameworks do not measure compliance with them.

<!-- about -->
## The author and the book

<a href="https://cyberingulf.3li.info/"><img src="about/books-en.webp" width="360" align="right" alt="The two books standing side by side, the English textbook in front and the Arabic reference behind it"></a>

CISDash is by [Ali AlEnezi](https://3li.info), a senior security architect in Kuwait who leads security architecture at one of the largest financial institutions in the country and chairs cybersecurity risk committees in the financial sector in Kuwait and the Arabian Gulf.

Its information is used to update his textbook, [Cybersecurity in the Gulf](https://cyberingulf.3li.info/). When a control changes, its checks are revised here first, and what the book says about self assessment is read against them. It adds:

- One control that serves several requirements, so that the work is done once (chapter 4, Laws, Regulations, and Standards)
- A score followed from one assessment to the next, not read once and forgotten (chapter 5, Principles of Security Engineering and Risk)
- 59 checks readers can put to their own organization before an auditor does (chapter 20, Offensive Security and Assurance)

The [About page](https://siteq8.github.io/cisdash/about/) shows where each of these lands in the book.

<br clear="both">

<div dir="rtl">

## عن الأداة والكتاب

<a href="https://gulfcyber.3li.info/"><img src="about/books-ar.webp" width="360" align="left" alt="الكتابان واقفان جنبا إلى جنب، المرجع العربي في الأمام والكتاب الإنجليزي خلفه"></a>

لوحة متابعة تجيب فيها عن 59 بندا قصيرا، فترى حالة كل ضابط من ضوابط CIS الثمانية عشر وما وصلت إليه المتطلبات التي يخدمها.

أعدها [علي العنزي](https://3li.info)، وهو مهندس وقيادي في أمن المعلومات يقود هندسة الأمن في إحدى كبرى المؤسسات المالية في الكويت، ويرأس لجانا لمخاطر الأمن السيبراني في القطاع المالي في الكويت والخليج العربي.

تستخدم معلومات الأداة في تحديث كتابه [«المرجع الخليجي الشامل في الأمن السيبراني»](https://gulfcyber.3li.info/).

حين يتغير ضابط تراجع بنوده هنا أولا، ثم تراجع عليها قوائم التحقق في آخر فصول الكتاب.

- متابعة النتيجة من تقييم إلى الذي يليه بدل تقييم سنوي يقرأ وينسى (الفصل 3، إدارة المخاطر)
- ضابط واحد يخدم أكثر من متطلب، فيعمل مرة ويحسب مرات (الفصل 4، الحوكمة والسياسات والأطر والامتثال)
- 59 بندا يقيس بها القارئ مؤسسته قبل أن يأتي المدقق (الفصل 4، الحوكمة والسياسات والأطر والامتثال)

في [صفحة عن الأداة](https://siteq8.github.io/cisdash/about/ar/) موضع كل إضافة من فصول الكتاب.

<br clear="both">

</div>
<!-- /about -->

## License

The code is under the [MIT License](LICENSE). CIS Controls, PCI DSS and ISO/IEC 27001 belong to their owners. This project is independent and is not affiliated with any of them.
