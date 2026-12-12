---
id: "3d48fa8c99d2"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_2"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Gandhinagar)/NSF_Notes/NSF_Unit_2.pdf"
file_name: "NSF_Unit_2.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_2.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_2.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Notes/NSF_Unit_2.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 27
chars: 8720
extraction: "pdf-text+ocr"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Unit_2

## Page 1

Unit-2 Network Security
and Forensics

DR. VIJETA KHARE

## Page 2

Penetration Testing or Pen Test

✓Practice of testing a computer system, Network or Web Application to find security
vulnerabilities that could be exploited.
✓Penetration testing can be automated with software applications or performed
manually.
✓Either way, the process involves gathering information about the target before the test,
identifying possible entry points, attempting to break in and reporting back the findings.
✓Objective of penetration testing is to identify security weaknesses.
✓ Penetration testing can also be used to test an organization's Security policy, its
adherence to compliance requirements.
✓Its employees' security awareness and the organization's ability to identify and respond
to security incidents.

## Page 3

Penetration Testing Life Cycle- Phases

✓Scoping
✓What systems, locations, techniques and tools can be used in a
penetration test?
✓Helps to focus on system over which the org has control.
✓SOW
✓Formal document defines entire scope of work involved in pen testing,
methodology, liabilities & responsibilities, allowed & disallowed
technologies, milestones, deliverables, cost and timeline.
✓Passive Reconnaissance.
✓Reconnaissance- preparatory phase where an attacker seeks to gather
as much information as possible about a target prior to launching an
attack.
✓Passive Reconnaissance involves acquiring information without directly
interacting with the target.
✓Active Scan.
✓Scanning refers to the pre-attack phase when the attacker scans the
network for specific information on the basis of information gathered
during reconnaissance.

## Page 4

Enumeration

✓Basically means counting.
✓Pentester establishes an active connection to the target host.
✓The vulnerabilities are then counted and assessed.
✓It is done mainly to search for attacks and threats to the target system.
✓Enumeration is used to collect usernames, hostnames, IP addresses, passwords,
configurations, etc.

Vulnerability Identification
✓It is a flaw that could lead to the compromise of the confidentiality, integrity or
availability of an information system.
✓ Vulnerability identification involves the process of discovering vulnerabilities and
documenting these into an inventory within the target environment.
✓In order for vulnerabilities to be identified, they need to be accurately mapped.
There are vulnerability lists that make this easy to do. Eg., CVE (Central Vulneribility
Exposure), OWSP(Open Web Application Security Project) etc.

## Page 5

Vulnerability Exploit

✓Vulnerability is a flaw in a system or in a software that could provide a way to bypass the
security infrastructure.
✓Exploiting is the act of trying to turn a vulnerability (a weakness) into an actual way to
breach a system.
✓A vulnerability can therefore be ‘exploited’ to turn it into viable method to attack a system.
Project Documentation
✓Executive summary.
✓Scope should be defined but precisely.
✓Methodology followed for Pen Testing(OSSTMM, NIST, OWASP etc.)
✓Results of penetration test & Findings.
✓Weakness in general & counter measures that were not implemented that caused
vulnerability.
✓Analysis(overall risk that was detected based on finding).
✓Recommendations with solutions.

## Page 6

Network Scanning with
Nmap

## Page 7

Introduction

 The first step is Information Gathering in Penetration
Testing

 Discover the services which are open or closed
 Version label
 Operation System and its types

## Page 8

Pre Study

SIZE OF HEAD
20-60 BYTE

SOURCE PORTCP Packet Header
0-65535
0-1023 WELL K
PORTS

RANDOM 600
DESTINATION

TCP
CONVERT BITS
SEGMENT
1 1003 1 1002
ACK NUM
1 1006 1 1005

## Page 9

Cont..

Source and Destination Ports
Sequence Number and Acknowledgment Number
Data Offset ,Reserve , Control flag, Window
Checksum, Urgent Pointer
Options, Padding
Data

## Page 10

TCP Flag Definitions

Flag

SYN    The beginning of a connection

ACK    Acknowledge receipt of a previous packet
or transmission

FIN     Close a TCP connection

RST     Abort a TCP connection

## Page 11

TCP conversation
Connect                        Disconnect
Client                    Server       Client                    Server

SYN                              FIN

SYN/ACK                         ACK/FIN

ACK                        ACK

