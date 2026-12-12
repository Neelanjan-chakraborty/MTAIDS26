---
id: "a5fe1e6ba189"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_4"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Gandhinagar)/NSF_Notes/NSF_Unit_4.pdf"
file_name: "NSF_Unit_4.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_4.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_4.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_4.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 25
chars: 18812
extraction: "pdf-text+ocr"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_4

## Page 1

Unit 4

Wireless Network Security

## Page 2

Wireless Network Security:
Best Practices and Protocols

Explore the essential 802.11 protocols, authentication methods, and

encryption standards that form the foundation of robust wireless

network security. Dive into the vulnerabilities, attacks, and

countermeasures to safeguard your wireless infrastructure.

## Page 3

IEEE 802.11 is a set of protocols and standards for executing WLAN
(wireless local area network) computer communication in the 5, 3.6, and
2.4 GHz frequency bands.
They're made and maintained by the IEEE 802 or the IEEE LAN/MAN
Standards Committee. IEEE 802.11-2007 is the latest base version of this
standard. What's more, the 802.11 family is composed of a volume of
airborne modulation methods that utilize identical and basic protocol.
The most ubiquitous and widely used versions of this standard are the
802.11g and 802.11b protocols, which were improvements to the earliest
standard.
Meanwhile, the first wireless networking standard is the aforementioned
802.11-1997 as well. Regardless the most widely accepted one was the
802.11b, which was then followed by 802.11g and 802.11n.

## Page 4

Frame Control
It is 2 bytes long and deﬁnes type of frame and control information.
•Version: Indicates the current protocol version.
•Type: Determines the function of frame i.e. management(00), control(01) or data(10).
•Subtype: Indicates subtype of frame like 0000 for association request, 1000 for
beacon.
•To DS: When set indicates that the destination frame is for DS(distribution system).
•From DS: When set indicates frame coming from DS.
•More frag (More fragments): When set to 1 means frame is followed by other
fragments.
•Retry: If the current frame is a re-transmission of an earlier frame, this bit is set to 1.
•Power Mgmt (Power Management): It indicates the mode of a station after successful
transmission of a frame. Set to '1' ﬁeld indicates that the station goes into power-save
mode. If the ﬁeld is set to 0, the station stays active.
•More data: It is used to indicate to the receiver that a sender has more data to send
than the current frame.
•WEP: It indicates that the standard security mechanism of 802.11 is applied.
•Order: If this bit is set to 1 the received frames must be processed in strict order.

## Page 5

Duration / ID
It contains the value indicating the period of time in which the medium is
occupied (in µs).
Address 1 to 4
These ﬁelds contain standard IEEE 802 MAC addresses (48 bit each). The
meaning of each address is deﬁned by DS bits in the frame control ﬁeld.
SC (Sequence Control)
It consists of 2 sub-ﬁelds  i.e. sequence number (12 bits) and fragment
number (4 bits). Sequence number is used to ﬁlter duplicate frames.
Data
It is a variable length ﬁeld which contains information speciﬁc to individual
frames which is transferred transparently from a sender to the receiver.
CRC (Cyclic Redundancy Check)
It contains 32 bit CRC error detection sequence to ensure error free frame.

## Page 6

IEEE 802.11 –
1. It was developed in 1997.
2. Speed is about 2 Mbps (2 megabits per second)

Frequency   Maximum speed
Version       Introduced in802.11 Protocols                                                           band used       provided
●Wi-Fi stands for Wireless Fidelity, and it
is developed by an organization called            IEEE 802.11a        1999          5 GHz         54 Mbps
IEEE   (Institute   of   Electrical  and
IEEE 802.11b        1999           2.4 GHz         11 Mbps   Electronics   Engineers)   they    set
standards for the Wi-Fi system.
IEEE 802.11g        2003           2.4 GHz        54 Mbps
●Each Wi-Fi network standard has two
parameters :
Both 2.4 GHz
and 5 GHz   ○Speed                               –            IEEE 802.11n        2009                       600 Mbps
This is the data transfer rate of the network
measured in Mbps (1 megabit per second).
IEEE 802.11ac        2013          5 GHz           1.3 Gbps
○Frequency                           –
On what radio frequency, the network is carried
on. Two bands of frequency for Wi-Fi are 2.4                                             Both 2.4 GHz
IEEE 802.11ax       2019                   Up to 10 Gbps      GHz and 5 GHz. In short, it is the frequency of                                           and 5 GHz
radio wave that carries data.

