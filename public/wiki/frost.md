---
title: Frost
tags: openbbs-client, mobile, bbs-software
---

**Frost** is a mobile-first [OpenBBS](/wiki/openbbs) client designed specifically for smartphones and tablets. Developed by Frost Mobile Inc. and first released in 2016, it has become the go-to choice for users who primarily access [BBS](/wiki/bbs) networks from mobile devices. The application emphasizes touch-friendly design, offline capabilities, and a streamlined interface optimized for smaller screens.

## History

Frost Mobile Inc. was founded in 2015 by mobile developers who recognized that existing OpenBBS clients were designed primarily for desktop use and offered poor mobile experiences. The founding team conducted extensive user research to understand how mobile users wanted to interact with BBS content differently than desktop users.

The initial iOS version launched in March 2016, followed by Android in July of the same year. Early versions focused on core functionality—reading and posting messages, managing threads, and basic account management. The reception was positive, with users appreciating the native mobile experience compared to web-based alternatives.

Growth accelerated after the release of version 2.0 in 2018, which added offline capabilities and improved synchronization. This version also introduced Frost's signature feature: the swipe-based navigation system that became a defining characteristic of the client. By 2020, Frost had surpassed [NetTerminal](/wiki/netterminal) in mobile Active User Days.

## Design Philosophy

Frost's design philosophy centers on mobile-first principles:

- **Touch optimization**: All interface elements sized for finger interaction
- **Offline-first**: Core functionality works without internet connection
- **Minimal friction**: Quick actions with minimal steps
- **Context-aware**: Features adapt to current task and network conditions
- **Battery conscious**: Efficient resource usage for all-day operation

The client deliberately omits features that don't translate well to mobile, preferring focused functionality over feature bloat.

## Features

Frost includes comprehensive OpenBBS support optimized for mobile:

- **Swipe navigation**: Intuitive gesture-based interface for thread and message navigation
- **Offline reading**: Download threads for access without connectivity
- **Background sync**: Automatically download new content when online
- **Push notifications**: Alerts for replies, mentions, and important messages
- **Quick compose**: Rapid posting from any screen
- **Media handling**: Optimized image and video viewing
- **Multiple accounts**: Support for numerous BBS network accounts
- **Dark mode**: System-aware and manual theme options

## Platform Support

Frost is available on:

- **iOS**: iPhone and iPad, requires iOS 14 or later
- **Android**: Phones and tablets, requires Android 8 or later
- **Desktop companion**: Limited Windows and macOS support

The company offers a premium subscription at $3/month that removes ads and adds advanced features like unlimited offline storage.

## Technical Implementation

Frost uses a native implementation for each platform rather than cross-platform frameworks, resulting in optimized performance and platform-appropriate behavior. The client implements the full OpenBBS Protocol specification and includes custom optimizations for mobile networks.

Offline capabilities work by maintaining a local database that syncs changes when connectivity is available. The synchronization system is designed to handle intermittent connections gracefully.

## Community and Reception

Frost has built a loyal user base among mobile-first BBS users. The client consistently ranks highly in user satisfaction surveys for mobile OpenBBS clients. Users praise the intuitive interface and reliable offline functionality.

Criticism includes the lack of advanced features found in desktop clients, such as extensive customization options and plugin support. Some users also express frustration with the premium subscription model for full functionality.

## Competitive Position

Frost competes primarily with:
- [NetTerminal](/wiki/netterminal) - Desktop-focused client with mobile companion app
- [BoardWalk](/wiki/boardwalk) - Commercial client with mobile support
- Network-specific clients like [PortalHub Client](/wiki/portalhub-client)

Frost differentiates through its dedicated mobile focus and optimized experience.

## See Also

- [OpenBBS](/wiki/openbbs) - Standard Frost implements
- [NetTerminal](/wiki/netterminal) - Popular cross-platform client
- [BoardWalk](/wiki/boardwalk) - Commercial alternative
- [PortalHub](/wiki/portalhub) - Major network often accessed via Frost

## References