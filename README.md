# Maintaining the PEARL Lab website

Edit the files in **this folder**. Open index.html directly to preview. No installation, build, or framework is required. Keep the assets folder beside the HTML files. About, Projects, People and Opportunities share one stylesheet. poster-text.html is a supporting reading page.

| To update | Edit | Copy this existing block |
| --- | --- | --- |
| Homepage intro, research links, news | index.html | An a.track-link or an li.news-item |
| Joining guidance and research inquiries | opportunities.html | An article inside .opportunities-content |
| A research project | projects.html | An article inside the relevant section.research-track |
| A paper | publications.html | An article.publication inside main |
| A person | people.html | An article.person-card in the appropriate .people-grid |
| A photo | index.html or people.html | A figure.photo-slide in the correct .photo-slides |
| A poster text version | poster-text.html | An article.poster-reading |

Class names control appearance. Keep them when copying an entry. IDs identify a single person, project, event, or gallery; **change copied IDs**. Use lowercase letters, hyphens and relative file paths. Update any links pointing to the old ID. An ID is optional unless something links to it or uses it in aria-controls or aria-labelledby.

## Restore hidden sections

- Homepage selected publication — remove hidden from section#selected-publication in index.html.
- Alumni — remove hidden from section#alumni in people.html after filling in its placeholders.
- Publications page — in publications.html, remove the refresh and noindex meta tags and remove hidden from main. Remove hidden from the Publications navigation link in every HTML page. The refresh currently sends direct visitors to Projects.

The research tracks’ selected-work citations are visible independently of the hidden homepage feature.

## Add a person

Paste inside the existing graduate or undergraduate .people-grid. Use the name as the portrait alt text. Include only links that exist. Plain text links receive the standard profile-link styling; to use a social icon, copy an existing social link and update both its address and its accessible label.

~~~html
<article class="person-card" id="first-last">
  <img class="portrait" src="assets/photos/first-last.jpg"
       alt="First Last" width="720" height="720" loading="lazy">
  <h3>First Last</h3>
  <div class="person-links">
    <a href="https://example.org/" aria-label="First Last’s personal website">Website</a>
  </div>
</article>
~~~

## Add a project or paper

For a project, paste the block below **inside its track’s .track-content**. It stacks with the other content at every screen width. Use h2 for a new track and h3 for each project. An image and expandable details are optional.

~~~html
<article id="project-short-name">
  <h3>Project title</h3>
  <p>What the team is studying and why it matters.</p>
  <details>
    <summary>Questions and approach</summary>
    <p>Describe the research question and method.</p>
  </details>
</article>
~~~

For a paper, copy the existing article.publication. Replace the h2 title and the values inside its definition list; add a descriptive link only when a public version exists. The homepage feature is an independent editorial choice: update its text and link if the featured paper changes.

## Add an event, photo, or poster

Copy an li.news-item inside .news-list. Put the newest dated updates first. The time element holds the displayed date and its machine-readable datetime, such as datetime="2026-11" for 11/2026. Year-only entries are grouped after entries with known months until their dates are confirmed.

For an event with photographs, copy an existing presentation entry, including its details.news-media, gallery and poster links. Give the entry and .photo-slides unique IDs and update the gallery label. Leave .photo-controls empty. The script builds numbered photo buttons from the figures. With one photo, no controls appear. Without JavaScript, every figure is available when the details element is opened. Add open to details if the photos should be expanded initially.

For another photo, paste a figure inside the relevant .photo-slides:

~~~html
<figure class="photo-slide">
  <img src="assets/photos/new-photo.jpg" width="1440" height="1080"
       alt="Describe the people, activity or information that matters." loading="lazy">
</figure>
~~~

Replace the dimensions with the image’s actual width and height. Add a figcaption only for useful context or credit. For an information-rich poster, add a text version: include important data, figure descriptions, references and normal links for any QR codes. Link to both versions from the event.

## Shared design and checks

The type sizes, colors and spacing are at the top of style.css. Normal edits to content do not need CSS. Use a single h1 for each page, h2 for major sections, and h3 within a section. Use lists for groups of items, buttons for actions and links for destinations. Keep alt text and accessible link names accurate. Link a new page from an existing page. Header and footer markup are repeated deliberately to support direct local viewing: apply shared navigation or footer changes to all six HTML files, including opportunities.html, poster-text.html and the hidden publications.html. Use “Opportunities” for joining guidance. The PI’s visible email address in each footer links directly to her mailbox.

Before publishing an edit: open the page, follow the links, check it at a narrow width, enlarge the text, and navigate with Tab, Shift+Tab, Enter and the photo arrow keys. Verify the skip link and visible focus. Keep the draft placeholders while collecting content; replace or hide unused ones before launch. Check new content with a screen reader, particularly galleries and posters. See ACCESSIBILITY.md for what was tested and the limits of that review.


## Shared introductions and illustrations

About retains its approved home-intro design. Other pages use section.intro.page-intro.intro-illustrated, with div.page-intro-copy for the h1 and paragraphs, followed by div.intro-illustration for decorative artwork. Use intro-illustrated--reading for smaller artwork on reading pages. Copy the existing structure when creating a page; no CSS changes are needed for ordinary content edits.

Keep a span.section-mark around the title's key word for the curved underline. The illustration wrapper is aria-hidden and its image has empty alt text because the art is decorative. Preserve meaningful alt text on actual photographs and research figures elsewhere.

The local WebP illustrations in assets/illustrations depict only paper-white outlined hands and objects—no faces, skin tones, or invented lab members. Forest green supplies the ink and yellow supplies small accents. Opportunities uses the pencil exchange, Projects uses collaborative arrangement of shapes, and People uses three different chairs around a shared table with one laptop and two papers. Publications and poster-text use the research artwork at a smaller scale. Provenance and generation prompts are in assets/illustrations/README.md. Artwork is separate from content in the responsive grid and stacks below the introduction on phones.


Scroll entrances are supplied automatically by script.js for existing member-card, news-item, illustration, and folder classes. New entries using these structures inherit the effect without custom CSS. Touch screens use a short one-time entrance; desktop folder movement stays linked to scrolling. Content is visible without JavaScript. Reduced-motion preferences disable movement, and keyboard focus cancels an active entrance on the focused item.


## Revised landing page and project heading

The homepage uses home-intro--description for the lab description and home-updates for the News/photo layout. Edit News with the existing news-item structure; entries retain shared styling and entrances. On small screens the photo precedes News. Research Tracks follows this area. Projects begins with the research itself; its page h1 is visually hidden, while the first project uses track-heading to group its heading and decorative project-illustration. Keep the illustration aria-hidden with empty alt text. All changes for this revision are in Final/website.