## Page 7

WAP Security issues

●Wireless access points are easy to install. As a result, many individuals

within companies have taken it upon themselves to set up an authorized

access point, without informing the network administrator. Typically, these

access points are not protected, which means they can be used by an

attacker just as they can by a valid user.

●Rogue access points can also be used to lure valid users away from their

corporate network.  If an attacker can set up an access point with a

stronger signal than the valid one, the target’s computer automatically

connects to the attacker’s AP.

●When a computer connects to an access point,  it generally stores the

details of that connection locally. The next time the computer is turned on,

the wireless network card immediately looks  for the connection and

re-establishes the connection – without user intervention.

## Page 8

WLAN Authentication and Encryption

WLAN Encryption Methods
Wired Equivalent Privacy (WEP)
Wi-Fi Protected Access (WPA)
Wi-Fi Protected Access 2 (WPA2)

## Page 9

Wired Equivalent Privacy (WEP)

Features of WEP

●WEP was introduced as a part of the IEEE 802.11 standard in 1997.

●It was available for 802.11a and 802.11b devices.

●WEP uses encryption of data to make it unrecognizable to eavesdroppers.

●It uses RC4, a stream cipher, for encryption and CRC-32 checksum for confidentiality and integrity

●The two widely used standards were WEP-40 and WEP-104.

●In WEP-40, a 40 bit WEP key is concatenated with a 24 bit initialization vector, to generate a 64 bit
RC4 key.

●In WEP-104, a 104 bit WEP key is concatenated with the 24 bit initialization vector, to generate a
128 bit RC4 key.

●WEP operates at the data link and physical layer.

●It incorporates two authentication methods:
○Open System authentication
○Shared Key authentication

## Page 10

Wi-Fi Protected Access (WPA)

●WPA was initially released in 2003. The Wi-Fi Alliance defined WPA as a response to serious
weaknesses found in the WEP protocol.

●New updates and features of WPA3 include:

●256-bit Galois/Counter Mode Protocol encryption (GCMP-256);

●384-bit Hashed Message Authentication Mode (HMAC);

●256-bit Broadcast/Multicast Integrity Protocol (BIP-GMAC-256);

●an equivalent 192-bit cryptographic strength (in WPA3-EAP enterprise mode);

## Page 11

Difference between WEP and WPA

WEP                                                    WPA

WEP stands for Wired Equivalent Privacy.                               WPA stands for Wi-Fi Protected Access.

It is a security protocol for wireless networks which provides data confidentiality                   It is a security protocol which is used in securing wireless networks and designed to
comparable to a traditional wired network.                                                        replace the WEP protocol.

Wi-Fi Protected Access (WPA) was developed by the Wi-Fi Alliance in 2003 means after
 Wired Equivalent Privacy (WEP) was introduced in 1999 means before WPA.
WEP.

It provides wireless security through the use of an encryption key.                                                 It provides wireless security through the use of a password.

Data Privacy (Encryption) method is Rivest Cipher 4 (RC4) and Temporal Key Integrity
Data Privacy (Encryption) method is Rivest Cipher 4 (RC4).
Protocol (TKIP).

Authentication method in WEP is Open system authentication or shared key
Authentication method in WPA is WPA-PSK and WPA-Enterprise.
authentication.

Data integrity is provided through CRC 32.                                    Data integrity is provided through Message integrity code.

It uses 40 bit key and 24 bit random number.                                    WPA key is 256 bit key.

Key management is not provided in WEP.                             Key management is provided through 4 way handshaking mechanism.

In WEP no protection against reply attacks.                                           In WPA sequence counter is implemented for reply protection.

It is possible to deploy on current hardware infrastructure.                                          It is possible to deploy on both previous and current hardware infrastructure.

## Page 12

What is WPA2?
WPA2 has been a pivotal aspect of Wi-Fi security for many years, offering strong encryption and authentication methods to
protect wireless networks. It relies on the Advanced Encryption Standard (AES) for secure data transmission and utilizes a
speciﬁc handshake process to establish trusted connections between devices and access points. Despite its effectiveness,
WPA2 has experienced vulnerabilities such as the KRACK exploit, highlighting the necessity for a more resilient security
protocol.
Features of WPA2
 ●  Advanced Encryption Standard (AES)
