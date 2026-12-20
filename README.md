# Little Glow Studio

A family-friendly cartoon makeover game with a saved lookbook. Built with original layered Canvas illustrations, HTML, CSS and JavaScript. All art is recreated from the chosen option indices; there are no photo uploads or third-party artwork.

## Features

Five cartoon face models, 24 hairstyles, 10 hair colours, 10 eye shadow colours, 10 lipstick colours, 24 earring pairs, 10 glitter styles, 24 hair accessories and 24 necklaces, 30 dresses and 30 backgrounds (8 solid colours and 22 illustrated scenes). All actual choices are available on every face. Optional makeup and jewellery can be removed. Surprise me, reset, download an image, or open a saved look. The gallery has 16 positions in a four-by-four layout, newest first.

## Backend

Uses the existing Supabase project, the dedicated `public.makeover_looks` table and the project's publishable API key. The `supabase_setup.sql` migration is already applied; do not run it again against the same project. It enables RLS, permits public reads and constrained inserts, disallows direct public updates or deletes, and retains only the newest 16 records. A private trigger prunes older records. The server assigns the creation timestamp; dates are displayed in Singapore time.

The original migration is followed by `supabase_add_wardrobe.sql`, which adds dress and background indices with default 0 for previous saved looks.

The public gallery accepts nicknames without login. Use fictional nicknames and never submit full names or personal information. Anyone with the link can submit a look and, by submitting enough looks, replace older entries. The gallery stores only design settings and dates, not images or photos.

## Hosting

GitHub Pages, Deploy from a branch, main / (root). No build command or external dependencies are needed. Once deployed, visit the Pages link. The gallery requires a network connection. The project can also be previewed locally via a simple HTTP server.
