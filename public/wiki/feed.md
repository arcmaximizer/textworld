---
title: Feed
tags: bbs, algorithmic-feed, content-discovery, portalhub, cirrusnet, yoospace
---

A **Feed** is an algorithmic content delivery system used in bulletin board system (BBS) networks to surface relevant content to users. Feeds present a personalized, continuously updated stream of posts, media, and updates drawn from across a BBS network, optimized by machine learning algorithms to maximize user engagement. The feed has become the dominant content discovery mechanism on commercial BBS networks, fundamentally changing how users discover and consume content.

## Origins and Development

The concept of the feed emerged from the limitations of traditional chronological content display. As BBS networks grew to serve millions of users, the volume of content posted daily became too vast for any individual user to manually browse. Early BBS platforms解决这个问题 by allowing users to manually subscribe to specific forums and follow specific users, but this still required significant effort to maintain.

The first major implementation of an algorithmic feed was [PortalHub](/wiki/portalhub)'s Hub Feed, introduced in 2015. The system analyzed user reading patterns, posting behavior, and social connections to surface content likely to engage each individual user. Rather than requiring users to manually subscribe to specific boards, Hub Feed presented a personalized stream of content from across the network.

## How Feeds Work

Modern algorithmic feeds use a multi-stage recommendation system:

1. **Content gathering**: The system collects potential posts from across the network, including content from followed users, trending communities, and recommended sources
2. **Feature extraction**: Machine learning models analyze each post for topics, engagement patterns, author reputation, and content quality signals
3. **User modeling**: The algorithm builds a profile of each user's interests based on their reading history, interactions, and explicit preferences
4. **Scoring and ranking**: Posts are scored based on relevance to the user, with additional factors for recency, popularity, and diversity
5. **Filtering**: User-defined filters remove content from blocked users or unwanted topics
6. **Presentation**: The final ranked list is presented to the user in the feed interface

The system continuously updates its models based on user feedback signals including clicks, likes, shares, and time spent reading.

## Major Implementations

### Hub Feed

[Hub Feed](/wiki/hub-feed) is [PortalHub](/wiki/portalhub)'s algorithmic content feed system, designed to surface relevant content from the network's billions of posts. Introduced in 2015, Hub Feed uses machine learning to personalize content recommendations for each user based on their activity, connections, and stated interests. It serves as PortalHub's primary content discovery mechanism and has become integral to the user experience.

Hub Feed was the first major feed system to achieve widespread adoption, establishing the template that other networks would eventually emulate.

### CirrusNet Feed

[CirrusNet](/wiki/cirrusnet) initially resisted the feed model, maintaining that users should discover content through community organization rather than algorithmic curation. However, by 2018, CirrusNet introduced a more limited feed system that emphasizes chronological content from followed communities while still incorporating some algorithmic recommendation features.

### YooSpace Feed

[YooSpace](/wiki/yoospace) developed its own feed system optimized for mobile consumption, with particular emphasis on short-form video content and real-time trending posts. The YooSpace feed integrates heavily with the platform's streaming and entertainment services.

## Impact on Content Discovery

The feed has fundamentally changed content discovery on BBS networks:

- **Reduced friction**: Users no longer need to actively seek out content; relevant posts appear automatically in their feed
- **Increased engagement**: Feeds maximize time spent on platform by continuously surfacing content matched to user interests
- **Democratized visibility**: Algorithm-based distribution can surface content from lesser-known creators to wider audiences
- **Shifted creator dynamics**: Content creators now optimize for algorithmic relevance rather than community subscription

## Controversies

Feeds have faced significant criticism since their introduction:

- **Filter bubble concerns**: Critics argue that algorithmic curation may create echo chambers by predominantly showing content that aligns with existing views
- **Engagement optimization**: Some worry the system optimizes for engagement metrics rather than content quality
- **Opacity**: The closed nature of feed algorithms makes it difficult for users to understand why specific content appears
- **Manipulation risks**: Feed systems can be vulnerable to manipulation by coordinated groups seeking to amplify specific content

Commercial networks have responded to these criticisms by adding features like user controls, diversity options, and transparency tools, though debates about feed ethics continue.

## Alternatives to Algorithmic Feeds

Not all BBS networks use algorithmic feeds. Some alternatives include:

- **Chronological feeds**: Displaying content in order of posting time from followed sources
- **Community-organized feeds**: Surfacing content based on community membership and moderation
- **Manual curation**: Human editors selecting content for featured positions
- **Hybrid systems**: Combining algorithmic elements with user-controlled discovery

These alternatives appeal to users who prefer greater control over their content discovery experience.