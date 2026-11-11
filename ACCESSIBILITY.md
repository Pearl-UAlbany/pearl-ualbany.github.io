# Accessibility review

Reviewed November 5, 2026 against [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/). The scope was the local copies of About, Publications, Projects, People and the showcase poster text page. Linked third-party sites and research prototypes were outside the review.

## Results

- Chrome with axe-core 4.10.3 reported zero automatic violations across nine page states. These covered each page, two additional news events with their last photo selected, and the expanded content on People and Projects.
- The scanner requested a contrast check for the underlined word “people.” The forest text has a contrast ratio of 12.89:1 against the page and 8.82:1 against the yellow stroke.
- On each page the first Tab reached a visible skip link. Enter moved focus to the main content. Sequential keyboard navigation reached visible controls with focus indicators. Event selection, photo selection in both directions, wraparound and disclosure controls worked by keyboard.
- Chrome’s accessibility tree exposed the selected photo button and its pressed state. Inactive event controls were excluded. Changing photos updated a status region. With JavaScript disabled, all three events and the photos in both galleries remained available.
- All five pages fit a 320 CSS-pixel viewport when the WCAG text-spacing overrides were applied. They also fit at that width in a separate test with the root text size doubled. Forced-color keyboard focus was checked in Chrome.
- The two showcase posters have HTML equivalents with research details and regular links for their QR codes. Local page links and fragment destinations resolved. Adding a sample project and a news event required only HTML and produced working layouts and controls.

## Before launch and after content changes

### November 10 update

After the research and news revisions, axe-core reported zero automatic violations on About,
Projects, People and the poster text page. The existing marked-word contrast check still requires
manual interpretation; its colors are the same as the values recorded above. Keyboard gallery
navigation, news disclosures, local links, hidden sections and 320-pixel text-spacing reflow passed.
The four active pages were checked at desktop and mobile widths. News and its photo disclosures
also worked with JavaScript disabled. Direct visits to the hidden Publications page redirected
to Projects. The new workload-fairness figure includes an expandable text description.

After Opportunities moved to its own page, all five active pages passed another axe-core scan
with zero automatic violations. The existing homepage contrast item still requires manual
interpretation. Skip links, navigation destinations, local links, and the visible footer email
were checked. The email link accepts keyboard focus with a visible outline on each page.
All five pages passed the 320-pixel text-spacing check. Opportunities was also visually checked
at mobile width. The human screen-reader review below is still pending.

A human screen-reader walkthrough remains: in NVDA with Firefox or VoiceOver with Safari, navigate by heading to News, select an event and a photo, listen to the announcement, and open the poster text. On People, inspect the profile link names, expand the lab gallery and browse its photos. Confirm that the words describe the images and that each control makes sense in context. Have the poster authors confirm the text equivalents as part of their content review.

The results above describe the pages and states tested on this date. Automated tools cover only part of an accessibility evaluation. [W3C guidance on evaluation tools](https://www.w3.org/WAI/test-evaluate/tools/selecting/)
