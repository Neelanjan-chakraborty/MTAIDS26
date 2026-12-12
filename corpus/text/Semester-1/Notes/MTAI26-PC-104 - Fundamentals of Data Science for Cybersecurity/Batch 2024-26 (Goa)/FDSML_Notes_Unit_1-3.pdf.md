---
id: "5faf7eb3ca53"
title: "Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Notes › Batch 2024-26 Goa › FDSML_Notes_Unit_1-3"
source_path: "Semester-1/Notes/MTAI26-PC-104 - Fundamentals of Data Science for Cybersecurity/Batch 2024-26 (Goa)/FDSML_Notes_Unit_1-3.pdf"
file_name: "FDSML_Notes_Unit_1-3.pdf"
file_type: "pdf"
semester: 1
section: "notes"
subject_code: "MTAI26-PC-104"
subject_name: "Fundamentals of Data Science for Cybersecurity"
category: "Program Core"
batch: "2024-26"
campus: "Goa"
github_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/blob/main/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/Batch%202024-26%20%28Goa%29/FDSML_Notes_Unit_1-3.pdf"
raw_url: "https://github.com/Neelanjan-chakraborty/MTAIDS26/raw/main/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/Batch%202024-26%20%28Goa%29/FDSML_Notes_Unit_1-3.pdf"
site_file_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/files/Semester-1/Notes/MTAI26-PC-104%20-%20Fundamentals%20of%20Data%20Science%20for%20Cybersecurity/Batch%202024-26%20%28Goa%29/FDSML_Notes_Unit_1-3.pdf"
site_subject_url: "https://neelanjan-chakraborty.github.io/MTAIDS26/subject/pc-104/"
pages: 64
chars: 91174
extraction: "pdf-text"
---

# Semester 1 › MTAI26-PC-104 Fundamentals of Data Science for Cybersecurity › Notes › Batch 2024-26 Goa › FDSML_Notes_Unit_1-3

## Page 1

Fundamentals of Data Science
and Machine Learning

Ranjit Kolkar

November 13, 2024

## Page 2

2

## Page 3

Contents

1  Introduction to Data Science                             7
1.1  Introduction  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .   7
1.2  Terminology  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .   7
1.3  Data Science Process  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .   8
1.4  Data Science Toolkit   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .   9
1.5  Types of Data  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  10
1.6  Exercises .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  11
1.7  Introduction to Statistical Methods  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  11
1.8  Basic Concepts of Probability   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  12
1.8.1  Random Variables    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  12
1.8.2   Probability Distributions  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  12
1.8.3  Examples   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  13
1.9  Example 1: Rolling a Die .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  13
1.9.1   Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  13
1.10 Example 2: Drawing Cards .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  14
1.10.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  14
1.11 Example 3: Probability with Replacement   .  .  .  .  .  .  .  .  .  .  .  14
1.11.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  14
1.12 Example 4: Probability without Replacement   .  .  .  .  .  .  .  .  .  15
1.12.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  15
1.13 Example 5: Continuous Probability - Uniform Distribution  .  .  15
1.13.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  15
1.14 Example 6: Normal Distribution .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  16
1.14.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  16
1.15 Example 7: Conditional Probability  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  16
1.15.1 Solution  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  16
1.16 Advanced Concepts in Probability and Statistics .  .  .  .  .  .  .  .  17

3

## Page 4

4                                      CONTENTS

1.16.1 Bayesian Inference   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  17
1.16.2 Hypothesis Testing  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  17
1.16.3 Regression Analysis .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  20
1.17 Explanation of the Python Code .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  22
1.18 Interpreting the Results   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  23
1.19 Evaluating the Model .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  23
1.19.1 R-Squared Value   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  23
1.19.2 Mean Squared Error (MSE)   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  23
1.20 Exercises .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  24
1.21 Data Transformation Techniques    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  24
1.21.1 Normalization  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  24
1.21.2 Standardization  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  25
1.21.3 Encoding Categorical Variables   .  .  .  .  .  .  .  .  .  .  .  .  .  25
1.21.4 Aggregation  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  26

2  Introduction to Data Science                            27
2.1  Introduction  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  27
2.2  Data Cleaning Techniques   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  28
2.2.1  Handling Missing Data  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  28
2.2.2   Outlier Detection and Removal   .  .  .  .  .  .  .  .  .  .  .  .  .  28
2.2.3  De-duplication    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  29
2.2.4  Standardization  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  29
2.2.5  Handling Inconsistent Data   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  29
2.2.6  Data Validation  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  30
2.2.7  Addressing Data Type Issues    .  .  .  .  .  .  .  .  .  .  .  .  .  .  30
2.3   Data Integration  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  30
2.3.1  Importance of Data Integration   .  .  .  .  .  .  .  .  .  .  .  .  .  31
2.3.2  Key Concepts in Data Integration  .  .  .  .  .  .  .  .  .  .  .  .  31
2.3.3  Data Sources   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  31
2.3.4  Schema Matching  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  31
2.3.5  Data Transformation  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  32
2.3.6  Data Merging  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  32
2.3.7  Handling Conflicts   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  32
2.3.8  Examples of Data Integration   .  .  .  .  .  .  .  .  .  .  .  .  .  .  32
2.3.9  Example 1: Combining Customer Data from Different
Departments    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  32
2.3.10 Example 2: Integrating Financial and Operational Data 33
2.3.11 Example 3: Integrating Data from APIs   .  .  .  .  .  .  .  .  33

## Page 5

CONTENTS                                                      5

2.4  Data Reduction  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  34
2.4.1  Importance of Data Reduction .  .  .  .  .  .  .  .  .  .  .  .  .  .  34
2.4.2  Key Techniques in Data Reduction   .  .  .  .  .  .  .  .  .  .  .  34
2.5  Data Transformation  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  36
2.5.1  Importance of Data Transformation  .  .  .  .  .  .  .  .  .  .  .  36
2.5.2  Key Techniques in Data Transformation   .  .  .  .  .  .  .  .  36
2.6  Data Discretization  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  37
2.6.1  Importance of Data Discretization .  .  .  .  .  .  .  .  .  .  .  .  37
2.6.2  Key Techniques in Data Discretization   .  .  .  .  .  .  .  .  .  38
2.7  Evaluation of Classification Methods   .  .  .  .  .  .  .  .  .  .  .  .  .  .  39
2.7.1  Accuracy    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  39
2.7.2   Precision .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  39
2.7.3   Recall (Sensitivity)  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  40
2.7.4  F1 Score  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  40
2.8  Case Study: Email Spam Detection  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  40
2.8.1  Scenario  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  40
2.8.2  Evaluation Metrics   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  41
2.8.3  Conclusion .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  42

3  Basic Machine Learning Algorithms                      43
3.1  Association Rule Mining  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  43
3.1.1  Basic Concepts   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  43
3.1.2  Example of Association Rule Mining   .  .  .  .  .  .  .  .  .  .  44
3.1.3   Applications of Association Rule Mining   .  .  .  .  .  .  .  .  46
3.1.4   Apriori Algorithm .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  46
3.1.5  Steps in the Apriori Algorithm    .  .  .  .  .  .  .  .  .  .  .  .  .  47
3.1.6  Example Dataset   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  47
3.1.7  Step 1: Frequent Itemset Generation   .  .  .  .  .  .  .  .  .  .  47
3.1.8  Step 2: Rule Generation   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  49
3.2  Linear Regression  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  51
3.2.1  Mathematical Model of Linear Regression   .  .  .  .  .  .  .  51
3.2.2  Ordinary Least Squares (OLS) .  .  .  .  .  .  .  .  .  .  .  .  .  .  51
3.2.3  Example of Linear Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  .  52
3.2.4   Applications of Linear Regression  .  .  .  .  .  .  .  .  .  .  .  .  52
3.3  Logistic Regression  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  53
3.3.1  Mathematical Model of Logistic Regression .  .  .  .  .  .  .  53
3.3.2  Maximum Likelihood Estimation (MLE)   .  .  .  .  .  .  .  .  53
3.3.3  Example of Logistic Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  53

## Page 6

6                                      CONTENTS

3.3.4   Applications of Logistic Regression   .  .  .  .  .  .  .  .  .  .  .  54
3.4  Variations in Linear Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  54
3.4.1  Simple Linear Regression .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  55
3.4.2  Multiple Linear Regression .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  55
3.4.3  Polynomial Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  55
3.4.4  Ridge Regression (L2 Regularization)  .  .  .  .  .  .  .  .  .  .  55
3.4.5  Lasso Regression (L1 Regularization)  .  .  .  .  .  .  .  .  .  .  56
3.4.6   Elastic Net Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  56
3.4.7  Stepwise Regression .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  56
3.4.8  Robust Regression   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  57
3.4.9  Bayesian Linear Regression    .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  57
3.4.10 Multivariate Linear Regression .  .  .  .  .  .  .  .  .  .  .  .  .  .  57
3.5  Decision Trees .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  58
3.5.1   Introduction .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  58
3.5.2   Structure of a Decision Tree  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  58
3.5.3  How Decision Trees Work   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  58
3.5.4  Key Metrics for Splitting .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  59
3.5.5  Example: Decision Tree for Predicting Whether a Cus-
tomer Will Purchase   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  59
3.5.6  Advantages of Decision Trees   .  .  .  .  .  .  .  .  .  .  .  .  .  .  63
3.5.7  Disadvantages of Decision Trees  .  .  .  .  .  .  .  .  .  .  .  .  .  63
3.5.8  Pruning   .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  63
3.5.9  Example  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  63
3.5.10 Applications .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  .  64

## Page 7

Introduction to Data Science

1.1  Introduction

Data science is an interdisciplinary field that utilizes scientific methods, pro-
cesses, algorithms, and systems to extract knowledge and insights from struc-
tured and unstructured data.  It involves a combination of statistics, data
analysis, machine learning, and related methods to understand and analyze
actual phenomena with data.
Data science is crucial in today’s data-driven world, where vast amounts
of data are generated every second. By harnessing this data, businesses
and organizations can make informed decisions, predict trends, and optimize
operations.

