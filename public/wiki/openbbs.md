---
title: OpenBBS
tags: standard, bbs-client, tech, open-standard
---

The **OpenBBS** standard is an open specification for bulletin board system client software, first published in 2008. It defines a common protocol, user interface components, formatting syntax, authentication mechanisms, and extension APIs that allow third-party clients to connect to multiple BBS networks. The standard has been instrumental in maintaining interoperability in the BBS ecosystem and remains the most widely supported client specification.

## History

The OpenBBS standard emerged from a period of fragmentation in the mid-2000s. As commercial BBS networks proliferated, each developed its own proprietary client software, creating walled gardens that trapped users within single networks. Cross-platform access was poor—most clients were Windows-only, and users who wanted to access multiple BBSs needed separate applications for each network.

In early 2008, a coalition of smaller BBS operators and open-source developers convened the OpenBBS Working Group to address these problems. The group included representatives from over a dozen BBS networks, including OpenForum, LinkBase, and several hobbyist boards. The goal was to create an open standard that any BBS could implement and any client developer could use.

The standardization process took eighteen months. Initial drafts focused on basic message posting and retrieval, but the scope expanded as participants recognized the need for a comprehensive specification. Version 1.0 of the OpenBBS Protocol was published in October 2009, with the accompanying UI Component Library and Extension API following in early 2010.

Since then, the standard has undergone four minor revisions, adding features for richer media support, enhanced accessibility, and improved federation capabilities. The OpenBBS Alliance, a nonprofit organization, now maintains the specification and certifies implementations as compliant.

## Technical Specification

OpenBBS is not a single document but a family of specifications that together define a complete BBS client environment.

### Protocol Specification

The OpenBBS Protocol defines how clients and servers communicate. It uses a text-based command syntax over TCP connections, with JSON-structured payloads for complex data. The protocol supports:

- User authentication and session management
- Message posting, retrieval, and searching
- Forum and thread navigation
- File upload and download
- Real-time messaging and presence
- Extension mechanisms for custom features

The protocol is designed to be firewall-friendly and works through most proxy configurations. Servers typically listen on port 1900, though configuration options allow alternative ports.

### UI Component Library

OpenBBS specifies a standard set of user interface components that compliant clients must render. These include:

- **Panel**: Container for content sections
- **List**: Threaded discussions, file listings, user directories
- **Form**: Input fields, checkboxes, radio buttons
- **RichText**: Formatted posts with bold, italic, links, and embedded media
- **Tree**: Hierarchical navigation structures
- **Table**: Tabular data display
- **Dialog**: Modal windows for confirmations and input

The component library deliberately avoids prescribing visual appearance, allowing clients to implement platform-native interfaces while maintaining functional consistency.

### Formatting Syntax

OpenBBS includes a lightweight markup language, OpenBBS Markup (OBM), for formatting posts. Inspired by Markdown, OBM supports:

- Bold and italic text
- Hyperlinks to BBS content and external URLs
- Embedded images and video
- Quoted text and code blocks
- Nested lists
- spoilers (hidden content that expands on interaction)

OBM is converted to HTML for display, with clients handling the rendering specifics.

### Authentication

The standard defines a flexible authentication system supporting multiple methods:

- **Password authentication**: Traditional username and password login
- **Token-based authentication**: Session tokens for stateless connections
- **OAuth 2.0 integration**: Third-party login through external providers
- **Multi-factor authentication**: Optional enhanced security

Authentication tokens are BBS-specific, meaning users maintain separate credentials per network, though some federations allow shared authentication.

### Extension API

OpenBBS includes a plugin system allowing clients to extend functionality. Extensions can:

- Add custom UI components
- Implement new protocol commands
- Integrate third-party services
- Customize content rendering
- Add keyboard shortcuts and workflows

The Extension API is designed to be sandboxed for security, with clients controlling what resources extensions can access.

## Adoption

OpenBBS has achieved broad adoption across the BBS ecosystem, though implementation completeness varies.

### Networks Supporting OpenBBS

Most major BBS networks implement OpenBBS support, including:

