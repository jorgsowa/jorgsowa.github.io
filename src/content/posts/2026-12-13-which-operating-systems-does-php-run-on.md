---
title: "Which Operating Systems Does PHP Run On?"
date: 2026-12-13
description: php-src has no list of supported platforms. Its CI, its test suite, a few builds of master and the official Docker images show what that list would be.
---

php-src has no list of supported operating systems. Rust has [platform support tiers](https://doc.rust-lang.org/rustc/platform-support.html) and Go has a [porting policy](https://go.dev/wiki/PortingPolicy) with first-class ports. PHP's README explains how to build on Unix-like systems and links to a wiki page for Windows, but it doesn't say which systems are supported. The answer is spread across three places: the CI matrix, the test suite and the C code.

I went through all three on master (`5fbf32a`, 13 December 2026, PHP 8.7.0-dev), built it on four systems, and checked what packagers of the other systems have to patch. Then I ran the PHP 8.6.0 test suite inside the official Docker images on eight CPU architectures.

<div class="stats">
<div class="stat"><strong>5</strong><span>operating systems with a CI job: Linux, Windows, macOS, FreeBSD and Solaris</span></div>
<div class="stat"><strong>883</strong><span>tests that run or skip depending on the OS</span></div>
<div class="stat"><strong>1,186</strong><span>preprocessor conditions on Windows in PHP's own C code. macOS has 59.</span></div>
<div class="stat"><strong>6</strong><span>problems that break PHP on a system or CPU that php-src CI doesn't build</span></div>
</div>

## What CI builds

`.github/matrix.php` picks the jobs. Pushes and pull requests run a small set. The nightly run at 01:00 UTC runs every variation on every supported branch. These are the results for master from the nightly run on 13 December 2026, first test pass of each job:

| System | Architecture | Runs | Tests run | Failed |
|---|---|---|---|---|
| Ubuntu 24.04 | x86-64 | every push | 23,193 | 0 |
| Ubuntu 24.04 | i386 | every push | 22,410 | 0 |
| Alpine 3.22 (musl) | x86-64 | every push | 21,655 | 0 |
| Ubuntu 24.04 (CircleCI) | arm64 | every push | – | – |
| Gentoo, self-hosted | ppc64, big-endian | nightly | 22,715 | 2 |
| macOS 26 | arm64 | every push | 22,087 | 0 |
| Windows Server 2025 | x64 | every push | 23,051 | 0 |
| Windows Server 2025 | x86 | nightly | 22,868 | 1 |
| FreeBSD 14.4 | x86-64 | every push | 21,551 | 0 |
| Solaris 11.4 | x86-64 | nightly | 21,342 | 0 |

"Tests run" doesn't count skipped tests. The totals differ because every job builds a different set of extensions, and `run-tests.php` only collects tests for extensions that are loaded. The two failures on ppc64 are enchant dictionary tests. The one on 32-bit Windows is a CGI header test. The arm64 job runs on CircleCI, and its results aren't in the GitHub logs.

Linux on x86-64 gets the most attention. Only Linux jobs run MemorySanitizer, code coverage, the opcache variation and the test suites of Laravel, Symfony, PHPUnit, WordPress, AMPHP, ReactPHP and Revolt. Windows is the only other system with an AddressSanitizer job.

Solaris is the newest entry. The commit that added its nightly job in December 2025, "Fix Solaris tests and add nightly CI job", changed 85 test files. In the year since, master got OPcache JIT support on Solaris and several build and test fixes.

## What the tests know

There are 24,276 `.phpt` files. A test decides in its `--SKIPIF--` section whether to run. 1,242 of these sections check the OS: `PHP_OS`, `PHP_OS_FAMILY`, `php_uname()`, `DIRECTORY_SEPARATOR` or the `PHP_WINDOWS_*` constants, directly or in an included helper.

To see which tests each OS runs, I ran every one of these sections seven times, with the OS constants replaced by the values of Linux, Windows, macOS, FreeBSD, OpenBSD, Solaris and AIX. `extension_loaded()` and `function_exists()` returned `true`, so only the OS decided. 883 tests changed their result with the OS. The rest run everywhere or skip everywhere for another reason, mostly a missing `php-fpm` binary.

The main split is Windows against everything else. 392 tests run only on Windows, 407 run everywhere except Windows. Of the Windows-only tests, 294 are file and directory tests in `ext/standard`. Many come in pairs like `chmod_basic.phpt` and `chmod_basic-win32.phpt`: the same function, once with Unix permissions and slashes, once with Windows permissions, drive letters and backslashes.

After that split, what's left are tests that one OS skips because it behaves differently.

<figure class="chart" aria-label="Tests skipped on one OS beyond the Windows and Unix split">
<div class="chart-legend"><span style="--c: var(--series-1)">Tests skipped by an OS check</span><span class="always">Has a CI job</span></div>
<div class="chart-row"><span class="always">Solaris</span><div class="chart-track"><div class="chart-bar" style="width: 100%" title="Solaris: 62 tests"></div></div><span class="chart-value">62</span></div>
<div class="chart-row"><span class="always">macOS</span><div class="chart-track"><div class="chart-bar" style="width: 74.19%" title="macOS: 46 tests"></div></div><span class="chart-value">46</span></div>
<div class="chart-row"><span class="always">Windows</span><div class="chart-track"><div class="chart-bar" style="width: 70.97%" title="Windows: 44 tests"></div></div><span class="chart-value">44</span></div>
<div class="chart-row"><span>AIX</span><div class="chart-track"><div class="chart-bar" style="width: 56.45%" title="AIX: 35 tests"></div></div><span class="chart-value">35</span></div>
<div class="chart-row"><span class="always">FreeBSD</span><div class="chart-track"><div class="chart-bar" style="width: 54.84%" title="FreeBSD: 34 tests"></div></div><span class="chart-value">34</span></div>
<div class="chart-row"><span>OpenBSD</span><div class="chart-track"><div class="chart-bar" style="width: 53.23%" title="OpenBSD: 33 tests"></div></div><span class="chart-value">33</span></div>
<div class="chart-row"><span class="always">Linux</span><div class="chart-track"><div class="chart-bar" style="width: 11.29%" title="Linux: 7 tests"></div></div><span class="chart-value">7</span></div>
<figcaption>Tests skipped on each OS, not counting the 392 Windows-only and 407 non-Windows tests</figcaption>
</figure>

Linux has 7, and all 7 test something that exists only on another system: priority errors on macOS, socket options on FreeBSD, an IPC error Linux never returns. Tests are written for Linux first, and every other system gets exceptions.

The exceptions show where Unix systems differ: in the C library. The skip messages say it directly:

- `strptime() behaves differently on Darwin/BSD/Solaris`
- `MacOS has broken inet_*() funcs`
- `Solaris acos() returns wrong value`
- `Solaris iconv behaves differently`, in 7 iconv tests

One test in `ext/sysvshm` runs only on Linux and says why: `skip only for decent operating systems`.

AIX and OpenBSD have no CI job. They're in the chart because tests check `PHP_OS_FAMILY !== 'Linux'` and similar, so they get the same exceptions as the other Unix systems. Seven tests name AIX directly, one names OpenBSD and one names Cygwin. NetBSD, DragonFly and Haiku appear in none.

Some extensions aren't built on every system. `pcntl`, `posix`, `sysvmsg`, `sysvsem` and the FPM SAPI have no `config.w32`, so they aren't built on Windows and their 307 tests never run there. `com_dotnet` has no `config.m4`, so its 42 tests run only on Windows.

## What the C code knows

I counted the `#if`, `#ifdef` and `#elif` lines that name an OS in PHP's own C code, without bundled libraries like PCRE2, timelib, libgd and lexbor:

<figure class="chart" aria-label="Preprocessor conditions that name an operating system in PHP's own C code">
<div class="chart-row"><span>Windows</span><div class="chart-track"><div class="chart-bar" style="width: 100%" title="Windows: 1,186 conditions"></div></div><span class="chart-value">1,186</span></div>
<div class="chart-row"><span>macOS</span><div class="chart-track"><div class="chart-bar" style="width: 4.97%" title="macOS: 59 conditions"></div></div><span class="chart-value">59</span></div>
<div class="chart-row"><span>FreeBSD</span><div class="chart-track"><div class="chart-bar" style="width: 4.05%" title="FreeBSD: 48 conditions"></div></div><span class="chart-value">48</span></div>
<div class="chart-row"><span>Linux</span><div class="chart-track"><div class="chart-bar" style="width: 3.79%" title="Linux: 45 conditions"></div></div><span class="chart-value">45</span></div>
<div class="chart-row"><span>AIX</span><div class="chart-track"><div class="chart-bar" style="width: 1.43%" title="AIX: 17 conditions"></div></div><span class="chart-value">17</span></div>
<div class="chart-row"><span>NetBSD</span><div class="chart-track"><div class="chart-bar" style="width: 1.43%" title="NetBSD: 17 conditions"></div></div><span class="chart-value">17</span></div>
<div class="chart-row"><span>Solaris</span><div class="chart-track"><div class="chart-bar" style="width: 1.35%" title="Solaris: 16 conditions"></div></div><span class="chart-value">16</span></div>
<div class="chart-row"><span>OpenBSD</span><div class="chart-track"><div class="chart-bar" style="width: 1.01%" title="OpenBSD: 12 conditions"></div></div><span class="chart-value">12</span></div>
<div class="chart-row"><span>DragonFly</span><div class="chart-track"><div class="chart-bar" style="width: 1.01%" title="DragonFly: 12 conditions"></div></div><span class="chart-value">12</span></div>
<div class="chart-row"><span>Cygwin</span><div class="chart-track"><div class="chart-bar" style="width: 0.59%" title="Cygwin: 7 conditions"></div></div><span class="chart-value">7</span></div>
<div class="chart-row"><span>Haiku</span><div class="chart-track"><div class="chart-bar" style="width: 0.51%" title="Haiku: 6 conditions"></div></div><span class="chart-value">6</span></div>
<div class="chart-row"><span>IRIX</span><div class="chart-track"><div class="chart-bar" style="width: 0.34%" title="IRIX: 4 conditions"></div></div><span class="chart-value">4</span></div>
<div class="chart-row"><span>HP-UX</span><div class="chart-track"><div class="chart-bar" style="width: 0.25%" title="HP-UX: 3 conditions"></div></div><span class="chart-value">3</span></div>
<div class="chart-row"><span>Tru64</span><div class="chart-track"><div class="chart-bar" style="width: 0.25%" title="Tru64: 3 conditions"></div></div><span class="chart-value">3</span></div>
<figcaption>Lines with #if, #ifdef or #elif that name the OS, in php-src master</figcaption>
</figure>

On the C side, Windows is a separate port. It has its own build system, `config.w32` files run by `cscript`, 73 of them. The `win32/` directory has replacements for what POSIX systems get from libc: `ftok()`, `getrusage()`, `nice()`, `fnmatch()`, `readdir()`, `select()`, signals, syslog and a sendmail client. The Unix systems share the autoconf build and differ in a few dozen places each.

Some of the systems in the code no longer exist. IRIX had its last release in 2006, and `ext/phar/tar.h` still has an IRIX `#pragma` for packing the tar header. `build/php.m4` still checks for HP-UX 10 and IRIX style reentrant time functions. IBM i isn't in the chart because it uses its own macro, `__PASE__`. It has 9 references, in timeout signals and `net_get_interfaces()`.

## Does master compile?

I built master with the same options on four systems: the default extensions plus bcmath, calendar, exif, ftp, mbstring, pcntl, shmop, sockets, the System V extensions, zlib, FPM and zend_test. Then I ran the whole test suite.

| System | C library | Compiler | C warnings | Tests run | Failed |
|---|---|---|---|---|---|
| Debian 13, arm64 | glibc 2.41 | GCC 14.2 | 0 | 19,116 | 1 |
| Alpine 3.22, arm64 | musl | GCC 14.2 | 0 | 19,128 | 2 |
| Debian 13, x86-64 | glibc 2.41 | GCC 14.2 | 0 | 19,116 | 1 |
| macOS 27.2, arm64 | libSystem | Apple clang 21 | 0 | 19,058 | 3 |

All four compile without a warning from the C compiler. macOS 27 is one version ahead of the CI runner, and nothing broke.

None of the failures is a bug in PHP, but each one is a test that assumes something about the system:

- `gh10992.phpt` failed on all three Linux builds. It makes a directory name of `265 - strlen(getcwd())` characters. I built in `/build`, so the name had 259 characters, over the 255-byte limit. In CI the checkout path is longer.
- On Alpine, `socket-ipv4-fallback.phpt` expects the glibc message for `EADDRINUSE`, "Address already in use". musl says "Address in use". The Alpine job in CI is green, so the test doesn't run there.
- On macOS, three tests failed because of where I built. On the BSDs and macOS, a new file gets the group of its directory, not of the process. My build directory under `/private/tmp` has the group `wheel`, and I'm not in it, so two chmod tests and one FPM test fail. CI checks out into the runner's home directory and never sees this.

macOS also runs fewer tests than Linux, and part of the gap is another Linux assumption. Twelve tests, eight of them for FPM, check for IPv6 by connecting to `[::1]:0` and expecting errno 111, which is `ECONNREFUSED` on Linux. macOS returns 49, so the tests decide that IPv6 isn't supported and skip, on a machine where IPv6 works. They skip in the macOS CI job too.

## What the Docker images ship

The official `php` image on Docker Hub is built by the docker-library maintainers, not by the PHP project. They compile every release from source: PHP 8.2 to 8.6, on Debian 13, Debian 12, Alpine 3.24 and Alpine 3.25, as CLI, FPM, Apache and NTS or ZTS variants. Each variant gets every architecture its base image has:

| Base image | Architectures |
|---|---|
| Debian 13 (trixie) | amd64, arm64, i386, ARMv5, ARMv7, ppc64le, riscv64, s390x |
| Debian 12 (bookworm) | amd64, arm64, i386, ARMv7, ppc64le |
| Alpine 3.24, 3.25 | amd64, arm64, i386, ARMv6, ARMv7, ppc64le, riscv64, s390x |

That's four CPU families php-src CI never builds: 32-bit ARM in three versions, little-endian POWER, RISC-V and IBM Z. The Docker images build all of them for every release. Their GitHub CI builds each variant once, on amd64, and runs a few smoke tests. On every other architecture, the last check in the Dockerfile is `php --version`.

Before PHP 8.6.1 came out, 64 of the 70 image variants for current releases shipped every architecture they listed. The other six were PHP 8.6.0 on Alpine, and they had no ARMv6 build. The 8.6.1 images, published on 17 December, have no ARMv6 build either.

### ARMv6

Since PHP 8.6.0alpha2, every PHP binary built for ARMv6 with musl segfaults before `main()`. In July, php-src synced its fiber assembly with Boost.Context 1.91. The new code has a fallback for Cortex-M0 microcontrollers, selected when `__ARM_ARCH >= 7` is false. It's also false on ordinary ARMv6 CPUs like the one in the Raspberry Pi Zero, so they get the fallback, which puts a relocation into the read-only code of the `php` binary. glibc's loader works around that at startup. musl's loader writes to the read-only page and crashes. Alpine's PHP packager opened [PR #22751](https://github.com/php/php-src/pull/22751) with a fix on 15 July. The author of the sync confirmed the cause, and a docker-library maintainer confirmed the fix on 29 July. The PR has no approval and isn't merged. PHP 8.6.0 was tagged on 17 November without it, and 8.6.1 on 15 December. I built the official Alpine Dockerfile for 8.6.0 on ARMv6 under emulation. It compiles, then segfaults while generating `phar.phar` and again on the final `php --version`.

### i386

PHP 8.5.10 in ZTS and 8.6.0beta2, both tagged on 25 August, didn't compile on Debian i386:

```
ext/opcache/jit/tls/zend_jit_tls_x86.c:97:9: error: the register 'xmm7'
cannot be clobbered in 'asm' for the current target
```

A July fix declared every caller-saved register as clobbered in the JIT's TLS lookup, the SSE registers included. Debian's i386 compiler targets i686 without SSE, where those registers don't exist. php-src's 32-bit CI job compiles with `-m32 -msse2`, so it can't hit this. It showed up as missing 8.5.10 ZTS images on Docker Hub. The Docker images now compile everything for i386 with `-msse2 -mfpmath=sse`. I found no issue for it in php-src, and master still lists `xmm0` to `xmm7` unconditionally.

### The test suite on eight architectures

Every image also contains the release tarball, tests included. I ran PHP 8.6.0's own test suite against `php:8.6.0-cli-trixie` on all eight architectures. arm64 ran natively, amd64 under Rosetta, the rest under qemu:

| Architecture | Bits, byte order | Tests run | Failed |
|---|---|---|---|
| arm64 | 64, little-endian | 17,790 | 0 |
| amd64 | 64, little-endian | 17,790 | 0 |
| riscv64 | 64, little-endian | 17,788 | 0 |
| s390x | 64, big-endian | 17,787 | 0 |
| ppc64le | 64, little-endian | 17,788 | 4 |
| i386 | 32, little-endian | 17,657 | 1 |
| ARMv7 | 32, little-endian | 17,655 | 1 |
| ARMv5 | 32, little-endian | 17,654 | 10 |

s390x is the only big-endian system in the table, and it passes everything. The failure on i386 and ARMv7 is `concat_003.phpt`, which fails when a loop takes longer than two seconds, and emulation is slow. The four on ppc64le are fiber tests that destroy a fiber during shutdown or after a fatal error, and they segfault. They fail in ZTS and NTS builds, and three of them fail with PHP 8.5 too. Alpine's PHP packager reported failures in the same tests from Alpine's ppc64le builders in February 2023, in [issue #10512](https://github.com/php/php-src/issues/10512). Back then the exception message went missing. Under qemu today, the process crashes. The issue is still open.

### ARMv5

The first run on ARMv5 stopped after six seconds, because `run-tests.php` itself segfaulted. It compares the output of each test with the expected output using `preg_match()`, and on ARMv5 the PCRE JIT crashes on some patterns. PCRE2 dropped ARMv5 from its JIT after version 10.42. When Debian reported the same crash from its armel build machines in [PCRE2 issue #565](https://github.com/PCRE2Project/pcre2/issues/565), the JIT's author answered that ARMv6 is the minimum now, and Debian turned the JIT off for armel.

PHP 8.4, 8.5 and 8.6 bundle PCRE2 10.44, and PHP's configure enables the JIT for the bundled library on every CPU, so the ARMv5 images ship with it on. One 1,094-byte pattern from the test runner crashes all three versions on ARMv5. It works on 8.2 and 8.3, which bundle older PCRE2 releases, and on 8.6 for ARMv7. For the table I turned the JIT off in the test runner only. 9 of the 10 failures are tests that segfault in a regex match. With `pcre.jit=0` for everything, only the timing test fails. I found no report of this in php-src or docker-library.

## Systems without CI

For the rest, the CI is the package maintainer. I looked at what the ports trees patch in their PHP packages.

### OpenBSD

A ZTS build doesn't link on arm64, because OpenBSD emulates thread-local storage and the `_tsrm_ls_cache` symbol doesn't exist. [PR #25557](https://github.com/php/php-src/pull/25557) fixes it. It was opened on 18 November and has no review yet. The port carries 17 patches. About half change paths and ini defaults. The rest are portability fixes, e.g. LibreSSL in `ext/openssl/xp_ssl.c` and fibers on sparc64.

### NetBSD

`pcntl` doesn't compile without a patch. PHP 8.5 added the `$resource_usage` parameter to `pcntl_waitid()`. The code calls `wait6()` with FreeBSD's `struct __wrusage`, and NetBSD has `wait6()` too, with a struct called `wrusage`. pkgsrc patches the name. There is no issue or pull request for it in php-src.

### Haiku

HaikuPorts carries one patch for PHP 8.5. It tells the bz2 and gettext `config.m4` files where Haiku keeps its headers, and that's all. The C code already has its 6 Haiku conditions.

### NixOS

To PHP, NixOS is Linux. `PHP_OS` says `Linux`, and the only mention of Nix in php-src is a `#!/nix/store/` entry in the file-type database of the bundled libmagic. The difference is the file system. NixOS has no `/usr/include` or `/usr/lib`, and every library lives in its own directory under `/nix/store`. Six `config.m4` files in php-src look for a library by trying `/usr/local` and `/usr`, which is the same problem Haiku has. nixpkgs passes the directory of each library to configure and patches the gettext check to use only that directory.

nixpkgs builds PHP 8.3 to 8.6 with `--disable-all`, then builds every bundled extension as a separate package and runs that extension's tests. For PHP 8.6 that's 53 extensions, and 26 of them have their tests turned off. The interpreter's own tests don't run at all. NixOS checks it with four VM tests, which start PHP behind Apache or nginx and request a page.

### AIX

`PHP_OS_FAMILY` returns `"AIX"` since PHP 8.6. The C code has 17 conditions for it and 7 tests name it. No CI job builds it, so nothing upstream checks whether master still compiles there.

## The list, from the data

If php-src wrote down its support tiers, the data says they would look like this:

1. Linux on x86-64. Every push, every variation, sanitizers, and the test suites of large frameworks.
2. Windows x64, macOS on arm64, FreeBSD, Alpine with musl, 32-bit Linux and Linux on arm64. Every push.
3. Solaris, big-endian ppc64 and 32-bit Windows. Every night.
4. OpenBSD, NetBSD, DragonFly, AIX, IBM i, Haiku and Cygwin. The code has conditions for them, but nobody upstream builds them. Packagers find the breakage when they update the port.

Linux on 32-bit ARM, ppc64le, RISC-V and s390x belongs in the last group too, even though the Docker images ship it for every release. Docker's builds are where the ARMv6 crash and the i386 build failure showed up, and the ARMv6 crash is still in 8.6.1. The ARMv5 images pass the `php --version` check and then crash on regular expressions.

Solaris moved from the last group to the third in December 2025 with one CI job, and got a year of fixes after that. For the systems in the last group, a job like that is what's missing.

## Summary

php-src has no written list of supported systems, but its CI works as one. The tests and the C code are written for Linux first, with Windows as a separate port. Master compiles without a C warning on every system I tried. The official Docker images add four CPU families that php-src CI never builds, and that's where most of the problems showed up. Everything in one table:

<figure class="wide matrix-figure" aria-label="Every operating system and CPU in this article, compared">
<div class="matrix-legend"><span><b class="tier t1">1</b>every push, every variation, sanitizers</span><span><b class="tier t2">2</b>every push</span><span><b class="tier t3">3</b>every night</span><span><b class="tier t4">4</b>no CI in php-src</span><span class="issue">known problem</span></div>
<div class="matrix-scroll">
<table class="matrix">
<thead>
<tr><th>System</th><th>CPU</th><th>php-src CI</th><th class="pair-head">OS checks<br>tests / C code</th><th class="num">Master build: failed</th><th class="num">8.6.0 image: failed</th><th>Patched downstream</th><th>Known problem</th></tr>
</thead>
<tbody>
<tr><th scope="row">Linux</th><td>x86-64</td><td class="ci"><b class="tier t1">1</b>every push</td><td class="pair-cell"><span class="pair"><span>7</span><span class="sep">/</span><span>45</span></span></td><td class="num">1</td><td class="num">0</td><td class="down"></td><td></td></tr>
<tr><td></td><td>arm64</td><td class="ci"><b class="tier t2">2</b>every push</td><td class="pair-cell"></td><td class="num">1</td><td class="num">0</td><td class="down"></td><td></td></tr>
<tr><td></td><td>musl (Alpine)</td><td class="ci"><b class="tier t2">2</b>every push</td><td class="pair-cell"></td><td class="num">2</td><td class="num"></td><td class="down"></td><td></td></tr>
<tr><td></td><td>i386</td><td class="ci"><b class="tier t2">2</b>every push (SSE2)</td><td class="pair-cell"></td><td class="num"></td><td class="num">1</td><td class="down">Docker adds <code>-msse2</code></td><td class="issue">ZTS doesn't compile without SSE</td></tr>
<tr><td></td><td>ppc64, big-endian</td><td class="ci"><b class="tier t3">3</b>every night</td><td class="pair-cell"></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
<tr><td></td><td>ppc64le</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">4</td><td class="down"></td><td class="issue">Fiber tests segfault, <a href="https://github.com/php/php-src/issues/10512">issue #10512</a></td></tr>
<tr><td></td><td>s390x</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">0</td><td class="down"></td><td></td></tr>
<tr><td></td><td>riscv64</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">0</td><td class="down"></td><td></td></tr>
<tr><td></td><td>ARMv7</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">1</td><td class="down"></td><td></td></tr>
<tr><td></td><td>ARMv6, musl</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">no image</td><td class="down"></td><td class="issue">PHP 8.6 crashes before <code>main()</code>, <a href="https://github.com/php/php-src/pull/22751">PR #22751</a></td></tr>
<tr><td></td><td>ARMv5</td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"></td><td class="num"></td><td class="num">10</td><td class="down"></td><td class="issue">PCRE JIT crashes in PHP 8.4 to 8.6</td></tr>
<tr><td></td><td>NixOS</td><td class="ci"></td><td class="pair-cell"></td><td class="num"></td><td class="num"></td><td class="down">gettext path; tests of 26 extensions off</td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">Windows</th><td>x64</td><td class="ci"><b class="tier t2">2</b>every push</td><td class="pair-cell"><span class="pair"><span>44</span><span class="sep">/</span><span>1,186</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
<tr><td></td><td>x86</td><td class="ci"><b class="tier t3">3</b>every night</td><td class="pair-cell"></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">macOS</th><td>arm64</td><td class="ci"><b class="tier t2">2</b>every push</td><td class="pair-cell"><span class="pair"><span>46</span><span class="sep">/</span><span>59</span></span></td><td class="num">3</td><td class="num"></td><td class="down"></td><td class="issue">12 IPv6 tests never run</td></tr>
</tbody>
<tbody>
<tr><th scope="row">FreeBSD</th><td>x86-64</td><td class="ci"><b class="tier t2">2</b>every push</td><td class="pair-cell"><span class="pair"><span>34</span><span class="sep">/</span><span>48</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">Solaris</th><td>x86-64</td><td class="ci"><b class="tier t3">3</b>every night</td><td class="pair-cell"><span class="pair"><span>62</span><span class="sep">/</span><span>16</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">OpenBSD</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span>33</span><span class="sep">/</span><span>12</span></span></td><td class="num"></td><td class="num"></td><td class="down">17 patches</td><td class="issue">ZTS doesn't link on arm64, <a href="https://github.com/php/php-src/pull/25557">PR #25557</a></td></tr>
</tbody>
<tbody>
<tr><th scope="row">NetBSD</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span><span class="dim">–</span></span><span class="sep">/</span><span>17</span></span></td><td class="num"></td><td class="num"></td><td class="down"><code>pcntl</code></td><td class="issue"><code>pcntl</code> doesn't compile since PHP 8.5</td></tr>
</tbody>
<tbody>
<tr><th scope="row">AIX</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span>35</span><span class="sep">/</span><span>17</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">DragonFly</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span><span class="dim">–</span></span><span class="sep">/</span><span>12</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">Haiku</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span><span class="dim">–</span></span><span class="sep">/</span><span>6</span></span></td><td class="num"></td><td class="num"></td><td class="down">bz2 and gettext paths</td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">Cygwin</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span><span class="dim">–</span></span><span class="sep">/</span><span>7</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
<tbody>
<tr><th scope="row">IBM i</th><td></td><td class="ci dim"><b class="tier t4">4</b>none</td><td class="pair-cell"><span class="pair"><span><span class="dim">–</span></span><span class="sep">/</span><span>9</span></span></td><td class="num"></td><td class="num"></td><td class="down"></td><td></td></tr>
</tbody>
</table>
</div>
<figcaption>OS checks: tests that an OS check skips beyond the Windows and Unix split (measured for seven systems, a dash means not measured), then #if lines in the C code that name the OS. Master build: failed tests when I built master. 8.6.0 image: failed tests of PHP 8.6.0 in the official Docker image. Empty cells weren't measured. None of the failures in my builds of master is a bug in PHP, and the single failures on i386 and ARMv7 are a timing test under emulation.</figcaption>
</figure>

php-src CI builds none of the tier 4 combinations, so none of their problems shows up there.