1.2  Terminology

Understanding the key terminology in data science is essential for anyone
entering the field. Here are some fundamental terms:

     Data: Raw facts and figures that are collected and used for analysis.
Data can be structured (e.g., databases) or unstructured (e.g., text,
images).

    Data Set: A collection of data, often presented in a tabular format,
with rows representing individual records and columns representing
features or variables.

     Feature: An individual measurable property or characteristic of a
phenomenon being observed.  Features are also known as variables,

7

## Page 8

8           CHAPTER 1. INTRODUCTION TO DATA SCIENCE

attributes, or predictors.

    Model: A mathematical representation of a process, used in data sci-
ence to make predictions or understand patterns in data.

     Algorithm: A sequence of steps or rules used to solve a problem or
perform a computation. In data science, algorithms are used to process
data and train models.

     Training Data: A subset of data used to train a model. The model
learns from this data by identifying patterns and relationships.

     Testing Data: A subset of data used to test the model’s performance.
It assesses how well the model generalizes to unseen data.

    Big Data: Large, complex data sets that traditional data processing
tools cannot handle. Big data is characterized by the three Vs: volume,
variety, and velocity.

1.3  Data Science Process

The data science process is a structured approach to solving data-related
problems. It consists of several stages, each essential to developing a success-
ful data science project:

1. Problem Definition: The first step in the data science process is
defining the problem. This involves understanding the business context,
identifying the objectives, and determining the questions that need to
be answered.

2. Data Collection: Once the problem is defined, the next step is to
gather the relevant data. Data can be collected from various sources,
such as databases, APIs, web scraping, sensors, or surveys.

3. Data Cleaning: Raw data is often noisy and inconsistent, so data
cleaning is essential.  This step involves handling missing values, re-
moving duplicates, correcting errors, and transforming data into a con-
sistent format.

## Page 9

1.4. DATA SCIENCE TOOLKIT                                   9

4. Exploratory Data Analysis (EDA): EDA involves analyzing the
data to uncover patterns, trends, and relationships. This step helps to
understand the data better and often includes data visualization and
summary statistics.

5. Modeling: In this stage, statistical models or machine learning algo-
rithms are applied to the data to make predictions or classifications.
Various models are tested, and the best-performing one  is selected
based on accuracy, precision, recall, or other metrics.

6. Evaluation: The model’s performance is evaluated using testing data.
The evaluation ensures that the model generalizes well to new, unseen
data. Techniques such as cross-validation and confusion matrices are
used in this step.

7. Deployment: After a model has been evaluated and fine-tuned, it is
deployed into a production environment where it can be used to make
real-time decisions or predictions.

8. Monitoring and Maintenance: Once deployed, the model’s perfor-
mance must be continuously monitored. Over time, the model may
need to be updated or retrained as new data becomes available or as
the underlying patterns in the data change.

1.4  Data Science Toolkit

A data scientist uses various tools and technologies to collect, process, ana-
lyze, and visualize data. The data science toolkit includes:

    Programming Languages: Python and R are the most popular pro-
gramming languages in data science. They offer extensive libraries and
frameworks for data manipulation, statistical analysis, and machine
learning.

    Data Manipulation Tools: Libraries like Pandas (Python) and dplyr
(R) are used for data wrangling, including filtering, aggregating, and
transforming data.

## Page 10

10          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

    Data Visualization Tools: Visualization libraries such as Matplotlib,
Seaborn (Python), and ggplot2 (R) are used to create charts, graphs,
and plots that help in understanding data patterns and trends.

    Machine Learning Libraries: Scikit-learn, TensorFlow, and Keras
(Python) provide tools for building and training machine learning mod-
els.  These libraries include algorithms for classification, regression,
clustering, and more.

    Big Data Tools:  For handling large-scale data, tools like Apache
Hadoop, Apache Spark, and Apache Kafka are essential. These tools
facilitate distributed data processing and real-time data streaming.

     Databases: SQL-based databases (MySQL, PostgreSQL) and NoSQL
databases (MongoDB, Cassandra) are used to store and manage data.
They provide the foundation for efficient data retrieval and storage.

     Version Control Systems: Tools like Git are used to track changes
in code and collaborate with other data scientists. Version control is
crucial for maintaining code integrity and managing updates.

1.5  Types of Data

Understanding the types of data is fundamental in data science as it influ-
ences the choice of analysis techniques and models:

     Structured Data: Structured data is organized into rows and columns,
making it easy to store and analyze in relational databases. Examples
include spreadsheets and SQL databases.

    Unstructured Data: Unstructured data lacks a predefined format,
making it more challenging to analyze. Examples include text, images,
videos, and social media posts.

     Semi-Structured Data:  Semi-structured data has some organiza-
tional properties but doesn’t fit neatly into relational tables. Examples
include XML and JSON files.

## Page 11

1.6. EXERCISES                                                11

     Quantitative Data: Quantitative data represents measurable quan-
tities and can be expressed numerically. It can be further divided into
discrete data (e.g., the number of students in a class) and continuous
data (e.g., temperature readings).

     Qualitative Data:  Qualitative data represents categories or labels
that describe attributes or properties. Examples include colors, names,
and types of products.

    Time Series Data: Time series data is collected over time and is
often used in forecasting. Examples include stock prices, temperature
readings, and sales data.

     Spatial Data: Spatial data represents information about the physical
location and shape of objects.  Examples include geographic coordi-
nates, maps, and satellite imagery.

1.6  Exercises

1. Define data science and explain its significance in modern industries.

2. Describe the different stages of the data science process and their im-
portance.

3. List and explain three key tools in the data science toolkit and their
applications.

4. Differentiate between structured, unstructured, and semi-structured
data with examples.

5. What are the challenges of working with unstructured data, and how
can they be addressed?

6. Explain the concept of time series data and its relevance in forecasting.

1.7  Introduction to Statistical Methods

Statistical methods are essential tools in data science for analyzing data,
making inferences, and predicting outcomes. They provide the foundation

## Page 12

12          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

for understanding data patterns, relationships, and underlying distributions.
This section introduces both basic and advanced concepts in probability and
statistics, essential for anyone working with data.

1.8  Basic Concepts of Probability

Probability is a measure of the likelihood of an event occurring.  It ranges
from 0 (impossible event) to 1 (certain event). Probability theory forms the
basis for statistical inference and is widely used in data science.

1.8.1  Random Variables

A random variable is a variable that takes on different values based on the
outcome of a random event. There are two types of random variables:

     Discrete Random Variables: These can take on a finite or countably
infinite number of values. For example, the number of heads in a series
of coin flips is a discrete random variable.

    Continuous Random Variables: These can take on an infinite num-
ber of values within a given range. For example, the time it takes for
a chemical reaction to occur is a continuous random variable.

1.8.2  Probability Distributions

A probability distribution describes how the values of a random variable are
distributed. There are several important probability distributions:

    Binomial Distribution: This describes the number of successes in
a fixed number of independent Bernoulli trials (e.g., flipping a coin a
certain number of times).

    Normal Distribution: Also known as the Gaussian distribution, it
is symmetric and describes many natural phenomena (e.g., heights of
people, test scores).

     Poisson Distribution: This describes the probability of a given num-
ber of events occurring in a fixed interval of time or space (e.g., the
number of emails received in an hour).

## Page 13

1.9. EXAMPLE 1: ROLLING A DIE                               13

1.8.3  Examples

    Example 1: Flipping a Coin
Consider flipping a fair coin. The probability of getting heads (H)
is P(H) = 12.  If you flip the coin 3 times, the probability of getting
exactly 2 heads can be calculated using the binomial distribution:

2      3−2
3    1     1       3
P(X = 2) =            =
2    2     2       8

    Example 2: Normal Distribution
The heights of adult men in a certain population are normally dis-
tributed with a mean of 70 inches and a standard deviation of 3 inches.
The probability that a randomly selected man is taller than 74 inches
can be calculated using the standard normal distribution.

74 −70
Z =       ≈1.33
3

The corresponding probability is P(Z > 1.33) ≈0.0918, meaning about
9.18% of men are taller than 74 inches.

1.9  Example 1: Rolling a Die

Consider rolling a fair six-sided die. What is the probability of rolling a
number greater than 4?

1.9.1  Solution

The possible outcomes when rolling a die are {1, 2, 3, 4, 5, 6}. The event
”rolling a number greater than 4” corresponds to the outcomes {5, 6}.

Number of favorable outcomes   2   1
P(number > 4) =                  =  =
Total number of outcomes     6   3

Thus, the probability of rolling a number greater than 4 is 13.

## Page 14

14          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

1.10  Example 2: Drawing Cards

A standard deck of 52 cards contains 4 suits: hearts, diamonds, clubs, and
spades. Each suit has 13 cards. What is the probability of drawing a heart
or a king from a shuffled deck?

1.10.1  Solution

The event ”drawing a heart” has 13 favorable outcomes, and the event ”draw-
ing a king” has 4 favorable outcomes. However, one card (the king of hearts)
is counted twice, so we must subtract this overlap.

13
P(heart or king) =                     +                                    4 −1 = 16 = 4
52   52   52   52   13

So, the probability of drawing a heart or a king is 13.4

1.11  Example 3:  Probability with Replace-
ment

Suppose you have a bag containing 3 red balls and 2 blue balls. You draw
one ball, record its color, and then replace it. What is the probability of
drawing a red ball followed by a blue ball?

1.11.1  Solution

Since the first ball is replaced, the probability of each draw is independent
of the previous one.

3   2    6
P(red first and blue second) = P(red) × P(blue) =  ×  =
5   5   25

The probability of drawing a red ball followed by a blue ball is 25.6

## Page 15

1.12. EXAMPLE 4: PROBABILITY WITHOUT REPLACEMENT    15

1.12  Example 4: Probability without Replace-
ment

Using the same setup as Example 3, what is the probability of drawing a red
ball followed by a blue ball, without replacement?

1.12.1  Solution

