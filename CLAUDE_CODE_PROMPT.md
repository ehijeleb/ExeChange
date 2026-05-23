# ExeChange — Build Specification for Claude Code

## How to use this document

This is a complete build brief for **ExeChange**, a mobile marketplace app. You are
building it **from scratch** — there is an old prototype repo at
`https://github.com/ehijeleb/ExeChange` but treat it only as loose inspiration, not
as code to extend. Start clean.

Work through the **phases** at the end of this document in order. At the end of each
phase, stop, summarise what you built, and confirm the app still runs before moving
on. Do not skip ahead. Ask for clarification rather than guessing on anything that
materially affects data structure, money, or user safety.

---

## 1. Product vision

ExeChange is a peer-to-peer marketplace **exclusively for University of Exeter
students**. Students buy and sell unwanted items — clothes, shoes, furniture,
electronics, books, and similar — from each other.

The core idea is **trust through exclusivity**. Only people with a verified
`@exeter.ac.uk` / `@student.exeter.ac.uk` email can use the app. Because every user
is a fellow student, buyers and sellers feel safe meeting in person. Pickups and
drop-offs happen at well-known student hotspots — spots on the Streatham and St
Luke's campuses, the Forum, major accommodation blocks, and popular pubs.

The product is modelled closely on **Vinted**. The two defining experiences are:

1. **A personalised home feed.** Each user sees a feed tuned to the categories,
   brands, price ranges, and item types they search for and like. New users
   onboard by picking interests; the feed sharpens over time as behaviour
   accumulates.
2. **Offers and messaging between users.** A buyer can message a seller about an
   item and send a price offer. The seller accepts, declines, or counters. There
   are **no in-app payments** in this build — once an offer is accepted, the two
   users arrange a pickup spot and time in chat, and money changes hands in person
   or by their own transfer. A payment integration is planned for a later phase
   and the schema should not block it.

This build targets a **releasable MVP plus the recommendation algorithm**. Build
every phase below, but keep scope disciplined: no payments, no shipping, no admin
dashboard.

---

## 2. Tech stack

Use exactly this stack unless you hit a concrete blocker, in which case stop and
explain it.

- **React Native with Expo** (managed workflow), **TypeScript** throughout.
- **Expo Router** for file-based navigation.
- **Supabase** as the entire backend: Postgres database, Auth, Storage (item
  images), and Realtime (chat). Create a Supabase project and keep the URL and
  anon key in environment variables via `app.config.ts` / `.env` — never hardcode
  secrets, and never commit the service-role key.
- **Supabase JS client** (`@supabase/supabase-js`) for all data access.
- **TanStack Query (React Query)** for server-state caching, fetching, and
  optimistic updates.
- **Zustand** for lightweight global UI state (current user, feed filters).
- **react-hook-form** + **zod** for form state and validation.
- **react-native-maps** (via `expo`) for the pickup-location map.
- **expo-image-picker** and **expo-image** for choosing and rendering item photos.
- **expo-font** to load the brand typeface.
- **FlashList** (`@shopify/flash-list`) for the long scrolling feed and search
  results.

Keep dependencies minimal. Do not add a UI component library — build the small set
of shared components described below.

---

## 3. Design system

The visual identity is set by the example screens in the `exechange-design/` folder
(`homescreen1`, `homescreen2`, `verification-success`, `verification-fail1`). Match
that look. Build a single source of truth in `src/theme/` and use it everywhere — no
inline hex codes in screens.

### Colour tokens

| Token | Hex | Use |
|---|---|---|
| `primary` | `#00523d` | Primary buttons, headings, active nav, brand |
| `accent` | `#00c897` | Prices, highlights, success states |
| `mint` | `#e0fff7` | Section backgrounds, banner blocks, chips |
| `mintText` | `#d1feff` | Light text on dark/photo overlays |
| `ink` | `#001919` | Primary text |
| `inkSoft` | `#000505` | Body copy |
| `muted` | `#738c88` | Inactive nav labels, secondary text |
| `danger` | `#ff3e41` | Errors, expired states, destructive actions |
| `fieldFill` | `#f4f6f5` | Input / code-box fill |
| `surface` | `#ffffff` | Screen and card background |

### Typography

- Typeface: **Cabinet Grotesk**. Load it with `expo-font`. If the font files are
  not available, fall back to a clean geometric sans and leave a clear `TODO`
  comment — do not silently substitute a serif.
