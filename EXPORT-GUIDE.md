# Desh Raj Pandey — source package

## Included
- Website source, styles, tests, configuration, dependency lockfile and schema files.
- Original portfolio images and BeautyKart screenshots in public/media.
- Asset pointers updated to use those local files.
- Python programs and existing recorded output in materials/python-projects. Brackets ⟦ ⟧ mark typed input.

## Run locally
Install Bun, then run bun install and bun run dev. Use the address printed by the command. Run bun run test --maxWorkers=2 for the existing tests and bun run build for production output.

## Connected features
The portfolio pages and local images are included. The contact form needs a configured data service containing contact_submissions and owner email notifications. Private environment values are not included. The deployed Lovable version retains its existing Lovable Cloud connection. Outside Lovable, configure your own data connection and email delivery; the original hosted services are not transferred by this ZIP. Fonts are loaded from Google Fonts and need an internet connection.

## Review
The source passed its 11 existing tests and platform build checks. Desktop and phone browser checks covered section order, uniform name typography, project dialogs, certificate viewer, mobile menu, contact validation, footer clearance, and horizontal overflow. No browser errors were observed. A real contact message and email receipt were not tested.

## Not included
Git metadata, installed dependencies, generated build/cache output and private environment values. LinkedIn and X are hidden because the owner has not supplied links.
