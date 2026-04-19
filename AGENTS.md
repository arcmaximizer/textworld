# AGENTS.md

## Project Overview

Sprawl is a framework for crafting fictional universes, taking the form of a wiki. It consists of:
- Markdown wiki pages in `/public/wiki/`
- Plain markdown lore in `/lore/`
- Special agent instructions
- A Wikipedia-like web interface

## Key Principles

1. **Internal rules are law** - Once established, world rules take precedence over real-world logic
2. **Constraints are more useful than endless possibilities** - Limits drive creativity
3. **Consistency beats realism** - Internal coherence matters more than external accuracy
4. **History shapes the present** - Build backward from consequences
5. **Start small and expand outward** - Begin with a core and grow organically
6. **Think in basic survival** - Consider fundamental questions like "what do they eat?"

## Working with This Project

### For Worldbuilding Tasks

When asked to create a new world:
1. Brainstorm with the user about existing scenarios and specific situations
2. Document core world information in `/lore/` (plain markdown) - major events, entities, timeline
3. Transform lore into wiki pages in `/public/wiki/` - "embiggen" with trivia, details, connections
4. Add YAML frontmatter to each wiki page:
   ```yaml
   ---
   title: Page Title
   tags: tag1, tag2, tag3
   ---
   ```

Lore files go in `/lore/` - these are plain markdown notes, not full wiki articles. Use subdirectories like:
- `/lore/technology/` - protocol specs, technical systems
- `/lore/culture/` - social norms, daily life
- `/lore/entities/` - organizations, companies, important groups
- `/lore/history/` - events,Timeline

After writing lore, expand it into wiki pages in `/public/wiki/`

### For Wiki Development

Wiki pages should read like full encyclopedia articles — emulate the style, depth, and structure of Wikipedia (e.g., https://en.wikipedia.org/wiki/Forward_secrecy).

- Wiki pages live in `/public/wiki/` with YAML frontmatter (title, tags)
- Lore in `/lore/` is source of truth for major events/entities
- Wiki pages expand lore into substantial, well-structured entries (typically 1,500–5,000+ words)
- Each article should include multiple sections with rich prose, not just bullet points
- Include subsections like "Background", "History", "Causes", "Course of the War", "Weapons and Tactics", "Casualties", "Aftermath", "See Also", "References"
- "Wishful thinking" linking: of course run a quick directory list to see all pages first, but if none exist still add links in the way Wikipedia would add them, even if it doesn't exist yet. You can make them later on.
- Tags enable cross-referencing and discovery

By default, when sprawling, create a set of subagents if possible and give them those instructions above. This allows parallelization of work.

### Professional Wikipedia-Style Writing

When writing wiki pages (especially major ones), ensure professional quality:

- **Lead paragraph**: First paragraph should summarize the entire article in 2-3 sentences - what it is, when it was founded, why it matters
- **Voice**: neutral, encyclopedic tone (third person, no "you", no opinions)
- **Structure**: hierarchical headings (h2 for major sections, h3 for subsections)
- **Comprehensive**: Cover history, technical details, cultural/social impact, controversies, competitors
- **Links everywhere**: Every concept mentioned should link to its own page if it exists. Use "wishful thinking" linking - add links as if Wikipedia would, creating pages to fill later
- **Length targets**:
  - Major pages: 2,000-5,000+ words
  - Minor pages: 500-1,500 words
- **No self-referential content**: Don't mention "this wiki" or the user - write as if it's a real encyclopedia

### Using Subagents for Wiki Expansion

When expanding sprawl rapidly:

1. Create multiple subagents in parallel (up to 8)
2. Assign each a specific page to create/expand
3. For each page, subagents should also create all the minor pages it links to (recursive expansion)
4. Each subagent can spawn more subagents if needed
5. After completion, run `bun run check` to verify all links work
6. Then run `bun run build` to rebuild

Example subagent prompt template:
```
Create a major wiki page at /workspace/public/wiki/[slug].md about [topic]. Make it 2000-3000 words with:

WRITING STYLE (follow strictly):
- Lead paragraph: summarize what [topic] is in 2-3 sentences - what it is, when it was founded, why it matters
- Use neutral, encyclopedic third-person voice (no "you", no opinions)
- Use hierarchical h2/h3 headings
- Cover: history, technical/cultural details, business model, controversies, competitors
- Add links: every concept mentioned that could have its own page

LORE:
- [specific lore details from user]
- [any established facts - check /lore/ files for source material]
- [relevant files: /lore/technology/, /lore/culture/, /lore/entities/]

OUTPUT:
- Include YAML frontmatter: title, tags
- Output a complete, polished Wikipedia-style article
- Then check what pages it links to that DON'T exist and CREATE THOSE PAGES TOO (minor pages, 400-800 words each)
- Links format: [Page Name](/wiki/page-name)
```

### Building

```bash
bun run build:wiki   # builds _pages.json from wiki files
bun run check       # checks for dead links
bun run build       # builds wiki + CSS
```

### Code Tasks

- Follow personal software philosophy - fork and hack freely
- Maintain the wiki infrastructure and web interface