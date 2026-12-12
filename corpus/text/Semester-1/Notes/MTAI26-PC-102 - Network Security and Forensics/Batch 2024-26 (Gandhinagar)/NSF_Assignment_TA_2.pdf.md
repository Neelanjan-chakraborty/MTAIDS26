---
id: "2b6300feff52"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Assignment_TA_2"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Gandhinagar)/NSF_Assignment_TA_2.pdf"
file_name: "NSF_Assignment_TA_2.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Gandhinagar"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Assignment_TA_2.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Assignment_TA_2.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Gandhinagar%29/NSF_Assignment_TA_2.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 2
chars: 1859
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Gandhinagar › NSF_Assignment_TA_2

## Page 1

Step-by-Step Practical

Materials Required:

•  Wireshark installed on student machines
•   Pre-captured PCAP file
•   Internet access

Step 1: Analysis Tasks

Students should complete the following tasks by using Wireshark's filtering tools, statistical
reports, and packet details.

Task 1: Identify Basic Traffic Information

•  Protocol Breakdown: What protocols are being used in this capture?
Traffic Volume: Identify the top talker IP addresses that generate the most traffic.

Task 2: Detect HTTP Communications

•  HTTP Analysis: Are there any HTTP requests to suspicious websites?

•   Inspect a GET Request: Locate an HTTP GET request and identify:
o  Hostname of the website.
o  Type of data being requested.

Task 3: DNS Analysis

•  DNS Query Logs: Filter DNS traffic using dns.
o  Are there any unusual domain names being queried?
o  What are the IP addresses resolved from those queries?

Task 4: Analyze Network Issues

•  Packet Loss and Latency: Check for TCP retransmissions and high latency.

•  TCP Stream Inspection: Choose one TCP stream with retransmissions and:
o  Examine the handshake (SYN, SYN-ACK, ACK).
o   Identify if there are delays or dropped packets.

Task 5: Security Threat Detection

## Page 2

•   Identify ARP Spoofing: Use arp filter to look for duplicate IPs in ARP replies.
•  Find Possible DoS Attack: Use the filter icmp and inspect if a host is receiving a large
number of ICMP requests in a short time (possible ping flood).

Step 3: Reporting and Conclusions

1.  Prepare a Report:
Write a short report with the following sections:
o  Introduction: Overview of your analysis.
o  Key Findings: Mention any suspicious behavior or network anomalies.
o  Possible Causes/Explanations: Explain the identified issues and what could
cause them.
o  Recommendations: Provide suggestions to the network admin to mitigate these
issues.
