# Analytics

How the site's events reach GA4, and the exact Tag Manager setup they need.

## How it fits together

```
click on [data-track]  ->  window.track()  ->  dataLayer.push  ->  GTM container  ->  GA4
 (Analytics.astro)         (one fan-out)       {event, method,      GTM-5Q5VJ89S      G-6JJFL80KVK
                                                placement}
```

- The site loads the **GTM container** (`GTM-5Q5VJ89S`, set in `src/content/analytics.ts`) on
  production only. Vercel preview deploys never load it.
- The site only **pushes events to the `dataLayer`**. It does not talk to GA4 directly.
- Nothing reaches GA4 unless the container has a **trigger + tag** for that event. The code
  being correct is not enough.

## Events the site sends

| Event           | Parameters            | Source                                              |
| --------------- | --------------------- | --------------------------------------------------- |
| `contact_click` | `method`, `placement` | any element with `data-track` + `data-placement`    |
| `section_view`  | `placement`           | `Motion.astro`, once per section scrolled into view |

`method` is `call`, `whatsapp` or `maps`. `placement` values are listed in
`src/content/analytics.ts` (`CtaPlacement`).

## Tag Manager setup (one-time)

Container: **Namaste Dandeli Site, `GTM-5Q5VJ89S`**. Sign in with the Google account that owns
it; if it is not in your account picker, you are on the wrong login (switch via the avatar, or
have the owner add you under Admin -> User Management with Publish permission).

### 1. Trigger

1. Triggers -> **New** -> Trigger Configuration.
2. In "Choose trigger type", scroll down past Page View / Click / User Engagement (or use the
   search icon and type `custom`) and pick **Custom Event**.
3. Event name: `contact_click`. Leave "Use regex matching" off.
4. Fires on: **All Custom Events**.
5. Name it `CE - contact_click`, Save.

### 2. Data Layer Variables

For each of `method` and `placement`:

1. Variables -> User-Defined Variables -> **New** -> Variable Configuration.
2. Under **Page Variables**, pick **Data Layer Variable**.
3. Data Layer Variable Name: `method` (then `placement`). Version 2.
4. Name them `DLV - method` and `DLV - placement`, Save.

### 3. Tag

1. Tags -> **New** -> Tag Configuration -> **Google Analytics: GA4 Event**.
2. Measurement ID: `G-6JJFL80KVK` (must match the GA4 web stream, Admin -> Data streams).
3. Event Name: `contact_click`.
4. Event Parameters, add two rows:
   - `method` = `{{DLV - method}}`
   - `placement` = `{{DLV - placement}}`
5. Triggering: `CE - contact_click`.
6. Name it `GA4 - contact_click`, Save.

### 4. Test, then publish

1. **Preview**, enter `https://namastedandeli.com`, tap a Call or WhatsApp button.
2. In Tag Assistant: `contact_click` appears, `GA4 - contact_click` shows **Fired**, and the
   Data Layer tab shows `method` and `placement`.
3. **Submit -> Publish.** Saved-but-unpublished changes do nothing on the live site.

### Optional: `section_view`

Repeat the trigger and tag for `section_view`, with only the `placement` parameter (reuse
`DLV - placement`).

## GA4 setup

- Admin -> Custom definitions: event-scoped dimensions `method` and `placement`. Not
  retroactive; they fill from the day they are registered.
- Once `contact_click` has arrived: Admin -> Events -> Recent events -> star it to make it a
  **key event**. There is no code change for this, and no `generate_lead` (see
  `src/content/analytics.ts`).
- Create event (GA4's "Create event" screen) is **not** how to add `contact_click`. It only
  derives events from ones GA4 already receives.

## Verifying

- **Realtime** (Reports -> Realtime) shows the event within about a minute.
- **DebugView** (Admin -> DebugView) shows parameters.
- Standard reports and custom dimensions take 24-48 hours.
- Test on `namastedandeli.com` only.

## Troubleshooting

| Symptom                                                           | Cause                                                                                                                                                          |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Only `page_view`, `scroll`, `click`, `form_start`, etc. in Events | No tag for the custom events in the **published** container. This was the state on 2026-12-03: the live container had only the Google tag and its auto-events. |
| `click` events but no `method`/`placement`                        | That is GA4's automatic outbound-click event, not `contact_click`. `tel:` links do not count as outbound at all.                                               |
| Tag does not fire in Preview                                      | Trigger event name is not exactly `contact_click`.                                                                                                             |
| Event arrives, dimensions empty                                   | Dimensions not registered yet, or registered after the events were sent.                                                                                       |
| Nothing at all                                                    | Wrong Measurement ID on the tag, or testing on a Vercel preview URL.                                                                                           |
| Container missing from account picker                             | Signed in with the wrong Google account.                                                                                                                       |
