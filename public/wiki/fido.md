---
title: FidoNet
tags: fido, networking, protocol, bbs, history
---

**FidoNet** is a decentralized computer network that interconnects bulletin board systems ([BBS](/wiki/bbs)) for the exchange of electronic mail and discussion forum messages. Established in 1984, FidoNet was the first widely adopted BBS networking protocol, enablingmessage exchange between otherwise isolated BBS systems and demonstrating the potential for global computer-mediated communication. While FidoNet has been largely superseded by modern networking protocols, its influence on the development of networked communication systems remains significant.

## Historical Context

FidoNet was founded in 1984 by Tom Jennings and Jon Jarlow, who operated the CBBS in San Francisco. Frustrated by the isolation of individual BBS systems—which could only communicate with users who directly dialed into them—Jennings and Jarlow developed a simple protocol for exchanging messages between BBS systems operating on dial-up telephone networks. The name "FidoNet" was chosen as a reference to the Latin word for faithful or loyal, reflecting the commitment of network participants to mutual cooperation.

The initial FidoNet network comprised a small number of BBS systems concentrated in the San Francisco Bay Area. However, the fundamental utility of networked message exchange rapidly attracted additional participants, and by the end of 1985, FidoNet had expanded to encompass over 100 BBS systems across the United States and Canada. The network's simple hierarchical structure—organized into zones, regions, and individual nodes—enabled scalable growth while maintaining manageable coordination requirements.

## Network Architecture

FidoNet operated through a hierarchical system of nodes that exchanged messages according to scheduled connections. Each BBS system participating in FidoNet operated as a node, with designated parent nodes responsible for gathering messages from child nodes and forwarding them toward their destinations. This tree-based topology enabled efficient message routing without requiring direct connections between all participating systems.

The FidoNet protocol defined several message types optimized for the network's characteristics. NetMail provided point-to-point message delivery between individual users, with addressing based on node numbers and optional high-level domain names. Echomail enabled broadcast to discussion groups called "echoes," replicating messages to all nodes participating in a particular echo. The echo mechanism allowed discussion forums to span multiple BBS systems, creating the first geographically distributedBBS communities.

Nodes connected according to schedules that typically involved overnight phone calls when telephone rates were lowest. File attachmentsincluding complete message packs were transferred during these connections, with the receiving node responsible for unpacking messages and routing relevant content to local users or further network connections. The batch-oriented nature of FidoNet connections distinguished it from real-time networking protocols, introducing delays of hours or days for intercontinental message delivery.

## Cultural Significance

FidoNet played a crucial role in establishing the cultural norms of networked community participation. Discussion echoes were organized around topics ranging from computer programming to politics to science fiction, and participants developed sophisticated practices for managing community discussion—including moderation, crossposting, and the resolution of disputes between participants from different regional networks.

The network also fostered innovations in governance and coordination. The FidoNet Policy Board established standards and resolved disputes, while regional coordinators managed network operations within their areas of responsibility. This distributed governance model demonstrated that decentralized networks could establish effective coordination mechanisms without centralized authority—an influential concept for later developments in distributed systems.

FidoNet's success inspired numerous competing and complementary networking protocols, including Usenet, which adopted similar message echoing concepts for university computer networks, and various commercial BBS networking services that attempted to commercialize the FidoNet model. The FIDONET trademark was eventually acquired by Solara Corporation in 1998, and the network officially ceased operations in the early 2000s.

## Legacy

FidoNet's influence extends to numerous aspects of modern networked communication. The echo mechanism pioneered the concept of distributed discussion forums that would later be implemented in web-based systems and eventually modern [Forum](/wiki/forum) platforms. The hierarchical addressing model anticipated content-centric networking approaches, while the network's governance practices established precedents for decentralized community coordination.

In the context of the modern BBS ecosystem, FidoNet represents an important precursor that demonstrated the viability of networked BBS communication. Contemporary [Mobile BBS](/wiki/mobile-bbs) platforms build upon the foundational concepts FidoNet established—including message echoing, hierarchical routing, and distributed governance—while leveraging more sophisticated networking protocols to deliver real-time communication experiences that FidoNet's batch-oriented architecture could not support.