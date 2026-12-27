# Security policy

Dr. Stone: Science Future Fan UI is an independent, unofficial, static collection of fictional field-notebook demonstrations. This policy concerns the original software and its repository, not the anime production, rights holders or an external science service.

## Supported source and verification

Use the repository's `main` branch and the published [GitHub Pages gallery](https://brajesh31-dev.github.io/dr-stone-fan-ui/) as the current source entry points. The preserved historical verification revision is [2615dfc](https://github.com/brajesh31-dev/dr-stone-fan-ui/commit/2615dfca357bfc95d5426bc3943f5e99dce79bc5). The root and 25 component manifests identify local illustrated archive version 0.1.0; they are not installed public registry versions. No published release or package was visible on the repository at this baseline. No formal long-term support window or response-time guarantee is declared here.

The [historical Pages workflow](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/51374105425) successfully verified and deployed that revision. It exercises the Chromium standalone and gallery suites, checks clean offline installation of the current illustrated source archives and verifies the expected gallery artifact counts. These checks are not equivalent to independent security review.

[Historical CodeQL Setup run 51499964175](https://github.com/brajesh31-dev/dr-stone-fan-ui/actions/runs/51499964175) reports overall success, but its Analyze (javascript-typescript) job failed. Analyze (actions) and Adjust Configuration succeeded. This is a JavaScript/TypeScript analysis coverage gap, not a finding of an actual vulnerability and not evidence of a clean scan. Future source revisions need their own security and browser evidence. The audited baseline 574d676b876aea3502c8b5fbae70b994b608395d predates the proposed new verification workflow; do not infer a current successful scan from historical evidence.

## Report a suspected vulnerability privately

Check the repository's [Security advisories page](https://github.com/brajesh31-dev/dr-stone-fan-ui/security/advisories) for the private vulnerability-reporting option. If GitHub displays a **Report a vulnerability** option, use it to share a private report directly through the repository. Availability depends on the repository's current configuration; this policy does not claim a reporting feature has been enabled or invent an email address or security team. If the private option is unavailable, do not put exploit details or sensitive information in a public issue. Use an existing verified private contact with the repository owner if one is available to you; otherwise withhold sensitive details until a suitable private reporting route is established.

For ordinary bugs without security implications, use the repository's [issue list](https://github.com/brajesh31-dev/dr-stone-fan-ui/issues), and follow [CONTRIBUTING.md](CONTRIBUTING.md). Do not duplicate confidential details in the issue tracker, a public pull request, commit text, gallery screenshots or social posts.

A helpful private report includes:

- The exact repository commit, affected chapter or gallery route, browser version and viewport if relevant.
- The smallest fictional input and steps that reproduce the behavior in an isolated environment.
- Actual vs expected output, relevant code path and whether the problem persists after a fresh document.
- A clear impact statement, including boundaries already checked, and which checks were unavailable.
- Minimal redacted evidence. Remove credentials, tokens, identifiers, personal data, real field observations and private system details from screenshots or recordings.

Please do not test against unrelated accounts or services, intentionally overload the site, access other people's information, disclose secrets, or change live repository settings. No permission for intrusive testing is granted by this policy. Do not publish exploit instructions before the owner has had an opportunity to investigate. There is no promised response deadline or bounty program.

## Intended data and security boundaries

This UI is a browser-only demonstration; inputs are fictional and scoped to each standalone document. The gallery loads the selected chapter's document into an iframe from its own static origin. The script does not define a shared server-side account, database or real-world observation service. Selecting another chapter or reloading a standalone document resets its closure-local model.

Field Observations accepts fictional counts from 1 to 20 and derives totals from the selected sample plot filter. Observation Notes stores trimmed local strings and provides a user-triggered text download. Export is not external transmission; the resulting file is still a local record that must be handled responsibly. Avoid entering confidential data even into a demonstration. No real weather monitoring, outdoor navigation, laboratory procedure, medical assessment, hazardous experiment or survival guidance is provided. Do not use calculated numbers as actual measurements or decisions about safety.

The present component manifests contain no runtime dependencies or lifecycle scripts. The gallery's verification workflow installs a separate pinned Playwright 1.56.0 development runtime on its runner. That installation can require network access; local illustrated source archive checks explicitly use offline npm operations with scripts disabled. An offline install is not an advisory database query or guarantee that future tool dependencies are safe.

Native labels, text output, visible focus and some explicit focus restoration are useful usability measures. They do not establish complete accessibility or security coverage. Reports about an unsafe or misleading state, destructive interaction, unexpected data transfer, unintended HTML rendering or excessive permission should explain the exact behavior, not infer impact from a visual theme.

## Maintainer triage

A maintainer should reproduce the smallest reported case privately using the exact affected revision, inspect how input enters the state model and how output reaches the DOM, determine whether the issue is in the original source or development tooling, and avoid changing unrelated behavior. Confirm whether the report differs from a documented local arithmetic example or expected edit/reset action.

Keep evidence separate from the public issue discussion. Preserve existing protection and access settings; never weaken checks just to make a test green. Add a focused regression covering the actual defect, run the existing browser and offline archive verification where available, and report any check that could not run. A passing scan or browser run applies only to that tested source and configuration. If a fix is necessary, coordinate the disclosure after verification; do not publicly speculate about unconfirmed impact.

## License and distribution

The root [LICENSE](LICENSE) explicitly covers original software only. Illustrated fan material and underlying character, series and trademark rights are not relicensed by MIT. No new registry package or release is asserted here. The proposed strict v0.1.0 archive is distinct from the illustrated source manifest version. The existing local illustrated packages include assets and are verified as local consumer installations; do not use their existence to authorize redistribution of fan illustrations. A public code-only distribution requires its own exact asset exclusion, usable package review and verified publishing process. The security policy does not authorize registry credentials, publication or changes to the release pipeline.

## Candidate integrity and permissions

The 26 illustrated source manifests are to be guarded private; preserve all other source manifest identities and existing art. The strict archive allowlist covers 24 eligible original JS/CSS pairs plus umbrella, reviewed code-focused documents/license and necessary metadata. No HTML, art or neutral substitutes, examples, named fan data beyond identity, media/audio, new source-side types or runtime dependencies. Field Observations is source-only due to fixed CSS WebP dependency. Do not rewrite it to force eligibility.

Compare archive contents, exact code bytes and exports against audited source, hash and clean-install actual archives offline with scripts disabled. In an installed consumer, verify real script/style response paths and bytes using separately authorized source markup/art only as test fixtures outside the package. Public npm staging remains deferred. Record current source SHA, actual CI/security results and each external operation separately; approval, package visibility and expected counts are not evidence of successful publication. See [Package inventory](docs/PACKAGES.md) and [Release](docs/RELEASE.md).

Never add real scientific, clinical, hazardous, weapon-related or navigation instructions, unsafe external calls, credentials, persistent private records or audio to synthetic fixtures. Treat native range constraints as UI behavior, not server enforcement. This policy does not authorize intrusive testing.
