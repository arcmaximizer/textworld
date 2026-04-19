---
title: Namespace Provider
tags: namespace, provider, ccnp, registration, infrastructure
---

A **Namespace Provider** (NP) is an organization that maintains authoritative control over a portion of the global [CCNP](/wiki/ccnp) content namespace and provides delegation services to individuals and organizations. Namespace providers function as the registrars of the CCNP ecosystem, enabling users to obtain personal namespaces under which they can publish, manage, and control content.

## Role in the CCNP Ecosystem

Namespace providers occupy a critical position in the CCNP infrastructure. They serve as the bridge between the global namespace hierarchy and end users who wish to publish content. Their primary responsibilities include:

- **Namespace Delegation** — Assigning unique namespace segments to registered users
- **Resolution Services** — Maintaining authoritative records that enable content discovery
- **Identity Verification** — Verifying the identity of namespace holders
- **Namespace Transfer** — Facilitating namespace transfers between parties

## How Namespace Providers Work

### Registration

Users request namespaces through the namespace provider's registration interface. The provider verifies the requested namespace is available, collects user identification information, and creates the namespace segment in the global [CCNP namespace](/wiki/namespace) hierarchy.

For example, when a user "jordan" registers with "example" provider, the provider creates the delegation `/net.example.jordan/`, giving the user complete control over that namespace segment.

### Resolution Infrastructure

Namespace providers maintain resolution records that enable the broader network to locate content within their delegated namespaces. When another userrequests content like `/net.example.jordan/blog/`, the provider's resolution infrastructure provides the delivery paths necessary to retrieve that content.

### Identity and Authentication

Providers verify the identity of namespace holders through various mechanisms, including email verification, cryptographic key registration, and in some cases, real-world identity verification. This identity information enables cryptographic signing of content, allowing verification that content was published by the legitimate namespace holder.

## Major Namespace Providers

The CCNP ecosystem includes several major namespace providers:

- **DomainRoot** — One of the largest providers, offering both free and premium namespaces
- **NameSpaceNet** — Specializes in identity-focused namespaces with enhanced verification
- **GlobalName Authority** — Provides enterprise-grade namespaces with corporate verification
- **OpenName Registry** — Community-driven provider with open registration

Many [Internet Service Providers](/wiki/isps) and [personal server](/wiki/personal-servers) providers also offer namespace services as part of their connectivity packages.

## Comparison to DNS Registrars

Namespace providers perform a function analogous to traditional DNS registrars, but with important differences. In the legacy DNS system, domain registrars merely reserved names and maintained administrative contact information. Namespace providers, by contrast, maintain active resolution infrastructure and serve as ongoing identity authorities for their namespace segments.

This deeper involvement reflects CCNP's content-centric philosophy—namespace holders are not merely administrative contacts but are considered responsible for the integrity and availability of content within their namespaces.

## Pricing and Business Models

Namespace providers employ various business models:

- **Free Tier** — Basic namespaces with limited storage and features
- **Premium Namespaces** — Enhanced features, larger storage, priority support
- **Enterprise Packages** — Corporate verification, bulk namespaces, SLA guarantees
- **Reseller Programs** — Enabling downstream registrars to offer namespaces

## Criticism and Alternatives

Namespace providers have faced criticism for creating centralized authority within CCNP's otherwise distributed architecture. Critics argue that the provider model enables surveillance and creates potential chokepoints for content control.

Alternatives include:

- **Self-Hosted Namespaces** — Users running their own [personal servers](/wiki/personal-servers) and operating namespaces independently
- **Decentralized Registries** — Community-operated namespace authorities without commercial interests
- **Blockchain Registries** — Experimental systems using distributed ledger technology for namespace management

## See Also

- [CCNP](/wiki/ccnp) — Content Centric Network Protocol
- [CCNP Namespace](/wiki/namespace) — Personal namespace structure
- [Personal Servers](/wiki/personal-servers) — User-controlled infrastructure
- [Name Resolution](/wiki/name-resolution) — Content resolution in CCNP