- Scale: display 32 / heading 24 / subheading 20 / title 16 bold / body 16 / label
  14 / caption 12. Headings use weight 700, medium emphasis 500, body 400.

### Shape and spacing

- Corner radius: 16 on cards and primary buttons, 12 on inputs/chips/secondary
  buttons.
- Spacing scale in multiples of 4 (4, 8, 12, 16, 24, 32).
- Buttons: **primary** is solid `primary` with white text; **secondary** is a white
  fill with a 1px `primary` border and `primary` text. Both ~16px vertical padding.

### Shared components (`src/components/`)

Build these as reusable, typed components: `Button`, `TextField`, `OtpInput`
(five boxes, error state turns borders `danger`), `ProductCard` (image, seller
avatar + handle overlaid bottom-left, like count pill bottom-right, title, size,
price, save/bag icon), `CategoryTile`, `Avatar`, `Chip`, `ScreenHeader`,
`EmptyState`, and `BottomTabBar`.

### Navigation

A fixed bottom tab bar with five tabs: **Home**, **Search**, **Sell**, **Messages**,
**Profile**. Active tab uses `primary`; inactive uses `muted`. The Sell tab opens
the create-listing flow as a modal stack.

---

## 4. Data model (Supabase / Postgres)

Create these tables with a migration. Enable **Row Level Security on every table**
and write explicit policies. `auth.uid()` is the current user.

**`profiles`** — one row per user, `id` referencing `auth.users.id`.
Fields: `handle` (unique, e.g. "mizu.f"), `display_name`, `avatar_url`, `bio`,
`campus` (enum: `streatham`, `st_lukes`), `email_verified` (bool), `rating_avg`,
`rating_count`, `created_at`.

**`categories`** — `id`, `name`, `slug`, `icon`, `image_url`, `sort_order`.
Seed with: Clothing, Shoes, Furniture, Electronics, Phones, Laptops, Controllers,
Books, Kitchen, Decor, Sports, Other.

**`listings`** — `id`, `seller_id` -> profiles, `title`, `description`,
`category_id`, `brand`, `size`, `condition` (enum: `new`, `like_new`, `good`,
`fair`), `price` (integer pence), `status` (enum: `active`, `reserved`, `sold`,
`removed`), `created_at`, `updated_at`. Default pickup is per-listing — see
`pickup_location_id` below.

**`listing_images`** — `id`, `listing_id`, `url`, `sort_order`. First image is the
cover.

**`pickup_locations`** — a preset, curated list of Exeter hotspots. Fields: `id`,
`name`, `description`, `latitude`, `longitude`, `campus`. Seed with a sensible
starter set: the Forum, Streatham campus library, Lafrowda, Birks Grange, Holland
Hall, Cardiac Hill, St Luke's campus, Exeter Quay, the Imperial (Wetherspoons),
the Old Firehouse, Exeter St Davids station, Exeter Central station. Users select
from this list; they do not free-type locations.

**`listings.pickup_location_id`** -> `pickup_locations`, nullable until set.

**`likes`** — `id`, `user_id`, `listing_id`, `created_at`. Unique on
(`user_id`, `listing_id`).

**`saves`** — same shape as `likes`; "save for later" / wishlist, distinct from a
public like.

**`user_interests`** — `id`, `user_id`, `category_id`, `weight` (float). Seeded at
onboarding and continuously updated by the algorithm.

**`search_events`** — `id`, `user_id`, `query`, `category_id` (nullable),
`created_at`. Feeds the algorithm.

**`view_events`** — `id`, `user_id`, `listing_id`, `created_at`. Feeds the
algorithm.

**`conversations`** — `id`, `listing_id`, `buyer_id`, `seller_id`, `created_at`,
`last_message_at`. Unique on (`listing_id`, `buyer_id`).

**`messages`** — `id`, `conversation_id`, `sender_id`, `body`, `created_at`,
`read_at`.

**`offers`** — `id`, `conversation_id`, `listing_id`, `buyer_id`, `seller_id`,
`amount` (integer pence), `status` (enum: `pending`, `accepted`, `declined`,
`countered`, `withdrawn`), `parent_offer_id` (nullable, for counters),
`created_at`. An accepted offer should set the listing to `reserved`.

