---
id: "b206f5a03c92"
title: "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_TA2_Assignment_2_Answers_Long"
source_path: "Semester-1/Notes/MTAI26-PC-102 - Network Security and Forensics/Batch 2024-26 (Goa)/NSF_Assignment/NSF_TA2_Assignment_2_Answers_Long.pdf"
file_name: "NSF_TA2_Assignment_2_Answers_Long.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-102"
subject_name: "Network Security and Forensics"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Assignment/NSF_TA2_Assignment_2_Answers_Long.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Assignment/NSF_TA2_Assignment_2_Answers_Long.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-102%20-%20Network%20Security%20and%20Forensics/Batch%202024-26%20%28Goa%29/NSF_Assignment/NSF_TA2_Assignment_2_Answers_Long.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-102/"
pages: 8
chars: 18603
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_TA2_Assignment_2_Answers_Long

## Page 1

Ans) Q.1. a) Investigating Unusual Network Traffic Patterns

To investigate unusual traffic patterns on a newspaper's network during non-business
hours, the following steps can be taken:
1. Initial Assessment:
•  Log Analysis: Review network logs to identify specific anomalies such as
unusual IP addresses, abnormal data transfer volumes, or unexpected
access times.
•  Traffic Monitoring: Use network monitoring tools (e.g., Wireshark or
SolarWinds) to capture and analyze real-time traffic data.
2. Data Collection:
•  Capture Network Traffic: Implement packet capture tools to record traffic
for further analysis.
•  Identify Affected Systems: Determine which devices are generating unusual
traffic and assess their security posture.
3. Analysis:
•  Pattern Recognition: Analyze captured data for patterns indicative of
unauthorized access or malware activity.
•  Threat Intelligence: Use threat intelligence feeds to correlate observed
behaviors with known attack signatures.
4. Investigation of Potential Breach:
•  Identify Entry Points: Investigate how an attacker might have gained access
(e.g., through weak passwords or unpatched vulnerabilities).
•  Forensic Examination: Conduct a forensic analysis of compromised systems
to understand the extent of the breach.
5. Preventive Measures:
•  Network Segmentation: Implement segmentation to limit access to sensitive
areas of the network.
•  Regular Audits and Updates: Schedule regular security audits and ensure all
systems are updated with the latest security patches.
•  User Training: Educate employees on recognizing phishing attempts and
securing their credentials.

## Page 2

Ans) Q.1. b) Ransomware Attack at AIIMS

The ransomware attack on AIIMS in New Delhi occurred on November 23, 2022, when
attackers encrypted critical data across the hospital's IT systems, disrupting services and
forcing manual operations for patient management. The attackers reportedly exploited
vulnerabilities in the hospital's network, leading to significant operational challenges.

Forensic Process Undertaken

1. Incident Detection: The attack was detected when staff experienced issues
accessing patient records and other digital services.
2. Data Collection: Investigators collected logs from affected servers and network
devices to identify the attack vector.
3. Analysis of Encrypted Data: Analysts assessed the type of ransomware used and
attempted to identify decryption methods.
4. Restoration Efforts: Backup systems were evaluated for integrity, and data
recovery processes were initiated.

Proactive Steps for Future Prevention

1. Regular Backups: Implement a robust backup strategy with regular offsite
backups.
2. Patch Management: Ensure timely updates of all software and systems to mitigate
vulnerabilities.
3. Endpoint Security Solutions: Deploy advanced endpoint protection solutions that
include behavioral detection capabilities.

Technical Solutions for Cybersecurity Defense

•  Intrusion Detection Systems (IDS): Utilize IDS to monitor network traffic for
suspicious activities.
•  Multi-Factor Authentication (MFA): Enforce MFA for accessing sensitive systems.
•  Security Information and Event Management (SIEM): Implement SIEM solutions
for real-time monitoring and incident response.

## Page 3

Ans) Q.2. a) Balance Between User Privacy and Social
Media Functionality

Social media platforms like WhatsApp and Facebook play a crucial role in modern
communication, but they also face significant challenges in balancing user privacy with
the functionalities they offer. Recent cases in India have highlighted these tensions,
prompting discussions about how these platforms manage user data while providing
valuable services.

Navigating Privacy Concerns

1. Data Protection Policies: Platforms implement privacy policies that outline how user data is
collected, used, and shared.
2. User Control Features: Users are provided with settings to manage their privacy preferences,
although these can often be complex.
3. Transparency Reports: To build trust, platforms publish transparency reports that detail
government requests for user data and how they handle such requests. This practice aims to
demonstrate accountability and commitment to user privacy.

