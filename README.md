# GRAFFITI 71 — Headway deployment with approved institutional branding

Prepared for the separate public repository `yahyaelgourari.github.io`.
Intended entry: https://yahyaelgourari.github.io/artifacts/cornbread-headway/

## Scope

The original package contained 104 byte-preserving runtime copies totalling
183,907,424 bytes. Following the approved institutional branding addition,
102 of those runtime files remain unchanged. Only
`artifacts/cornbread-headway/index.html` and
`artifacts/cornbread-headway/front.css` have intentional menu-branding changes.
There is no application rebuild, conversion, optimization, URL rewrite, or
Version 2–2.1 adaptation. The existing YouTube integration is unchanged.
The root index only directs visitors to the original nested entry.

### Approved institutional branding

Two new assets are copied byte-for-byte from the supplied official logo files:
- `assets/logos/universite-ibn-tofail.png`
- `assets/logos/centre-excellence-design-art-applique.webp`

The entrance and city-selection menu show the university logo in the upper-left
corner and the design centre logo in the upper-right corner. Their shared
positioning container is fully transparent: no background, panel, border, shadow
or backing. Original proportions, colours and transparency are preserved; WEBP
is not converted. Desktop image widths are 100px and 220px, with a 20px top
inset and 6vw side insets. At widths up to 650px, or in landscape viewports up
to 530px high, widths are 74px and 184px with 12px top and 5vw side insets.
Scoped CSS reserves 128px desktop, 114px mobile and 128px short-landscape
clearance (or the existing viewport-based padding where larger), and hides the
logos during the animated opening and other experience states using existing
view state. Constrained screens may scroll vertically. Original blue artwork
has limited contrast against the existing dark background, especially fine text.
No JavaScript, city pages, original image/media assets, navigation, animation
definitions or timing were changed. This README documents the intentional
exception to the original byte-identical package; private preparation ledgers
remain records of that original baseline, not the branded package.

### Local preview requirement

Serve only this `site/` directory as the HTTP document root, bound exclusively
to `127.0.0.1`, without a public tunnel. The entrance path is
`/artifacts/cornbread-headway/`.

The preview server must support HTTP byte-range requests for MP4 files,
including `206 Partial Content`, valid `Content-Range` and `Content-Length`
headers, and the `video/mp4` MIME type. The standard Python
`python3 -m http.server` used during the initial preview ignored Range requests
and is unsuitable for this video preview.

Philadelphia uses the unchanged fragmented MP4 at `/__private/g71/intro.mp4`.
Without range support, Chrome initially reported only 5.130125 seconds and the
existing application's duration validation rejected it. With correct range
delivery, Chrome reports the expected 290.360816 seconds and playback starts.
Do not convert the video, change its URL, or weaken the application validation
to work around a preview-server limitation.

## GitHub Pages configuration (not performed)

- Use the root user-site repository named exactly `yahyaelgourari.github.io`,
  owned by `yahyaelgourari`; do not add a project-site URL prefix.
- Only this `site/` directory's CONTENTS form the deployment repository root.
  Never upload the enclosing preparation workspace or its `private/` directory.
- Publish the repository root from the selected publishing branch.
- Keep `.nojekyll` so `__private/` is not excluded or processed by Jekyll.
- Use the default HTTPS github.io hostname; no CNAME or purchased domain is needed.
- Preserve the approved package filenames and bytes, including the documented
  branding changes. Do not use Git LFS.
- Do not use the browser file-upload interface for the two films: each exceeds
  its 25 MiB limit. No GitHub repository or upload has been created by preparation.

## Public tree

- `artifacts/cornbread-headway/`: existing entrance, parent and New York.
- `artifacts/cornbread-pace/streets.js`: selected Philadelphia bundle.
- Selected `cornbread-city`, `cornbread-two`, `cornbread-chorus/D`, `cornbread-a0`,
  `cornbread-f01`, `cornbread-f02` and `cornbread-exchange` assets are dependencies,
  not complete copies of those historical editions.
- `graffiti71/`: shared styles, fonts, configuration, Philadelphia world/audio.
- `assets/runtime/`: original ripple texture.
- `assets/logos/`: two approved institutional logos, unchanged from supplied inputs.
- `__private/`: exact existing media/image/decal/guide URL paths. Once published,
  this name does NOT provide access control.
- `__private/cornbread/status`: exact extensionless fixed response,
  `{"enabled":true,"publicationApproved":false}` with no newline.
- `notices/`: unchanged software/font license texts, existing voice-production
  license/attribution references and the verbatim retained synthetic-voice credit.

Publication authorization for the project assets was confirmed by the owner
for this preparation task. Historical approval flags inside the copied files
are deliberately unchanged. No new license grant or rights-holder statement
is created here. Existing in-application credits are retained.

## Verification and remaining delivery gates

Private ledgers are outside this directory. At initial preparation, every runtime/notice copy was
compared to its source with SHA-256; runtime inputs also match the inspected
original baseline. The two menu files documented above are intentional exceptions
after branding; all other original runtime copies remain unchanged.
Do not publish private source-path or repository-state records.

The package has been served locally and inspected in headless Chrome for
entrance/menu logo layout and visibility, and Philadelphia introduction startup
using a range-capable loopback server. This is not full-length playback or
complete experience validation. It has not been uploaded, committed, pushed or
deployed. Local testing is not proof of GitHub Pages compatibility.

Before public launch, separately authorize delivery validation:
1. GET/HEAD the extensionless status and ensure its exact body is returned.
2. Check MIME types, no redirects for world manifests/payloads, genuine missing
   file errors and same-origin iframe initialization.
3. Check full and ranged MP4 responses, Content-Length/Content-Range, seeking,
   natural playback, and compare delivered bytes to the private ledger.
4. Test the existing menu, both city journeys, films, audio, captions, navigation,
   painting, discovery orders, replay/menu and both New York endings.
5. Check external YouTube availability, keyboard/focus, reduced motion, hidden
   tabs and reload/restore behavior on supported browsers.

GitHub Pages controls response headers; exact local no-store behavior and a
JSON MIME override for an extensionless file are not guaranteed. Do not change
the application to hide incompatibilities. GitHub's soft bandwidth limit is
100 GB/month and rate limiting may interrupt delivery. Both films are below
Git's 100 MiB file limit; New York exceeds the 50 MiB warning threshold.
