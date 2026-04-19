---
title: URL
tags: url, http, web, addressing, protocol
---

A **Uniform Resource Locator** (URL) is a reference to a specific network resource that specifies its location and access method. In the HTTP world—the era of the World Wide Web that preceded the content-centric networking paradigm—URLs served as the fundamental addressing mechanism for retrieving content from web servers. Today, URLs exist primarily for legacy compatibility and interoperability with archived web content, while the modern BBS ecosystem relies on [Content Name](/wiki/content-name)-based addressing through [CCNP](/wiki/ccnp).

## Structure and Syntax

A URL comprises several components that together identify a specific resource and specify how to retrieve it. The general format follows `scheme://hostname/path?query#fragment`, though different resource types support different combinations of these components.

The **scheme** indicates the access protocol or resource type—for example, `http` or `https` for web resources, `ftp` for file transfer, or `mailto` for email addresses. The scheme determines how the URL should be interpreted and what protocol should be used to retrieve the referenced resource.

The **hostname** identifies the specific server hosting the resource, following Domain Name System (DNS) conventions for translating human-readable names to network addresses. For example, in `https://example.com/path/to/resource`, the hostname is `example.com`. The hostname maps to one or more IP addresses through DNS resolution, which ties the URL to specific network infrastructure.

The **path** identifies the specific resource within the server's namespace, typically following a hierarchical directory structure. The path `/wiki/mobile-network` on a wiki server identifies a specific page about mobile networking. The interpretation of paths depends on the specific server implementation and may not correspond to any physical file arrangement.

The **query** component, when present, provides parameters for dynamic content generation. Web servers commonly use query strings to generate personalized content or search results, with parameters encoded in key-value notation following a question mark.

## URLs in the HTTP World

URLs emerged from the World Wide Web, developed at CERN in 1989 by Tim Berners-Lee as a means for sharing research documents among scientists. The web was built on a client-server model in which web browsers retrieved specific pages from web servers, with URLs serving as the addressing mechanism that connected users to the content they sought.

The URL model tied content to location. A URL like `http://example.com/articles/mobile-bbs` identified both the server (`example.com`) and the specific resource (`/articles/mobile-bbs`) on that server. If the resource moved to a different server or was assigned a different path, all existing links to that content would break—a fundamental limitation of location-based addressing.

HTTP URLs supported several variations as the web evolved. The `https` scheme added Transport Layer Security encryption, becoming standard for sensitive content as security concerns grew. Relative URLs enabled links within a single domain to omit redundant hostname information, simplifying authoring and enabling server migrations.

## URLs and Content Names

The rise of Content Centric Network Protocol (CCNP) introduced an alternative addressing paradigm that addressed fundamental limitations of URL-based content retrieval. Where URLs identify locations, [Content Names](/wiki/content-name) identify content itself—a conceptual shift that enables efficient caching, replication, and retrieval regardless of physical infrastructure.

Content names include organizational identifiers that map to publishers rather than servers, and content identifiers that specify particular resources. A content name like `/example/publications/mobile-bbs` identifies a specific resource without reference to any particular server. Publishers can replicate content across multiple servers, cache it at edge locations, or move it between infrastructure without invalidating existing references.

Modern applications and platforms have largely transitioned to content-centric addressing for new content. However, URLs remain essential for accessing the substantial archive of legacy web content that continues to exist on servers maintained for historical access. Web archives, digital libraries, and institutional repositories maintain HTTP infrastructure to preserve this content, with URLs serving as the stable identifiers that connect users to archived materials.

## URLs in the Modern Context

In the contemporary [Mobile BBS](/wiki/mobile-bbs) ecosystem, URLs appear primarily in legacy contexts. Historical links from the web era may reference archived content, requiring URL resolution to access preserved materials. Some institutional systems continue to maintain web interfaces for compatibility with legacy applications or access to preserved datasets.

The practical use of URLs has diminished as content-centric addressing has become universal. Most modern BBS platforms exclusively use content names for addressing, and applications automatically translate URLs to content names where legacy references are encountered. User-facing interfaces generally hide URL syntax entirely, presenting users with human-readable content names or display names rather than technical addressing details.