Recent Cases in India

•  Cambridge Analytica Scandal: This raised significant concerns about user data
misuse, prompting discussions about stricter regulations.
•  WhatsApp Privacy Policy Update (2021): The Supreme Court ruling on privacy
established it as a fundamental right, influencing how platforms handle user
information.

Strategies for Improving User Privacy

1.  Simplified Privacy Settings: Streamlining privacy settings can help users better understand
their options and make informed choices about their data.
2. Enhanced Consent Mechanisms: Implementing clearer opt-in/opt-out options for data
sharing can empower users to control their information without requiring them to delete their
accounts.
3. Regular User Education: Conducting ongoing education campaigns about privacy risks and
best practices can help users navigate social media safely.
4. Stronger Data Protection Regulations: Advocating for stricter regulations on data protection
can ensure that social media companies are held accountable for their data handling practices.

## Page 4

Ans) Q.2. b) Digital Signature Standard (DSS)

The Digital Signature Standard (DSS) is a critical component of modern digital
communication, ensuring the authenticity, integrity, and non-repudiation of digital
documents and transactions.

Developed by the U.S. National Security Agency (NSA) and published by the National
Institute of Standards and Technology (NIST), DSS specifies algorithms used for
generating digital signatures.

Components of DSS

1. Key Pair Generation: Involves creating a private key for signing documents and a
public key for verification.
2. Hash Function Usage: A hash function (e.g., SHA-256) generates a fixed-size hash
value from the original document.
3.  Digital Signature Generation:
1. The signature is created by encrypting the hash value with the private key.
2. The resulting signature is sent along with the original message.
4. Signature Verification:
1. The recipient uses the sender's public key to decrypt the signature.
2. A new hash is generated from the received message; if it matches the decrypted hash
from the signature, authenticity is confirmed.

Mathematical Principles

DSS uses asymmetric cryptography where:
•  The signature is generated by encrypting the hash with the private key.

𝑆𝑖𝑔𝑛𝑎𝑡𝑢𝑟𝑒= 𝐸𝑛𝑐𝑟𝑦𝑝𝑡 (𝐻𝑎𝑠ℎ(𝑀), 𝑃𝑟𝑖𝑣𝑎𝑡𝑒 𝐾𝑒𝑦)
•  Verification involves decrypting the signature with the public key and comparing it
with a newly computed hash.

𝑉𝑒𝑟𝑖𝑓𝑦= 𝐷𝑒𝑐𝑟𝑦𝑝𝑡 (𝑆𝑖𝑔𝑛𝑎𝑡𝑢𝑟𝑒, 𝑃𝑢𝑏𝑙𝑖𝑐 𝐾𝑒𝑦) ≟ 𝐻𝑎𝑠ℎ(𝑀)

Significance in Digital Communication

DSS plays a vital role in various applications:
•  E-commerce Transactions: Ensures secure online purchases by authenticating
transaction details.
•  Legal Documents: Provides legal validity to electronically signed contracts.
•  Secure Communications: Protects sensitive information exchanged over digital
channels.

Vulnerabilities of DSS

1. Key Management Issues: If private keys are compromised or poorly managed, security can be
breached.
2.  Algorithmic Vulnerabilities: Some cryptographic algorithms may become outdated or
susceptible to attacks (e.g., SHA-1 has known vulnerabilities).
3. Dependence on Randomness: The security relies on generating truly random numbers for
each signature; poor randomness can lead to predictable keys.

Enhancements or Alternatives

To address these concerns:
•  Transitioning to stronger hash functions (e.g., SHA-3) can mitigate vulnerabilities
associated with older algorithms.
•  Implementing hardware security modules (HSMs) can enhance private key
protection.
•  Adopting post-quantum cryptography techniques will prepare DSS for future threats
posed by quantum computing advancement

## Page 5

Ans) Q.3. a) Concepts of MAC and HMAC

Message Authentication Code (MAC)

Purpose:
A Message Authentication Code (MAC) is a cryptographic technique used to verify both
the integrity and authenticity of a message. It ensures that the message has not been
altered in transit and confirms the identity of the sender.
Construction:
1. Key Generation: A symmetric key is shared between the sender and receiver.
2. MAC Generation: The MAC is created by applying a cryptographic algorithm to the
message and the secret key:
MAC=MAC(K,M)MAC=MAC(K,M)
where KK is the secret key and MM is the message.
3. Transmission: The MAC is appended to the message before transmission.
Applications:
•  Data Integrity: Ensures that data has not been altered during transmission.
•  Authentication: Confirms that messages come from legitimate sources.

