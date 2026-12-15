# Portfolio analytics

Analytics is optional. The footer’s **Privacy settings** control opens a disclosure and saves the visitor’s choice for this browser. GA4 loads only after the visitor allows analytics and after an approved stream has been configured. Turning it off applies Google’s stream opt-out flag in the current tab, clears this site’s GA cookies for that stream and updates other open tabs. It cannot delete data already received by Google. The portfolio and local assistant work with analytics off.

## Configure GA4

1. In Google Analytics, use the existing **Kaushik Portfolio** account (`389926102`), **Kaushik** property (`531274440`) and web stream (`14311410157`) for `https://kaaush.vercel.app/`. The Measurement ID is `G-E5L9TZR005`.
2. The owner is retaining **Enhanced measurement** and the six automatic event detection settings in the Google tag. Keep production analytics off with this configuration. The portfolio sends its own sanitized page views and interaction events independently. Google can also generate history-based page views despite `send_page_view: false`, collect site search terms from URL query parameters and add link or form metadata outside the application's allowlist. The intercepted fixtures verify the portfolio's events. Compatibility for turning on the real tag still requires evidence from an isolated equivalent destination.
3. Keep `VITE_GA_PRIVACY_REVIEWED=false` in Vercel Production and Preview. The flag and Measurement ID are build-time values. The reviewed consent-gated revision can keep the existing Measurement ID and will still serve with analytics off. A previously built revision that predates the flag requires a fresh build without a Measurement ID to stop it loading the tag. For local verification use a synthetic ID with intercepted endpoints.
4. Use a private browser window and DevTools Network. Check for no Google tag or collection traffic before consent. Allow analytics in the footer, open a few genuine routes and check the request payloads contain only sanitized routes and event values. Use a synthetic project query, chatbot prompt and form input while checking. Try walkthrough preview routes, then withdraw and confirm no subsequent collection and that the site’s GA cookies are removed. Confirm one `page_view` per real route entry and check GA4 Realtime or DebugView on the test property. Leave test traffic out of the production property.

Google's instructions for [tag settings](https://support.google.com/analytics/answer/12131703), [enhanced measurement](https://support.google.com/analytics/answer/9216061), [manual and automatic page views](https://developers.google.com/analytics/devguides/collection/ga4/views?client_type=gtag), [data redaction](https://support.google.com/analytics/answer/13544947) and [tag opt-out](https://developers.google.com/tag-platform/security/guides/privacy).

## Read the reports

| Question | GA4 report |
| --- | --- |
| How many consenting users were new or returning? How many sessions? | Reports → Acquisition, or an Exploration using Users, New users, Returning users and Sessions |
| Where did visits come from? | User attributes for approximate Country, Region and City, and Acquisition for session channel or source |
| Which devices and browsers were used? | Tech details, using Device category, Browser or Operating system |
| Which pages and projects were viewed? | Engagement → Pages and screens. Filter by page path, including `/projects` and `/project/`, or by `route_group` |
| How far did visitors engage? | Engagement → Events for `section_view`, `visible_engagement` and `scroll_depth`. Use `section`, `seconds` and `percent` to break down events |
| Which calls to action were used? | Engagement → Events or an Exploration using the events and parameters below |

Report totals represent consenting, measurable visits and are affected by browser blocking, GA processing and reporting thresholds. Location comes from the provider’s approximate geographic reporting. The site does not request geolocation. Referrers are limited to known source origins and sanitized internal paths, so unrecognized referrals and URL campaigns can be undercounted. A tour offer that occurs before consent is intentionally absent from analytics. GA4 Standard is free at portfolio scale. Review GA’s [collection limits](https://support.google.com/analytics/answer/9267744) before adding dimensions or events. Under **Admin → Data retention**, Standard typically offers 2 or 14 months for event-level data. Start with 2 months if sufficient. This setting does not apply to standard aggregated reports. See [Google’s retention documentation](https://support.google.com/analytics/answer/7667196).

## Events and parameters

Register only parameters needed in reports as event-scoped custom dimensions or metrics. Event context includes sanitized page path, location, referrer, a route group and `interaction_source` (`organic` or `walkthrough`).

| Events | Reportable parameters |
| --- | --- |
| `page_view` | `route_group`, sanitized `page_path` |
| `section_view`, `section_link_click`, `scroll_depth`, `visible_engagement` | `section`, `percent` (25/50/75/90), `seconds` (15/30/60/120) |
| `project_detail_click`, `project_outbound_click`, `project_archive_search`, `project_archive_filter` | Approved `project_slug`, placement `location`, destination type, search presence or filter action and group |
| `event_archive_search`, `event_archive_filter`, `experience_detail_click`, `experience_outbound_click` | Action, placement or destination type |
| `challenge_overview_view`, `challenge_detail_view`, `challenge_detail_click`, `challenge_*_click` | Public `challenge_slug`, placement, related public `project_slug`, or bounded `challenge_count` |
| `github_click`, `linkedin_click`, `medium_click`, `devto_click`, `email_click`, `nav_logo_click` | Placement and destination type for profile and contact actions |
| `theme_changed`, `minime_motion`, `comet_motion`, `hero_video_control`, `hero_video_playback`, `hero_video_progress` | `appearance`, control or playback `action`, or milestone `percent`. Video playback uses native play and pause events, including muted autoplay and viewport pauses |
| `signal_daily_interaction`, `writing_interaction` | Search presence, topic selection, edition/source, subscription attempt, writing or related link action. Links use a destination type where available |
| `chatbot_opened`, `chatbot_closed`, `chatbot_reset`, `chatbot_question_submitted`, `chatbot_answer_returned`, `chatbot_citation_click`, starter events | Question source, broad category, starter index, answer source or citation type |
| `tour_offered`, `tour_started`, `tour_completed`, `tour_skipped`, `tour_dismissed`, `tour_replayed`, `tour_step` | Step number and direction where applicable. Preview routes are excluded from page views |

Application events use approved routes, enumerated values and bounded numbers. Raw search text, chatbot text, form values, clicked URLs, email addresses, query strings and fragments are excluded. Search measurement is debounced, and delayed events require the same consent from the interaction through emission. The router reports one page view for the current route on grant, then one per pathname change. The analytics cookies use a 60-day expiry without refresh on new activity. The visitor's browser choice persists until changed or browser storage is cleared. To turn off collection for everyone on the next build, set `VITE_GA_PRIVACY_REVIEWED=false` or remove the Measurement ID.

## Microsoft Clarity

Clarity offers free click maps, scroll maps and recordings. If assessing it, create a project for the site at [Clarity](https://clarity.microsoft.com/) and find its ID under **Settings → Overview**. The optional Vercel variable `VITE_CLARITY_PROJECT_ID` is reserved and validated locally. Keep it blank. This version does not load Clarity scripts, so there is no Clarity heatmap or replay data to view for this site. Clarity’s documented URL masking excludes clicked URLs and referrers, and denial of analytics storage can still permit cookieless collection. Enabling **Strict** masking helps protect DOM text, but it does not close those gaps. A future integration would need to verify separate gating, strict masking and zero collection after withdrawal before changing CSP or offering this feature.

See [Clarity masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking), [URL parameter limitations](https://learn.microsoft.com/en-us/clarity/faq), [consent behavior](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2), [heatmaps](https://learn.microsoft.com/en-us/clarity/heatmaps/heatmaps-overview) and [retention](https://learn.microsoft.com/en-us/clarity/data-retention). Clarity currently retains standard recordings for 30 days and heatmaps and favorited recordings for nine months.
