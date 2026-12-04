# Preview review — December 4, 2026

Deployment dpl_DyGsQTL9QcVctpwUXx6GZmYvc6vW (fe72f988) reached READY. All five hubs loaded in the browser using the existing site header, navigation, footer and shared Illinois layout. Each desktop upper CTA opened and closed the expected ZIP comparison dialog. Each mobile closing CTA opened and closed that dialog at a 390 x 844 viewport; all five had document scroll width equal to client width. West Virginia comparison table supported horizontal keyboard scrolling (39px offset, 580px table in 341px region). Mobile CTA and table screenshots inspected.

One transient close-button focus loss was resolved after inspecting state. The existing site-wide Decision Kit popup appeared during mobile testing; it was dismissed with its own Close control. No forms or leads submitted. Tracking hooks/registry verified statically; analytics ingestion not tested. Viewport reset.

Browser source QA found the Maine consumer-guide PDF displayed Page not found. Commit 00740cf replaces that citation with the Maine statute (HTTP 200) and the separately researched regulator trial-rights page. No layout or behavioral changes in this citation repair. Recheck the rendered Maine citation after release.