Without replacement, the probability of the second event depends on the
outcome of the first.

3   2   3   1    3
 P(red first and blue second without replacement) =  ×  =  ×  =
5   4   5   2   10

The probability of drawing a red ball followed by a blue ball without
replacement is 10.3

1.13  Example 5: Continuous Probability - Uni-
form Distribution

Consider a continuous random variable X that is uniformly distributed be-
tween 0 and 10. What is the probability that X is between 3 and 7?

1.13.1  Solution

For a uniform distribution between a and b, the probability density function
(PDF) is:

1
f(x) =         for a ≤x ≤b
b −a

Here, a = 0, b = 10, so:

Z 7   1        1             4
P(3 ≤X ≤7) =         dx =  × (7 −3) =  = 0.4
3  10 −0      10            10

The probability that X is between 3 and 7 is 0.4.

## Page 16

16          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

1.14  Example 6: Normal Distribution

The heights of adult women in a city are normally distributed with a mean
of 65 inches and a standard deviation of 3 inches. What is the probability
that a randomly selected woman is shorter than 60 inches?

1.14.1  Solution

We first convert the height to a standard normal variable Z:

X −µ                              60 −65
Z =                  =                        = −5 ≈−1.67
σ        3       3

Using standard normal distribution tables or a calculator, P(Z < −1.67) ≈
0.0475.
Thus, the probability that a woman is shorter than 60 inches is approxi-
mately 0.0475.

1.15  Example 7: Conditional Probability

Suppose 40% of the students in a class are male, and 30% of the students
are male and prefer online classes. What is the probability that a randomly
chosen student prefers online classes, given that they are male?

1.15.1  Solution

Let M be the event that a student is male, and O be the event that a student
prefers online classes. We are given:

P(M) = 0.4,  P(M ∩O) = 0.3

We need to find P(O|M), the conditional probability:

P(M ∩O)    0.3
P(O|M) =       =   = 0.75
P(M)      0.4

So, the probability that a student prefers online classes, given that they
are male, is 0.75.

## Page 17

1.16. ADVANCED CONCEPTS IN PROBABILITY AND STATISTICS17

1.16  Advanced Concepts in Probability and
Statistics

In addition to basic probability, there are several advanced concepts that are
important for more sophisticated data analysis.

1.16.1  Bayesian Inference

Bayesian inference is a method of statistical inference in which Bayes’ theo-
rem is used to update the probability for a hypothesis as more evidence or
information becomes available.

P(D|H) · P(H)
P(H|D) =
P(D)

Where:

    P(H|D) is the posterior probability of the hypothesis H given the data
D.

    P(D|H) is the likelihood of the data given the hypothesis.

    P(H) is the prior probability of the hypothesis.

    P(D) is the marginal likelihood of the data.

1.16.2  Hypothesis Testing

Hypothesis testing is a statistical method used to make decisions about pop-
ulation parameters based on sample data.  It is a fundamental aspect of
inferential statistics in data science and is widely applied in various fields
like business analytics, medical research, and social sciences. The process
involves:

1. Null Hypothesis (H0): The assumption that there is no effect or no
difference.

2. Alternative Hypothesis (Ha): The assumption that there is an ef-
fect or a difference.

## Page 18

18          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

3. Test Statistic: A standardized value that is calculated from sample
data during a hypothesis test.

4. P-Value: The probability of obtaining the observed data, or something
more extreme, if the null hypothesis is true.

5. Conclusion:  If the p-value is less than the significance level (e.g.,
0.05), reject the null hypothesis.

Common Hypothesis Tests in Data Science
     t-Test: Used to compare the means of two groups.

   ANOVA (Analysis of Variance): Used to compare the means of
more than two groups.

    Chi-Square Test: Used to determine if there is an association between
categorical variables.

     Z-Test: Used when the sample size is large and the population variance
is known.

Scenario: Testing the Effectiveness of a New Teaching Method

Consider a school that is experimenting with a new teaching method for
mathematics. They want to determine if the new method leads to better
performance compared to the traditional method. The school selects two
groups of students:

    Group 1: Students taught using the traditional method.

    Group 2: Students taught using the new method.

After a semester, both groups take the same test, and we want to compare
the average scores to see if the new teaching method is better.
Hypothesis Setup

     Null Hypothesis (H0): The new teaching method has no effect on
student performance. In other words, the average scores of both groups
are the same.
H0 : µ1 = µ2

## Page 19

1.16. ADVANCED CONCEPTS IN PROBABILITY AND STATISTICS19

     Alternative Hypothesis (H1): The new teaching method improves
student performance. In this case, the average score of Group 2 (new
method) is higher than Group 1 (traditional method).

H1 : µ2 > µ1

Data Collection The test scores for the two groups are as follows:

    Group 1 (Traditional Method): 70, 75, 65, 60, 80, 74

    Group 2 (New Method): 78, 85, 88, 90, 82, 80

Performing a t-Test in Python
We can use an independent t-test to compare the means of the two groups.
The t-test is appropriate because of the small sample sizes and the assump-
tion that the populations are normally distributed.
Here’s a brief explanation of how to perform the t-test in Python:

import scipy.stats as stats

# Test scores for the two groups
group1 = [70, 75, 65, 60, 80, 74]  # Traditional Method
group2 = [78, 85, 88, 90, 82, 80]  # New Method

# Perform t-test
t_statistic, p_value = stats.ttest_ind(group1, group2)

print(f"T-Statistic: {t_statistic}")
print(f"P-Value: {p_value}")

# Decision: if p-value < 0.05, reject the null hypothesis
if p_value < 0.05:
print("Reject the null hypothesis: The new teaching method is more effective.")
else:
print("Fail to reject the null hypothesis: No significant difference.")

Interpreting the Results

    The t-statistic measures the difference between the groups relative to
the variation in the data.

## Page 20

20          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

    The p-value represents the probability that the observed difference
between the groups is due to random chance.

In this scenario:

        If the p-value is less than 0.05 (assuming a 5% significance level), we
reject the null hypothesis and conclude that the new teaching method
is likely more effective.

        If the p-value is greater than 0.05, we fail to reject the null hypothe-
sis, suggesting that there is no significant difference between the two
teaching methods.

1.16.3  Regression Analysis

Regression analysis is a powerful statistical tool used to model and analyze
relationships between variables. It helps in predicting a dependent variable
(also called the response variable) based on one or more independent variables
(also known as predictors). In regression, the objective is to understand how
the dependent variable changes when any one of the independent variables
is varied while the others are held fixed.
There are several types of regression analysis, but the most commonly
used ones are:

    Simple Linear Regression: Models the relationship between two
variables using a straight line.

     Multiple Linear Regression: Extends simple linear regression by
including multiple independent variables.

    Polynomial Regression: Models the relationship between the inde-
pendent and dependent variables as an nth degree polynomial.

     Logistic Regression: Used when the dependent variable is binary (0
or 1). It models the probability of the default class.

Simple Linear Regression: An Example

Let’s focus on simple linear regression, which models the relationship between
two variables by fitting a linear equation to the observed data. The equation
for simple linear regression is:

## Page 21

1.16. ADVANCED CONCEPTS IN PROBABILITY AND STATISTICS21

y = β0 + β1x + ϵ

Where:

     y is the dependent variable (target).

    x is the independent variable (predictor).

     β0 is the intercept (the value of y when x = 0).

     β1 is the slope of the line (the change in y for a unit change in x).

      ϵ is the error term (the difference between the observed and predicted
values).

Example Scenario: Predicting House Prices

Imagine you have data about house prices and their sizes (in square feet).
You want to predict the price of a house based on its size. The dataset might
look something like this:

Size (sqft)  Price ($)
1500       300,000
1700       340,000
2000       400,000
2200       420,000
2500       500,000

Table 1.1: House Size vs. Price

We want to fit a linear model to this data to predict house prices based on
their sizes. In this case, the size (in square feet) is the independent variable
(x), and the price is the dependent variable (y).

Python Implementation for Simple Linear Regression

The following Python code demonstrates how to perform simple linear re-
gression using the scikit-learn library:

## Page 22

22          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

# Data: Size (sqft) vs. Price (in dollars)
sizes = np.array([1500, 1700, 2000, 2200, 2500]).reshape(-1, 1)
prices = np.array([300000, 340000, 400000, 420000, 500000])

# Create a Linear Regression model
model = LinearRegression()

# Fit the model
model.fit(sizes, prices)

# Predict prices for the given sizes
predicted_prices = model.predict(sizes)

# Plotting the results
plt.scatter(sizes, prices, color=’blue’, label=’Actual Prices’)
plt.plot(sizes, predicted_prices, color=’red’, label=’Fitted Line’)
plt.xlabel(’Size (sqft)’)
plt.ylabel(’Price (USD)’)
plt.title(’Simple Linear Regression: House Prices vs. Size’)
plt.legend()
plt.show()

# Display the intercept and coefficient (slope)
print(f"Intercept: {model.intercept_}")
print(f"Coefficient (Slope): {model.coef_[0]}")

1.17  Explanation of the Python Code

    The sizes array contains the independent variable (size of houses in
square feet).

    The prices array contains the dependent variable (house prices).

    We create a linear regression model using the LinearRegression class

## Page 23

1.18. INTERPRETING THE RESULTS                            23

from scikit-learn.

    The model is then trained (fitted) on the data using the fit() method.

    We use the model to predict prices and plot both the actual data points
and the fitted line.

      Finally, we print the intercept and slope of the regression line.

1.18  Interpreting the Results

    The fitted line shows the relationship between house size and price.
The red line represents the predicted prices.

    The intercept and slope help us write the regression equation:

Price = Intercept + (Slope × Size)

     For example, if the slope is 200 and the intercept is 100000, the equation
would be:
Price = 100, 000 + 200 × Size (sqft)

So for a house of 1800 sqft:

Price = 100, 000 + 200 × 1800 = 460, 000 USD

1.19  Evaluating the Model

1.19.1  R-Squared Value