Connection Established                 Connection Closed

Three-way handshake

## Page 12

What is nmap?

NMAP is a free and open source utility for network discovery and security
auditing. Like there are too many devices connected to the network and a
pentester or network administrators will gather a information like which type of
devices, their services uptimes, live systems, which kind of services are running
their with the help of this utility.

ZENMAP :-GUI

## Page 13

Quick Start Cheat-sheet

   Switch   Description            Example

   -sS    TCP SYN port scan.    nmap -sS 192.168.1.1

   -sT    TCP Connect port scan  nmap -sT 192.168.1.1

   -sU    UDP port scan.        nmap -sU 192.168.1.1

   -sA    TCP ACK port scan.    nmap -sA 192.168.1.1

## Page 14

Conti......

Switch       Description            Example

-Pn   Only port scan.           nmap -Pn 192.168.1.1
-sn   Only host discovery.        nmap -sn 192.168.1.1
 -PR  ARP discovery           nmap -PR 192.168.1.1
   -n   Disable DNS resolution.     nmap -n 192.168.1.1

## Page 15

HOST Scan

 This Scan is used to find or identify active host in the network by sending ARP
request packets to all system in that network. And in result it will show a message
“Host is up” by Receiving MAC address from Each active host.

Syntax: - nmap -sP target_ip_range

nmap -sn target_ip_range

## Page 16

Parrot Terminal
File Edit View Search Terminal Help
parrot

parrot

parrot

## Page 17

Port Scan/TCP Scan/Stealth Scan

With the help of this scan, User can Identify open or close state of a
particular port on target machine.

Six Types of Port status

Open

Closed

Filtered

Unfiltered

Open/Filtered

Closed/Filtered

## Page 18

Syntax :-

nmap -p port_number or service_name target_IP_range

nmap -sT port_number target_IP_range

## Page 19

UDP Scan

This method is used to list all open UDP ports on a host.With the help of this
scan penetration testers know that they often expose host essential information
or can even be vulnerable moreover used to compromise a host.

Syntax:- nmap -sU target_IP

## Page 20

XMAS SCAN

This scan is accomplished by sending packets with the FIN, URG and PUSH
flags, if the server sends RST’s regardless of the port state, then that is not
vulnerable to this type of scan. If the client didn’t get any response, then the
port is considered as open.

Xmas Scan is only workable in Linux machines and does not work on the latest
version of windows

## Page 21

Syntax :- nmap -sX_target_IP

1. Hey.. Can | talk to you ?

1. Hey.. Can | talk to you ?

2.NO

Bob

Port is open

Port is closed

F/U/P

F/U/P

RST

## Page 22

NULL Scan

Null scan sends a packet with no flags switched on, if the server sends RST’S
regardless of the port state, them that is not vulnerable to this type of scan. If
the client didn’t get any response, them the port is considered as open.

Syntax :- nmap -nS target_IP

## Page 23

FIN Scan

 A FIN packet is used to terminate the tcp connection between source and
destination port typically after the data transfer is complete. In the place of SYN
packet, Nmap starts a FIN scan by using a FIN packet. If the port is open then no
response will come from destination port when FIN packet is send through source
port.

Syntax: - nmap -sF target_IP

## Page 24

OS Detection Scan

Apart from open port enumeration nmap is quite useful in OS fingerprinting.
This scan very helpful to penetration tester in order to conclude possible
security vulnerabilities and determining the available system calls to set the
specific exploit payloads.

Device type

Running

OS CPE

OS details

## Page 25

Cont..

Syntax: nmap -O target_ip

Syntax: nmap -O -p- –osscan-guess <target>

Syntax: nmap -O –osscan-limit <target>

## Page 26

Whois?

Whois is a widely used Internet record listing that identifies who owns a domain
and how to get in contact with them. The Internet Corporation for Assigned
Names and Numbers (ICANN) regulates domain name registration and ownership.
A Whois record contains all of the contact information associated with the person,
group, or company that registers a particular domain name.
Typically, each Whois record will contain information such as the name and
contact information of the Registrant (who owns the domain), the name and
contact information of the registrar Registrar (the organization or commercial
entity that registered the domain name), the registration dates, the name servers,
the most recent update, and the expiration date.
Whois records may also provide the administrative and technical contact
information (which is often, but not always, the registrant).

## Page 27

****Complete nmap through practical's****
