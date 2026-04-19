# CCNP (Content Centric Network Protocol)

Developed by PARC in late 1980s, standardized by 1993. Fundamental difference from HTTP:

- Addresses *content*, not *locations*
- Every piece of data has unique, content-derived identifier (content name)
- Content name stays stable regardless of where data is stored

## Content Names

- Hierarchical, variable-length identifiers derived from content via cryptographic hash
- Examples:
  - `ccnp://journals.net/tech/2024/deep-learning-advances/v1.3`
  - `ccnp://img.photostream.net/user/alex/mountains/2024/ IMG_HASH`
- Hash ensures integrity—tampering produces different name

## Routing

- CCNP routers forward based on content names, not IP addresses
- Client broadcasts Interest packet describing content name
- Any node with matching content can respond
- Enables:
  - In-network caching (content served by any intermediate node)
  - Source independence (doesn't need to originate from specific server)
  - Automatic replication (popular content spreads naturally)

## Transport

- Operates alongside TCP and UDP, not replacing them
- CCNP/TCP: reliable delivery for applications, documents
- CCNP/UDP: low-latency for streaming, live feeds
- Most traffic uses TCP; UDP for latency-sensitive apps

## Namespaces

- Every user gets personal namespace
- Structure:
  - `ccnp://username.namespace/`
  - `ccnp://username.namespace/blog/`
  - `ccnp://username.namespace/projects/`
- Can delegate publishing rights to others

## Ecosystem

### Namespace Providers

- ISPs and specialized providers offer namespace hosting
- $5-20/month gives you:
  - Unique namespace (e.g., `username.provider.net`)
  - DNS-like resolution
  - Storage allocation (1-50GB)
  - Bandwidth quotas
- Providers: NamespaceOne, DirectLink, HostSpace

### Content Resolution

- Request `ccnp://example.net/article` routes to authoritative namespace server
- Server resolves to current storage location and serves content

### Security

- Integrity: content names derived from content hashes
- Signature verification: publishers sign, consumers verify
- Namespace delegation: revocable, granular publishing rights
- No TLS equivalent—authentication built into protocol

## Limitations

- No streaming: request-response only; real-time needs separate protocols
- No state: stateless; sessions require app-layer handling
- Privacy: content names are public; private content needs app-layer encryption
- Discovery: no built-in search; needs external mechanisms (search BBSs, directories)