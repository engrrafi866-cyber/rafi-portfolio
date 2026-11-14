# WordPress migration inventory

This folder records the WordPress site details and migration inventory for the portfolio project. A WordPress WXR 1.2 export was supplied and inspected on 14 November 2026. This remains a **partial migration record**, not a complete site/database backup.

## Source site

- Site: https://rafi984.wordpress.com/
- Title: Rafi Ahammed Ullas
- Description: Personal website | Computer Science & Engineering | Design, learning & journeys
- Platform: WordPress.com Simple
- Last reported status: Suspended (checked 14 November 2026)
- Theme previously recorded: Miko
- The WordPress.com connector previously confirmed that site-scoped access was blocked while the site was suspended. The supplied WXR export provides page content and some template/attachment metadata, but it does not include the actual media binaries or the WordPress database.

## Existing public-facing site recreated in this repository

These routes are implemented as Next.js pages and deployed independently of WordPress:

- `/` — Home and community activity panel
- `/about/` — About
- `/skills/` — Skills
- `/projects/` — Projects
- `/cv-resume/` — CV / Resume
- `/contact/` — Contact
- `/gallery/` — Gallery

The known WordPress home page was page ID `7`, slug `home`, with comments enabled. Its previously recorded community panel included like/comment, live date and time, Facebook sharing, WhatsApp sharing, and a Bangladesh Standard Time note. The independent portfolio has its own activity panel backed by Supabase.

## Supplied WXR export

The supplied WordPress eXtended RSS export uses WXR version 1.2 and contains these published pages: About, CV PDF, Home, Skills, Projects, and Contact. It also contains header/footer template parts, navigation, theme style records, and attachment metadata for the profile portrait, two Rajshahi gallery images, and the CV 2K26 PDF.

The WXR export is useful for content migration, but WordPress explicitly notes that it is not a complete backup. Attachment records contain media references; they do not guarantee that the image/PDF bytes are embedded in the XML. The independent Next.js site remains the production application and does not require WordPress to run.

## Media inventory

- Profile portrait: the repository has a local `public/cv-profile-photo.jpg` recovered from the CV PDF supplied in chat. It is used by the home page, CV, and social preview; it no longer depends on WordPress.
- `rafi-profile-photo.jpg`: original WordPress media path was referenced by the earlier frontend. The locally stored CV portrait is the available replacement; exact binary equivalence with the WordPress upload could not be verified.
- `i-love-rajshahi-riverfront-01.jpg`: original gallery image is not available in the repository.
- `i-love-rajshahi-sign-02.jpg`: original gallery image is not available in the repository.

The two missing gallery images are represented by clear placeholders. Upload the original files to `public/gallery/` when they are available, then replace the placeholders with local paths.

## What is not yet backed up

- Complete WordPress page/post content and revisions
- Native WordPress comments and moderation history
- Full media library and attachment metadata
- WordPress navigation menus, widgets, templates, and global style customizations
- WordPress database, users, roles, plugins, and dashboard configuration
- The Miko theme's source files

For a more complete archive, retain the original WXR XML together with every associated media file, and separately preserve a WordPress database/site backup if available. The WXR export alone does not include the database, users, plugins, or all media binaries.