**`reviews`** — `id`, `listing_id`, `reviewer_id`, `reviewee_id`, `rating` (1-5),
`comment`, `created_at`. Written after a completed sale; updates the reviewee's
`rating_avg` / `rating_count` (via trigger or edge function).

### RLS principles

Profiles are readable by any authenticated user. Listings that are `active` /
`reserved` / `sold` are readable by all; `removed` only by the seller. Users may
only insert/update their own listings, likes, saves, messages, and offers.
Conversation and message rows are visible only to the two participants. Only
verified users (`profiles.email_verified = true`) may create listings, send
messages, or send offers — enforce this in policies, not just the UI.

---

## 5. Screens and flows

Build these screens. Match the example designs for the ones shown there.

**Auth & onboarding**
- **Welcome / sign up** — collect a university email; reject non-Exeter domains
  client-side with a clear message before sending anything.
- **Verify email** — five-box OTP entry (`OtpInput`). Show the expired/error state
  exactly as in `verification-fail1`: red borders plus the message "Verification
  Code expired. Please request a new one below", with **Resend code** and **Edit
  Email** buttons. Use Supabase email OTP.
- **Verification success** — centred green check, "Email Verified", **Go to Home**
  button, as in `verification-success`.
- **Create profile** — handle, display name, campus, optional avatar.
- **Pick interests** — grid of categories; selections seed `user_interests`. This
  is the "Personalize" entry point.

**Home (feed)**
- Header with the ExeChange wordmark and like/bag icons.
- For users who have not personalised: a mint "Find what you like" banner with a
  **Personalize** button (see `homescreen2`).
- "Top Categories" — horizontal scroll of `CategoryTile`s.
- The personalised feed below — a vertical `FlashList` of large `ProductCard`s
  (see `homescreen1`). Pull-to-refresh. Infinite scroll.

**Search**
- Search bar; results as a two-column grid of compact product cards.
- Filters: category, price range, condition, size, campus. Sort: newest, price.
- Every search writes a `search_events` row.

**Sell (create listing)**
- Multi-step modal: photos (multi-select, reorderable, first = cover) -> details
  (title, description, category, brand, size, condition) -> price -> pickup
  location (pick from `pickup_locations`, shown both as a list and as pins on a
  `react-native-maps` view) -> review & publish.
- Uploads images to Supabase Storage; inserts `listings` + `listing_images`.

**Listing detail**
- Image carousel, title, price, condition, size, description, category.
- Seller card: avatar, handle, rating, link to their profile.
- Pickup location shown on a small map.
- Like and Save actions. **Message seller** and **Make an offer** CTAs (disabled
  with an explanatory note if the viewer is the seller).

**Messages**
- Conversation list sorted by `last_message_at`, with unread indicators.
- Chat thread with Supabase Realtime live updates. Offers render as inline cards
  inside the thread with **Accept / Decline / Counter** controls for the seller.
  Accepting an offer sets the listing to `reserved` and posts a system message.

**Profile**
- Own profile: avatar, handle, rating, tabs for **Listings**, **Sold**, **Saved**,
  **Reviews**. Settings: edit profile, sign out.
- Other users' profiles: their active listings and reviews.

**Post-sale**
- When a seller marks a listing `sold`, prompt both parties to leave a `review`.

---

## 6. Recommendation algorithm

The personalised feed is a defining feature — give it real substance, not a random
shuffle. Implement it as a **Supabase Postgres function / RPC** (or an Edge
Function) named e.g. `get_personalised_feed(user_id, limit, offset)`, so ranking
happens server-side and the client just renders.

Score each candidate **active** listing (excluding the user's own, and items they
already own/blocked) as a weighted sum:

- **Category affinity** — match against `user_interests.weight` for the listing's
  category. Largest weight.
- **Brand & search affinity** — boost listings whose brand or title matches the
  user's recent `search_events`.
- **Price fit** — boost listings inside the price band the user typically views
  (derive a rolling min/max/median from `view_events` joined to listings).
- **Engagement signal** — mild boost for listings with more likes (popularity),
  damped so popular items don't dominate.
- **Recency** — boost newer listings with a time-decay term.
- **Exploration** — reserve a small fraction of feed slots (~15-20%) for items
  outside the user's known interests so the feed can broaden. Add light random
  jitter to avoid an identical feed every refresh.
- **Diversity** — avoid showing many consecutive items from the same seller or
  category; interleave.

