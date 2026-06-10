// CompTIA Network+ N10-009 study bank.
// Each mode is an array of [left, right] pairs.
// Items lean on the published N10-009 objectives.

const BANK = {
  terms: {
    title: "Term ↔ Definition",
    leftLabel: "Term",
    rightLabel: "Definition",
    pairs: [
      ["DHCP", "Dynamically assigns IP addresses, masks, gateways, and DNS to clients"],
      ["DNS", "Resolves human-readable names to IP addresses"],
      ["NAT", "Translates private IPs to a public IP for internet access"],
      ["VLAN", "Logical Layer 2 segmentation of a switch into separate broadcast domains"],
      ["ARP", "Resolves an IPv4 address to a MAC address on the local segment"],
      ["NDP", "IPv6 equivalent of ARP — neighbor and router discovery"],
      ["MTU", "Largest frame size that can be sent without fragmentation"],
      ["MPLS", "Label-switched WAN technology used by carriers for traffic engineering"],
      ["SD-WAN", "Software-defined overlay that steers WAN traffic across multiple transports"],
      ["VPN", "Encrypted tunnel that extends a private network across a public one"],
      ["802.1X", "Port-based network access control with an authenticator and RADIUS server"],
      ["RADIUS", "AAA protocol commonly used for Wi-Fi and VPN authentication (UDP 1812)"],
      ["TACACS+", "Cisco AAA protocol that separates authn/authz/accounting (TCP 49)"],
      ["SNMP", "Polls device metrics and sends traps from agents to a manager"],
      ["Syslog", "Standard for forwarding event log messages to a collector"],
      ["NetFlow", "Flow-based telemetry that records who talked to whom and how much"],
      ["QoS", "Classifies and prioritizes traffic to protect latency-sensitive flows"],
      ["STP", "Prevents Layer 2 loops by blocking redundant switch links"],
      ["LACP", "Bundles multiple physical links into one logical port-channel"],
      ["BGP", "Path-vector routing protocol that runs the public internet"],
      ["OSPF", "Link-state interior gateway protocol that uses areas and Dijkstra"],
      ["EIGRP", "Cisco hybrid IGP using DUAL and composite metrics"],
      ["FHRP", "First-hop redundancy (HSRP/VRRP/GLBP) so hosts survive a gateway failure"],
      ["Jumbo frame", "Ethernet frame larger than 1500 bytes — commonly 9000 for storage"],
      ["Split horizon", "Routing loop-prevention rule: don't advertise a route back out the interface it came in on"]
    ]
  },

  ports: {
    title: "Port ↔ Protocol",
    leftLabel: "Port",
    rightLabel: "Protocol / Service",
    pairs: [
      ["20 / 21 (TCP)", "FTP — data / control"],
      ["22 (TCP)", "SSH / SCP / SFTP"],
      ["23 (TCP)", "Telnet"],
      ["25 (TCP)", "SMTP"],
      ["53 (TCP/UDP)", "DNS"],
      ["67 / 68 (UDP)", "DHCP server / client"],
      ["69 (UDP)", "TFTP"],
      ["80 (TCP)", "HTTP"],
      ["110 (TCP)", "POP3"],
      ["123 (UDP)", "NTP"],
      ["143 (TCP)", "IMAP"],
      ["161 / 162 (UDP)", "SNMP / SNMP trap"],
      ["389 (TCP/UDP)", "LDAP"],
      ["443 (TCP)", "HTTPS"],
      ["445 (TCP)", "SMB"],
      ["514 (UDP)", "Syslog"],
      ["587 (TCP)", "SMTP submission (TLS)"],
      ["636 (TCP)", "LDAPS"],
      ["993 (TCP)", "IMAPS"],
      ["995 (TCP)", "POP3S"],
      ["1433 (TCP)", "Microsoft SQL Server"],
      ["1812 / 1813 (UDP)", "RADIUS auth / accounting"],
      ["3306 (TCP)", "MySQL"],
      ["3389 (TCP)", "RDP"],
      ["5060 / 5061", "SIP / SIP-TLS"]
    ]
  },

  osi: {
    title: "OSI Layer ↔ Protocol or Device",
    leftLabel: "Layer",
    rightLabel: "Protocol / Device",
    pairs: [
      ["L1 — Physical", "Cables, hubs, repeaters, RJ45, SFP"],
      ["L2 — Data Link", "Switch, MAC address, Ethernet frame, ARP"],
      ["L3 — Network", "Router, IPv4/IPv6, ICMP, OSPF, BGP"],
      ["L4 — Transport", "TCP, UDP, port numbers, sequence/ACK"],
      ["L5 — Session", "NetBIOS, RPC, session establishment / teardown"],
      ["L6 — Presentation", "TLS/SSL encoding, JPEG, ASCII, encryption format"],
      ["L7 — Application", "HTTP, DNS, SMTP, SSH, DHCP — user-facing services"],
      ["Layer 2 broadcast domain", "Bounded by a router or VLAN boundary"],
      ["Layer 3 device", "Forwards packets between subnets using a routing table"],
      ["Layer 4 segmentation", "Breaks application data into segments with TCP/UDP headers"],
      ["Multilayer switch", "Performs both L2 switching and L3 routing in hardware"],
      ["Firewall (stateful)", "Operates L3–L4, tracks connection state in a flow table"],
      ["NGFW / WAF", "L7-aware filtering — inspects application payloads"],
      ["Load balancer (L4)", "Distributes traffic by IP and port, no payload inspection"],
      ["Load balancer (L7)", "Distributes by URL, host header, cookie — inspects HTTP"],
      ["Wireless AP", "Bridges wireless clients onto a wired L2 segment"]
    ]
  },

  cables: {
    title: "Cable / Connector ↔ Use Case",
    leftLabel: "Cable / Connector",
    rightLabel: "Typical Use",
    pairs: [
      ["Cat5e UTP", "1 Gbps up to 100 m — baseline office drops"],
      ["Cat6 UTP", "1 Gbps to 100 m, 10 Gbps to ~55 m"],
      ["Cat6a UTP", "10GBASE-T up to 100 m — modern high-speed copper"],
      ["Cat7 / Cat8", "Shielded, short-distance 25/40 Gbps — data-center top-of-rack"],
      ["Coaxial (RG-6)", "Cable TV / cable broadband drops, satellite"],
      ["Coaxial (RG-59)", "Legacy analog video, CCTV"],
      ["Multimode fiber (OM3/OM4)", "Short-reach data-center runs — 850 nm, hundreds of meters"],
      ["Single-mode fiber (OS2)", "Long-reach campus / WAN — 1310/1550 nm, tens of kilometers"],
      ["DAC (twinax)", "Top-of-rack to server, < 7 m, no transceiver needed"],
      ["AOC", "Active optical cable — longer rack-to-rack with built-in optics"],
      ["RJ45", "Twisted-pair Ethernet termination"],
      ["RJ11", "Analog phone line / POTS"],
      ["LC connector", "Small-form-factor fiber — most common in SFP/SFP+"],
      ["SC connector", "Square push-pull fiber connector — older patch panels"],
      ["ST connector", "Bayonet-style fiber connector — legacy multimode"],
      ["F-type", "Threaded coax connector — cable modem, TV"],
      ["BNC", "Bayonet coax connector — SDI video, legacy 10BASE2"],
      ["SFP / SFP+", "Hot-swappable transceiver — 1 G / 10 G fiber or copper"],
      ["QSFP+ / QSFP28", "40 G / 100 G transceiver for data-center uplinks"],
      ["Plenum-rated jacket", "Required in air-handling spaces (drop ceilings, HVAC return)"]
    ]
  }
};
