---
id: "87cf4f0ea2ad"
title: "Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Syllabus › README"
source_path: "Semester-1/Notes/MTAI26-PC-104 - Fundamentals of Data Science for Cybersecurity/README.md"
file_name: "README.md"
file_type: "md"
semester: 1
section: "syllabus"
subject_code: "MTAI26-PC-104"
subject_name: "Fundamentals of Data Science for Cybersecurity"
category: "Program Core"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/README.md"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/README.md"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/README.md"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-104/"
pages: 1
chars: 4900
extraction: "text"
---

# Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Syllabus › README

# PC-104: Fundamentals of Data Science for Cybersecurity

**Semester 1** · Program Core · 3 credits

## Objectives

1. Define the core cybersecurity concepts - assets, threats, risks and the role of data analytics in security domains.
2. Explain the process of Knowledge Discovery and Data Mining, including data preprocessing techniques for security-related data analysis.
3. Apply clustering, classification, and association rule mining algorithms to detect patterns in security datasets.
4. Analyze cyberattack types and compare anomaly detection techniques for identifying outliers in network data.
5. Design secure data pipelines using Logstash, Kafka, Elasticsearch tools with TLS/SSH and Git.a

## Syllabus (Topics)

### Unit-1 (9 hrs)

Cybersecurity Data Landscape: Introduction to Cybersecurity and Data Analytics: Definition of cybersecurity, Assets Affected, Motivation, Risks, and Attaining Security, Handling Cyberattacks, Role of data analytics as a cross-cutting theme across cybersecurity domains, Case study: anatomy of a multilevel, multi-domain cyberattack. Sources and Types of Cybersecurity Data: End-to-End Opportunities for Data Collection, Sources of Cybersecurity Data, Integrated use of multiple data sources for holistic threat analysis.

### Unit-2 (9 hrs)

Introduction to Data Mining: Data Preprocessing - Knowledge Discovery and Data Mining (KDD) process model overview, Data cleaning: handling missing values, duplicate records, inconsistent log entries. Data transformation and integration: normalization, standardization, encoding categorical fields. Data reduction: dimensionality reduction concepts, feature selection rationale for high- dimensional security data. Data Mining: Measures of Similarity and Evaluation, Clustering Algorithms: Partitional clustering: k-Means, Density-based clustering: DBSCAN, Classification for Intrusion Detection: Decision Trees, Naive Bayes classifier, Support Vector Machines (SVM) and Ensemble methods. Pattern Mining: Association Rule Mining.

### Unit-3 (9 hrs)

Types of Cyberattacks, Data Models and Anomaly Detection for Cybersecurity: Types of Cyberattacks: Taxonomy of cyberattacks - DoS, DDoS, Man-in-the-Middle, SQL Injection, malware-based attacks, Social engineering attacks, Anomaly Detection for Cybersecurity: Definition of anomalies, Context and motivation - BGP hijacking case study, Challenges in anomaly detection, Statistical Outlier Detection Tests, Density-based outlier detection, Distance-Based Outlier Detection, Outlier Detection through Clustering

### Unit-4

Data Engineering Fundamentals for Security: Data Engineering 09 Fundamentals for Security - Goals and tasks of a data engineer in a Security Operations Center (SOC), Getting data to the SIEM, Managing Throughput and Latency, Enriching and standardizing events, Data pipeline architectures, Data serialization formats. Network Encryption for Secure Data Transmission: TLS fundamentals, Generating a certificate authority, Setting Up TLS for Logstash, SSH for secure remote access. Source and Configuration Management: The Git Version Control Workflow and Setting up GitHub.

### Unit-5 (9 hrs)

Log Extraction, Data Integration, Storage and Transformation: Endpoint and network log extraction using Filebeat, Windows event logs with Winlogbeat, Working with Syslog data using Rsyslog, Handling inaccurate syslog timestamps. Data Integration, Storage and Transformation: Integrating and storing data in Elasticsearch, Data manipulation pipelines with Logstash, Transformation filters, Centralizing security data with Kafka.

_Total: 36 hours_

## Course Outcomes

| CO | Description | Bloom's Level |
|---|---|---|
| CO-1 | Classify cybersecurity data sources and explain their integrated use for multi-domain threat analysis. | Understand |
| CO-2 | Apply preprocessing workflows to noisy security logs, including feature selection and dimensionality reduction. | Apply |
| CO-3 | Analyze network and system data using ML algorithms to detect intrusions and evaluate model performance. | Analyze |
| CO-4 | Evaluate and compare anomaly detection methods (statistical, density-based, clustering) on real-world incidents. | Evaluate |
| CO-5 | Build a SOC-ready log pipeline using Filebeat, Elasticsearch, Kafka, and Git with secure data transmission. | Create |

## Reference Books

1. Data Analytics for Cybersecurity, Vandana P. Janeja, Cambridge University Press, 2022.
2. Data Engineering for Cybersecurity: Build Secure Data Pipelines with Free and Open- Source Tools, James Bonifield, No Starch Press, 2025.
3. Big Data, Data Mining and Data Science: Algorithms, Infrastructures, Management and Security, George Dimitoglou, Leonidas Deligiannidis and Hamid R. Arabnia, 2025.
4. Python for Data Analysis: A Beginner's Guide to Master the Fundamentals of Data Science and Data Analysis Using Pandas, NumPy and IPython, Brady Ellison, 2021.