The R-squared value tells us how well the model explains the variance in the
dependent variable. An R-squared value closer to 1 indicates a better fit.

1.19.2  Mean Squared Error (MSE)

MSE is the average of the squared differences between the predicted and
actual values. Lower MSE indicates a better fit.

## Page 24

24          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

1.20  Exercises

1. Define and differentiate between discrete and continuous random vari-
ables with examples.

2. Explain the concept of a probability distribution and describe the bi-
nomial distribution.

3. Calculate the probability of getting exactly 3 heads in 5 flips of a fair
coin using the binomial distribution.

4. Discuss Bayesian inference and how it differs from classical statistical
inference.

5. Conduct a hypothesis test to determine if a new drug is more effective
than the standard treatment.

6. Fit a linear regression model to a given dataset and interpret the results.

1.21  Data Transformation Techniques

Data transformation involves converting data into a suitable format for anal-
ysis. Here are four key techniques used in data transformation:

1.21.1  Normalization

Purpose: Normalize the range of independent variables or features of data.
How It Works: This technique scales the data to fall within a specific
range, usually [0, 1].  It is helpful when features have different scales but
should have equal weight in analysis.
Formula:
X −Xmin
Xnorm =
Xmax −Xmin

Example: Suppose you have a dataset with age values ranging from 20
to 80 and income values ranging from 10,000 to 100,000. Normalizing these
values allows you to bring both features into the same scale for better model
performance.

## Page 25

1.21. DATA TRANSFORMATION TECHNIQUES                   25

1.21.2  Standardization

Purpose: Transform features to have a mean of 0 and a standard deviation
of 1.
How It Works: Standardization is useful when the data follows a Gaussian
(normal) distribution.  It scales the data based on the mean and standard
deviation.
Formula:
X −µ
Xstd =
σ
where:

    µ is the mean of the feature.

    σ is the standard deviation.

Example: In a dataset containing heights (in cm) and weights (in kg),
standardization helps ensure that both features have comparable distribu-
tions, making them more suitable for distance-based algorithms like k-means
clustering.

1.21.3  Encoding Categorical Variables

Purpose: Convert categorical (non-numeric) data into numerical values for
analysis.
How It Works: Machine learning algorithms require numerical input. Tech-
niques like one-hot encoding and label encoding are used to convert categories
into numbers.
Types of Encoding:

     Label Encoding: Assigns a unique number to each category.
Example: “Low” = 1, “Medium” = 2, “High” = 3.

    One-Hot Encoding: Creates binary columns for each category.
Example: If “Color” has values [“Red”, “Blue”, “Green”], one-hot en-
coding results in:
Red  Blue  Green 
1    0     0
0    1     0                                                                                             
0    0     1

## Page 26

26          CHAPTER 1. INTRODUCTION TO DATA SCIENCE

Example:  For a dataset containing a “Gender” column with values
[“Male”, “Female”], one-hot encoding creates two columns: “Male” and “Fe-
male,” with binary indicators.

1.21.4  Aggregation

Purpose: Summarize or combine data to produce a more meaningful result.
How It Works: Aggregation involves computing summary statistics like
mean, sum, count, min, max, etc., for grouped data. It’s often used in time-
series data or when reducing granularity.
Example: Suppose you have sales data recorded daily. Aggregating the
data by month can give you total monthly sales, simplifying trend analysis:

Date         Sales
2023-01-01   500
2023-01-02   600

After aggregation by month:

Month        Total Sales
January      15000
February     18000

## Page 27

Introduction to Data Science

2.1  Introduction

Data processing is a fundamental step in the data science pipeline, transform-
ing raw data into a format that can be effectively analyzed and modeled. In
today’s data-driven world, the volume, variety, and velocity of data have in-
creased significantly, making robust data processing techniques essential for
extracting meaningful insights. This chapter delves into the various stages of
data processing, which include data cleaning, integration, reduction, trans-
formation, and discretization.

Each stage of data processing plays a critical role in ensuring that
the dataset is accurate, consistent, and ready for analysis. Data cleaning
involves identifying and correcting errors, inconsistencies, and missing values
in the dataset, thereby enhancing data quality. Data integration combines
data from multiple sources, providing a unified view that is essential for
comprehensive analysis. As datasets grow larger and more complex, data
reduction techniques become vital, allowing for the efficient handling of
high-dimensional data while retaining essential information.

Once the data is cleaned, integrated, and reduced, it must be trans-
formed into a format suitable for the specific analytical methods to be ap-
plied. Data transformation encompasses a variety of techniques, including
normalization, scaling, and encoding, which adjust the data to meet the re-
quirements of various algorithms.  Finally, data discretization converts
continuous data into discrete intervals or categories, making it easier to an-
alyze and interpret, especially in the context of certain machine learning

27

## Page 28

28          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

algorithms.

This chapter provides an in-depth exploration of these data processing
techniques, emphasizing their importance in preparing data for analysis. By
understanding and applying these techniques, data scientists can ensure that
their data is of the highest quality, leading to more accurate models and more
reliable insights.

2.2  Data Cleaning Techniques

Data cleaning is a critical step in the data processing pipeline, ensuring that
the data used for analysis is accurate, consistent, and free from errors. Below
are the key techniques used in data cleaning:

2.2.1  Handling Missing Data

Missing data can arise from various sources, such as data entry errors or
incomplete surveys.  Addressing missing data is crucial to avoid biases in
analysis. Common techniques include:

    Removal: Delete rows or columns with missing values if they are few
and do not significantly affect the dataset.

     Imputation: Replace missing values with statistical measures such as
the mean, median, or mode. More advanced techniques like K-Nearest
Neighbors (KNN) imputation can also be used.

     Predictive Imputation: Use machine learning models to predict and
fill in missing values based on other features in the dataset.

2.2.2  Outlier Detection and Removal

Outliers are extreme values that can distort analysis if not properly handled.
Techniques for dealing with outliers include:

     Z-Score Method: Detect outliers by measuring how many standard
deviations an observation is from the mean. Typically, a Z-score beyond
±3 indicates an outlier.

## Page 29

2.2. DATA CLEANING TECHNIQUES                            29

     Interquartile Range (IQR): Identify outliers as values below Q1 −
1.5 × IQR or above Q3 + 1.5 × IQR.

    Capping or Transformation: Replace outliers with the nearest non-
outlier values (capping) or apply transformations like log scaling to
reduce their impact.

2.2.3  De-duplication

Duplicate records can lead to biased results by over-representing certain data
points. De-duplication techniques include:

    Exact Matching: Identify and remove rows that are exact duplicates
of each other.

    Fuzzy Matching: Use algorithms to identify near-duplicates that may
differ slightly due to typographical errors or formatting differences.

2.2.4  Standardization

Standardization ensures consistency in data formats and structures, which is
essential for reliable analysis. Techniques include:

     Standardizing Formats: Ensure that all data entries follow a con-
sistent format (e.g., dates in YYYY-MM-DD format).

    Text Normalization: Standardize text data by converting to lower-
case, removing punctuation, or expanding abbreviations (e.g., ”N/A”
to ”Not Available”).

2.2.5  Handling Inconsistent Data

Inconsistent data occurs when the same information is represented in multiple
ways.  Handling inconsistency is crucial for accurate analysis.  Techniques
include:

    Data Mapping and Transformation: Map different representations
of the same data to a standard format (e.g., mapping ”M,” ”Male,” and
”male” to ”Male”).

## Page 30

30          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

     Cross-Referencing: Use external data sources or rules to correct
inconsistencies (e.g., standardizing product codes using a master refer-
ence list).

2.2.6  Data Validation

Data validation ensures that data meets specific criteria or constraints, such
as value ranges or logical consistency. Techniques include:

    Range Checks: Ensure numerical data falls within a valid range (e.g.,
ages between 0 and 120).

     Consistency Checks: Verify that data in related fields makes logical
sense (e.g., ensuring the ”Start Date” is before the ”End Date”).

    Uniqueness Checks: Ensure values meant to be unique, such as IDs,
are not duplicated.

2.2.7  Addressing Data Type Issues

Ensuring that data is in the correct format is essential for analysis. Common
issues include:

    Type Conversion: Convert data to the appropriate data type (e.g.,
converting strings to numeric types for numerical analysis).

    Handling Mixed Data Types: Resolve issues where columns contain
multiple data types, such as numbers mixed with text.

2.3   Data Integration

Data integration involves combining data from multiple sources into a unified
view. This process is crucial in data science as it enables comprehensive anal-
ysis and helps ensure that insights are drawn from a complete and cohesive
dataset.

## Page 31

2.3.  DATA INTEGRATION                                      31

2.3.1  Importance of Data Integration

Data integration provides several benefits:

    Comprehensive Analysis: By merging data from different sources,
analysts can gain a more complete understanding of the subject matter.

     Unified View:  It creates a single, coherent view of data, making it
easier to analyze and interpret.

    Improved Accuracy: Combining data can help identify discrepancies
and inconsistencies, leading to more accurate insights.

    Enhanced Decision-Making: A unified dataset supports better decision-
making by providing a broader perspective.

2.3.2  Key Concepts in Data Integration

2.3.3  Data Sources

Data can originate from various sources such as:

     Databases (e.g., SQL, NoSQL)

     Spreadsheets (e.g., Excel)

     APIs (e.g., RESTful services)

     Data Warehouses (e.g., Amazon Redshift)

Integration requires handling different formats, structures, and semantics
from these sources.

2.3.4  Schema Matching

Different data sources might have different schemas. Schema matching in-
volves aligning these schemas to integrate data effectively.

## Page 32

32          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

2.3.5  Data Transformation

Data often needs to be transformed into a uniform format to be compatible
across sources. This includes tasks such as:

     Converting date formats

     Standardizing units of measurement

     Aggregating data

2.3.6  Data Merging

Data merging involves combining datasets based on common keys or identi-
fiers. For instance, merging sales data with customer information based on
a customer ID.

2.3.7  Handling Conflicts

Data from different sources may have discrepancies. Resolving these conflicts
is essential for accurate integration. This might involve:

     Reconciling different values

     Addressing missing data

     Normalizing inconsistent data entries

