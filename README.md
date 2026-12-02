# Florida Permit Library

Open data and TypeScript tools for building permits in Florida. It answers three questions: **which authority reviews the permit for this property, which official forms does that authority require, and how do the fields on each form map to project data.**

> **Status: early.** The structure is in place and the first jurisdictions are being added. Expect the APIs to change before `1.0`.

## Why

Florida has hundreds of permitting authorities. Each city and county publishes its own forms, checklists and inspection rules, often as PDFs on its own website, and they change without notice. A city name or ZIP code does not tell you which authority reviews a property, and filing another authority's form gets the submittal rejected.

No public, machine-readable source covers this, so every contractor, expediter and software team builds it privately. This project is meant to be that shared source.

## Principles

- **Exact match or no match.** A property resolves to the authority that actually reviews it, from public parcel records. When the library can't be sure, it says so and never guesses.
- **Official sources only.** Every form and checklist line links to the authority's own published document, with a checksum and the date it was retrieved.
- **One form, one map.** A form, identified by its SHA-256, has exactly one field map. Every authority that uses it shares that map.
- **Verifiable.** Field maps ship with fill tests, so a map that stops matching its form fails CI.

## Layout

```
src/                 TypeScript library
data/jurisdictions/  one record per permitting authority
data/forms/          form metadata and field maps, keyed by SHA-256
docs/                guides, including how to add a jurisdiction
```

## Coverage

Coverage starts in South Florida (Miami-Dade, Broward and Palm Beach counties) and grows from there. Each jurisdiction's status is tracked in `data/jurisdictions/`.

## Contributing

Corrections from people who file permits are as valuable as code. If a form changed, a link broke or a checklist is wrong, [open an issue](../../issues/new/choose). See [CONTRIBUTING.md](CONTRIBUTING.md).

## Disclaimer

This project is not affiliated with any government agency. Always confirm requirements with the permitting authority before you file.

## License

[MIT](LICENSE)
