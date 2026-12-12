---
id: "8b20b12ea095"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Practicals › Batch 2024-26 Gandhinagar › NSF_Practical_4"
source_path: "Semester-1/Practicals/MTAI26-PC-102L - Network Security and Forensics Laboratory/Batch 2024-26 (Gandhinagar)/NSF_Practical_4.pdf"
file_name: "NSF_Practical_4.pdf"
file_type: "pdf"
semester: 1
section: "practicals"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
lab: true
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_4.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_4.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Practicals/MTAI26-PC-102L%20-%20Network%20Security%20and%20Forensics%20Laboratory/Batch%202024-26%20%28Gandhinagar%29/NSF_Practical_4.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 6
chars: 4921
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Practicals › Batch 2024-26 Gandhinagar › NSF_Practical_4

## Page 1

Timing and Performance

 SWITCH  EXAMPLE          DESCRIPTION

-T0      nmap 192.168.1.1 -T0   Paranoid (0) Intrusion Detection System evasion

-T1      nmap 192.168.1.1 -T1  Sneaky (1) Intrusion Detection System evasion

Polite (2) slows down the scan to use less bandwidth
-T2      nmap 192.168.1.1 -T2
and use less target machine resources

-T3      nmap 192.168.1.1 -T3   Normal (3) which is default speed

Aggressive (4) speeds scans; assumes you are on a
-T4      nmap 192.168.1.1 -T4
reasonably fast and reliable network

Insane (5) speeds scan; assumes you are on an
-T5      nmap 192.168.1.1 -T5
extraordinarily fast network

Timing and Performance Switches

EXAMPLE
 WITCH                                        DESCRIPTION
INPUT

Give up on target after
-host-timeout <time>                         1s; 4m; 2h
this long

-min-rtt-timeout/max-rtt-timeout/initial-rtt-                       Specifies probe round trip
1s; 4m; 2h
timeout <time>                                              time

## Page 2

EXAMPLE
 WITCH                                        DESCRIPTION
INPUT

-min-hostgroup/max-                                              Parallel host scan group
50; 1024
hostgroup <size<size>                                        sizes

-min-parallelism/max-
10; 1           Probe parallelization
parallelism <numprobes>

Specify the maximum

-max-retries <tries>                     3             number of port scan

probe retransmissions

Send packets no slower

-min-rate <number>                     100             than <number> per

second

Send packets no faster

-max-rate <number>                    100             than <number> per

second

NSE Scripts

 SWITCH  EXAMPLE                                DESCRIPTION

Scan with default NSE

scripts. Considered
-sC      nmap 192.168.1.1 -sC
useful for discovery and

safe

## Page 3

SWITCH  EXAMPLE                                DESCRIPTION

Scan with default NSE

-script                                                                     scripts. Considered
nmap 192.168.1.1 -script default
default                                                             useful for discovery and

safe

Scan with a single
-script    nmap 192.168.1.1 -script=banner
script. Example banner

Scan with a wildcard.
-script    nmap 192.168.1.1 -script=http*
Example http

Scan with two scripts.

-script    nmap 192.168.1.1 -script=http,banner               Example http and

banner

Scan default, but
-script    nmap 192.168.1.1 -script "not intrusive"
remove intrusive scripts

-script-   nmap -script snmp-sysdescr -script-args           NSE script with

args      snmpcommunity=admin 192.168.1.1                 arguments

Useful NSE Script Examples

 COMMAND                                             DESCRIPTION

http site map
nmap -Pn -script=http-sitemap-generator scanme.nmap.org
generator

## Page 4

COMMAND                                             DESCRIPTION

Fast search for

nmap -n -Pn -p 80 -open -sV -vvv -script banner,http-title -iR 1000        random web

servers

Brute forces

DNS hostnames
nmap -Pn -script=dns-brute domain.com
guessing

subdomains

nmap -n -Pn -vv -O -sV -script smb-enum*,smb-ls,smb-mbenum,smb-     Safe SMB scripts

os-discovery,smb-s*,smb-vuln*,smbv2* -vv 192.168.1.1                     to run

nmap -script whois* domain.com                                  Whois query

Detect cross site

nmap -p80 -script http-unsafe-output-escaping scanme.nmap.org           scripting

vulnerabilities

Check for SQL
nmap -p80 -script http-sql-injection scanme.nmap.org
injections

Firewall / IDS Evasion and Spoofing

 SWITCH  EXAMPLE                                       DESCRIPTION

Requested scan

-f        nmap 192.168.1.1 -f                                               (including ping

scans) use tiny

## Page 5

SWITCH  EXAMPLE                                       DESCRIPTION

fragmented IP

packets. Harder

for packet filters

Set your own
 -mtu     nmap 192.168.1.1 -mtu 32
offset size

nmap -D                                           Send scans

 -D         192.168.1.101,192.168.1.102,192.168.1.103,192.168.1.23      from spoofed

192.168.1.1                                                 IPs

nmap -D decoy-ip1,decoy-ip2,your-own-ip,decoy-ip3,decoy-     Above example
 -D
ip4 remote-host-ip                                            explained

Scan Facebook

from Microsoft

-S       nmap -S www.microsoft.com www.facebook.com                  (-e eth0 -Pn

may be

required)

Use given

-g       nmap -g 53 192.168.1.1                                     source port

number

Relay
nmap -proxies http://192.168.1.1:8080,
-proxies                                                                connections
http://192.168.1.2:8080 192.168.1.1
through

## Page 6

SWITCH  EXAMPLE                                       DESCRIPTION

HTTP/SOCKS4

proxies

Appends
-data-
nmap -data-length 200 192.168.1.1                        random data to
length
sent packets