2.3.8  Examples of Data Integration

2.3.9  Example 1: Combining Customer Data from Dif-
ferent Departments

Consider a company with customer data stored in different departments:

     Sales Database: Contains information about customer purchases.

    Support Database: Contains information about customer support
interactions.

    Marketing Database: Contains information about customer engage-
ment with marketing campaigns.

## Page 33

2.3.  DATA INTEGRATION                                      33

To integrate these datasets:

1. Identify Common Keys: Use a common identifier like CustomerID.

2. Merge Datasets: Combine datasets based on CustomerID.

3. Transform Data: Standardize date formats, unify address formats,
etc.

4. Resolve Conflicts: Handle inconsistencies such as different phone
numbers or addresses for the same customer.

2.3.10  Example 2:  Integrating Financial and Opera-
tional Data

Suppose you have:

     Financial Data: Contains transaction records.

     Operational Data: Contains records of inventory and shipments.

To integrate these datasets:

1. Schema Mapping: Align schemas, such as mapping transaction IDs
to shipment IDs.

2. Data Transformation: Convert financial figures to a common cur-
rency.

3. Merge Data: Combine transaction records with shipment data based
on common fields.

2.3.11  Example 3: Integrating Data from APIs

Consider integrating data from:

    Weather API: Provides current weather data.

     Sales API: Provides sales data.

To integrate these APIs:

## Page 34

34          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

1. Fetch Data: Retrieve data from both APIs.

2. Transform Data: Convert data into a common format.

3. Merge Data: Combine weather data with sales data based on time
or location.

Data integration is a fundamental aspect of data science that involves
merging, transforming, and aligning data from various sources to create a
unified dataset. Effective data integration ensures that the resulting dataset
is accurate, complete, and ready for analysis.

2.4  Data Reduction

Data reduction involves techniques to reduce the volume of data while re-
taining its essential characteristics. This process is crucial for improving the
efficiency of data processing, reducing storage requirements, and enhancing
the performance of data analysis.

2.4.1  Importance of Data Reduction

Data reduction is important due to the following reasons:
    Improved Performance: Smaller datasets lead to faster data pro-
cessing and analysis.

     Storage Savings: Reducing data size lowers storage costs and resource
usage.

    Enhanced Visualization: Reduced data complexity simplifies data
visualization and interpretation.

    Reduced Complexity: Simpler datasets help in building more accu-
rate and efficient models.

2.4.2  Key Techniques in Data Reduction

Data Sampling

Data sampling involves selecting a representative subset of the data. This
technique reduces the data size while maintaining its statistical properties.

## Page 35

2.4. DATA REDUCTION                                         35

Example  Consider a large dataset of customer transactions. To perform
data sampling, you might randomly select a portion of the transactions (e.g.,
10%) to work with, ensuring that the sample represents the entire dataset.

Feature Selection

Feature selection involves choosing a subset of relevant features (or variables)
from the original dataset. This reduces dimensionality while retaining im-
portant information.

Example  In a dataset with hundreds of features, feature selection can be
used to retain only the most informative features, such as those with the
highest correlation to the target variable.

Data Aggregation

Data aggregation involves summarizing data by grouping and computing
statistical measures, such as mean, sum, or count. This reduces the data size
by summarizing it into more manageable forms.

Example  Aggregating sales data by month instead of daily records can
reduce the data volume while preserving trends and patterns. For instance,
total monthly sales figures can be calculated from daily sales records.

Data Compression

Data compression involves encoding data more efficiently to reduce its size.
Compression can be either lossless (preserving all original data) or lossy
(sacrificing some data for a higher reduction ratio).

Example  Compression algorithms can be applied to text or image data
to reduce file sizes.  For instance, text data can be compressed using ZIP
compression, or images can be compressed using JPEG format.
Data reduction techniques are essential for managing large datasets ef-
ficiently. By applying methods such as sampling, feature selection, aggre-
gation, and compression, data scientists can improve performance, reduce
costs, and simplify the data analysis process.

## Page 36

36          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

2.5  Data Transformation

Data transformation involves converting data into a format suitable for anal-
ysis. This process helps in enhancing data quality, facilitating data integra-
tion, and making it easier to apply analytical techniques.

2.5.1  Importance of Data Transformation

Data transformation is crucial for:
    Improving Quality: Transforming data can correct errors, fill in miss-
ing values, and standardize formats.

     Facilitating Integration:  Converting data into a common format
makes it easier to combine datasets from different sources.

     Enabling Analysis: Properly transformed data is essential for apply-
ing statistical methods and machine learning algorithms.

    Enhancing Usability: Transformed data often aligns better with the
requirements of analysis tools and techniques.

2.5.2  Key Techniques in Data Transformation

Normalization

Normalization involves scaling numerical data to a specific range, often [0,
1], to ensure that all features contribute equally to the analysis.

Example  In a dataset with features ranging from 1 to 1000, normalization
can scale values to a [0, 1] range, making comparisons and analyses more
balanced.

Standardization

Standardization transforms data to have a mean of 0 and a standard deviation
of 1. This technique is useful for data that follows a Gaussian distribution.

Example  Standardizing test scores so that they have a mean of 0 and a
standard deviation of 1 allows for comparing scores across different tests.

## Page 37

2.6. DATA DISCRETIZATION                                    37

Encoding Categorical Variables

Encoding involves converting categorical variables into numerical values,
which are required for many statistical models and algorithms.

Example  One-hot encoding converts a categorical feature like “Color”
(with values Red, Blue, Green) into binary vectors.

Aggregation

Aggregation involves summarizing data by combining values. This can in-
clude operations such as calculating sums, means, or counts over specified
groups.

Example  Aggregating sales data by region to compute total sales per re-
gion provides a summarized view of the data.
Data transformation is a critical step in data preparation that improves
data quality and usability. Techniques such as normalization, standardiza-
tion, encoding, and aggregation facilitate effective analysis and integration
of data.

2.6  Data Discretization

Data discretization involves converting continuous data into discrete cate-
gories or bins. This process simplifies data and can make it easier to analyze
and interpret, particularly when dealing with large datasets or categorical
models.

2.6.1  Importance of Data Discretization

Data discretization is important because:

     Simplifies Analysis: Converting continuous data into categories can
simplify the analysis and interpretation of the data.

    Improves Model Performance: Some algorithms perform better
with categorical data compared to continuous data.

## Page 38

38          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

     Facilitates Binning: Discretization helps in grouping data into bins,
which can be useful for various statistical analyses.

    Enhances Visualization: Discretized data can be easier to visualize,
especially in histograms or bar charts.

2.6.2  Key Techniques in Data Discretization

Equal-Width Binning

Equal-width binning divides the range of continuous data into equal-width
intervals or bins. This method is straightforward but can lead to bins with
varying frequencies.

Example  Dividing a range of ages from 0 to 100 into 5 equal-width bins
(0-20, 21-40, 41-60, 61-80, 81-100) to categorize individuals.

Equal-Frequency Binning

Equal-frequency binning divides data into bins such that each bin contains
approximately the same number of data points. This technique ensures bal-
anced bins but may result in bins of different widths.

Example  Splitting test scores into 4 bins where each bin contains approx-
imately 25% of the scores.

Clustering-Based Discretization

Clustering-based discretization uses clustering algorithms to create bins. The
data is grouped into clusters, and each cluster represents a discrete category.

Example  Using K-means clustering to group ages into clusters, with each
cluster representing a discrete age category.

Custom Binning

Custom binning involves defining bins based on domain knowledge or spe-
cific criteria. This method allows for more flexible and contextually relevant
binning.

## Page 39

2.7. EVALUATION OF CLASSIFICATION METHODS              39

Example  Creating bins for income data based on predefined income ranges,
such as Low, Middle, and High, tailored to the specific analysis needs.
Data discretization is a valuable technique for simplifying and catego-
rizing continuous data. By employing methods such as equal-width binning,
equal-frequency binning, clustering-based discretization, and custom binning,
analysts can enhance the interpretability and usability of their data.

2.7  Evaluation of Classification Methods

In classification tasks, several metrics are used to evaluate the performance
of models. These metrics include Accuracy, Precision, Recall, and F1 Score.

2.7.1  Accuracy

Definition: Accuracy measures the overall correctness of the model.  It is
the ratio of correctly predicted instances to the total instances.
Formula:
TP + TN
Accuracy =
TP + TN + FP + FN

Example: If a model correctly predicts 90 out of 100 cases, its accuracy
is 90%.
When to Use: Accuracy is useful when the classes are balanced. How-
ever, it can be misleading if the classes are imbalanced.

2.7.2  Precision

Definition: Precision measures the accuracy of positive predictions. It is the
ratio of correctly predicted positive instances to the total predicted positives.
Formula:
TP
Precision =
TP + FP

Example:  If a model predicts 30 emails as spam, and 25 of them are
actually spam, the precision is 25 or about 83%.                                      30
When to Use: Precision is important when the cost of a false positive is
high, such as in spam detection where you don’t want to mislabel important
emails.

## Page 40

40          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

2.7.3  Recall (Sensitivity)

Definition: Recall measures how well the model identifies all actual pos-
itives.  It is the ratio of correctly predicted positive instances to the total
actual positives.
Formula:
TP
Recall =
TP + FN
Example:  If there are 40 actual spam emails, and the model identifies
30 of them, the recall is 30 or 75%.                              40
When to Use: Recall is crucial when missing a positive case is costly,
such as in medical diagnoses where missing a disease can have serious conse-
quences.

2.7.4  F1 Score

Definition: The F1 Score combines Precision and Recall into a single metric.
It is the harmonic mean of Precision and Recall.
Formula:
Precision × Recall
F1 Score = 2 ×
Precision + Recall
Example: If Precision is 80% and Recall is 70%, the F1 Score is approx-
imately 74.7%.
When to Use: The F1 Score is useful when you need a balance between
Precision and Recall, and when the class distribution is uneven.

