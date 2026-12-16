# Design notes

Goal: a content-first personal site that reads as one person's body of work, with one question at the center (does AI-written software work?) and every page reachable from the top navigation.

## Structure

Primary navigation has five tabs: Research, Engineering, Writing, About and Contact, with a PF wordmark. Projects, Speaking, Service, Media and the Press kit remain standalone pages linked from the footer and contextually across the site. Every page is real HTML with its own title, description, canonical URL and structured data.

The home page establishes the hierarchy. ICSE 2027, CHG Healthcare, MIT Solve and Yale Tsai CITY sit directly under the introduction. Papers, projects and school details support those credentials instead of competing with them.

## Visual rules

- Newsreader for headings and article text, IBM Plex Sans for interface text. No other families.
- One accent color. Light and dark themes follow the system setting.
- Solid surfaces, 1px rules, radii of 8px or less. No gradients, glows or blur.
- Reading width is 40rem for articles and prose.
- Motion is limited to hover states.

## Content rules

- A status chip marks every paper, project, talk and service entry. Submitted work is never written as accepted, and an invitation is never written as completed service.
- A number appears next to its source and date.
- Say age once, plainly. It is part of the positioning, not a credential.
- Keep personal details to what a reader needs: no phone number, school name or GPA.
- Enterprise case studies stay sanitized. No internal code, customer data, financial information or confidential architecture.
- Competition placements covered by a confidentiality agreement are not published.