○ WPA2 utilizes the Advanced Encryption Standard (AES), a highly secure encryption algorithm, to ensure robust
protection for data transmitted across wireless networks.
 ●  4-Way Handshake Authentication
○ WPA2 uses the 4-way handshake method for authentication, establishing trusted connections between devices and
access points.
 ●  Widely Supported Compatibility
○ WPA2 is widely supported across various devices and networks, with existing hardware and software often
compatible without requiring extensive updates.
 ●  Established Protocol
○ WPA2 (Wi-Fi Protected Access 2), a well-known protocol extensively used in networks globally, has consistently
provided reliable security for wireless connections.
 ●  Resistance to Brute Force Attacks
○ WPA2 incorporates mechanisms to resist brute force attacks by limiting the number of login attempts and
employing techniques such as key derivation functions to make password cracking more difﬁcult.
 ●  Robust Key Management
○ WPA2 has strong ways to manage keys. It has the pairwise transient key (PTK) and group temporal key (GTK) to
make keys for encoding and checking safely. This make s the network more se cure.

## Page 13

What is WPA3?
●WPA3 boosts Wi-Fi  security with  personalized data  encryption and advanced  authentication through techniques
like Simultaneous Authentication of Equals (SAE). Additionally, it introduces Wi-Fi Easy Connect to securely link devices with
restricted displays, thereby bolstering network security further.
●Features of WPA3
○Individualized Data Encryption
■WPA3 uses spe cial encryption for information that keeps it safe and private. Each tool and connection gets its own unique key to
lock up data. This stops hackers from ge tting your personal information.
○Simultaneous Authentication of Equals (SAE)
■WPA3 utilizes SAE, a stronger authentication method compared to the 4-way handshake used in WPA2, adding an extra layer
of security against unauthorized access.
○Enhanced Resistance to Modern Attacks
■WPA3 gives be tter security from current dange rs and weaknesses, e specially those that were very well exploite d in WPA2, like
the KRACK attack.
○Wi-Fi Easy Connect
■In the new WPA3, there is Wi-Fi Easy Connect. This make s it easy for people to link devices with small screens. Pe ople can set
up safe links with Wi-Fi Easy Conne ct without making security weak.
○Forward Secrecy
■WPA3 implements forward secrecy, ensuring that even if a hacker captures and later cracks the encryption key, they cannot
decrypt past network trafﬁc. Each session key is unique, preventing retroactive decryption of captured data.
○Protection Against Dictionary Attacks
○WPA3 strengthens protection against dictionary attacks by introducing a new mechanism that detects and blocks repeated failed
authentication attempts, making  it signiﬁcantly harder for attackers to guess passwords or passphrases through automated
methods

## Page 14

Features                         WPA3                          WPA2

Implements individualized data encryption for    Relies on the robust Advanced Encryption
Encryption
heightened security.                    Standard (AES) for encryption.

Utilizes Simultaneous Authentication of       Uses the 4-way handshake method to
Authentication
Equals (SAE) for stronger authentication.       authenticate devices and access points.

Offers enhanced resistance to modern attacks   Vulnerable to exploits like KRACK, requiring
Security
and vulnerabilities.                            additional precautions.

Method Introduces Wi-Fi Easy Connect for    Relies on traditional methods, often involving
 Provisioning
secure device provisioning.                    a pre-shared key.

Requires updates in hardware and software   Widely supported across devices, potentially
 Compatibility
for full implementation.              needing firmware updates for full support.

Still in the adoption phase, with gradual     Established protocol, already widely deployed
Implementation
integration into devices and networks.              across networks worldwide.

## Page 15

Counter Mode with Cipher Block Chaining Message Authentication Code Protocol.Extensible Authentication Protocol

## Page 16

Difference - Promiscuous vs. Monitor Mode

●Monitor mode (RFMON) enables a wireless NIC to capture packets without associating with an access point or
ad-hoc network. This is desirable in that you can choose to "monitor" a specific channel, and you never need to
transmit any packets.

●Promiscuous mode allows you to view all wireless packets on a network to which you have associated. The need
to associate means that you must have some means of authenticating yourself with an access point. In
promiscuous mode, you will not see packets until you have associated.

●In monitor mode the SSID filter mentioned above is disabled and all packets of all SSIDs from the currently
selected channel are captured.

