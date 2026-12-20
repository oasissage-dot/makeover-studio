# Little Glow Studio

A family-friendly cartoon makeover game with a saved lookbook. Built with original layered Canvas illustrations, HTML, CSS and JavaScript. All art is recreated from the chosen option indices; there are no photo uploads or third-party artwork.

## Features

30 choices in each of 11 categories: faces (six variations per original face type), hairstyles, hair colours, eye shadow colours, lipstick colours, earrings, glitter, hair accessories, necklaces, dresses and backgrounds (8 solid colours and 22 illustrated scenes). 330 choices total. Each preview is head, neck and chest only. Optional makeup and jewellery can be removed. Surprise me, reset, download an image, or open a saved look. The gallery has 16 positions in a four-by-four layout, newest first. Existing option indices are unchanged.

## Backend

Uses the existing Supabase project, the dedicated `public.makeover_looks` table and the project's publishable API key. The `supabase_setup.sql` migration is already applied; do not run it again against the same project. It enables RLS, permits public reads and constrained inserts, disallows direct public updates or deletes, and retains only the newest 16 records. A private trigger prunes older records. The server assigns the creation timestamp; dates are displayed in Singapore time.

The original migration is followed by `supabase_add_wardrobe.sql`, which adds dress and background indices with default 0 for previous saved looks.

The `supabase_expand_and_remove_looks.sql` migration expands existing range constraints and enables a single-look removal RPC. Direct public table updates/deletes remain disabled. Anyone using the public gallery can remove any saved look with an on-screen confirmation; this is irreversible and the API intentionally permits anonymous removal by ID.

The public gallery accepts nicknames without login. Use fictional nicknames and never submit full names or personal information. Anyone with the link can submit a look and, by submitting enough looks, replace older entries. The gallery stores only design settings and dates, not images or photos.

## Hosting

GitHub Pages, Deploy from a branch, main / (root). No build command or external dependencies are needed. Once deployed, visit the Pages link. The gallery requires a network connection. The project can also be previewed locally via a simple HTTP server.