Hash-based Message Authentication Code (HMAC)

Purpose:
HMAC is a specific type of MAC that uses a cryptographic hash function combined with a
secret key. It provides enhanced security against certain attacks compared to traditional
MACs.Construction:
1. Key Preparation: A secret key is prepared, often padded to match the block size of
the hash function.
2. Hashing Process: HMAC uses two hashing operations:
𝐻𝑀𝐴𝐶(𝐾, 𝑀) = 𝐻((𝐾′ ⊕𝑖𝑝𝑎𝑑) || 𝐻 (𝐾′ ⊕𝑜𝑝𝑎𝑑||𝑀) )
Where,
•  K′′ is the padded key,
• ipad and opad are inner and outer padding constants, respectively, and
• H is the hash function (e.g., SHA-256).
3. Transmission: The resulting HMAC is sent along with the message.
Applications:
•  Secure Communication Protocols: Used in protocols like HTTPS, SFTP, and FTPS
to ensure data integrity and authenticity.
•  API Authentication: Ensures secure interactions between clients and servers.

Comparison of MAC and HMAC

Feature            MAC                  HMAC

Key Type            Symmetric key                 Symmetric key
 Hash Function     May use any symmetric          Utilizes a cryptographic hash
Use            encryption algorithm                    function
Security      Vulnerable to certain attacks if  More secure due to double hashing
Properties         not properly designed                  process
Resistance to      Less resistant to length         Resistant to length extension
Attacks            extension attacks            attacks due to its structure
Simple integrity checks in less    Secure communications, APIs,   Use Cases                              critical applications               financial transactions

Effectiveness Against Tampering

Both MAC and HMAC effectively protect against message tampering:
1. Message Integrity: If any alteration occurs in the message after it has been sent,
the MAC or HMAC will not match upon verification.
2. Authentication: They confirm that the sender of the message possesses the secret
key, thus verifying their identity.

Common Scenarios for Use

1. MAC Use Cases:
•  File Integrity Checks: Used in file transfer protocols to verify that files have
not been altered during transmission.
•  Simple Authentication Protocols: Employed in scenarios where high
security is not paramount but integrity needs verification.
2. HMAC Use Cases:
•  Secure Web Communications (HTTPS): Ensures that data transmitted over
web connections remains unchanged and authentic.
•  API Security Tokens: Used in RESTful APIs for authenticating requests
between clients and servers by attaching an HMAC signature to each request

## Page 6

Ans) Q.3. b) Role-Based Access Control (RBAC)

Definition of RBAC

Role-Based Access Control (RBAC) regulates access based on user roles within an
organization, ensuring that users have permissions aligned with their job responsibilities.

Principles of RBAC

1. Role Assignment: Users are assigned roles that dictate their access levels.
2. Least Privilege Principle: Users receive only necessary permissions to perform
their tasks.
3. Separation of Duties: RBAC helps enforce separation of duties by ensuring that no
single user has control over all aspects of any critical process.

Mechanisms of RBAC

1. Role Definitions: Organizations define various roles within their structure (e.g.,
Developer, Tester, Manager), each associated with specific permissions for
accessing resources.
2. Access Control Policies: These policies determine how roles interact with
resources, specifying what actions each role can perform on different types of data
or applications.
3. Role Management Tools: Automated systems facilitate role assignment and
management, making it easier to maintain security compliance.

Benefits in Software Companies

1. Enhanced Security: By limiting access based on roles, organizations can
significantly reduce the risk of unauthorized access to sensitive data.

2. Operational Efficiency: RBAC streamlines user management processes by
automating role assignments and reducing administrative overhead.

3. Compliance Support: Many regulatory frameworks require strict control over data
access; RBAC helps organizations demonstrate compliance through clear records
of who has accessed what data.

4. Reduced Administrative Burden: With predefined roles, IT departments can
manage user access more effectively, freeing up time for other critical tasks.

## Page 7

Ans) Q.4. a) Evil Twin Attack at NFSU

