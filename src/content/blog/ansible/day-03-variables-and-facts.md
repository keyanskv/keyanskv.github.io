---
title: "Day 3 — Variables and Facts"
slug: "day-03-variables-and-facts"
description: "Make your playbooks reusable instead of hard-coding values everywhere."
date: "2026-09-03"
updated: "2026-09-03"
category: "Ansible"
tags:
  - Ansible
  - Variables
  - Facts
  - Automation
featured: false
published: true
author: "Keyan"
day: 3
series: "7-Day Ansible Challenge"
difficulty: "Beginner+"
time: "1–2 hours"
---

# 📅 Day 3 — Variables + Facts

## 🎯 Goal

Make your playbooks reusable instead of hard-coding values everywhere.

## 📖 Learn

- **Variables** — key/value pairs that make playbooks scalable, reusable, and environment-aware.
  - **Allowed characters:** letters, numbers, and underscores only.
  - **Starting character:** must start with a letter or underscore, never a number.
  - **Reserved keywords:** Ansible and Python reserved words are not allowed.
- **`vars`** — inline variable declaration inside a play.
- **`vars_files`** — load variables from a separate YAML file.
- **Ansible facts** — auto-discovered information about the managed system (`gather_facts: false` disables collection).
- **`register`** — store the result of a task in a variable.
- **`debug`** — print variables and messages to make debugging easier.

## ✅ TODO

### 1. Create a variable for the package name

```yaml
---
- name: Use variables in ansible
  hosts: alpine
  become: true
  vars:
    web_use: apache2
    use_docker: docker

  tasks:
    - name: Print the variable values
      ansible.builtin.debug:
        msg: "Installing {{ web_use }} and {{ use_docker }}"

    - name: Install apache2
      community.general.apk:
        name: "{{ web_use }}"
        state: present
        update_cache: true

    - name: Install docker
      community.general.apk:
        name: "{{ use_docker }}"
        state: present
        update_cache: true
```

### 2. Create a variable for the application name

Same `vars:` block as above — move it to `vars_files: app.yml` once it grows.

### 3. Use `{{ variable }}` syntax

```yaml
---
- name: Use variables in ansible
  hosts: alpine
  become: true
  vars:
    web_use: apache2
    use_docker: docker

  tasks:
    - name: Print the variable values
      ansible.builtin.debug:
        msg: "Installing {{ web_use }} and {{ use_docker }}"
```

### 4. Display server information

Ad-hoc fact gathering:

```bash
$ ansible alpine -i host.ini -m ansible.builtin.setup
```

Playbook:

```yaml
---
- name: Display Server Information
  hosts: all
  gather_facts: true
  tasks:
    - name: Print key system information
      ansible.builtin.debug:
        msg:
          - "Hostname:      {{ ansible_facts['hostname'] }}"
          - "Operating System: {{ ansible_facts['distribution'] }} {{ ansible_facts['distribution_version'] }}"
          - "Kernel Version:   {{ ansible_facts['kernel'] }}"
          - "Total RAM:       {{ ansible_facts['memtotal_mb'] }} MB"
          - "vCPUs:           {{ ansible_facts['processor_vcpus'] }}"
          - "Primary IP:      {{ ansible_facts['default_ipv4']['address'] | default('No IP') }}"
```

Output:

```bash
$ ansible-playbook sys.yaml -i host.ini -l alpine

TASK [Print key system information] ********************************************
ok: [192.168.122.92] => {
    "msg": [
        "Hostname:      alpine",
        "Operating System: Alpine 3.24.1",
        "Kernel Version:   6.18.44-0-lts",
        "Total RAM:       738 MB",
        "vCPUs:           1",
        "Primary IP:      192.168.122.92"
    ]
}
```

### 5. Register command output

```yaml
---
- name: Capture and print command output
  hosts: alpine
  become: true

  tasks:
    - name: Run a shell command
      ansible.builtin.command: uname -a
      register: command_output

    - name: Print the full captured object
      ansible.builtin.debug:
        var: command_output
```

### 6. Print the output

```bash
$ ansible-playbook output.yaml -i host.ini -l alpine

TASK [Print the full captured object] ******************************************
ok: [192.168.122.92] => {
    "command_output": {
        "changed": true,
        "cmd": ["uname", "-a"],
        "rc": 0,
        "stdout": "Linux alpine 6.18.44-0-lts ... i686 Linux",
        "stdout_lines": [
            "Linux alpine 6.18.44-0-lts ... i686 Linux"
        ]
    }
}
```

### Quick reference

```yaml
vars:
  web_package: nginx
  web_service: nginx
```

```yaml
- name: Install web server
  ansible.builtin.apt:
    name: "{{ web_package }}"
    state: present
```

```yaml
- name: Show OS information
  ansible.builtin.debug:
    var: ansible_distribution
```

## 🏆 Day 3 Challenge

Create a playbook that prints:

```text
Hostname: ...
OS: ...
Version: ...
Architecture: ...
IP Address: ...
```

---

⬅️ [Day 2 — First Playbook](day-02-first-playbook.md) | ➡️ [Day 4 — Templates](day-04-templates.md)