2.8  Case Study: Email Spam Detection

In this case study, we evaluate the performance of a spam detection model
using four key classification metrics: Accuracy, Precision, Recall, and F1
Score. We will use a hypothetical confusion matrix derived from the model’s
predictions.

2.8.1  Scenario

Suppose we have a spam detection model that classifies emails as either
spam (1) or not spam (0). We evaluate the model on a test dataset of
1,000 emails, resulting in the following confusion matrix:

## Page 41

2.8. CASE STUDY: EMAIL SPAM DETECTION                   41

True/Predicted Spam (1)  Not Spam (0)
Spam (1)       200         50
Not Spam (0)     30         720

Here: - **True Positives (TP):** 200 (Correctly predicted spam emails) -
**False Positives (FP):** 50 (Emails predicted as spam but are not) - **False
Negatives (FN):** 30 (Emails that are spam but predicted as not spam) -
**True Negatives (TN):** 720 (Correctly predicted not spam emails)

2.8.2  Evaluation Metrics

Accuracy

Definition: Accuracy measures the overall correctness of the model.
Formula:
TP + TN
Accuracy =
TP + TN + FP + FN

Calculation:

200 + 720        920
Accuracy =            =    = 0.92
200 + 720 + 50 + 30   1000

Result: The model’s accuracy is 92%.

Precision

Definition: Precision measures the accuracy of positive predictions.
Formula:
TP
Precision =
TP + FP

Calculation:

200     200
Precision =      =   = 0.80
200 + 50   250

Result: The model’s precision is 80%.

## Page 42

42          CHAPTER 2. INTRODUCTION TO DATA SCIENCE

Recall

Definition: Recall measures how well the model identifies all actual posi-
tives.
Formula:
TP
Recall =
TP + FN
Calculation:

200     200
Recall =      =    ≈0.87
200 + 30   230

Result: The model’s recall is approximately 87%.

F1 Score

Definition: The F1 Score combines Precision and Recall into a single metric.
Formula:
Precision × Recall
F1 Score = 2 ×
Precision + Recall
Calculation:

0.80 × 0.87       0.696
F1 Score = 2 ×       ≈2 ×     ≈0.83
0.80 + 0.87        1.67

Result: The model’s F1 Score is approximately 83%.

2.8.3  Conclusion

In this case study:  - The **Accuracy** of 92% indicates that the model is
correct most of the time. - The **Precision** of 80% suggests that when the
model predicts spam, it is correct 80% of the time. - The **Recall** of 87%
shows that the model identifies 87% of the actual spam emails.  - The **F1
Score** of 83% balances precision and recall, giving an overall performance
measure.
This analysis helps us understand the model’s strengths and weaknesses.
While the accuracy is high, precision and recall give more insight into the
model’s performance with respect to detecting spam emails and avoiding false
positives.

## Page 43

Basic Machine Learning Algorithms

3.1  Association Rule Mining

Association Rule Mining is a key data mining technique used to discover rela-
tionships between variables in large datasets. It is primarily used to identify
patterns, correlations, and associations among sets of items in transactional
databases, such as in market basket analysis. The goal is to uncover rules
that describe how the occurrence of certain items in a dataset is associated
with the occurrence of other items.

3.1.1  Basic Concepts

An association rule is an implication of the form A →B, where A and B
are disjoint itemsets. The interpretation of this rule is that if a transaction
contains itemset A, it is likely to also contain itemset B.
The key metrics used to evaluate association rules are:

     Support: The support of an itemset refers to the proportion of trans-
actions in the dataset that contain the itemset. For an association rule
A →B, the support is the proportion of transactions that contain both
A and B. Formally, for a rule A →B, support is defined as:

Number of transactions containing both A and B
Support(A →B) =                                                                                .
Total number of transactions

     Confidence: Confidence measures the likelihood that the consequent
of the rule is found in transactions where the antecedent is found. It is

43

## Page 44

44     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

the conditional probability that a transaction contains B given that it
contains A. Formally, confidence is defined as:

Number of transactions containing both A and B
Confidence(A →B) =                                                                                .
Number of transactions containing A

      Lift: Lift indicates how much more likely the consequent B is to ap-
pear given the antecedent A, compared to the overall likelihood of B
appearing in any transaction. Lift is used to measure the strength of
the association. Formally, lift is defined as:

Confidence(A →B)
Lift(A →B) =                                 .
Support(B)

3.1.2  Example of Association Rule Mining

Let us consider a simple example of a transactional dataset for market basket
analysis. The dataset contains the following transactions:

Transaction ID         Items
1             Milk, Bread, Butter
2                 Milk, Bread
3               Bread, Butter
4                Milk, Butter
5          Milk, Bread, Butter, Eggs
6                Bread, Eggs

We aim to find association rules with a minimum support of 50% and a
minimum confidence of 80%.

Step 1: Calculate Support

First, we calculate the support for all itemsets. For simplicity, consider the
following itemsets:

    Support of {Milk}: Appears in 4 transactions out of 6, so:

4
Support({Milk}) =  = 66.67%
6

## Page 45

3.1. ASSOCIATION RULE MINING                               45

    Support of {Bread}: Appears in 5 transactions out of 6, so:

5
Support({Bread}) =  = 83.33%
6

    Support of {Butter}: Appears in 4 transactions out of 6, so:

4
Support({Butter}) =  = 66.67%
6

    Support of {Milk, Bread}: Appears in 3 transactions out of 6, so:

3
Support({Milk, Bread}) =  = 50%
6

Step 2: Generate Association Rules

Next, we generate association rules and compute confidence for each. For
example:

    Rule 1: {Milk} →{Bread}:

Support({Milk, Bread})    50%
Confidence({Milk} →{Bread}) =               =     = 75%.
Support({Milk})      66.67%

Since the confidence is below the minimum threshold of 80%, this rule
is discarded.

    Rule 2: {Bread} →{Milk}:

Support({Milk, Bread})    50%
Confidence({Bread} →{Milk}) =               =     = 60%.
Support({Bread})      83.33%

This rule is also discarded because its confidence is below the threshold.

    Rule 3: {Bread, Butter} →{Milk}:

Support({Milk, Bread, Butter})   1
Confidence({Bread, Butter} →{Milk}) =                   =  = 33.33%.
Support({Bread, Butter})      3

This rule does not meet the confidence threshold either.

As this example illustrates, association rule mining requires careful selec-
tion of itemsets that meet the minimum support and confidence criteria.

## Page 46

46     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

3.1.3  Applications of Association Rule Mining

Association rule mining is widely used in various domains, including:
    Market Basket Analysis: Retailers use association rules to identify
products that are frequently purchased together, helping to optimize
store layouts and create targeted promotions.

    Recommender Systems: Online platforms, such as e-commerce web-
sites, use association rules to recommend products based on user be-
havior patterns.

     Healthcare: Association rule mining is applied to discover correlations
between symptoms, diagnoses, and treatments in medical datasets.

    Fraud Detection: Financial institutions use association rules to iden-
tify unusual patterns that may indicate fraudulent activities.

Association rules are typically generated using algorithms such as the
Apriori algorithm or the FP-Growth algorithm, which iteratively search
for frequent itemsets in the dataset and generate rules that meet predefined
thresholds for support and confidence.

3.1.4  Apriori Algorithm

The Apriori algorithm is one of the most widely used algorithms for mining
association rules. It is based on the principle that any subset of a frequent
itemset must also be frequent. This helps reduce the search space by focusing
only on itemsets that are likely to be frequent.
The Apriori algorithm works in two steps:

1. Frequent Itemset Generation: The algorithm first scans the dataset
to find all itemsets that meet a minimum support threshold. These
itemsets are known as frequent itemsets.

2. Rule Generation: Once frequent itemsets are identified, the algo-
rithm generates rules from these itemsets and calculates their confi-
dence. Only the rules that meet the minimum confidence threshold are
kept.

In this section, we will walk through a detailed example of the Apriori
algorithm, focusing on frequent itemset generation and rule creation.

## Page 47

3.1. ASSOCIATION RULE MINING                               47

3.1.5  Steps in the Apriori Algorithm

The Apriori algorithm works in two major phases:

1. Frequent Itemset Generation:  Identify all itemsets that meet a
minimum support threshold.

2. Rule Generation: Use the frequent itemsets to generate association
rules that meet a minimum confidence threshold.

3.1.6  Example Dataset

Consider the following transaction dataset:

Transaction ID     Items Purchased
1             {Milk, Bread, Butter}
2                {Milk, Bread}
3               {Bread, Butter}
4                {Milk, Butter}
5          {Milk, Bread, Butter, Eggs}
6                {Bread, Eggs}

The items in the transactions are: Milk, Bread, Butter, and Eggs. We
will apply the Apriori algorithm with a minimum support threshold of
50% (i.e., an itemset must appear in at least 3 out of 6 transactions) and a
minimum confidence threshold of 70%.

3.1.7  Step 1: Frequent Itemset Generation

The first step of the Apriori algorithm is to identify all frequent itemsets,
i.e., sets of items that appear in the dataset at least as often as the minimum
support threshold.

Iteration 1: Find Frequent 1-Itemsets

We start by finding the support for all individual items (1-itemsets):

    Support of {Milk}: Appears in 4 transactions out of 6:

4
Support({Milk}) =  = 66.67%.
6

## Page 48

48     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

    Support of {Bread}: Appears in 5 transactions out of 6:

5
Support({Bread}) =  = 83.33%.
6

    Support of {Butter}: Appears in 4 transactions out of 6:

4
Support({Butter}) =  = 66.67%.
6

    Support of {Eggs}: Appears in 2 transactions out of 6:

2
Support({Eggs}) =  = 33.33%.
6

Since the minimum support threshold is 50%, only the items {Milk},
{Bread}, and {Butter} are frequent. The item {Eggs} is discarded because
its support is below 50%.

Iteration 2: Find Frequent 2-Itemsets

Next, we generate candidate 2-itemsets from the frequent 1-itemsets ({Milk},
{Bread}, {Butter}) and calculate their support:

    Support of {Milk, Bread}: Appears in 3 transactions:

3
Support({Milk, Bread}) =  = 50%.
6

    Support of {Milk, Butter}: Appears in 3 transactions:

3
Support({Milk, Butter}) =  = 50%.
6

    Support of {Bread, Butter}: Appears in 3 transactions:

3
Support({Bread, Butter}) =  = 50%.
6

Since all of these 2-itemsets meet the minimum support threshold of 50%,
they are considered frequent.

## Page 49

3.1. ASSOCIATION RULE MINING                               49

Iteration 3: Find Frequent 3-Itemsets

Now, we generate candidate 3-itemsets from the frequent 2-itemsets ({Milk,
Bread}, {Milk, Butter}, {Bread, Butter}):

    Support of {Milk, Bread, Butter}: Appears in 2 transactions:

2
Support({Milk, Bread, Butter}) =  = 33.33%.
6

Since this 3-itemset does not meet the 50% support threshold, it is dis-
carded. No further itemsets can be generated.
At the end of the frequent itemset generation process, we have the fol-
lowing frequent itemsets:

      1-itemsets: {Milk}, {Bread}, {Butter}

      2-itemsets: {Milk, Bread}, {Milk, Butter}, {Bread, Butter}

3.1.8  Step 2: Rule Generation

Next, we generate association rules from the frequent itemsets that meet the
minimum confidence threshold of 70%.

Generating Rules from 2-Itemsets

For each 2-itemset, we generate rules and calculate their confidence:

    Rule 1: {Milk} →{Bread}:

Support({Milk, Bread})    50%
Confidence({Milk} →{Bread}) =               =     = 75%.
Support({Milk})      66.67%

This rule meets the confidence threshold of 70%.

    Rule 2: {Bread} →{Milk}:

Support({Milk, Bread})    50%
Confidence({Bread} →{Milk}) =               =     = 60%.
Support({Bread})      83.33%

This rule does not meet the confidence threshold.

## Page 50

50     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

    Rule 3: {Milk} →{Butter}:

Support({Milk, Butter})    50%
Confidence({Milk} →{Butter}) =               =     = 75%.
Support({Milk})      66.67%

This rule meets the confidence threshold.

    Rule 4: {Butter} →{Milk}:

Support({Milk, Butter})    50%
Confidence({Butter} →{Milk}) =               =     = 75%.
Support({Butter})      66.67%

This rule meets the confidence threshold.

    Rule 5: {Bread} →{Butter}:

Support({Bread, Butter})    50%
Confidence({Bread} →{Butter}) =                =     = 60%.
Support({Bread})      83.33%

This rule does not meet the confidence threshold.

    Rule 6: {Butter} →{Bread}:

Support({Bread, Butter})    50%
Confidence({Butter} →{Bread}) =                =     = 75%.
Support({Butter})      66.67%

This rule meets the confidence threshold.

At the end of the rule generation step, the valid association rules that
meet both the support and confidence thresholds are:

     {Milk} →{Bread} with 75% confidence.

     {Milk} →{Butter} with 75% confidence.

     {Butter} →{Milk} with 75% confidence.

     {Butter} →{Bread} with 75% confidence.

In this example, we applied the Apriori algorithm to a simple transaction
dataset to identify frequent itemsets and generate association rules. By set-
ting minimum thresholds for support and confidence, we were able to filter
out less meaningful patterns and focus on the strongest associations in the

## Page 51

3.2. LINEAR REGRESSION                                      51

data. This approach is widely used in market basket analysis, recommenda-
tion systems, and many other domains.
Association rule mining is a powerful tool for uncovering hidden patterns
and relationships within datasets. By using metrics like support, confidence,
and lift, it helps analysts and organizations derive meaningful insights from
transactional data. Though the process requires careful threshold selection,
its applications range from retail analysis to healthcare and beyond, making
it a versatile technique in data science and machine learning.

3.2  Linear Regression

Linear Regression is one of the simplest and most widely used algorithms in
supervised learning. It models the relationship between a dependent variable
(output) and one or more independent variables (input) by fitting a linear
equation to observed data. The goal is to predict the value of the dependent
variable based on the independent variables.

3.2.1  Mathematical Model of Linear Regression

The general form of a linear regression model is:

y = β0 + β1x1 + β2x2 + · · · + βnxn + ϵ,

where:

     y is the dependent variable (target).

     β0 is the intercept of the model.

      β1, β2, . . . , βn are the coefficients representing the relationship between
the dependent variable and independent variables x1, x2, . . . , xn.

      ϵ represents the error term.

3.2.2  Ordinary Least Squares (OLS)

The most common method used to estimate the coefficients in linear regres-
sion is the Ordinary Least Squares (OLS) method. OLS minimizes the

## Page 52

52     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

sum of the squared differences between the observed values and the pre-
dicted values from the model. Formally, the OLS estimates the coefficients
β0, β1, . . . , βn by minimizing the cost function:
m
J(β0, β1, . . . , βn) = X (yi −ˆyi)2,

i=1
where m is the number of observations, yi is the actual value, and ˆyi is the
predicted value.

3.2.3  Example of Linear Regression

Consider a dataset with one independent variable, representing the number
of hours studied, and one dependent variable, the test score achieved.

Hours Studied  Test Score
2             50
3             60
5             75
7             85
9             95

We fit a linear regression model to predict the test score based on the
number of hours studied. The equation for this model is:

Score = 40 + 6 × Hours Studied.

Here, 40 is the intercept, and 6 is the coefficient of the independent variable
(hours studied).  Using this model,  if a student studies for 8 hours, the
predicted test score is:

Predicted Score = 40 + 6 × 8 = 88.

3.2.4  Applications of Linear Regression

Linear regression is widely used in various fields such as:
      Predicting house prices based on features like size, location, and number
of rooms.

     Modeling the relationship between advertising spend and sales in mar-
keting.

     Estimating the impact of temperature on electricity consumption.

## Page 53

3.3. LOGISTIC REGRESSION                                    53

3.3  Logistic Regression

Logistic Regression is a classification algorithm used when the dependent
variable is binary (i.e., it has two possible outcomes, such as 0 and 1, or True
and False). Unlike linear regression, which predicts a continuous outcome,
logistic regression predicts the probability of the dependent variable falling
into a particular category.

3.3.1  Mathematical Model of Logistic Regression

In logistic regression, the probability of an event is modeled as a function of
the independent variables using the logistic function or sigmoid function.
The logistic function is defined as:

1
P(y = 1|x) =                           1 + e−(β0+β1x1+β2x2+···+βnxn),

where:

     P(y = 1|x) is the probability that the dependent variable y equals 1
given the independent variables x1, x2, . . . , xn.

      β0, β1, . . . , βn are the model coefficients, similar to linear regression.

The logistic regression model predicts a probability between 0 and 1.  If
this probability is greater than a specified threshold (commonly 0.5), the
model classifies the outcome as 1 (positive class). Otherwise, it classifies the
outcome as 0 (negative class).

3.3.2  Maximum Likelihood Estimation (MLE)

The coefficients of a logistic regression model are typically estimated using
Maximum Likelihood Estimation (MLE). MLE finds the coefficients
that maximize the likelihood of observing the given dataset.

3.3.3  Example of Logistic Regression

Consider a dataset where we want to predict whether a student will pass (1)
or fail (0) a test based on the number of hours studied:

## Page 54

54     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

Hours Studied  Pass (1) / Fail (0)
1                 0
2                 0
3                 0
4                 1
5                 1
6                 1

