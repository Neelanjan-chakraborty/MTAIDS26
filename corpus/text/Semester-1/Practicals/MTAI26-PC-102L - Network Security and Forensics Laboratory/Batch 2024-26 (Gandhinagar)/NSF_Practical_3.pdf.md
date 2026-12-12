---
id: "49ac30ffa265"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Practicals › Batch 2024-26 Gandhinagar › NSF_Practical_3"
source_path: "Semester-1/Practicals/MTAI26-PC-102L - Network Security and Forensics Laboratory/Batch 2024-26 (Gandhinagar)/NSF_Practical_3.pdf"
file_name: "NSF_Practical_3.pdf"
file_type: "pdf"
semester: 1
section: "practicals"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_3.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_3.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_3.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 5
chars: 5654
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Practicals › Batch 2024-26 Gandhinagar › NSF_Practical_3

## Page 1

Target Specification

 WITCH      EXAMPLE                            DESCRIPTION

nmap 192.168.1.1                         Scan a single IP

nmap 192.168.1.1 192.168.2.1               Scan specific IPs

nmap 192.168.1.1-254                      Scan a range

nmap scanme.nmap.org                    Scan a domain

nmap 192.168.1.0/24                       Scan using CIDR notation

-iL           nmap -iL targets.txt                        Scan targets from a file

-iR          nmap -iR 100                             Scan 100 random hosts

-exclude      nmap -exclude 192.168.1.1                    Exclude listed hosts

Nmap Scan Techniques

 SWITCH   EXAMPLE           DESCRIPTION

-sS       nmap 192.168.1.1 -sS   TCP SYN port scan (Default)

-sT       nmap 192.168.1.1 -sT   TCP connect port scan (Default without root privilege)

-sU       nmap 192.168.1.1 -sU   UDP port scan

TCP ACK port scan // If the port is filtered, the target
will not send any response or drop the packet. If the
-sA       nmap 192.168.1.1 -sA
port is unfiltered, the target will send back a TCP RST
packet, indicating an invalid ACK.

TCP Window port scan // Not all ports can be tested as
-sW       nmap 192.168.1.1 -sW
TCP Window Scan does not support UDP protocol

TCP Maimon port scan // sets two flags – FIN and
-sM       nmap 192.168.1.1 -sM
ACK. In response, we should receive an RST packet

## Page 2

Host Discovery

 SWITCH   EXAMPLE                       DESCRIPTION

-sL       nmap 192.168.1.1-3 -sL             No Scan. List targets only

Disable port scanning. Host discovery
-sn       nmap 192.168.1.1/24 -sn
only.

Disable host discovery. Port scan
-Pn       nmap 192.168.1.1-5 -Pn
only.

TCP SYN discovery on port x.
-PS       nmap 192.168.1.1-5 -PS22-25,80
Port 80 by default

TCP ACK discovery on port x.
-PA       nmap 192.168.1.1-5 -PA22-25,80
Port 80 by default

UDP discovery on port x.
-PU       nmap 192.168.1.1-5 -PU53
Port 40125 by default

-PR       nmap 192.168.1.1-1/24 -PR          ARP discovery on local network

-n        nmap 192.168.1.1 -n                   Never do DNS resolution

Port Specification

 SWITCH   EXAMPLE                    DESCRIPTION

-p        nmap 192.168.1.1 -p 21              Port scan for port x

-p        nmap 192.168.1.1 -p 21-100          Port range

nmap 192.168.1.1 -p
-p                                                Port scan multiple TCP and UDP ports
U:53,T:21-25,80

-p        nmap 192.168.1.1 -p-                 Port scan all ports

-p        nmap 192.168.1.1 -p http,https        Port scan from service name

-F        nmap 192.168.1.1 -F                Fast port scan (100 ports)

## Page 3

SWITCH   EXAMPLE                    DESCRIPTION

-top-ports  nmap 192.168.1.1 -top-ports 2000     Port scan the top x ports

Leaving off initial port in range makes the
-p-65535   nmap 192.168.1.1 -p-65535
scan start at port 1

Leaving off end port in range
-p0-      nmap 192.168.1.1 -p0-
makes the scan go through to port 65535

Service and Version Detection

 SWITCH       EXAMPLE                 DESCRIPTION

Attempts to determine the version of the
-sV            nmap 192.168.1.1 -sV
service running on port

-sV            nmap 192.168.1.1 -sV              Intensity level 0 to 9. Higher number
-version-intensity   -version-intensity 8               increases possibility of correctness

nmap 192.168.1.1 -sV           Enable light mode. Lower possibility of
-sV -version-light
-version-light                      correctness. Faster

nmap 192.168.1.1 -sV           Enable intensity level 9. Higher
-sV -version-all
-version-all                           possibility of correctness. Slower

Enables OS detection, version
-A             nmap 192.168.1.1 -A              detection, script scanning, and
traceroute

OS Detection

 SWITCH     EXAMPLE          DESCRIPTION

Remote OS detection using TCP/IP stack
-O          nmap 192.168.1.1 -O
fingerprinting

If at least one open and one closed TCP
-O          nmap 192.168.1.1 -O
port are not found it will not try OS
-osscan-limit     -osscan-limit
detection against host

## Page 4

SWITCH     EXAMPLE          DESCRIPTION

-O
nmap 192.168.1.1 -O
-osscan-gues                     Makes Nmap guess more aggressively
-osscan-guess
s

-O          nmap 192.168.1.1 -O   Set the maximum number x of OS detection tries
-max-os-tries    -max-os-tries 1         against a target

Enables OS detection, version detection, script
-A          nmap 192.168.1.1 -A
scanning, and traceroute
Output

 SWITCH     EXAMPLE                    DESCRIPTION

-oN         nmap 192.168.1.1 -oN normal.file     Normal output to the file normal.file

-oX         nmap 192.168.1.1 -oX xml.file      XML output to the file xml.file

-oG         nmap 192.168.1.1 -oG grep.file       Grepable output to the file grep.file

Output in the three major formats at
-oA         nmap 192.168.1.1 -oA results
once

Grepable output to screen. -oN -, -oX -
-oG -        nmap 192.168.1.1 -oG -
also usable

-append-outp  nmap 192.168.1.1 -oN file.file
Append a scan to a previous scan file
ut              -append-output

Increase the verbosity level (use -vv or
-v          nmap 192.168.1.1 -v
more for greater effect)

Increase debugging level (use -dd or
-d          nmap 192.168.1.1 -d
more for greater effect)

Display the reason a port is in a
-reason      nmap 192.168.1.1 -reason
particular state, same output as -vv

Only show open (or possibly open)
-open        nmap 192.168.1.1 -open
ports

-packet-trace  nmap 192.168.1.1 -T4 -packet-trace  Show all packets sent and received

## Page 5

SWITCH     EXAMPLE                    DESCRIPTION

-iflist         nmap -iflist                     Shows the host interfaces and routes
