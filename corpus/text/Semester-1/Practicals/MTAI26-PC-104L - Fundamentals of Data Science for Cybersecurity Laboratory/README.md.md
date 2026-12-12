---
id: "859f35e3c3b2"
title: "Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Syllabus › README"
source_path: "Semester-1/Practicals/MTAI26-PC-104L - Fundamentals of Data Science for Cybersecurity Laboratory/README.md"
file_name: "README.md"
file_type: "md"
semester: 1
section: "syllabus"
subject_code: "MTAI26-PC-104"
subject_name: "Fundamentals of Data Science for Cybersecurity"
category: "Program Core"
lab: true
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Practicals/MTAI26-PC-104L%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity%20Laboratory/README.md"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Practicals/MTAI26-PC-104L%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity%20Laboratory/README.md"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Practicals/MTAI26-PC-104L%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity%20Laboratory/README.md"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-104/"
pages: 1
chars: 6614
extraction: "text"
---

# Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Syllabus › README

# PC-104L: Fundamentals of Data Science for Cybersecurity Laboratory

**Semester 1** · Program Core · 1 credit

## List of Practicals

| Sr. No. | Title of the Experiment |
|---|---|
| 1 | Exploring Cybersecurity Data Types and MITRE ATT&CK Mapping Objective: Load and inspect three types of cybersecurity log sources. Identify key data fields from each source. Map at least 5 event types to MITRE ATT&CK tactics. Visualise source coverage as a frequency bar chart. Dataset: Windows Security Event Log (Security.evtx exported as CSV), Linux syslog (/var/log/auth.log), and a PCAP file converted to CSV using Wireshark (tshark). Sample files available at https://www.secrepo.com/ |
| 2 | Data Cleaning on Noisy Network Intrusion Logs (NSL-KDD) Objective: Load the NSL-KDD training dataset. Identify missing values and duplicate rows. Remove duplicates, handle missing values with justification. Encode categorical columns using both Label Encoding and One-Hot Encoding. Compare feature distributions before and after preprocessing. Dataset: NSL-KDD Training Set: KDDTrain+.csv - Download from https://www.unb.ca/cic/datasets/nsl.html . Contains 125,973 records, 42 features, label column ('class'). Features include: duration, protocol_type, service, flag, src_bytes, etc. |
| 3 | Classifying Cyberattack Types from a Labelled Dataset Objective: Load a labelled subset of CICIDS 2017. Count and visualize the distribution of attack types. Map each class to the attack taxonomy (DoS, DDoS, MitM, Injection, Malware). Dataset: CICIDS 2017 - Download from https://www.unb.ca/cic/datasets/ids- 2017.html . Use Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv (or the merged CSV). The 'Label' column contains: BENIGN, DoS Hulk, DoS GoldenEye, DDoS, PortScan, Bot, Infiltration, etc. |
| 4 | Statistical Outlier Detection Using Z-Score on Network Flow Metrics Objective: Apply Z-score outlier detection on simulated network flow data. Flag outliers where \|z\| > 3. Inject a simulated DoS spike and verify detection. Compare before/after distributions with boxplots. CICIDS DDoS 2019 Dataset: https://www.unb.ca/cic/datasets/ddos-2019.html |
| 5 | Git and GitHub for SOC Configuration Management Objective: Initialise a Git repository for SOC pipeline configuration files. Practice atomic commits, .gitignore for secrets, feature branching, and config rollback using git revert. Git official documentation: https://git-scm.com/docs |
| 6 | Multi-Source Threat Correlation - Firewall, IDS and Endpoint Log Fusion Objective: Ingest three log sources simultaneously. Normalize timestamps to UTC. Correlate events within a 60-second window by source IP. Reconstruct a simulated multi- stage attack chain and identify blind-spot events visible in only one source. Splunk BOTS v1 dataset: https://github.com/splunk/botsv1 |
| 7 | PCA and Mutual-Information Feature Selection on CICIDS 2017 Objective: Apply PCA (retain >=95% variance) and SelectKBest (mutual information, top 10 features) on CICIDS 2017. Compare feature subsets. Train Logistic Regression on each and compare accuracy, F1, and training time. CICIDS 2017 Dataset: https://www.unb.ca/cic/datasets/ids-2017.html |
| 8 | Decision Tree and Naive Bayes Classifiers for Intrusion Detection Objective: Train Decision Tree and Gaussian Naive Bayes on NSL-KDD (binary). Report accuracy, precision, recall, F1, and confusion matrix. Visualize the Decision Tree. Discuss false positive cost in a live SOC environment. NSL-KDD Dataset: https://www.unb.ca/cic/datasets/nsl.html |
| 9 | Local Outlier Factor (LOF) for Density-Based Anomaly Detection Objective: Apply LOF on CICIDS network flow features. Tune n_neighbors across [5,10,20,50]. Plot LOF score scatter for best parameter. Compare flagged outliers against ground truth. Write a 200-word comparison with Z-score from Practical No - 04. UNSW-NB15 Dataset: https://research.unsw.edu.au/projects/unsw-nb15-dataset |
| 10 | TLS Setup for Logstash - Generating a CA and Encrypting Pipeline Traffic Objective: Generate a self-signed CA and server certificate using OpenSSL. Configure Logstash beats input with TLS mutual authentication. Verify encrypted transport with tcpdump. Document the full certificate chain. Elastic -Secure Logstash Connections: https://www.elastic.co/docs/reference/logstash/secure-connection |
| 11 | Building a Cybersecurity Data-Source Coverage Heatmap using MITRE ATT&CK Objective: Collect log samples from 4 sources (Windows, syslog, PCAP, web server). Map events to MITRE ATT&CK Tactics and Techniques. Build a coverage heatmap. Identify top 3 coverage gaps. Write a 400-word threat-analysis report. MITRE ATT&CK Framework: https://attack.mitre.org/ Splunk BOTS v1: https://github.com/splunk/botsv1 secrepo.com: https://www.secrepo.com/ |
| 12 | SVM and Random Forest for Multi-Class Attack Classification Objective: Train SVM (linear+RBF) and Random Forest on CICIDS 2018 multi-class data. Report per-class F1, macro-ROC-AUC. Plot feature importances. Perform 5-fold cross-validation. Analyze ensemble advantage on imbalanced data. CICIDS 2018 Dataset: https://www.unb.ca/cic/datasets/ids-2017.html |
| 13 | Association Rule Mining on Security Event Sequences Objective: Encode security events as transaction matrix. Apply Apriori and FP-Growth (support=0.3, confidence=0.7, lift>1.5). Identify top 5 attack-prerequisite patterns. Visualise a network graph. Compare runtime at two dataset sizes. mlxtend Association Rules: https://rasbt.github.io/mlxtend/user_guide/frequent_patterns/apriori/ Splunk BOTS v1: https://github.com/splunk/botsv1 |
| 14 | Isolation Forest for Anomaly Detection and Comparative Analysis Objective: Train Isolation Forest on UNSW-NB15 with contamination [0.01, 0.05, 0.10]. Report precision/recall/F1 per setting. Identify DoS vs MitM anomaly signatures. Write a 500-word comparative report: Z-score vs LOF vs Isolation Forest. UNSW-NB15 Dataset: https://research.unsw.edu.au/projects/unsw-nb15-dataset scikit-learn IsolationForest: https://scikit- learn.org/stable/modules/generated/sklearn.ensemble.IsolationForest.htmls |
| 15 | End-to-End SOC Pipeline: Filebeat → Kafka → Logstash → Elasticsearch → Kibana Objective: Deploy a containerised log pipeline using Docker Compose. Filebeat ships auth.log to Kafka; Logstash consumes, parses with grok, indexes to Elasticsearch; Kibana dashboard visualises failed-login anomalies. Inject a brute-force burst and verify detection within 30 seconds. Apache Kafka Quickstart: https://kafka.apache.org/quickstart/ Elastic - Logstash Secure Connection: https://www.elastic.co/docs/reference/logstash/secure-connection |
