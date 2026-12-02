# Scientific evidence and media rights

## Registry fields

Each source has a stable ID, organization, topic tags, canonical URL, evidence roles, priority and provenance. Retain historical URLs in `alternate_urls` when useful. Record one entry per page even if it can supply several roles.

| Access status | Evidence recorded |
|---|---|
| `content_checked` | Relevant page text or captions were read on `last_verified`; a current task may still need a fresh lookup |
| `page_opened` | The landing page was accessible on `last_verified`; verify the relevant passage or individual figure before using it |
| `access_limited` | A direct check failed or access was restricted. Consult a comparable source and leave `last_verified` null |
| `suggested` | A candidate for future lookup, with `last_verified` null |

Record what you actually used in the task: the source/page or figure, specific supporting observation, relevant place/time or scale, and any uncertainty. A source catalog is a lookup aid available offline. Search access, image viewing and a rendering tool depend on the host. If a site is inaccessible, continue with accessible evidence or qualify the unresolved claim.

## Source roles in an illustration

| Evidence | Use |
|---|---|
| Scientific text or conceptual diagram | Identify the formative processes, connectivity and section geometry. Check units, exaggeration and schematic limits |
| Natural observation | Identify visible form, setting, materials and state for the recorded view, place, acquisition and processing. An image alone leaves the cause or present state uncertain |
| Internal product or style reference | Guide palette, linework, level of detail and illustrated volume. Scientific checks come from the relevant scientific or local evidence |

Derive a short scene brief from the first two roles where they are useful, then apply the house style. Keep credits and reports outside the image unless the user asks for them in the artwork. A diagram's captions, composition and rendering are properties of that work.

## File-level rights

Treat external assets as references for original drawing by default. Before copying or adapting an image, check the individual file's creator, license/permission, scope of use, attribution and adaptations or share-alike terms. Publisher, domain and page accessibility alone leave image rights unresolved. Consult the applicable publication's [NASA media guidance](https://www.nasa.gov/nasa-brand-center/images-and-media/), [USGS copyrights and credits](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits), [NPS disclaimer](https://www.nps.gov/aboutus/disclaimer.htm) or [Wikimedia Commons reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia).

Use an optional `media` record for each **specific file** relevant to a use decision. Record `title`, `source_page_url` (the file-specific credit or record), `asset_url` (when known), `creator`, `license_name`, `license_url` (when applicable), `credit_required`, `verified_at` and `rights_status`. Valid statuses are `reference_only`, `unknown`, `restricted`, `public_domain_verified`, `cc_license_verified` and `permission_obtained`. Leave unknown fields null. Recheck terms for actual reuse. Keep the figure as a reference link by default.
