
# Source and strict candidate installation

## Original source

Run the static checkout over loopback, without framework or registry dependency:

    python3 -m http.server 8000 --bind 127.0.0.1

Open localhost:8000 and select a chapter, or visit localhost:8000/weather-journal/. Keep relative HTML, style, script and asset paths intact. Source direct pages work locally; the HTTP gallery is best used for same-origin iframe dimensions and resource checks. Stop local server when done. Do not expose an entire checkout or node_modules directory to a public server.

The 26 illustrated manifests are private against accidental registry publication. Source archive verification packs/installs local illustrated content with no lifecycle scripts; it does not clear art for redistribution or prove any package published. See the existing detailed [source archive example](../README.md#local-offline-archive-installation).

## Verified strict original-code GitHub archives

The verified strict GitHub v0.1.0 edition contains 24 audited generic original JS/CSS controls plus one umbrella, separately constructed and verified from private source manifests. Field Observations is source-only; all original 25 chapters remain in the gallery. No HTML, source art, replacement art, examples, new source-side types or media in candidate. The verified umbrella identity is @brajesh31-dev/dr-stone-fan-ui@0.1.0; individual example @brajesh31-dev/drstone-weather-journal@0.1.0. Both are verified GitHub package identities. Public npm remains deferred.

Once you actually have a verified local archive with exact digest and reviewed contents, install in a clean disposable consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Individual candidate path uses slug.js and slug.css; umbrella uses slug/slug.js and slug/slug.css. Inspect the actual manifest and exports before setting host routes. Do not import the script as exported function; it immediately attaches to document-global selectors. For Weather Journal, provide #day and #weather selects (compatible values), #record button, #days render container, #summary and associated accessible labels/status markup before loading deferred script. Inspect [source markup](../weather-journal/index.html), [runtime](../weather-journal/weather-journal.js) for details. Use synthetic day labels and sample categories; no real weather source or forecast.

Separate each component in its own host document. Native labels and reduced-motion/contrast behavior need review for the host markup. Provide only independently cleared art where needed; art is not a strict archive dependency. For package verification compare HTTP path and response bytes to exact installed JS/CSS, not source copies. Use fixture markup/art from authorized source outside packages only.

## Registry status and dependencies

Public npm staging is deferred. Do not assume the source version identifies an existing package, submit archives or switch registry destinations to bypass access errors. Exact GitHub release/package visibility was independently verified for this edition. See [Release](RELEASE.md).

Playwright 1.56.0 is existing development-only test tooling, not a production dependency. Follow the [source verification instructions](../README.md#verification-and-current-evidence) and [Testing](TESTING.md). Report unavailable managed browser checks explicitly; a working static source page is independent of installing the browser test runtime.

## GitHub Packages umbrella

With appropriate registry authentication:

    npm install @brajesh31-dev/dr-stone-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and individual component guides.
