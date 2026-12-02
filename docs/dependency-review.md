# Dependency review

As of 2026-12-02. The Go toolchain minimum and Docker builder are 1.26.11:
govulncheck found reachable standard-library advisories in 1.26.2 (raised to
1.26.6 on 2026-09-08), in 1.26.6 (crypto/tls, crypto/x509, net/http,
net/textproto) and in 1.26.10 (net/http, GO-2026-6859). CI runs govulncheck
alongside the server tests.

The mobile lockfile still reports 7 npm audit findings: four high and three
moderate, including dependent-package counts. The high ones trace to two
packages:

- `image-size@1.2.1` through React Native's CLI and Metro. Its image parsers can
  loop on crafted input ([ICNS](https://github.com/advisories/GHSA-w3rx-r6r6-pgpr),
  [JXL/HEIF](https://github.com/advisories/GHSA-5p2g-fcmc-qvqq)). Metro uses it to
  inspect build assets. Treat untrusted build assets as a risk until patched.
- `zod@3.25.76` through Expo's CLI (`@expo/cli`). Validating an oversized
  collection can exhaust memory
  ([advisory](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5)). The CLI
  validates its own configuration with it during builds; the app's source does
  not import zod. The fix is zod 4.6.6, a major version the CLI does not
  accept yet.

`uuid@7.0.3` (Expo config plugins and `xcode`,
[advisory](https://github.com/advisories/GHSA-w5hq-g745-h8pq)) was reviewed
earlier and no longer appears after the 2026-12-02 updates. That round also
ran `npm audit fix` without `--force`, which cleared the advisories in
`brace-expansion`, `cross-spawn`, `shell-quote` and `ws`.

These paths are build tooling. The final Docker image contains the Go server
and exported web assets, not Node or node_modules, which narrows exposure but
does not resolve the audit findings. Do not force npm's proposed Expo
downgrade; revisit compatible upstream fixes before each release.
