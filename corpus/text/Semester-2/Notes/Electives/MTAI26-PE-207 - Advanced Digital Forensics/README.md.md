---
id: "88c268780484"
title: "Semester 2 › MTAI26-PE-207 Advanced Digital Forensics › Syllabus › README"
source_path: "Semester-2/Notes/Electives/MTAI26-PE-207 - Advanced Digital Forensics/README.md"
file_name: "README.md"
file_type: "md"
semester: 2
section: "syllabus"
elective: true
subject_code: "MTAI26-PE-207"
subject_name: "Advanced Digital Forensics"
category: "Program Elective"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-2/Notes/Electives/MTAI26-PE-207%20-%20Advanced%20Digital%20Forensics/README.md"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-2/Notes/Electives/MTAI26-PE-207%20-%20Advanced%20Digital%20Forensics/README.md"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-2/Notes/Electives/MTAI26-PE-207%20-%20Advanced%20Digital%20Forensics/README.md"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pe-207/"
pages: 1
chars: 6153
extraction: "text"
---

# Semester 2 › MTAI26-PE-207 Advanced Digital Forensics › Syllabus › README

# PE-207: Advanced Digital Forensics

**Semester 2** · Program Elective · 3 credits

## Objectives

1. Analyze advanced filesystem and application artefacts in Windows.
2. Perform in-depth memory forensics on Linux systems for advanced threat investigations.
3. Detect, interpret and counter anti-forensic and data hiding techniques encountered in real- world investigations.
4. Conduct advanced investigations in specialized domains such as virtualized environments, and containers.
5. Design and evaluate semi-automated and AI-assisted workflows for large-scale digital investigations.

## Syllabus (Topics)

### Unit-1 (10 hrs)

Advanced Memory Forensics : (Windows & Linux) Memory architecture review: physical vs. virtual memory, RAM acquisition strategies (live vs. dead collection), chain of custody for volatile evidence. Windows internals for forensics: EPROCESS/ETHREAD structures, PEB/TEB, Pool Allocations, Handle Tables, Tokens, and Access Control structures. Windows memory analysis: Code injection techniques (Process Hollowing, DLL Injection, AtomBombing), Registry in memory, Event Logs in memory, Disk artifact correlation and Timelining. Kernel-mode forensics: SSDT hooks, DKOM (Direct Kernel Object Manipulation), rootkit persistence detection. Linux memory forensics: ELF structure, kernel data structures, process memory regions, VFS artifacts, open file descriptors, network sockets, bash history analysis, Userland and Kernel-mode Rootkits. Volatility 3 framework: core architecture, in-depth plugin usage (pslist, pstree, malfind, yarascan, cmdline, netscan), VAD tree analysis for locating malicious unbacked executable memory pages, fileless malware detection, custom plugin development.

### Unit-2

Forensic Automation Engineering & AI/ML-Assisted Triage: Custom Python scripting for forensic artifact parsing: unindexed, corrupted, or proprietary application database formats; SQLite forensics; LNK file parsing; Registry hive extraction. Forensic ontologies: CASE (Cyber- investigation Analysis Standard Expression) and UCO (Unified Cyber Ontology) — schema design, evidence representation, and tool interoperability. Unsupervised ML for anomaly detection: Isolation Forest, One-Class SVM, and Autoencoders applied to host telemetry and log data using scikit-learn and PyOD. Deep learning in forensics: CNNs for file-type classification and malware image analysis; Transformer/LSTM models for sequential log anomaly detection. LLM integration: Applying Large Language Models (GPT-4 class, open-source) for high-throughput log summarization; hallucination constraints, prompt engineering patterns, and forensic guardrails. Explainable AI (XAI) in forensics: SHAP and LIME for decision transparency in forensic ML models; adversarial ML concerns and 10 model robustness in investigative pipelines. Benchmarking forensic ML pipelines: standard datasets (DARPA TC, CICIDS), evaluation metrics, and reproducible research methodology.

### Unit-3 (8 hrs)

Advanced Data Hiding and Anti-Forensics: Introduction to Cryptography, Encryption Types, Handling Encrypted Evidence, Data Hiding, Introduction to Steganography, Text Steganography, Webpage Steganography, Image Steganography, Audio and Video Steganography, Hiding Data inside Program Binaries and Implications for Forensic Analysis, Identifying Important Artefacts to Support use of Anti-Forensic Techniques.

### Unit-4 (7 hrs)

Virtualization and Virtual Machine Forensics: Hypervisors, Server and Desktop Virtualization, Overview of Virtualized Environments and Forensic Challenges; Investigating Dead Virtual Environments and Identifying Common Platforms (VMware, Virtual PC) from Artefacts and Remnants. Core Artefacts of Live Virtual Environments; Fundamentals and Best Practices for Live Analysis, Processes, Ports, VM-related File Handles and Key Log Files, Analysis of VM Memory Usage and Memory Management at Host and Hypervisor Level.

### Unit-5 (10 hrs)

Machine Learning and Deep Learning for Digital Forensics: Introduction of Machine Learning and its Role in Digital Forensics, Supervised and Unsupervised Learning for Digital Forensics Tasks: Decision Trees, SVM, KNN, Naive Bayes, Basic Neural Networks, and Clustering. Deep Learning Concepts and Architectures (RNN, CNN, Autoencoders) applied to Forensic Artefact and Behaviour Analysis. Model Evaluation Criteria, Data Collection, Preprocessing, Training and Testing on Forensic Datasets, TON_IoT-Based Machine Learning Case Study for Digital Forensic Investigation

_Total: 35 hours_

## Course Outcomes

| CO | Description | Bloom's Level |
|---|---|---|
| CO-1 | Apply advanced memory forensics workflows on Windows and Linux using Volatility 3 to acquire and analyze memory artifacts under forensically sound conditions. | Analyze |
| CO-2 | Develop and deploy Python-based forensic automation scripts and implement CASE/UCO ontological data models for structured investigation documentation. | Create |
| CO-3 | Evaluate and counter anti-forensic and data hiding techniques using specialized techniques. | Evaluate |
| CO-4 | Investigate incidents in emerging domains such as virtualized environments, and containers. | Analyze |
| CO-5 | Design semi-automated and AI-assisted workflows for artefact collection, correlation and reporting in complex digital forensic cases. | Create |

## Reference Books

1. D. R. Hayes, A practical guide to computer forensics investigations. Pearson Education, 2015.
2. M. H. Ligh, A. Case, J. Levy, and Aa. Walters, The Art of Memory Forensics: Detecting Malware and Threats in Windows, Linux, and Mac Memory. John Wiley & Sons, 2014.
3. N. Hassan and R. Hijazi, Data hiding techniques in Windows OS: A Practical Approach to Investigation and Defense. Syngress, 2016.
4. D. Barrett and G. Kipper, Virtualization and forensics: A Digital Forensic Investigator’s Guide to Virtual Environments. Syngress Press, 2010.
5. C. Altheide and H. Carvey, Digital Forensics with Open Source Tools. Syngress Press, 2011.
6. N. Moustafa, Digital forensics in the era of artificial intelligence. 2022.
7. E. P. Doherty, Digital forensics for handheld devices. CRC Press, 2012.