Update affinity continuously: every like, save, view, and search adjusts
`user_interests.weight` and the derived price band (decay old signals so the feed
tracks current taste). For a brand-new user with no history, fall back to their
onboarding interest picks, then to globally popular and recent items.

Document the scoring weights as named constants so they are easy to tune. Write a
short `docs/algorithm.md` explaining the formula.

---

## 7. Offers & messaging behaviour

- A buyer starts a conversation from a listing; one conversation per
  (listing, buyer).
- An offer is a message-linked record. Only one `pending` offer per buyer per
  listing at a time — withdraw or resolve the previous one first.
- Seller actions: **Accept** (offer -> `accepted`, listing -> `reserved`, system
  message posted), **Decline** (offer -> `declined`), **Counter** (creates a new
  offer with `parent_offer_id` set, original -> `countered`).
- Either party can later mark the listing `sold`, which triggers the review
  prompt. If a reserved deal falls through, allow reverting the listing to
  `active`.
- Realtime: new messages and offer status changes appear live for both users via
  Supabase Realtime subscriptions.

---

## 8. Project structure

```
src/
  app/            # Expo Router routes
  components/     # shared UI components
  features/       # feed, listings, search, messaging, offers, profile, auth
  lib/            # supabase client, query client, helpers
  theme/          # colours, typography, spacing tokens
  hooks/
  types/          # shared TS types; generate DB types from Supabase
supabase/
  migrations/     # SQL migrations
  functions/      # edge functions (if used)
  seed.sql        # categories + pickup_locations seed data
docs/
  algorithm.md
```

Generate TypeScript types from the Supabase schema and use them across the app —
no untyped query results.

---

## 9. Quality bar

- TypeScript strict mode on; no `any` without a justifying comment.
- Every screen handles loading, empty, and error states — use the `EmptyState`
  component.
- Optimistic updates for likes, saves, and sending messages/offers.
- No secrets in the repo. `.env.example` documents required variables.
- Accessible: labelled touch targets, sufficient contrast, min 44px tap targets.
- A `README.md` with setup steps: install, Supabase project setup, running
  migrations and seed, env vars, `npx expo start`.

---

## 10. Build phases

Do these in order. After each phase: confirm the app builds and runs, give a short
summary, and wait before continuing.

**Phase 0 — Scaffold.** Create the Expo + TypeScript project with Expo Router.
Add dependencies. Set up the theme tokens, load Cabinet Grotesk, build the shared
components and the bottom tab bar with placeholder screens. App runs and navigates.

**Phase 1 — Supabase backend.** Create the project. Write the migration for all
tables in section 4 with RLS policies. Seed `categories` and `pickup_locations`.
Generate TS types. Wire up the Supabase client and React Query.

**Phase 2 — Auth & onboarding.** Sign-up with Exeter-domain restriction, email OTP
verification (success + expired states), create-profile, and pick-interests.
Persist sessions; route verified vs unverified users correctly.

**Phase 3 — Listings.** Create-listing flow (photos, details, price, pickup
location with map), Supabase Storage upload, and the listing detail screen.

**Phase 4 — Feed & search.** Basic chronological home feed first, then search with
filters and sort. Wire `search_events` and `view_events` logging.

**Phase 5 — Recommendation algorithm.** Implement `get_personalised_feed` per
section 6, the interest-weight updates, and swap the home feed to use it. Write
`docs/algorithm.md`.

**Phase 6 — Messaging & offers.** Conversations, Realtime chat, and the full offer
lifecycle (accept/decline/counter, listing reservation).

**Phase 7 — Profiles & reviews.** Profile tabs (listings, sold, saved, reviews),
edit profile, mark-as-sold, and the post-sale review flow.

**Phase 8 — Polish & verification.** Loading/empty/error states everywhere,
optimistic updates, accessibility pass, README. Then verify: walk through the full
journey (sign up -> verify -> create listing -> a second account searches, likes,
messages, offers -> accept -> review) and confirm RLS blocks unverified users and
cross-user data access. Report anything unfinished honestly.

---

## 11. Things to confirm before assuming

Stop and ask if you are unsure about: the exact accepted Exeter email domains; what
to do if Cabinet Grotesk font files cannot be obtained; whether to use a Postgres
RPC vs an Edge Function for the feed; and the final starter list of pickup
locations. Do not invent answers to anything that affects user safety, the data
schema, or money.
