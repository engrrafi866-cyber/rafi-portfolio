# WordPress migration inventory

This folder records the WordPress site details that were available to the portfolio project. It is intentionally labelled as a **partial migration record**: it is not a full WordPress backup or WXR export.

## Source site

- Site: https://rafi984.wordpress.com/
- Title: Rafi Ahammed Ullas
- Description: Personal website | Computer Science & Engineering | Design, learning & journeys
- Platform: WordPress.com Simple
- Last reported status: Suspended (checked 14 November 2026)
- Theme previously recorded: Miko
- The WordPress.com connector confirmed that site-scoped access is blocked while the site is suspended. Page, post, media, menu, template, and settings exports could not be retrieved in this state.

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

A full content backup requires a WordPress WXR XML export and the associated media files. Once WordPress access is restored, export **All content** from Tools → Export and keep the media files alongside the XML. The XML and media can then be added to this repository for archival and any remaining content migration.