We fit a logistic regression model to estimate the probability of passing
based on the number of hours studied. The logistic regression equation might
look like this:
1
P(Pass) =                        Studied),                           1 + e−(β0+β1×Hours
where β0 = −4 and β1 = 1 are the model coefficients estimated by MLE.
For a student who studies 5 hours, the predicted probability of passing
is:
1           1
P(Pass) =         =        ≈0.73.
1 + e−(−4+1×5)   1 + e−1
Since the predicted probability (0.73) is greater than 0.5, the model predicts
that the student will pass.

3.3.4  Applications of Logistic Regression

Logistic regression is commonly used in various fields, including:

    Medical Diagnosis: Predicting whether a patient has a particular
disease based on diagnostic features.

     Credit Scoring: Classifying whether a loan applicant is likely to de-
fault on a loan.

     Marketing: Predicting whether a customer will purchase a product
based on past behaviors.

3.4  Variations in Linear Regression

Linear regression has several variations to handle different types of data,
account for overfitting, and address specific challenges like multicollinearity
and non-linearity. Below are the most common variations:

## Page 55

3.4. VARIATIONS IN LINEAR REGRESSION                      55

3.4.1  Simple Linear Regression

Definition: Simple linear regression models the relationship between a de-
pendent variable and a single independent variable.
Equation:
y = β0 + β1x + ϵ

Use Case: Predicting a single output based on one input, such as predicting
house prices based on square footage.

3.4.2  Multiple Linear Regression

Definition:  Multiple linear regression models the relationship between a
dependent variable and several independent variables.
Equation:
y = β0 + β1x1 + β2x2 + · · · + βnxn + ϵ

Use Case: Predicting outcomes based on multiple factors, such as predicting
house prices based on square footage, number of rooms, and location.

3.4.3  Polynomial Regression

Definition: Polynomial regression captures non-linear relationships by mod-
eling the dependent variable as a polynomial of the independent variables.
Equation:
y = β0 + β1x + β2x2 + · · · + βnxn + ϵ

Use Case: Suitable when the relationship between variables is non-linear,
such as modeling the population growth over time.

3.4.4  Ridge Regression (L2 Regularization)

Definition: Ridge regression introduces an L2 penalty to prevent overfitting
by shrinking less important coefficients.
Equation:
m                n
J(β) = X (yi −ˆyi)2 + λ X β2j
i=1               j=1
Use Case: Useful when multicollinearity exists, or when the model has many
features, such as in high-dimensional data. Ridge shrinks coefficients toward
zero but keeps all predictors.

## Page 56

56     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

3.4.5  Lasso Regression (L1 Regularization)

Definition: Lasso regression introduces an L1 penalty, which can shrink
some coefficients to zero, performing feature selection.
Equation:
m                n
J(β) = X (yi −ˆyi)2 + λ X |βj|

i=1               j=1

Use Case:  Ideal when irrelevant variables need to be automatically ex-
cluded, since Lasso forces coefficients of non-significant predictors to zero.

3.4.6  Elastic Net Regression

Definition: Elastic Net combines both L1 and L2 penalties from Lasso and
Ridge, respectively, to balance feature selection and coefficient shrinkage.
Equation:
m                 n           n
J(β) = X (yi −ˆyi)2 + λ1 X β2j + λ2 X |βj|
i=1                j=1         j=1

Use Case: Ideal for datasets with many correlated features, balancing Ridge
and Lasso’s strengths.

3.4.7  Stepwise Regression

Definition: Stepwise regression involves adding or removing predictors it-
eratively to build the best model based on statistical criteria.
Methods:

    Forward Selection: Adds variables one by one.

    Backward Elimination: Starts with all variables and removes the
least significant one at a time.

     Stepwise: Combines forward selection and backward elimination.

Use Case: Useful when there are many predictors, and only a subset is
relevant.

## Page 57

3.4. VARIATIONS IN LINEAR REGRESSION                      57

3.4.8  Robust Regression

Definition: Robust regression reduces the influence of outliers by minimiz-
ing a different cost function that is less sensitive to large errors.
Methods:

     M-estimators: Reduce the influence of outliers by downweighting
large residuals.

   RANSAC (Random Sample Consensus): Fits models to random
subsets and ignores outliers.

Use Case: Applied when the dataset contains significant outliers that could
distort ordinary least squares (OLS) models.

3.4.9  Bayesian Linear Regression

Definition: Bayesian linear regression incorporates prior distributions on
model parameters, giving probabilistic estimates of the coefficients rather
than point estimates.
Equation:
p(β|X, y) ∝p(y|X, β)p(β)

Use Case: Useful when prior knowledge about the parameters is available
or when quantifying uncertainty in predictions is important.

3.4.10  Multivariate Linear Regression

Definition: Multivariate linear regression predicts multiple dependent vari-
ables using the same set of independent variables.
Equation:
Y = Xβ + ϵ

Use Case: When there are multiple related outcomes, such as predicting
both height and weight based on age and gender.
These variations of linear regression extend the basic model to accommo-
date different types of data, prevent overfitting, handle outliers, and deal with
multicollinearity. The choice of variation depends on the specific problem at
hand, the structure of the dataset, and the modeling goals.

## Page 58

58     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

3.5  Decision Trees

3.5.1  Introduction

Decision trees are widely used in machine learning, data mining, and statistics
for making predictions and decisions based on data. They create a clear visual
structure that resembles a flowchart, where each node represents a decision,
branch, or outcome.

3.5.2  Structure of a Decision Tree

    Root Node: Represents the entire dataset and the first decision to be
made.

     Internal Nodes: Represent decisions or tests on attributes, each with
one or more branches.

     Branches: Show the outcomes of each decision, leading to other nodes.

     Leaf Nodes: Final nodes that represent predictions or outcomes with
no further splits.

3.5.3  How Decision Trees Work

The process of building a decision tree involves:

1. Selecting the Best Attribute: Using metrics such as Gini impurity,
entropy, or information gain, the best attribute for splitting the data
is chosen.

2. Splitting the Dataset: The dataset is split into subsets based on the
chosen attribute.

3. Recursion: The process repeats for each subset until a stopping cri-
terion is met (e.g., maximum depth or purity of nodes).

## Page 59

3.5. DECISION TREES                                          59

3.5.4  Key Metrics for Splitting
     Gini Impurity: Measures the probability that a randomly chosen
element would be incorrectly classified. A lower Gini value indicates a
better split.
n
Gini = 1 − X p2i
i=1
where pi is the probability of an instance being classified into class i.

     Entropy: Measures the impurity or randomness in the data.

n
Entropy = − X pi log2(pi)
i=1

where pi is the probability of an instance being classified into class i.

     Information Gain: Represents the reduction in entropy or impurity
after splitting the dataset on an attribute.

n
|Di|
Information Gain = Entropyparent − X           · Entropy(Di)
|D|
i=1

where D is the dataset, and Di is the subset of D after splitting on the
attribute.

3.5.5  Example: Decision Tree for Predicting Whether
a Customer Will Purchase

A retail store wants to predict whether a customer will make a purchase
based on three attributes:
    Age (Young, Middle-aged, Senior)

    Income Level (High, Medium, Low)

    Student Status (Yes, No)

The target variable is:
     Will Purchase (Yes, No)

We have the following dataset:

## Page 60

60     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

Age    Income Level  Student Status  Will Purchase
Young         High          No           No
Young         High             Yes              Yes
Middle-aged      High          No              Yes
Senior      Medium         No              Yes
Senior        Low          No           No
Senior        Low             Yes              Yes
Middle-aged      Low             Yes              Yes
Young      Medium         No           No
Young        Low             Yes              Yes
Senior      Medium           Yes              Yes
Middle-aged    Medium         No              Yes
Middle-aged      High             Yes              Yes
Senior      Medium         No           No

Table 3.1: Customer Purchase Dataset

Step 1: Calculating Entropy for the Root Node

First, calculate the entropy of the target variable (Will Purchase) for the
entire dataset.

Entropyparent = −p(Yes) log2(p(Yes)) −p(No) log2(p(No))

The dataset has:

    9 Yes outcomes

    5 No outcomes

Thus:
9            5
p(Yes) = 14,  p(No) = 14

Entropyparent = −9 log2   9 −5 log2   5  ≈0.940
14      14    14      14

Step 2: Calculating Information Gain for Each Attribute

Now, we compute the information gain for each attribute to determine the
best attribute for the first split.

## Page 61

3.5. DECISION TREES                                          61

Information Gain for Age

We split the dataset by Age (Young, Middle-aged, Senior) and calculate the
entropy for each subset.

    Age = Young: 4 instances (2 Yes, 2 No)

Entropy(Young) = −2 log2  2 −2 log2  2 = 1.0
4      4    4      4

    Age = Middle-aged: 4 instances (4 Yes, 0 No)

Entropy(Middle-aged) = −4 log2  4 −0 log2  0 = 0
4      4    4      4

    Age = Senior: 5 instances (3 Yes, 2 No)

Entropy(Senior) = −3 log2  3 −2 log2  2  ≈0.971
5      5    5      5

Now, we calculate the weighted average entropy for the Age attribute:

4         4       5
Entropy(Age) =  × 1.0 +  × 0 +  × 0.971 ≈0.693
14        14      14

Information Gain(Age) = Entropyparent−Entropy(Age) = 0.940−0.693 = 0.247

Information Gain for Income Level

Following a similar process, we split by Income Level (High, Medium, Low)
and calculate entropies:

     High: 4 instances (3 Yes, 1 No)

Entropy(High) ≈0.811

    Medium: 4 instances (2 Yes, 2 No)

Entropy(Medium) = 1.0

## Page 62

62     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

    Low: 5 instances (4 Yes, 1 No)

Entropy(Low) ≈0.722

4           5           5
Entropy(Income) =  × 0.811 +  × 0.722 +  × 1.0 ≈0.856
14          14          14

Information Gain(Income) = Entropyparent−Entropy(Income) = 0.940−0.856 = 0.084

Information Gain for Student Status

Finally, we compute for Student Status (Yes, No).
     Yes: 6 instances (5 Yes, 1 No)

Entropy(Yes) ≈0.650

    No: 8 instances (4 Yes, 4 No)

Entropy(No) = 1.0

6           8
Entropy(Student Status) =  × 0.650 +  × 1.0 ≈0.836
14          14

Information Gain(Student Status) = Entropyparent−Entropy(Student Status) = 0.940−0.836 =

Step 3: Choosing the Best Attribute for the Split

Among Age, Income Level, and Student Status, the highest information
gain is from Age (0.247), so we split the data first on Age.

Step 4: Recursive Splitting

We continue recursively, applying the same process to each subset created by
the Age attribute until reaching stopping criteria (such as when all instances
in a node have the same class or a maximum tree depth).
This decision tree allows us to predict if a customer is likely to make a
purchase based on age, income level, and student status. The tree structure
provides an intuitive, visual model for the classification process.

## Page 63

3.5. DECISION TREES                                          63

3.5.6  Advantages of Decision Trees
     Interpretability: Decision trees are easy to interpret and visualize.

     Versatility: They can be used for both classification and regression.

   No Need for Feature Scaling: Trees are unaffected by feature scal-
ing.

     Non-linear Relationships: Capable of capturing complex, non-linear
relationships between variables.

3.5.7  Disadvantages of Decision Trees
     Overfitting: Trees can become overly complex and fit the training
data too closely.

      Instability: Small changes in data can produce a different tree struc-
ture.

     Bias Towards Multi-level Features: Attributes with many levels
can dominate the tree structure.

3.5.8  Pruning

Pruning helps prevent overfitting by removing nodes that provide little clas-
sification power.

     Pre-pruning (Early Stopping): Stops tree growth at a certain point,
e.g., setting a maximum depth.

     Post-pruning: Trims nodes from a fully grown tree based on perfor-
mance on a validation set.

3.5.9  Example

Suppose we want to classify customers as ”Will Buy” or ”Will Not Buy”
based on attributes like age and income. A decision tree might first split on
”Income Level” and then further split based on ”Age Range,” with each path
leading to a leaf node that predicts buying behavior.

## Page 64

64     CHAPTER 3. BASIC MACHINE LEARNING ALGORITHMS

3.5.10  Applications
     Business: Decision-making in strategic planning and resource alloca-
tion.

     Healthcare: Assists in diagnosis and treatment decisions.

     Finance: Used for credit scoring and risk assessment.

     Marketing: Customer segmentation and behavior prediction.