Even in promiscuous mode, an 802.11 adapter will only supply packets to the host of the SSID the adapter has
joined. Although it can receive, at the radio level, packets on other SSIDs, it will not forward them to the host.

 Key points to remember:

 Promiscuous Mode:                                         Monitor Mode:

 • Captures  all  traffic on the network  you're
• Captures  traffic from any network  within connected to.
range, regardless of connection.
 • Needs to be associated with an access point
• Does not require association with an access
 • Useful  for  analyzing  traffic on  your own                        point.
 network.
• Primarily used for wireless network analysis
 • Can be used on both wired and wireless                  and penetration testing.
 networks.

## Page 17

Overview of 802.11 Protocols
and Standards

802.11a/b/g   1
Legacy wireless protocols with varying speeds and

frequencies.

802.11n 2
Introduced MIMO technology for increased throughput and

range.

802.11ac/ax 3
Modern protocols delivering gigabit-level wireless

connectivity.

## Page 18

Understanding WAP and WLAN Authentication
Methods

WAP (Wireless Access Point)       Authentication Methods       WLAN (Wireless LAN)

Provides wireless connectivity to                •  Open System                      The wireless network infrastructure

client devices within a network.                  •  Shared Key                              that connects clients to resources.

•  802.1X

•  PSK (Pre-Shared Key)

## Page 19

Encryption Protocols: WEP,
WPA, and WPA2

WEP (Wired Equivalent     WPA (Wi-Fi Protected
Privacy)                    Access)

Legacy encryption protocol         Improved encryption and

with known vulnerabilities.           authentication over WEP.

WPA2 (Wi-Fi Protected Access 2)

Current industry standard for wireless encryption and security.

KRACK attack                Session key negotiation

WPA and WPA2 have multiple vulnerabilities
Affects WPA2 and exploits the                                                                                               that  affect  session  key  negotiation. lead  toBeck-Tews attack                                                         four-way handshake process                                                                                       attacks  like  arbitrary  packet  decryption andTargets WPA's TKIP encryption.
to intercept data.                                                                                                    injection, and TCP connection hijacking.

## Page 20

Vulnerabilities and
Weaknesses in Encryption
Protocols

WEP Weaknesses        WPA Vulnerabilities  1                    2
Static encryption keys, IV             Potential for brute-force

(Initialization Vector) reuse,          attacks on pre-shared keys

and lack of encryption               (PSK).

integrity.

WPA2 Limitations 3
KRACK (Key Reinstallation Attacks) vulnerability discovered in

2017.

## Page 21

WLAN-Based Attacks: Types and Characteristics

Rogue Access Point                Denial of Service (DoS)           Man-in-the-Middle

Unauthorized WAP used to intercept        Disrupting WLAN availability through        Intercepting and modifying

network traﬃc.                       jamming or ﬂooding attacks.             communication between clients and

WAP.

## Page 22

Countermeasures Against
WLAN Attacks

Firewall                         Encryption

Implement robust ﬁrewall policies to    Deploy the latest WPA2 or WPA3

monitor and control network traﬃc.     encryption standards.

Access Control                  Monitoring

Enforce strict access control and       Continuously monitor the WLAN for

authentication mechanisms.           suspicious activities and intrusions.

## Page 23

Penetration Testing Tools for
WLAN Security Assessment

Aircrack-ng                        Wireless network security

auditing and cracking tool

Kismet                            Wireless network detection,

mapping, and monitoring tool

Wireshark                       Packet capture and analysis

tool for network

troubleshooting

Metasploit                     Comprehensive penetration

testing framework

## Page 24

Best Practices for Secure WLAN
Configuration          Use WPA2 or WPA3

Implement the latest encryption protocols for maximum security.

Disable Legacy
DisableProtocolssupport for outdated and vulnerable protocols like WEP.

Manage Access
EnforceControlsstrong authentication and authorization mechanisms.

Regularly Update
KeepFirmwarewireless devices and access points up-to-date with security patches.

## Page 25

Conclusion and Key
Takeaways

Evolving Protocols             Vulnerability  1                    2
Staying current with the          Awareness
Understanding encryption        latest 802.11 standards is
protocol weaknesses and        crucial for robust wireless
WLAN attack vectors is        security.
essential.

Proactive Measures 3
Implementing best practices and utilizing security tools can

effectively mitigate risks.
