# BBS Networks

Without the web, BBSs are the primary interface—evolved from 1980s bulletin boards to full-featured platforms.

## Commercial BBSs

Large, professionally operated. "Google/Facebook of this world." Centralized, ad-supported, mass adoption.

**Characteristics:**

- Free access with ads
- User-generated + editorial content
- Built-in: email, chat, forums, file sharing, app stores
- Heavy tracking and behavioral ads
- Terms of service, content moderation, algorithmic feeds
- Mobile apps (iOS, Android)

**Major networks:**

- **PortalHub** - 180M users. Largest. Aggressive ad targeting.
- **CirrusNet** - 95M users. Strong forums, hobbyist groups.
- **YooSpace** - 200M+ users. Asian market leader, mobile-heavy.
- **CommunitySquare** - ~40M users. Niche communities (gaming, tech, arts).
- **OpenForum** - BBS aggregator linking to smaller boards. Popular in Europe.

## Search BBSs

Dedicated to content discovery—users post links, others browse/query.

**Characteristics:**

- Human-edited directories (curation over search)
- Voting/recommendation systems
- Category-based
- Some automated crawling/indexing
- Often community-run, donation or premium-funded

**Major search BBSs:**

- **LinkBase** - 50M links across 200K+ communities. High quality, moderated.
- **WebFind** - 200M+ links. Automated, lower quality, includes spam.
- **NicheHub** - Specialized interests. 30K+ communities cataloged.
- **QuickFind** - Mobile-focused, lightweight. Popular with younger users.

## Hobbyist BBSs

Personal or small-group operated. "Personal website" equivalent as interactive BBS.

**Characteristics:**

- Self-hosted or namespace-hosted
- Minimal/no ads
- Small, tight-knit communities
- Specific interests or personal projects
- Run by tech enthusiasts
- Quality varies

**Common topics:** Programming, hardware, gaming, creative hobbies, politics, local organizing

## Institutional BBSs

Government, university, corporate, NGO operated.

- GovNet (government agencies)
- EduNet (universities, research)
- CorpNet (corporate internal)

## Client Software

### OpenBBS Standard

Open standard for BBS clients (2008). Defines:

- Client-server protocol
- UI component system (panels, lists, forms)
- Rich text formatting
- File transfer protocols
- Authentication
- Extension/plugin API

Most commercial BBSs support OpenBBS, but also offer proprietary clients.

### Proprietary Clients

- **PortalHub Client** - Deep integration, media playback, gaming
- **CirrusConnect** - Community tools, events, groups
- **YooSpace Mobile** - Full mobile, push notifications, offline sync

### Cross-Platform Clients

- **NetTerminal** - Popular open-source. All major platforms.
- **BoardWalk** - Commercial, premium features. $10/year.
- **Lynx** - Terminal-based, popular with Unix enthusiasts.
- **Frost** - Mobile-first, lightweight, popular in Europe.

## Inter-BBS Communication

### Linking Standards

Three competing standards:

1. **OpenLink** (`ccnp://olink.net/...`)
   - Most adopted, human-readable
   - Each BBS interprets differently—no unified rendering

2. **DeepLink** (`ccnp://dplink.org/...`)
   - Technical, reliable
   - Ugly, hard to remember. Popular in tech communities.

3. **QuickRef** (`ccnp://qr.sv/...`)
   - Short, QR-friendly for mobile/print
   - Growing adoption
   - Namespace collisions, reliance on centralized registry

Most BBSs support all three. Link rot is a significant problem.

### Federation

Most BBSs federate—users can interact across networks without separate accounts. This is the default.

- **InterNet Alliance** - Largest federation. PortalHub, CirrusNet, CommunitySquare, plus 200+ smaller BBSs. Shared user directories, cross-posting, unified identity.
- **OpenHub Federation** - 15 small-medium BBSs, shared user directories
- **EduNet Consortium** - Universities for research collaboration
- **AltNet** - Hobbyist federation, privacy/decentralization focus
- **YooSpace Network** - Asian BBSs, partially integrated with InterNet Alliance

No truly global federation—InterNet Alliance is closest but some major BBSs (notably YooSpace) remain partially isolated.

## Culture

### Discovery

- Search BBSs (LinkBase, WebFind)
- Friend recommendations
- Algorithmic feeds in commercial BBSs
- Cross-linking from other BBSs

### Identity

- One primary BBS
- Multiple secondary accounts on other networks
- Personal namespace for hosting own content

Handles persist across years due to namespace-based identity.

### Communities

- Interest-based forums
- Real-time chat rooms
- Direct messaging
- Event/calendar systems

### Economics

- Commercial: ad-supported, free, data harvesting
- Search: freemium (basic free, premium features)
- Hobbyist: usually free, donation-funded
- Namespace hosting: $5-20/month from ISP or provider