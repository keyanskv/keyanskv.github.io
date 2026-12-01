---
title: "Introduction to Computer Networking"
slug: "introduction-to-networking"
description: "Understand OSI and TCP/IP models, IP addressing, subnetting basics, DNS resolution, TCP three-way handshakes, and essential diagnostic tools."
date: "2026-11-24"
updated: "2026-11-27"
category: "Networking"
tags:
  - Networking
  - Protocols
  - TCP-IP
  - DNS
  - Cybersecurity
featured: false
published: true
author: "Keyan"
---

Computer networking is the connective tissue of the modern digital world. Whether you are deploying scalable cloud applications, administering Linux servers, configuring firewalls, or conducting cybersecurity vulnerability research, a solid grasp of foundational networking concepts is indispensable.

In this guide, we demystify how computers exchange data across the internet by exploring the OSI model, IP addressing, TCP handshakes, DNS resolution, and hands-on diagnostic terminal utilities.

---

## 1. Network Layer Models: OSI vs. TCP/IP

To standardize how heterogeneous hardware and software communicate, networking relies on abstraction layers where each layer performs a distinct role and hands data to adjacent layers via **encapsulation**.

### The 7 Layers of the OSI Reference Model

| Layer | Name | Primary Protocol / Data Unit | Key Function |
|---|---|---|---|
| **7** | **Application** | HTTP, HTTPS, SSH, DNS | User-facing application protocols |
| **6** | **Presentation** | TLS, SSL, JPEG, ASCII | Encryption, formatting, serialization |
| **5** | **Session** | RPC, NetBIOS | Session establishment and state maintenance |
| **4** | **Transport** | TCP, UDP (Segments / Datagrams) | End-to-end communication, reliability, ports |
| **3** | **Network** | IP, ICMP, ARP (Packets) | Logical addressing, routing across networks |
| **2** | **Data Link** | Ethernet, Wi-Fi (Frames) | Physical addressing via MAC addresses, switching |
| **1** | **Physical** | Bits (Signals, Cables, Fiber) | Physical electrical, optical, and radio signals |

In actual production implementations, the simpler **TCP/IP Model** is used:
1. Application Layer (OSI 5–7)
2. Transport Layer (OSI 4)
3. Internet Layer (OSI 3)
4. Network Access Layer (OSI 1–2)

---

## 2. IP Addressing and Subnetting Basics

Every device attached to an IP network possesses a logical identifier: an **IP Address**.

### IPv4 vs. IPv6
- **IPv4**: 32-bit numerical address expressed in dotted-decimal format (e.g., `192.168.1.50`). Offers roughly 4.3 billion possible unique addresses.
- **IPv6**: 128-bit hexadecimal address (e.g., `2001:0db8:85a3:0000:0000:8a2e:0370:7334`). Created to permanently resolve IPv4 address exhaustion.

### Private vs. Public Addresses (RFC 1918)
Private networks utilize reserved address spaces that are not directly routable on the public internet:
- `10.0.0.0` to `10.255.255.255` (Class A)
- `172.16.0.0` to `172.31.255.255` (Class B)
- `192.168.0.0` to `192.168.255.255` (Class C, standard home routers)

Devices on private subnets reach the outside internet through **Network Address Translation (NAT)** performed by their gateway router.

---

## 3. Transport Layer: TCP vs. UDP

At Layer 4, data delivery generally picks one of two fundamental protocols depending on whether reliability or low latency is preferred.

### TCP (Transmission Control Protocol)
- **Connection-Oriented**: Establishes a session before transmitting data.
- **Reliable**: Guarantees delivery via packet acknowledgments (ACKs) and sequence numbers.
- **Ordered**: Packets arriving out of order are reassembled correctly.
- *Use cases*: Web browsing (HTTP/HTTPS), email (SMTP/IMAP), file transfer (SFTP).

#### The TCP Three-Way Handshake
Before any data payload is sent, client and server synchronize states:

1. **SYN**: Client sends a SYN packet with an initial sequence number ($ISN_c$).
2. **SYN-ACK**: Server responds with a SYN-ACK, acknowledging the client's number ($ACK = ISN_c + 1$) and offering its own sequence number ($ISN_s$).
3. **ACK**: Client sends an ACK back to the server ($ACK = ISN_s + 1$). The socket connection is now `ESTABLISHED`.

### UDP (User Datagram Protocol)
- **Connectionless**: Sends datagrams immediately without handshake overhead.
- **No Guarantees**: Does not check if packets arrive or retry dropped packets.
- **Ultra-low Latency**: Ideal for time-sensitive streams.
- *Use cases*: DNS lookups, VoIP audio, live multiplayer gaming, video conferencing.

---

## 4. DNS: The Internet's Phonebook

Humans remember domain names like `keyanskv.github.io`, but network routing hardware requires IP addresses. The **Domain Name System (DNS)** translates human-readable hostnames into IP addresses.

### The Resolution Chain:
1. Browser checks local cache.
2. Operating system queries the configured recursive resolver (e.g., `1.1.1.1` or `8.8.8.8`).
3. Recursive resolver queries the **Root DNS Server** (`.`).
4. Root directs to the **Top-Level Domain (TLD) Server** (`.io`).
5. TLD directs to the domain's **Authoritative Name Server**.
6. The Authoritative Server returns the target `A` or `AAAA` record.

---

## 5. Practical Network Troubleshooting Commands

When troubleshooting network connectivity or diagnosing latency issues on Linux systems, the following command-line tools are essential:

### 1. Checking Local IP and Interface Configuration
```bash
# View active network interfaces, IP addresses, and MAC addresses
ip addr show
```

### 2. Testing End-to-End ICMP Reachability
```bash
# Send 4 echo request packets to verify network connectivity
ping -c 4 1.1.1.1
```

### 3. Tracing Packet Paths with Traceroute
```bash
# Trace the intermediate routers (hops) between your machine and the destination
traceroute -n 8.8.8.8
```

### 4. Querying DNS Records with `dig`
```bash
# Perform a DNS lookup for an A record
dig github.com +short

# Query a specific DNS resolver directly
dig @1.1.1.1 google.com
```

### 5. Inspecting Open Sockets and Listening Ports
```bash
# Show listening TCP (-t) and UDP (-u) ports with process names (-p) numerically (-n)
sudo ss -tulpn
```

### 6. Testing HTTP/HTTPS Endpoints
```bash
# Inspect HTTP response headers and status codes
curl -I https://keyanskv.github.io/
```

---

## Conclusion

Understanding network models, packet encapsulation, IP routing, and diagnostic tools equips you to troubleshoot connection timeouts, configure reverse proxies, harden firewall policies, and build robust networked software architectures.
