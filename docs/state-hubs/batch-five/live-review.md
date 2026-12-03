# Live verification — December 3, 2026

Production deployment dpl_2umc4yDtHVMfqqwQcu7pxdkvSgN8 is READY for release commit 745d2b4c4a885c274ac58395c1a07fe01da1f9df.

The public Arizona, New Jersey, Tennessee, Missouri and Nevada hub URLs each passed the automated checks in production-checks.json: HTTP 200, metadata, canonical, schema/visible FAQ parity, unique IDs, anchors, indexability, two Guide CTA hooks and placement. Nine internal destinations returned 200; five Supplement backlinks and five sitemap entries passed.

Browser testing on each public hub confirmed that the upper Guide CTA opens “Explore Medicare Coverage Options” with the ZIP-code prompt and closes successfully. No ZIP, contact details or lead submission was sent. Analytics ingestion was not tested.

Desktop/mobile appearance and horizontal-table behavior were checked on the preview of the same application content; see preview-review.md for scope and the existing automatic workbook-overlay interaction encountered on the first mobile closing-CTA attempt.

Nevada Supplement and birthday article both returned HTTP 200, contained the hub backlink and corrected birthday-month timing, and no longer contained the false no-birthday-rule statement.
