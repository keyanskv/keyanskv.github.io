---
title: "Day 1 — Install Ansible and Build Your Lab"
slug: "day-01-setup-and-lab"
description: "Understand what Ansible does and get your first successful connection to a managed node."
date: "2026-09-01"
updated: "2026-09-01"
category: "Ansible"
tags:
  - Ansible
  - DevOps
  - Automation
  - SSH
  - Linux
featured: false
published: true
author: "Keyan"
day: 1
series: "7-Day Ansible Challenge"
difficulty: "Beginner"
time: "1–2 hours"
---

# 🚀 Day 1 — Install Ansible and Build Your Lab

## 🎯 Goal

Understand what Ansible does and get your **first successful connection** to a managed node.

## 📖 Learn

- **Ansible** — an open-source, agentless automation tool used for IT configuration management.
- **Control node** — the machine where Ansible is installed and from which you run playbooks.
- **Managed node** — a remote machine that Ansible controls and configures.
- **SSH** — the secure shell service Ansible uses to reach managed nodes.
- **Inventory** — a file listing managed nodes with their connection details (group, user, Python path, become password).
- **Ad-hoc commands** — one-off commands for quick tasks or fact gathering.
- **YAML** — the human-readable markup language used for playbooks.
- **`ansible`** — the main CLI. Key features: agentless, simple syntax, idempotent.
- **`ansible-playbook`** — runs a YAML file containing a series of tasks against managed nodes.

## ✅ TODO

### 1. Install Ansible

```bash
sudo apt update
sudo apt install software-properties-common -y
sudo apt-add-repository --yes --update ppa:ansible/ansible
sudo apt install ansible
```

Alternatives:

```bash
pip install ansible
```

```bash
sudo dnf install epel-release -y
sudo dnf install ansible -y
```

### 2. Check the version

```bash
$ ansible --version
ansible [core 2.21.3]
  config file = /etc/ansible/ansible.cfg
  configured module search path = ['/home/keyan/.ansible/plugins/modules', '/usr/share/ansible/plugins/modules']
  ansible python module location = /usr/lib/python3/dist-packages/ansible
  ansible collection location = /home/keyan/.ansible/collections:/usr/share/ansible/collections
  executable location = /usr/bin/ansible
  python version = 3.12.3 (main, Jun 19 2026, 12:46:00) [GCC 13.3.0] (/usr/bin/python3)
  jinja version = 3.1.2
  pyyaml version = 6.0.1 (with libyaml v0.2.5)
```

### 3. Create a project directory

```bash
mkdir -p challenge/ansible/day-1
cd challenge/ansible/day-1
```

### 4. Create an inventory file

```bash
nano host.ini
```

```ini
[alpine]
192.168.122.92 ansible_user=root
192.168.122.153 ansible_user=root

[alpine:vars]
ansible_python_interpreter=/usr/bin/python
ansible_become_password=alone

[debian]
192.168.122.82 ansible_user=keyan
192.168.122.18 ansible_user=keyan

[debian:vars]
ansible_python_interpreter=/usr/bin/python3
ansible_become=true
ansible_become_password=12345
```

### 5. Set up password-less SSH

```bash
ssh-keygen
ssh-copy-id username@192.168.122.82
```

### 6. Test SSH

```bash
$ ssh root@192.168.122.92
Welcome to Alpine!

alpine:~#
```

### 7. Run `ansible ping`

```bash
$ ansible debian -m ping -i host.ini
192.168.122.18 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
192.168.122.82 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
```

### 8. Run your first ad-hoc command

```bash
$ ansible all -m ping -i host.ini
192.168.122.82 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
192.168.122.18 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
192.168.122.92 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
192.168.122.153 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
```

## 🧪 Commands to practice

```bash
ansible --version

mkdir ansible-7day
cd ansible-7day

mkdir inventory playbooks
```

Expected layout:

```text
ansible-7day/
├── inventory/
├── playbooks/
└── ansible.cfg
```

Minimal inventory:

```ini
[servers]
server1 ansible_host=192.168.1.100 ansible_user=ubuntu
```

Test it:

```bash
ansible servers -m ping
```

## 🏆 Day 1 Challenge

Make Ansible successfully return:

```text
server1 | SUCCESS => {
    "changed": false,
    "ping": "pong"
}
```

**Don't continue until this works.**

---

⬅️ *Start of the series* | ➡️ [Day 2 — Your First Playbook](day-02-first-playbook.md)
