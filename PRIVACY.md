
# Privacy and local model boundaries

The 25 chapters operate on fictional observations, decorative shape models, simple arithmetic, dates and notebook puzzles. They are not real records of locations, people, animals, plants, weather, health or equipment. No accounts, analytics, server database, clinical or scientific assessment, real navigation or forecast service is required. Use synthetic input only; avoid private names, field locations, health details, credentials or real measurement records.

The current component scripts keep arrays, objects, Sets and other state in their isolated document closures. Reloading a standalone page or selecting a different gallery chapter starts a new document. Gallery search and category filters affect visible cards, not the internal model of an already loaded iframe. There is no demonstrated persistent storage, synchronization or shared account. Static hosting services may independently log normal HTTP resource requests; their policies are separate from local UI source.

Observation Notes stores trimmed nonempty title and body pairs then makes a user-triggered local text file field-notes.txt. It concatenates titles and bodies using line breaks and blank lines between notes. The existing browser fixture observes download filename, not file contents; a separate exact-content test is needed before claiming bytes verified. The model does not upload or automatically restore the file. Inspect and delete downloaded text as needed, and never use the demo to retain sensitive notes.

Field Observations filter selects fictional plot records and derives visible chart proportions, not an external environmental sensor. Weather Journal stores invented day labels and weather names, not actual weather polling. Direction Card is a decorative angle label; it does not access a location or compass device. Decorative moon and star models are not astronomical predictions.

If embedding into another application, supply synthetic host values and independently review privacy, storage, analytics, permissions and communication. The strict code-only candidate has no source markup, images or examples; avoid introducing named franchise values or real records. Keep the native IIFE isolated. See [Security](SECURITY.md), [Architecture](docs/ARCHITECTURE.md) and [Notice](NOTICE.md).
