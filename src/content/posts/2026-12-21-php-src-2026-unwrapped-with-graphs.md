---
title: "php-src 2026 Unwrapped with Graphs"
date: 2026-12-21
description: Releases, commits, security advisories, tests, contributors and money in php-src in 2026, in graphs.
---

Every December Daniel Stenberg looks back on the year in curl, this time [with graphs](https://daniel.haxx.se/blog/2026/12/21/curl-2026-unwrapped-with-graphs/). I wanted the same graphs for php-src, so I took the numbers from git, GitHub, php.net, wiki.php.net and Open Collective. The git numbers are from master at `cb367da`, 21 December 2026, so the last ten days of the year aren't in them.

<div class="stats">
<div class="stat"><strong>43</strong><span>releases, more than in any year before</span></div>
<div class="stat"><strong>3,781</strong><span>commits on master, the most since 2020</span></div>
<div class="stat"><strong>214</strong><span>people with a commit, more than in any year before</span></div>
<div class="stat"><strong>61</strong><span>security advisories. 2025 had 14.</span></div>
</div>

## Releases

<figure class="chart" aria-label="PHP releases per year, 2000 to 2026">
<div class="cols">
<div class="col" title="2000: 6 releases"><div class="col-bar" style="height: 13.95%"></div></div>
<div class="col" title="2001: 4 releases"><div class="col-bar" style="height: 9.3%"></div></div>
<div class="col" title="2002: 6 releases"><div class="col-bar" style="height: 13.95%"></div></div>
<div class="col" title="2003: 4 releases"><div class="col-bar" style="height: 9.3%"></div></div>
<div class="col" title="2004: 10 releases"><div class="col-bar" style="height: 23.26%"></div></div>
<div class="col" title="2005: 7 releases"><div class="col-bar" style="height: 16.28%"></div></div>
<div class="col" title="2006: 9 releases"><div class="col-bar" style="height: 20.93%"></div></div>
<div class="col" title="2007: 8 releases"><div class="col-bar" style="height: 18.6%"></div></div>
<div class="col" title="2008: 4 releases"><div class="col-bar" style="height: 9.3%"></div></div>
<div class="col" title="2009: 6 releases"><div class="col-bar" style="height: 13.95%"></div></div>
<div class="col" title="2010: 7 releases"><div class="col-bar" style="height: 16.28%"></div></div>
<div class="col" title="2011: 5 releases"><div class="col-bar" style="height: 11.63%"></div></div>
<div class="col" title="2012: 23 releases"><div class="col-bar" style="height: 53.49%"></div></div>
<div class="col" title="2013: 29 releases"><div class="col-bar" style="height: 67.44%"></div></div>
<div class="col" title="2014: 32 releases"><div class="col-bar" style="height: 74.42%"></div></div>
<div class="col" title="2015: 33 releases"><div class="col-bar" style="height: 76.74%"></div></div>
<div class="col" title="2016: 35 releases"><div class="col-bar" style="height: 81.4%"></div></div>
<div class="col" title="2017: 28 releases"><div class="col-bar" style="height: 65.12%"></div></div>
<div class="col" title="2018: 40 releases"><span class="col-value">40</span><div class="col-bar" style="height: 93.02%"></div></div>
<div class="col" title="2019: 38 releases"><div class="col-bar" style="height: 88.37%"></div></div>
<div class="col" title="2020: 33 releases"><div class="col-bar" style="height: 76.74%"></div></div>
<div class="col" title="2021: 36 releases"><div class="col-bar" style="height: 83.72%"></div></div>
<div class="col" title="2022: 30 releases"><div class="col-bar" style="height: 69.77%"></div></div>
<div class="col" title="2023: 34 releases"><div class="col-bar" style="height: 79.07%"></div></div>
<div class="col" title="2024: 32 releases"><div class="col-bar" style="height: 74.42%"></div></div>
<div class="col" title="2025: 34 releases"><div class="col-bar" style="height: 79.07%"></div></div>
<div class="col now" title="2026: 43 releases"><span class="col-value">43</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>PHP releases per year, from php.net</figcaption>
</figure>

PHP had 43 releases this year, on 13 days. Five branches got them: 8.2 and 8.3 with security fixes only, 8.4 and 8.5 with bug fixes, and 8.6, which came out on 19 November. 8.6.1 followed on 17 December.

php.net marks 29 of the 43 as security releases. That's more than in any year since it started marking them in 2016. None of the releases before May were security releases. From May on, 7 of the 9 release days were.

Up to 2011, PHP had four to ten releases a year. The jump in 2012 is the [release process RFC](https://wiki.php.net/rfc/releaseprocess) taking effect: a new version every year and at least one release a month.

## Commits

<figure class="chart" aria-label="Commits per year on php-src master, 1999 to 2026">
<div class="cols">
<div class="col" title="1999: 2,655 commits"><div class="col-bar" style="height: 34.26%"></div></div>
<div class="col" title="2000: 4,397 commits"><div class="col-bar" style="height: 56.74%"></div></div>
<div class="col" title="2001: 3,946 commits"><div class="col-bar" style="height: 50.92%"></div></div>
<div class="col" title="2002: 6,223 commits"><div class="col-bar" style="height: 80.3%"></div></div>
<div class="col" title="2003: 5,758 commits"><div class="col-bar" style="height: 74.3%"></div></div>
<div class="col" title="2004: 3,513 commits"><div class="col-bar" style="height: 45.33%"></div></div>
<div class="col" title="2005: 5,207 commits"><div class="col-bar" style="height: 67.19%"></div></div>
<div class="col" title="2006: 6,125 commits"><div class="col-bar" style="height: 79.03%"></div></div>
<div class="col" title="2007: 5,405 commits"><div class="col-bar" style="height: 69.74%"></div></div>
<div class="col" title="2008: 7,750 commits"><span class="col-value">7,750</span><div class="col-bar" style="height: 100%"></div></div>
<div class="col" title="2009: 6,199 commits"><div class="col-bar" style="height: 79.99%"></div></div>
<div class="col" title="2010: 3,396 commits"><div class="col-bar" style="height: 43.82%"></div></div>
<div class="col" title="2011: 4,592 commits"><div class="col-bar" style="height: 59.25%"></div></div>
<div class="col" title="2012: 2,283 commits"><div class="col-bar" style="height: 29.46%"></div></div>
<div class="col" title="2013: 3,440 commits"><div class="col-bar" style="height: 44.39%"></div></div>
<div class="col" title="2014: 5,741 commits"><div class="col-bar" style="height: 74.08%"></div></div>
<div class="col" title="2015: 4,950 commits"><div class="col-bar" style="height: 63.87%"></div></div>
<div class="col" title="2016: 3,836 commits"><div class="col-bar" style="height: 49.5%"></div></div>
<div class="col" title="2017: 2,887 commits"><div class="col-bar" style="height: 37.25%"></div></div>
<div class="col" title="2018: 2,500 commits"><div class="col-bar" style="height: 32.26%"></div></div>
<div class="col" title="2019: 3,654 commits"><div class="col-bar" style="height: 47.15%"></div></div>
<div class="col" title="2020: 4,039 commits"><div class="col-bar" style="height: 52.12%"></div></div>
<div class="col" title="2021: 3,200 commits"><div class="col-bar" style="height: 41.29%"></div></div>
<div class="col" title="2022: 1,962 commits"><div class="col-bar" style="height: 25.32%"></div></div>
<div class="col" title="2023: 2,294 commits"><div class="col-bar" style="height: 29.6%"></div></div>
<div class="col" title="2024: 3,555 commits"><div class="col-bar" style="height: 45.87%"></div></div>
<div class="col" title="2025: 2,949 commits"><div class="col-bar" style="height: 38.05%"></div></div>
<div class="col now" title="2026: 3,781 commits"><span class="col-value">3,781</span><div class="col-bar" style="height: 48.79%"></div></div>
</div>
<div class="cols-axis"><span></span><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Non-merge commits per year on master, by author date. Ten days of 2026 to go</figcaption>
</figure>

Master got 3,781 commits, the most since 2020. These are non-merge commits reachable from master, so they include every fix that was merged up from a release branch. The record is still 2008 with 7,750, when PHP was in CVS.

Most of them came in the second half of the year:

<figure class="chart" aria-label="Commits per month on php-src master in 2026">
<div class="cols">
<div class="col" title="Jan: 181 commits"><div class="col-bar" style="height: 37.01%"></div></div>
<div class="col" title="Feb: 175 commits"><div class="col-bar" style="height: 35.79%"></div></div>
<div class="col" title="Mar: 204 commits"><div class="col-bar" style="height: 41.72%"></div></div>
<div class="col" title="Apr: 242 commits"><div class="col-bar" style="height: 49.49%"></div></div>
<div class="col" title="May: 154 commits"><span class="col-value">154</span><div class="col-bar" style="height: 31.49%"></div></div>
<div class="col" title="Jun: 250 commits"><div class="col-bar" style="height: 51.12%"></div></div>
<div class="col" title="Jul: 432 commits"><div class="col-bar" style="height: 88.34%"></div></div>
<div class="col" title="Aug: 489 commits"><span class="col-value">489</span><div class="col-bar" style="height: 100%"></div></div>
<div class="col" title="Sep: 436 commits"><div class="col-bar" style="height: 89.16%"></div></div>
<div class="col" title="Oct: 481 commits"><div class="col-bar" style="height: 98.36%"></div></div>
<div class="col" title="Nov: 485 commits"><div class="col-bar" style="height: 99.18%"></div></div>
<div class="col" title="Dec: 252 commits"><div class="col-bar" style="height: 51.53%"></div></div>
</div>
<div class="cols-axis"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
<figcaption>Commits per month in 2026. December has 21 days so far</figcaption>
</figure>

From January to June, master got 150 to 250 commits a month. From July to November, it got 430 to 490. Four people made over 200 commits each in the second half: Gina Peter Banyard, Weilin Du, Ilia Alshanetsky and Daniel Scherzer.

## Security

<figure class="chart" aria-label="php-src security advisories per year by severity">
<div class="chart-legend"><span style="--c: var(--sev-critical)">Critical</span><span style="--c: var(--sev-high)">High</span><span style="--c: var(--sev-medium)">Medium</span><span style="--c: var(--sev-low)">Low</span></div>
<div class="chart-row"><span>2023</span><div class="chart-track"><div class="chart-bar" style="--c: var(--sev-critical); width: 1.64%" title="2023: 1 critical"></div><div class="chart-bar" style="--c: var(--sev-high); width: 3.28%" title="2023: 2 high"></div><div class="chart-bar" style="--c: var(--sev-low); width: 3.28%" title="2023: 2 low"></div></div><span class="chart-value">5</span></div>
<div class="chart-row"><span>2024</span><div class="chart-track"><div class="chart-bar" style="--c: var(--sev-critical); width: 1.64%" title="2024: 1 critical"></div><div class="chart-bar" style="--c: var(--sev-high); width: 6.56%" title="2024: 4 high"></div><div class="chart-bar" style="--c: var(--sev-medium); width: 14.75%" title="2024: 9 medium"></div><div class="chart-bar" style="--c: var(--sev-low); width: 6.56%" title="2024: 4 low"></div></div><span class="chart-value">18</span></div>
<div class="chart-row"><span>2025</span><div class="chart-track"><div class="chart-bar" style="--c: var(--sev-medium); width: 18.03%" title="2025: 11 medium"></div><div class="chart-bar" style="--c: var(--sev-low); width: 4.92%" title="2025: 3 low"></div></div><span class="chart-value">14</span></div>
<div class="chart-row"><span>2026</span><div class="chart-track"><div class="chart-bar" style="--c: var(--sev-critical); width: 22.95%" title="2026: 14 critical"></div><div class="chart-bar" style="--c: var(--sev-high); width: 22.95%" title="2026: 14 high"></div><div class="chart-bar" style="--c: var(--sev-medium); width: 47.54%" title="2026: 29 medium"></div><div class="chart-bar" style="--c: var(--sev-low); width: 6.56%" title="2026: 4 low"></div></div><span class="chart-value">61</span></div>
<figcaption>Published GitHub security advisories for php-src, by severity</figcaption>
</figure>

php-src published 61 security advisories on GitHub this year, and 60 of them have a CVE. 2025 had 14 and 2024 had 18. The advisories only go back to 2023. For a longer view, I collected the CVE IDs from the NEWS files of every release branch since 5.3 and counted each in the year of the first release that lists it. 2026 has 67. The previous high was 55, in 2015.

14 of the advisories are critical. 2025 had none. Seven are about remote code execution, going by their titles. The most common weakness is use after free, in 12 advisories, then out-of-bounds read, in 8.

The fix for the two critical advisories from October, "RCE via OOM corruption" and "RCE via stale global state", also went to new branches for PHP 7.4, 8.0 and 8.1. Those versions are past their end of life, and none of them got a release.

The advisories credit 103 different GitHub accounts as reporters or finders. In 2025 there were 5. 28 of the 61 advisories credit more than one reporter. "PHP-FPM status endpoint XSS via unescaped user and script fields" credits 13.

The advisories don't say how the bugs were found. In May, Ilija Tovilo added a classification section to `SECURITY.md`, and the commit message gives the reason:

> According to Volker, AI models respect this file when evaluating security issues. While we do link to php/policies:security-classification.rst, this clearly isn't enough to stop the frequent false-positive reports.

## Tests

<figure class="chart" aria-label="phpt test files in php-src at the end of each year">
<div class="cols">
<div class="col" title="2000: 123 tests"><div class="col-bar" style="height: 0.5%"></div></div>
<div class="col" title="2001: 179 tests"><div class="col-bar" style="height: 0.73%"></div></div>
<div class="col" title="2002: 470 tests"><div class="col-bar" style="height: 1.93%"></div></div>
<div class="col" title="2003: 930 tests"><div class="col-bar" style="height: 3.81%"></div></div>
<div class="col" title="2004: 1,367 tests"><div class="col-bar" style="height: 5.6%"></div></div>
<div class="col" title="2005: 2,223 tests"><div class="col-bar" style="height: 9.11%"></div></div>
<div class="col" title="2006: 3,062 tests"><div class="col-bar" style="height: 12.55%"></div></div>
<div class="col" title="2007: 5,357 tests"><div class="col-bar" style="height: 21.96%"></div></div>
<div class="col" title="2008: 8,638 tests"><div class="col-bar" style="height: 35.41%"></div></div>
<div class="col" title="2009: 10,937 tests"><div class="col-bar" style="height: 44.84%"></div></div>
<div class="col" title="2010: 11,445 tests"><div class="col-bar" style="height: 46.92%"></div></div>
<div class="col" title="2011: 11,928 tests"><div class="col-bar" style="height: 48.9%"></div></div>
<div class="col" title="2012: 12,556 tests"><div class="col-bar" style="height: 51.47%"></div></div>
<div class="col" title="2013: 12,937 tests"><div class="col-bar" style="height: 53.04%"></div></div>
<div class="col" title="2014: 13,485 tests"><div class="col-bar" style="height: 55.28%"></div></div>
<div class="col" title="2015: 14,192 tests"><div class="col-bar" style="height: 58.18%"></div></div>
<div class="col" title="2016: 15,154 tests"><div class="col-bar" style="height: 62.12%"></div></div>
<div class="col" title="2017: 15,732 tests"><div class="col-bar" style="height: 64.49%"></div></div>
<div class="col" title="2018: 16,004 tests"><div class="col-bar" style="height: 65.61%"></div></div>
<div class="col" title="2019: 15,291 tests"><div class="col-bar" style="height: 62.69%"></div></div>
<div class="col" title="2020: 16,029 tests"><div class="col-bar" style="height: 65.71%"></div></div>
<div class="col" title="2021: 17,046 tests"><div class="col-bar" style="height: 69.88%"></div></div>
<div class="col" title="2022: 17,775 tests"><div class="col-bar" style="height: 72.87%"></div></div>
<div class="col" title="2023: 18,865 tests"><div class="col-bar" style="height: 77.34%"></div></div>
<div class="col" title="2024: 20,101 tests"><div class="col-bar" style="height: 82.4%"></div></div>
<div class="col" title="2025: 21,441 tests"><div class="col-bar" style="height: 87.9%"></div></div>
<div class="col now" title="2026: 24,393 tests"><span class="col-value">24,393</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Number of .phpt files on master at the end of each year</figcaption>
</figure>

php-src has 24,393 `.phpt` files, 2,952 more than a year ago. Only 2008 added more, 3,281.

The C code grew too, by 28,892 lines to 718,605. That's PHP's own `.c`, `.h` and `.cpp` files. Bundled libraries like lexbor, libgd, PCRE2, uriparser, libmagic and timelib are left out, and so are the IR JIT backend, generated files and test helpers. The tests grew faster than the code:

<figure class="chart" aria-label="phpt tests per 1,000 lines of PHP&#x27;s own C code">
<div class="cols">
<div class="col" title="2000: 0.7 tests per 1,000 lines"><div class="col-bar" style="height: 2.06%"></div></div>
<div class="col" title="2001: 0.6 tests per 1,000 lines"><div class="col-bar" style="height: 1.77%"></div></div>
<div class="col" title="2002: 1.3 tests per 1,000 lines"><div class="col-bar" style="height: 3.83%"></div></div>
<div class="col" title="2003: 2.5 tests per 1,000 lines"><div class="col-bar" style="height: 7.37%"></div></div>
<div class="col" title="2004: 3.5 tests per 1,000 lines"><div class="col-bar" style="height: 10.32%"></div></div>
<div class="col" title="2005: 5.4 tests per 1,000 lines"><div class="col-bar" style="height: 15.93%"></div></div>
<div class="col" title="2006: 7.2 tests per 1,000 lines"><div class="col-bar" style="height: 21.24%"></div></div>
<div class="col" title="2007: 11.5 tests per 1,000 lines"><div class="col-bar" style="height: 33.92%"></div></div>
<div class="col" title="2008: 14.6 tests per 1,000 lines"><div class="col-bar" style="height: 43.07%"></div></div>
<div class="col" title="2009: 18.2 tests per 1,000 lines"><div class="col-bar" style="height: 53.69%"></div></div>
<div class="col" title="2010: 22.6 tests per 1,000 lines"><div class="col-bar" style="height: 66.67%"></div></div>
<div class="col" title="2011: 22.4 tests per 1,000 lines"><div class="col-bar" style="height: 66.08%"></div></div>
<div class="col" title="2012: 23.1 tests per 1,000 lines"><div class="col-bar" style="height: 68.14%"></div></div>
<div class="col" title="2013: 22.8 tests per 1,000 lines"><div class="col-bar" style="height: 67.26%"></div></div>
<div class="col" title="2014: 22.7 tests per 1,000 lines"><div class="col-bar" style="height: 66.96%"></div></div>
<div class="col" title="2015: 23.5 tests per 1,000 lines"><div class="col-bar" style="height: 69.32%"></div></div>
<div class="col" title="2016: 24.6 tests per 1,000 lines"><div class="col-bar" style="height: 72.57%"></div></div>
<div class="col" title="2017: 24.9 tests per 1,000 lines"><div class="col-bar" style="height: 73.45%"></div></div>
<div class="col" title="2018: 25.1 tests per 1,000 lines"><div class="col-bar" style="height: 74.04%"></div></div>
<div class="col" title="2019: 24.3 tests per 1,000 lines"><div class="col-bar" style="height: 71.68%"></div></div>
<div class="col" title="2020: 25.8 tests per 1,000 lines"><div class="col-bar" style="height: 76.11%"></div></div>
<div class="col" title="2021: 27.0 tests per 1,000 lines"><div class="col-bar" style="height: 79.65%"></div></div>
<div class="col" title="2022: 27.9 tests per 1,000 lines"><div class="col-bar" style="height: 82.3%"></div></div>
<div class="col" title="2023: 28.5 tests per 1,000 lines"><div class="col-bar" style="height: 84.07%"></div></div>
<div class="col" title="2024: 30.0 tests per 1,000 lines"><div class="col-bar" style="height: 88.5%"></div></div>
<div class="col" title="2025: 31.1 tests per 1,000 lines"><div class="col-bar" style="height: 91.74%"></div></div>
<div class="col now" title="2026: 33.9 tests per 1,000 lines"><span class="col-value">33.9</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Tests per 1,000 lines of C, not counting bundled libraries and generated files</figcaption>
</figure>

There are 33.9 tests per 1,000 lines of C, up from 31.1 a year ago, and the ratio has grown every year since 2019. A test is one file, and a file can check one thing or a hundred, so this is a rough measure.

## Pull requests

<figure class="chart" aria-label="Pull requests opened per year on php/php-src, 2012 to 2026">
<div class="cols">
<div class="col" title="2012: 241 pull requests"><div class="col-bar" style="height: 5.94%"></div></div>
<div class="col" title="2013: 298 pull requests"><div class="col-bar" style="height: 7.35%"></div></div>
<div class="col" title="2014: 411 pull requests"><div class="col-bar" style="height: 10.14%"></div></div>
<div class="col" title="2015: 734 pull requests"><div class="col-bar" style="height: 18.11%"></div></div>
<div class="col" title="2016: 552 pull requests"><div class="col-bar" style="height: 13.62%"></div></div>
<div class="col" title="2017: 716 pull requests"><div class="col-bar" style="height: 17.66%"></div></div>
<div class="col" title="2018: 724 pull requests"><div class="col-bar" style="height: 17.86%"></div></div>
<div class="col" title="2019: 1,314 pull requests"><div class="col-bar" style="height: 32.41%"></div></div>
<div class="col" title="2020: 1,505 pull requests"><div class="col-bar" style="height: 37.12%"></div></div>
<div class="col" title="2021: 1,227 pull requests"><div class="col-bar" style="height: 30.27%"></div></div>
<div class="col" title="2022: 1,227 pull requests"><div class="col-bar" style="height: 30.27%"></div></div>
<div class="col" title="2023: 1,703 pull requests"><div class="col-bar" style="height: 42.01%"></div></div>
<div class="col" title="2024: 2,811 pull requests"><span class="col-value">2,811</span><div class="col-bar" style="height: 69.34%"></div></div>
<div class="col" title="2025: 2,305 pull requests"><div class="col-bar" style="height: 56.86%"></div></div>
<div class="col now" title="2026: 4,054 pull requests"><span class="col-value">4,054</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span>2012</span><span></span><span></span><span></span><span>2016</span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Pull requests opened on GitHub per year</figcaption>
</figure>

4,054 pull requests were opened this year. That's 76% more than in 2025 and 44% more than in 2024, the previous high. Many pull requests are landed by hand and show up on GitHub as closed, not merged, so I counted opened ones.

Issues didn't grow the same way. 1,328 were opened, against 1,174 in 2025 and 1,388 in 2024. GitHub issues only go back to the end of 2021, when php-src moved there from bugs.php.net.

## Contributors

<figure class="chart" aria-label="Commit authors per year on php-src master">
<div class="cols">
<div class="col" title="1999: 36 authors"><div class="col-bar" style="height: 16.82%"></div></div>
<div class="col" title="2000: 78 authors"><div class="col-bar" style="height: 36.45%"></div></div>
<div class="col" title="2001: 98 authors"><div class="col-bar" style="height: 45.79%"></div></div>
<div class="col" title="2002: 105 authors"><div class="col-bar" style="height: 49.07%"></div></div>
<div class="col" title="2003: 86 authors"><div class="col-bar" style="height: 40.19%"></div></div>
<div class="col" title="2004: 60 authors"><div class="col-bar" style="height: 28.04%"></div></div>
<div class="col" title="2005: 52 authors"><div class="col-bar" style="height: 24.3%"></div></div>
<div class="col" title="2006: 44 authors"><div class="col-bar" style="height: 20.56%"></div></div>
<div class="col" title="2007: 55 authors"><div class="col-bar" style="height: 25.7%"></div></div>
<div class="col" title="2008: 65 authors"><div class="col-bar" style="height: 30.37%"></div></div>
<div class="col" title="2009: 62 authors"><div class="col-bar" style="height: 28.97%"></div></div>
<div class="col" title="2010: 54 authors"><div class="col-bar" style="height: 25.23%"></div></div>
<div class="col" title="2011: 62 authors"><div class="col-bar" style="height: 28.97%"></div></div>
<div class="col" title="2012: 97 authors"><div class="col-bar" style="height: 45.33%"></div></div>
<div class="col" title="2013: 140 authors"><div class="col-bar" style="height: 65.42%"></div></div>
<div class="col" title="2014: 136 authors"><div class="col-bar" style="height: 63.55%"></div></div>
<div class="col" title="2015: 186 authors"><div class="col-bar" style="height: 86.92%"></div></div>
<div class="col" title="2016: 163 authors"><div class="col-bar" style="height: 76.17%"></div></div>
<div class="col" title="2017: 202 authors"><span class="col-value">202</span><div class="col-bar" style="height: 94.39%"></div></div>
<div class="col" title="2018: 155 authors"><div class="col-bar" style="height: 72.43%"></div></div>
<div class="col" title="2019: 180 authors"><div class="col-bar" style="height: 84.11%"></div></div>
<div class="col" title="2020: 161 authors"><div class="col-bar" style="height: 75.23%"></div></div>
<div class="col" title="2021: 162 authors"><div class="col-bar" style="height: 75.7%"></div></div>
<div class="col" title="2022: 130 authors"><div class="col-bar" style="height: 60.75%"></div></div>
<div class="col" title="2023: 133 authors"><div class="col-bar" style="height: 62.15%"></div></div>
<div class="col" title="2024: 117 authors"><div class="col-bar" style="height: 54.67%"></div></div>
<div class="col" title="2025: 125 authors"><div class="col-bar" style="height: 58.41%"></div></div>
<div class="col now" title="2026: 214 authors"><span class="col-value">214</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span></span><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>People with at least one commit on master per year</figcaption>
</figure>

214 people had a commit on master this year. The previous high was 202, in 2017.

<figure class="chart" aria-label="First-time commit authors per year on php-src master">
<div class="cols">
<div class="col" title="1999: 36 first-time authors"><div class="col-bar" style="height: 26.09%"></div></div>
<div class="col" title="2000: 50 first-time authors"><div class="col-bar" style="height: 36.23%"></div></div>
<div class="col" title="2001: 48 first-time authors"><div class="col-bar" style="height: 34.78%"></div></div>
<div class="col" title="2002: 41 first-time authors"><div class="col-bar" style="height: 29.71%"></div></div>
<div class="col" title="2003: 16 first-time authors"><div class="col-bar" style="height: 11.59%"></div></div>
<div class="col" title="2004: 2 first-time authors"><div class="col-bar" style="height: 1.45%"></div></div>
<div class="col" title="2005: 8 first-time authors"><div class="col-bar" style="height: 5.8%"></div></div>
<div class="col" title="2006: 5 first-time authors"><div class="col-bar" style="height: 3.62%"></div></div>
<div class="col" title="2007: 18 first-time authors"><div class="col-bar" style="height: 13.04%"></div></div>
<div class="col" title="2008: 24 first-time authors"><div class="col-bar" style="height: 17.39%"></div></div>
<div class="col" title="2009: 14 first-time authors"><div class="col-bar" style="height: 10.14%"></div></div>
<div class="col" title="2010: 10 first-time authors"><div class="col-bar" style="height: 7.25%"></div></div>
<div class="col" title="2011: 15 first-time authors"><div class="col-bar" style="height: 10.87%"></div></div>
<div class="col" title="2012: 48 first-time authors"><div class="col-bar" style="height: 34.78%"></div></div>
<div class="col" title="2013: 80 first-time authors"><div class="col-bar" style="height: 57.97%"></div></div>
<div class="col" title="2014: 72 first-time authors"><div class="col-bar" style="height: 52.17%"></div></div>
<div class="col" title="2015: 119 first-time authors"><div class="col-bar" style="height: 86.23%"></div></div>
<div class="col" title="2016: 96 first-time authors"><div class="col-bar" style="height: 69.57%"></div></div>
<div class="col" title="2017: 121 first-time authors"><span class="col-value">121</span><div class="col-bar" style="height: 87.68%"></div></div>
<div class="col" title="2018: 78 first-time authors"><div class="col-bar" style="height: 56.52%"></div></div>
<div class="col" title="2019: 104 first-time authors"><div class="col-bar" style="height: 75.36%"></div></div>
<div class="col" title="2020: 94 first-time authors"><div class="col-bar" style="height: 68.12%"></div></div>
<div class="col" title="2021: 82 first-time authors"><div class="col-bar" style="height: 59.42%"></div></div>
<div class="col" title="2022: 65 first-time authors"><div class="col-bar" style="height: 47.1%"></div></div>
<div class="col" title="2023: 55 first-time authors"><div class="col-bar" style="height: 39.86%"></div></div>
<div class="col" title="2024: 42 first-time authors"><div class="col-bar" style="height: 30.43%"></div></div>
<div class="col" title="2025: 53 first-time authors"><div class="col-bar" style="height: 38.41%"></div></div>
<div class="col now" title="2026: 138 first-time authors"><span class="col-value">138</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span></span><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>People whose first commit on master is from that year</figcaption>
</figure>

138 of them made their first commit, also more than ever. The previous high was 121, in 2017. 106 people made exactly one commit this year. 112 of the newcomers have lines in the C code today.

<figure class="chart names" aria-label="Commits per author in 2026">
<div class="chart-row"><span>Gina Peter Banyard</span><div class="chart-track"><div class="chart-bar" style="width: 100%" title="Gina Peter Banyard: 461 commits"></div></div><span class="chart-value">461</span></div>
<div class="chart-row"><span>Weilin Du</span><div class="chart-track"><div class="chart-bar" style="width: 73.32%" title="Weilin Du: 338 commits"></div></div><span class="chart-value">338</span></div>
<div class="chart-row"><span>Ilia Alshanetsky</span><div class="chart-track"><div class="chart-bar" style="width: 73.1%" title="Ilia Alshanetsky: 337 commits"></div></div><span class="chart-value">337</span></div>
<div class="chart-row"><span>Daniel Scherzer</span><div class="chart-track"><div class="chart-bar" style="width: 54.45%" title="Daniel Scherzer: 251 commits"></div></div><span class="chart-value">251</span></div>
<div class="chart-row"><span>Ilija Tovilo</span><div class="chart-track"><div class="chart-bar" style="width: 49.24%" title="Ilija Tovilo: 227 commits"></div></div><span class="chart-value">227</span></div>
<div class="chart-row"><span>David Carlier</span><div class="chart-track"><div class="chart-bar" style="width: 47.07%" title="David Carlier: 217 commits"></div></div><span class="chart-value">217</span></div>
<div class="chart-row"><span>Nora Dossche</span><div class="chart-track"><div class="chart-bar" style="width: 45.34%" title="Nora Dossche: 209 commits"></div></div><span class="chart-value">209</span></div>
<div class="chart-row"><span>Tim Düsterhus</span><div class="chart-track"><div class="chart-bar" style="width: 27.33%" title="Tim Düsterhus: 126 commits"></div></div><span class="chart-value">126</span></div>
<div class="chart-row"><span>Jorg Sowa</span><div class="chart-track"><div class="chart-bar" style="width: 25.16%" title="Jorg Sowa: 116 commits"></div></div><span class="chart-value">116</span></div>
<div class="chart-row"><span>Lazizbek Ergashev</span><div class="chart-track"><div class="chart-bar" style="width: 22.34%" title="Lazizbek Ergashev: 103 commits"></div></div><span class="chart-value">103</span></div>
<div class="chart-row"><span>Jakub Zelenka</span><div class="chart-track"><div class="chart-bar" style="width: 20.39%" title="Jakub Zelenka: 94 commits"></div></div><span class="chart-value">94</span></div>
<div class="chart-row"><span>Arnaud Le Blanc</span><div class="chart-track"><div class="chart-bar" style="width: 17.79%" title="Arnaud Le Blanc: 82 commits"></div></div><span class="chart-value">82</span></div>
<div class="chart-row"><span>NickSdot</span><div class="chart-track"><div class="chart-bar" style="width: 17.35%" title="NickSdot: 80 commits"></div></div><span class="chart-value">80</span></div>
<div class="chart-row"><span>Louis-Arnaud</span><div class="chart-track"><div class="chart-bar" style="width: 14.97%" title="Louis-Arnaud: 69 commits"></div></div><span class="chart-value">69</span></div>
<div class="chart-row"><span>Máté Kocsis</span><div class="chart-track"><div class="chart-bar" style="width: 13.88%" title="Máté Kocsis: 64 commits"></div></div><span class="chart-value">64</span></div>
<figcaption>The 15 people with the most commits on master in 2026</figcaption>
</figure>

Gina Peter Banyard made the most commits, 461. Nora Dossche, who led the three years before, is seventh with 209.

Weilin Du is second with 338, after one commit in 2025. Ilia Alshanetsky is third with 337. Ilia made between 180 and 793 commits a year from 2002 to 2011, 29 in 2012, and 10 in all the years from 2013 to 2025. Ilia is also credited as a reporter on 8 of this year's security advisories.

## AI

php-src wrote down its first rules for AI tools this year. In March, `CONTRIBUTING.md` started asking people to mark the paragraphs of GitHub comments that an LLM wrote. In September, the repository got an `AGENTS.md` with two instructions for coding agents: check for existing pull requests before opening one, and respect the security policy when scanning for vulnerabilities.

14 commits this year have a `Co-authored-by` or `Assisted-by` trailer that names Claude or Devin. No commit before 2026 had one. That's 0.4% of the year's commits, and since the trailers are voluntary, it's a lower bound.

## Code age

<figure class="chart" aria-label="Lines of current C code by the year they were last changed">
<div class="cols">
<div class="col" title="1999: 16,759 lines"><span class="col-value">16,759</span><div class="col-bar" style="height: 25.6%"></div></div>
<div class="col" title="2000: 9,453 lines"><div class="col-bar" style="height: 14.44%"></div></div>
<div class="col" title="2001: 7,234 lines"><div class="col-bar" style="height: 11.05%"></div></div>
<div class="col" title="2002: 19,004 lines"><div class="col-bar" style="height: 29.02%"></div></div>
<div class="col" title="2003: 29,812 lines"><div class="col-bar" style="height: 45.53%"></div></div>
<div class="col" title="2004: 20,843 lines"><div class="col-bar" style="height: 31.83%"></div></div>
<div class="col" title="2005: 15,939 lines"><div class="col-bar" style="height: 24.34%"></div></div>
<div class="col" title="2006: 10,783 lines"><div class="col-bar" style="height: 16.47%"></div></div>
<div class="col" title="2007: 13,530 lines"><div class="col-bar" style="height: 20.66%"></div></div>
<div class="col" title="2008: 29,093 lines"><div class="col-bar" style="height: 44.43%"></div></div>
<div class="col" title="2009: 6,624 lines"><div class="col-bar" style="height: 10.12%"></div></div>
<div class="col" title="2010: 17,697 lines"><div class="col-bar" style="height: 27.03%"></div></div>
<div class="col" title="2011: 14,847 lines"><div class="col-bar" style="height: 22.68%"></div></div>
<div class="col" title="2012: 10,325 lines"><div class="col-bar" style="height: 15.77%"></div></div>
<div class="col" title="2013: 15,654 lines"><div class="col-bar" style="height: 23.91%"></div></div>
<div class="col" title="2014: 40,682 lines"><div class="col-bar" style="height: 62.13%"></div></div>
<div class="col" title="2015: 37,559 lines"><div class="col-bar" style="height: 57.36%"></div></div>
<div class="col" title="2016: 19,705 lines"><div class="col-bar" style="height: 30.09%"></div></div>
<div class="col" title="2017: 22,155 lines"><div class="col-bar" style="height: 33.84%"></div></div>
<div class="col" title="2018: 18,398 lines"><div class="col-bar" style="height: 28.1%"></div></div>
<div class="col" title="2019: 31,335 lines"><div class="col-bar" style="height: 47.86%"></div></div>
<div class="col" title="2020: 47,108 lines"><div class="col-bar" style="height: 71.95%"></div></div>
<div class="col" title="2021: 33,086 lines"><div class="col-bar" style="height: 50.53%"></div></div>
<div class="col" title="2022: 18,820 lines"><div class="col-bar" style="height: 28.74%"></div></div>
<div class="col" title="2023: 51,804 lines"><div class="col-bar" style="height: 79.12%"></div></div>
<div class="col" title="2024: 47,683 lines"><div class="col-bar" style="height: 72.83%"></div></div>
<div class="col" title="2025: 47,197 lines"><div class="col-bar" style="height: 72.08%"></div></div>
<div class="col now" title="2026: 65,476 lines"><span class="col-value">65,476</span><div class="col-bar" style="height: 100%"></div></div>
</div>
<div class="cols-axis"><span></span><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Lines in today's C code by the year git blame gives them</figcaption>
</figure>

`git blame` gives each line of the C code the commit that last changed it. More lines come from 2026 than from any other year: 65,476, or 9.1% of the code. 16,759 lines are still as they were in 1999. The median line is 8.9 years old.

## Who wrote the code

<figure class="chart names" aria-label="Share of today&#x27;s C code per author">
<div class="chart-row"><span>Dmitry Stogov</span><div class="chart-track"><div class="chart-bar" style="width: 100%" title="Dmitry Stogov: 17.4% % of lines"></div></div><span class="chart-value">17.4%</span></div>
<div class="chart-row"><span>Nikita Popov</span><div class="chart-track"><div class="chart-bar" style="width: 33.33%" title="Nikita Popov: 5.8% % of lines"></div></div><span class="chart-value">5.8%</span></div>
<div class="chart-row"><span>Nora Dossche</span><div class="chart-track"><div class="chart-bar" style="width: 26.84%" title="Nora Dossche: 4.7% % of lines"></div></div><span class="chart-value">4.7%</span></div>
<div class="chart-row"><span>Gina Peter Banyard</span><div class="chart-track"><div class="chart-bar" style="width: 25%" title="Gina Peter Banyard: 4.3% % of lines"></div></div><span class="chart-value">4.3%</span></div>
<div class="chart-row"><span>Anatol Belski</span><div class="chart-track"><div class="chart-bar" style="width: 20.52%" title="Anatol Belski: 3.6% % of lines"></div></div><span class="chart-value">3.6%</span></div>
<div class="chart-row"><span>Jakub Zelenka</span><div class="chart-track"><div class="chart-bar" style="width: 15.98%" title="Jakub Zelenka: 2.8% % of lines"></div></div><span class="chart-value">2.8%</span></div>
<div class="chart-row"><span>Alex Dowad</span><div class="chart-track"><div class="chart-bar" style="width: 14.89%" title="Alex Dowad: 2.6% % of lines"></div></div><span class="chart-value">2.6%</span></div>
<div class="chart-row"><span>Máté Kocsis</span><div class="chart-track"><div class="chart-bar" style="width: 14.37%" title="Máté Kocsis: 2.5% % of lines"></div></div><span class="chart-value">2.5%</span></div>
<div class="chart-row"><span>Andrey Hristov</span><div class="chart-track"><div class="chart-bar" style="width: 14.31%" title="Andrey Hristov: 2.5% % of lines"></div></div><span class="chart-value">2.5%</span></div>
<div class="chart-row"><span>Wez Furlong</span><div class="chart-track"><div class="chart-bar" style="width: 13.91%" title="Wez Furlong: 2.4% % of lines"></div></div><span class="chart-value">2.4%</span></div>
<div class="chart-row"><span>Marcus Boerger</span><div class="chart-track"><div class="chart-bar" style="width: 13.79%" title="Marcus Boerger: 2.4% % of lines"></div></div><span class="chart-value">2.4%</span></div>
<div class="chart-row"><span>Arnaud Le Blanc</span><div class="chart-track"><div class="chart-bar" style="width: 13.68%" title="Arnaud Le Blanc: 2.4% % of lines"></div></div><span class="chart-value">2.4%</span></div>
<div class="chart-row"><span>Ilia Alshanetsky</span><div class="chart-track"><div class="chart-bar" style="width: 12.3%" title="Ilia Alshanetsky: 2.1% % of lines"></div></div><span class="chart-value">2.1%</span></div>
<div class="chart-row"><span>Stanislav Malyshev</span><div class="chart-track"><div class="chart-bar" style="width: 11.61%" title="Stanislav Malyshev: 2.0% % of lines"></div></div><span class="chart-value">2.0%</span></div>
<div class="chart-row"><span>Ilija Tovilo</span><div class="chart-track"><div class="chart-bar" style="width: 9.54%" title="Ilija Tovilo: 1.7% % of lines"></div></div><span class="chart-value">1.7%</span></div>
<figcaption>Share of the 718,605 lines of C, by the author git blame gives each line</figcaption>
</figure>

Dmitry Stogov is the last author of 17.4% of the C code, 125,026 lines. That doesn't count IR, the JIT backend, which Dmitry develops in [its own repository](https://github.com/dstogov/ir) and which is copied into php-src. Nikita Popov is second with 5.8%. 898 people are the last author of at least one line.

## No Daniel

Daniel Stenberg made over half of all commits in curl's history. php-src has nobody like that.

<figure class="chart" aria-label="Share of commits made by the year&#x27;s most active author">
<div class="cols">
<div class="col" title="1999: 24.5% % of commits"><div class="col-bar" style="height: 68.25%"></div></div>
<div class="col" title="2000: 16.7% % of commits"><div class="col-bar" style="height: 46.52%"></div></div>
<div class="col" title="2001: 10.0% % of commits"><div class="col-bar" style="height: 27.86%"></div></div>
<div class="col" title="2002: 9.0% % of commits"><div class="col-bar" style="height: 25.07%"></div></div>
<div class="col" title="2003: 15.8% % of commits"><div class="col-bar" style="height: 44.01%"></div></div>
<div class="col" title="2004: 17.3% % of commits"><div class="col-bar" style="height: 48.19%"></div></div>
<div class="col" title="2005: 16.4% % of commits"><div class="col-bar" style="height: 45.68%"></div></div>
<div class="col" title="2006: 24.9% % of commits"><div class="col-bar" style="height: 69.36%"></div></div>
<div class="col" title="2007: 20.6% % of commits"><div class="col-bar" style="height: 57.38%"></div></div>
<div class="col" title="2008: 14.3% % of commits"><div class="col-bar" style="height: 39.83%"></div></div>
<div class="col" title="2009: 11.3% % of commits"><div class="col-bar" style="height: 31.48%"></div></div>
<div class="col" title="2010: 15.0% % of commits"><div class="col-bar" style="height: 41.78%"></div></div>
<div class="col" title="2011: 16.9% % of commits"><div class="col-bar" style="height: 47.08%"></div></div>
<div class="col" title="2012: 15.5% % of commits"><div class="col-bar" style="height: 43.18%"></div></div>
<div class="col" title="2013: 16.7% % of commits"><div class="col-bar" style="height: 46.52%"></div></div>
<div class="col" title="2014: 20.9% % of commits"><div class="col-bar" style="height: 58.22%"></div></div>
<div class="col" title="2015: 16.0% % of commits"><div class="col-bar" style="height: 44.57%"></div></div>
<div class="col" title="2016: 23.1% % of commits"><div class="col-bar" style="height: 64.35%"></div></div>
<div class="col" title="2017: 22.8% % of commits"><div class="col-bar" style="height: 63.51%"></div></div>
<div class="col" title="2018: 22.0% % of commits"><div class="col-bar" style="height: 61.28%"></div></div>
<div class="col" title="2019: 34.9% % of commits"><div class="col-bar" style="height: 97.21%"></div></div>
<div class="col" title="2020: 35.9% % of commits"><span class="col-value">35.9%</span><div class="col-bar" style="height: 100%"></div></div>
<div class="col" title="2021: 33.6% % of commits"><div class="col-bar" style="height: 93.59%"></div></div>
<div class="col" title="2022: 9.3% % of commits"><div class="col-bar" style="height: 25.91%"></div></div>
<div class="col" title="2023: 23.3% % of commits"><div class="col-bar" style="height: 64.9%"></div></div>
<div class="col" title="2024: 22.1% % of commits"><div class="col-bar" style="height: 61.56%"></div></div>
<div class="col" title="2025: 25.5% % of commits"><div class="col-bar" style="height: 71.03%"></div></div>
<div class="col now" title="2026: 12.2% % of commits"><span class="col-value">12.2%</span><div class="col-bar" style="height: 33.98%"></div></div>
</div>
<div class="cols-axis"><span></span><span>2000</span><span></span><span></span><span></span><span></span><span>2005</span><span></span><span></span><span></span><span></span><span>2010</span><span></span><span></span><span></span><span></span><span>2015</span><span></span><span></span><span></span><span></span><span>2020</span><span></span><span></span><span></span><span></span><span></span><span>2026</span></div>
<figcaption>Share of the year's commits made by its most active author</figcaption>
</figure>

The most active author made 12.2% of this year's commits. Nikita Popov made over a third of all commits in 2019, 2020 and 2021. The ten most active authors together made 63.1%, the lowest share since 2012.

## RFCs

<figure class="chart" aria-label="Implemented RFCs per PHP version">
<div class="cols">
<div class="col" title="5.3: 13 RFCs"><div class="col-bar" style="height: 27.66%"></div></div>
<div class="col" title="5.4: 23 RFCs"><div class="col-bar" style="height: 48.94%"></div></div>
<div class="col" title="5.5: 20 RFCs"><div class="col-bar" style="height: 42.55%"></div></div>
<div class="col" title="5.6: 17 RFCs"><div class="col-bar" style="height: 36.17%"></div></div>
<div class="col" title="7.0: 47 RFCs"><span class="col-value">47</span><div class="col-bar" style="height: 100%"></div></div>
<div class="col" title="7.1: 28 RFCs"><div class="col-bar" style="height: 59.57%"></div></div>
<div class="col" title="7.2: 22 RFCs"><div class="col-bar" style="height: 46.81%"></div></div>
<div class="col" title="7.3: 13 RFCs"><div class="col-bar" style="height: 27.66%"></div></div>
<div class="col" title="7.4: 27 RFCs"><div class="col-bar" style="height: 57.45%"></div></div>
<div class="col" title="8.0: 44 RFCs"><span class="col-value">44</span><div class="col-bar" style="height: 93.62%"></div></div>
<div class="col" title="8.1: 25 RFCs"><div class="col-bar" style="height: 53.19%"></div></div>
<div class="col" title="8.2: 18 RFCs"><div class="col-bar" style="height: 38.3%"></div></div>
<div class="col" title="8.3: 18 RFCs"><div class="col-bar" style="height: 38.3%"></div></div>
<div class="col" title="8.4: 36 RFCs"><span class="col-value">36</span><div class="col-bar" style="height: 76.6%"></div></div>
<div class="col" title="8.5: 25 RFCs"><div class="col-bar" style="height: 53.19%"></div></div>
<div class="col now" title="8.6: 28 RFCs"><span class="col-value">28</span><div class="col-bar" style="height: 59.57%"></div></div>
</div>
<div class="cols-axis"><span>5.3</span><span>5.4</span><span>5.5</span><span>5.6</span><span>7.0</span><span>7.1</span><span>7.2</span><span>7.3</span><span>7.4</span><span>8.0</span><span>8.1</span><span>8.2</span><span>8.3</span><span>8.4</span><span>8.5</span><span>8.6</span></div>
<figcaption>RFCs listed as implemented on wiki.php.net, per PHP version</figcaption>
</figure>

PHP 8.6 implemented 28 RFCs, the most since 8.4 with 36. The RFC index on wiki.php.net lists 109 RFCs created in 2026. I counted only the entries that give a creation date. The previous high was 81, in 2020. Of the 109, 21 are implemented in 8.6 or 8.7, 5 are waiting for their implementation to land, 2 are in voting and 50 are still under discussion. 9 were declined and 6 withdrawn.

## Money

<figure class="chart" aria-label="Money received by the PHP Foundation per year">
<div class="chart-row"><span>2022</span><div class="chart-track"><div class="chart-bar" style="width: 37.1%" title="2022: 494K USD"></div></div><span class="chart-value">494K</span></div>
<div class="chart-row"><span>2023</span><div class="chart-track"><div class="chart-bar" style="width: 35.98%" title="2023: 479K USD"></div></div><span class="chart-value">479K</span></div>
<div class="chart-row"><span>2024</span><div class="chart-track"><div class="chart-bar" style="width: 51.37%" title="2024: 684K USD"></div></div><span class="chart-value">684K</span></div>
<div class="chart-row"><span>2025</span><div class="chart-track"><div class="chart-bar" style="width: 48.31%" title="2025: 643K USD"></div></div><span class="chart-value">643K</span></div>
<div class="chart-row"><span>2026</span><div class="chart-track"><div class="chart-bar" style="width: 100%" title="2026: 1.33M USD"></div></div><span class="chart-value">1.33M</span></div>
<figcaption>Money received by the PHP Foundation on Open Collective, in USD</figcaption>
</figure>

The PHP Foundation received 1.33 million USD on Open Collective this year, twice as much as in 2025, and spent 1.0 million. Automattic gave the most, 312,500 USD. Alpha-Omega gave 250,000 and the Linux Foundation 183,500. Neither gave anything in 2025. JetBrains gave 151,670, three times as much as in 2025. 650 accounts gave money, up from 538.

## 2027

Master is PHP 8.7.0-dev. Three RFCs are already implemented for it, and two are in voting: "Sunset PECL" and "Deprecate lossy conversions to and from bool". PHP 8.2 reaches its end of life on 31 December.

## How I counted

- Commits: non-merge commits reachable from master, by author date. An author's commits are merged by email address and full name. Bots and the automated changelog commits from the CVS years are left out.
- Releases: the [php.net releases API](https://www.php.net/releases/index.php?json&version=8&max=1000).
- Security advisories: published advisories from GitHub's API for php/php-src.
- Pull requests and issues: GitHub search, by creation date.
- Tests and lines of C: the last commit on master of each year. Lines are counted in PHP's own `.c`, `.h` and `.cpp` files, without bundled libraries, IR, generated files and test directories.
- Code age and authors of today's code: plain `git blame` on master without `-M` or `-C`, so code moved between files counts as new.
- RFCs: the [RFC index](https://wiki.php.net/rfc) on wiki.php.net.
- Money: the Open Collective API for the PHP Foundation's account.