- **PortalHub** — Provides OpenBBS access alongside its proprietary client, though some features require the official application
- **CirrusNet** — Full OpenBBS support with all core features available
- **OpenForum** — Complete OpenBBS implementation, designed from the ground up around the standard
- **LinkBase** — OpenBBS access for content discovery features
- **CommunitySquare** — Full support, with minor limitations in advanced moderation tools
- **EduNet Consortium** — Complete support for educational institutions

Smaller BBSs and hobbyist networks overwhelmingly support OpenBBS, as the specification lowers the barrier to entry for network participation.

### Proprietary Alternatives

Several major networks offer OpenBBS support while prominently marketing their proprietary clients:

- **PortalHub** — OpenBBS is functional but secondary; many features like Hub Feed optimization, video playback, and cloud storage require the PortalHub Client
- **YooSpace** — OpenBBS support is limited; mobile-first strategy prioritizes proprietary YooSpace Mobile
- **CirrusNet** — OpenBBS support is comprehensive, but the CirrusConnect client offers superior community event integration

## Major Clients

Several notable client applications implement the OpenBBS standard.

### NetTerminal

NetTerminal is the most popular open-source OpenBBS client. Originally released in 2010, it supports Windows, macOS, Linux, iOS, and Android. Its clean interface and cross-platform consistency have made it a favorite among users who value simplicity. The client is entirely free, maintained by a volunteer community with occasional corporate sponsorship.

### BoardWalk

BoardWalk is a commercial client developed by Horizon Software. Released in 2012, it offers a premium experience with enhanced features including message scheduling, advanced filtering, and customization options. The client costs $10 per year and is popular among power users who want additional functionality without the complexity of extensions.

### Lynx

Lynx is a terminal-based client designed for Unix enthusiasts. It runs in command-line environments and is popular among developers and users who prefer keyboard-driven interfaces. Its minimal resource footprint makes it suitable for low-powered devices and remote connections.

### Frost

Frost is a mobile-first client optimized for smartphones. Released in 2014, it emphasizes touch-friendly interfaces and lightweight operation. Particularly popular in European markets, Frost includes offline synchronization features that cache content for viewing without network connectivity.

## Comparison to Proprietary Clients

OpenBBS-compatible clients differ from proprietary clients in several key ways.

**Cross-network compatibility**: OpenBBS clients connect to any compliant BBS, allowing users to maintain a single application for multiple networks. Proprietary clients are network-specific.

**Feature availability**: Proprietary clients often include features beyond the OpenBBS standard, such as integrated media playback, cloud storage, and algorithmic feeds. OpenBBS clients access these services through basic interfaces or not at all.

**Resource usage**: OpenBBS clients are typically lighter weight, requiring less memory and processing power. Proprietary clients often include additional features that increase resource demands.

**Customization**: OpenBBS clients offer Extension APIs for customization, while proprietary clients control their own feature sets and may not support third-party additions.

**Philosophy**: OpenBBS emphasizes interoperability and user choice, while proprietary clients optimize for deep integration with their corresponding network.

## Limitations and Criticisms

Despite broad adoption, OpenBBS has faced criticism.

**Feature lag**: Proprietary features often appear years before becoming available through OpenBBS. PortalHub's Hub Feed, for example, required years of development before OpenBBS clients received adequate support.

**Incomplete implementations**: Some networks offer OpenBBS support but limit functionality, creating a false sense of compatibility. Users may discover missing features only after signing up.

**Security concerns**: The Extension API has been criticized for enabling malicious plugins. Several instances of extension-based account compromise have occurred, though improved sandboxing has addressed many concerns.

**Visual inconsistency**: While the UI Component Library specifies functionality, it does not mandate appearance. Clients vary widely in visual design, creating inconsistent user experiences across applications.

**Rate of evolution**: The OpenBBS Alliance moves slowly, and major feature updates are infrequent. Some users feel the standard fails to keep pace with changing user expectations.

## See Also

- [BBS](/wiki/bbs)
- [NetTerminal](/wiki/netterminal)
- [BoardWalk](/wiki/boardwalk)
- [PortalHub Client](/wiki/portalhub-client)