# SEO Content Plan

This content plan is based on the existing portfolio (`src/data/portfolio.js`), the published **7-Day Ansible Challenge** blog series (`src/content/blog/ansible/`), and the available Google Search Console export (`Nov 10–23, 2026`).

> Note: No search volumes or competition scores are fabricated here. Prioritization is based on relevance to your actual projects, skills, and observed Search Console impressions.

---

## 1. Search Console Observations (Nov 10–23, 2026)

- **Homepage (`https://keyanskv.github.io/`)**:
  - `Nov 17–23, 2026`: **88 impressions**, **0 clicks**, **0% CTR**, **average position 3.69** (up from 35 impressions at position 3.17 the prior week).
  - **Key takeaway**: The homepage is ranking on page 1 (top 4 average), but 0% CTR indicates the search snippet (`<title>` and `<meta description>`) and rich/social signals need stronger clarity and relevance.
- **Queries**:
  - `"keyan software solutions"`: **2 impressions**, **0 clicks**, **position 12** (Mobile, India). Other queries behind the 88 impressions were anonymized by Google Search Console.
- **Blog Coverage**:
  - Zero `/blog/` URLs appeared in the Nov 17–23 export because the blog was newly added and the previous build script skipped subdirectory posts. Fixing the build + submitting `sitemap.xml` in Search Console is the immediate prerequisite for indexing.

---

## 2. Content Gaps & Existing Content Improvements

### Existing Series Improvements (7-Day Ansible Challenge)
- **Add `featured_image` & `featured_image_alt`** to each of the 7 Ansible posts (e.g., architecture/lab diagrams) to improve visual CTR and social sharing.
- **Cross-link to GitHub project**: Link relevant Ansible posts (e.g., Day 2, Day 6, Day 7) to your `ansible_debain_playbook` repository (`https://github.com/keyanskv/ansible_debain_playbook`) and vice versa.
- **Add a Series Overview / Hub section** in Day 1 or a dedicated overview post so readers landing on any day can jump to any other day easily.

---

## 3. Prioritized New Blog Topics

### Topic 1: Debian Server Setup & Hardening with Ansible Playbooks
- **Suggested Title**: `Automating Debian Server Setup with Ansible Playbooks`
- **Primary Target Keyword**: `ansible debian playbook`
- **Supporting Keywords**: `debian server automation`, `ansible yaml playbook`, `linux configuration management`
- **Search Intent**: Informational / Tutorial
- **Priority**: **High (Priority 1)**
- **Reason**: Directly supports your `Ansible Debian Playbook` portfolio project (`ansible_debain_playbook`) and extends your existing 7-Day Ansible Challenge series.
- **Suggested Outline**:
  1. Why automate Debian setup with Ansible
  2. Project structure & inventory setup
  3. Installing packages, creating users, and configuring SSH/firewall
  4. Testing idempotency on a Debian host
  5. Next steps & link to the GitHub repository
- **Internal Links**:
  - Link to `/blog/day-02-first-playbook/` and `/blog/day-06-roles/`
  - Link from the `Ansible Debian Playbook` card on `/`

---

### Topic 2: Docker Lab for Testing Ansible Playbooks Locally
- **Suggested Title**: `Building a Local Docker Lab to Practice Ansible Playbooks`
- **Primary Target Keyword**: `ansible docker lab`
- **Supporting Keywords**: `test ansible locally with docker`, `ansible multi node docker`, `ubuntu docker ssh ansible`
- **Search Intent**: Informational / How-to
- **Priority**: **High (Priority 1)**
- **Reason**: Your Day 7 post mentions using a local Docker lab with Ubuntu containers, and `Docker` is a core skill in your portfolio (`Learning` & `Skills`). A dedicated guide captures beginners who want to practice Ansible without cloud VMs.
- **Suggested Outline**:
  1. Why use Docker containers as Ansible managed nodes
  2. Dockerfile for an SSH-enabled Ubuntu/Alpine container
  3. Running multiple target containers
  4. Inventory configuration for Docker containers
  5. Running `ansible all -m ping` and sample playbooks
- **Internal Links**:
  - Link to `/blog/day-01-setup-and-lab/` and `/blog/day-07-final-project/`

---

### Topic 3: Linux Networking & Firewall Basics with Nmap and iptables
- **Suggested Title**: `Practical Linux Network Troubleshooting with Nmap and ss`
- **Primary Target Keyword**: `linux network troubleshooting nmap`
- **Supporting Keywords**: `nmap port scanning basics`, `linux networking commands`, `tcp ip troubleshooting`
- **Search Intent**: Informational
- **Priority**: **Medium (Priority 2)**
- **Reason**: Aligns with your Network Engineer experience (`Aug 2025 – May 2026`), Cisco Networking Basics certification, and Cybersecurity/Nmap skills in `portfolio.js`.
- **Suggested Outline**:
  1. Checking local interfaces and open sockets (`ip`, `ss`)
  2. Verifying DNS and routing (`dig`, `traceroute`)
  3. Auditing open ports safely with `nmap`
  4. Common firewall/connectivity checks
- **Internal Links**:
  - Link to `/blog/` Networking/Cybersecurity category and portfolio Experience/Skills sections.

---

### Topic 4: Building a Chest X-Ray Pneumonia Classifier with TensorFlow & Flask
- **Suggested Title**: `Deploying a TensorFlow CNN Model with Flask: Pneumonia Detection Walkthrough`
- **Primary Target Keyword**: `deploy tensorflow model with flask`
- **Supporting Keywords**: `cnn chest xray classification`, `keras image preprocessing`, `python ml web app`
- **Search Intent**: Informational / Project Case Study
- **Priority**: **Medium (Priority 2)**
- **Reason**: Supports your flagship featured project (`Pneumonia Detection`) on the homepage and creates a natural internal link between the project card and technical write-up.
- **Suggested Outline**:
  1. Problem overview & dataset preprocessing
  2. CNN architecture in TensorFlow/Keras
  3. Model evaluation & avoiding overfitting
  4. Serving predictions through a Flask API
- **Internal Links**:
  - Link from `Pneumonia Detection` project card on `/` to the article.

---

### Topic 5: Getting Started with Responsible Vulnerability Research (VDP)
- **Suggested Title**: `Beginner's Checklist for Responsible Vulnerability Disclosure Programs`
- **Primary Target Keyword**: `responsible vulnerability disclosure checklist`
- **Supporting Keywords**: `vdp bug bounty basics`, `web security testing methodology`, `ethical security research`
- **Search Intent**: Informational
- **Priority**: **Low (Priority 3)**
- **Reason**: Supports your Bugcrowd VDP acknowledgments (`Security` section) and differentiates your portfolio in cybersecurity.
- **Suggested Outline**:
  1. Understanding scope and rules of engagement
  2. Reconnaissance and asset mapping
  3. Common low-hanging web misconfigurations
  4. Writing clear, reproducible vulnerability reports
- **Internal Links**:
  - Link from the `Security` section on `/` and `/blog/`.