An Evil Twin attack is a type of wireless network attack where an attacker sets up a rogue
Wi-Fi access point that mimics a legitimate network. Users unknowingly connect to this
malicious access point, allowing the attacker to intercept sensitive data, including login
credentials and personal information.
Vulnerability of NFSU's Wi-Fi Infrastructure
The National Forensic Sciences University (NFSU) in Goa has a comprehensive Wi-Fi
infrastructure designed to support its academic and administrative functions. However,
this infrastructure can be vulnerable to Evil Twin attacks due to several factors:
1. Multiple Access Points: NFSU likely has multiple access points distributed
throughout the campus to provide extensive coverage. This can create confusion for
users when connecting to networks, especially if rogue access points are set up
nearby.
2. SSID Confusion: If the attacker creates a rogue access point with an SSID similar to
the legitimate NFSU network (e.g., "NFSU_WiFi" or "NFSU_Guest"), users may
inadvertently connect to the malicious network.
3. Open Network Configurations: If any part of NFSU’s Wi-Fi infrastructure is
configured as an open network without encryption (WEP/WPA/WPA2), it becomes
easier for attackers to exploit vulnerabilities.
Execution of an Evil Twin Attack
1. Reconnaissance:
•  The attacker conducts reconnaissance to identify the legitimate Wi-Fi
networks available on the NFSU campus, noting their SSIDs and signal
strengths.
2. Setting Up the Rogue Access Point:
•  The attacker sets up a rogue access point using tools like a laptop or
Raspberry Pi configured with software such as Aircrack-ng or hostapd,
creating a hotspot that mimics the legitimate NFSU network.
3. Deauthentication Attack:
•  To lure users into connecting to the rogue access point, the attacker may
perform a deauthentication attack, sending deauthentication frames to
users connected to the legitimate network, forcing them to disconnect.
4. Data Interception:
•  Once users connect to the Evil Twin access point, all data transmitted over
this connection can be intercepted by the attacker, including sensitive
information such as usernames, passwords, and credit card details.
5. Capturing Credentials and Data:
•  The attacker can use packet sniffing tools (e.g., tcpdump or Wireshark) to
capture all data packets transmitted through their access point, gaining
unauthorized access to user accounts and sensitive information.

## Page 8

Ans) Q.4. b) Mitigating Online Banking Fraud

As a network security professional addressing online banking fraud in India, a
comprehensive approach is essential to combat various cybercriminal tactics, including
phishing emails, malware, and social engineering.

Strategies to Combat Cybercriminal Tactics

1. Phishing Prevention:
•  Email Filtering Technologies: Implement advanced email filtering solutions
utilizing machine learning to identify and block phishing attempts before they
reach users.
•  User Awareness Campaigns: Conduct regular educational campaigns to
help customers recognize phishing emails and suspicious links.
2. Malware Mitigation:
•  Endpoint Protection Solutions: Deploy endpoint protection platforms (EPP)
that include antivirus, anti-malware, and behavior-based detection to
safeguard user devices.
•  Regular Software Updates: Ensure all software applications and operating
systems are updated with the latest security patches to mitigate
vulnerabilities.
3. Social Engineering Defense:
•  Multi-Factor Authentication (MFA): Enforce MFA for online banking
transactions, requiring additional verification beyond just passwords to
enhance security.
•  Behavioral Analytics: Utilize behavioral analytics tools to monitor user
activity for anomalies indicative of social engineering attacks.

Technologies to Strengthen Security Posture

•  Secure Socket Layer (SSL)/Transport Layer Security (TLS): Ensure that all online
banking transactions are secured with SSL/TLS encryption to protect data in transit.
•  Intrusion Detection Systems (IDS): Implement IDS to monitor network traffic for
suspicious activities and potential breaches.
•  Fraud Detection Systems: Use advanced fraud detection systems that leverage
machine learning algorithms to analyze transaction patterns and flag unusual
behavior.

Role of Proactive Threat Intelligence

Proactive threat intelligence involves gathering information about potential threats before
they materialize:
•  Threat Intelligence Sharing Platforms: Collaborate with industry peers and
cybersecurity organizations to share intelligence on emerging threats.
•  Monitoring Dark Web Activity: Regularly monitor dark web forums for stolen
credentials or discussions related to planned attacks against financial institutions.

Employee Training Programs

Employee training is crucial in combating online banking fraud:
•  Comprehensive Cybersecurity Training: Develop ongoing training programs that
educate employees about current cyber threats and safe computing practices.
•  Simulated Phishing Attacks: Conduct regular simulated phishing exercises to test
employees' ability to recognize phishing attempts.

Collaboration with Law Enforcement Agencies

Collaboration with law enforcement is vital for effective fraud prevention:
•  Incident Reporting Protocols: Establish clear protocols for promptly reporting
suspected fraud incidents.
•  Joint Task Forces: Participate in joint task forces with law enforcement agencies
focused on combating cybercrime in the financial sector.
