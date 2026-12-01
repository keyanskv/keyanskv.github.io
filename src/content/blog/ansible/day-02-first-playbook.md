---
title: "Day 2 — Your First Playbook"
slug: "day-02-first-playbook"
description: "Stop using ad-hoc commands and start writing reusable automation with Ansible playbooks."
date: "2026-09-02"
updated: "2026-09-02"
category: "Ansible"
tags:
  - Ansible
  - Playbooks
  - DevOps
  - Modules
featured: false
published: true
author: "Keyan"
day: 2
series: "7-Day Ansible Challenge"
difficulty: "Beginner"
time: "1–2 hours"
---

# 📅 Day 2 — Your First Playbook

## 🎯 Goal

Stop using ad-hoc commands and start writing reusable automation.

## 📖 Learn

- **Playbooks** — a human-readable, YAML-formatted program that describes automation.
- **Plays** — an ordered group of tasks focused on a set of target hosts.
- **Tasks** — a single unit of work applied to a managed node.
- **Modules** — small, standalone scripts that perform work. Common categories:
  1. **System** — manage users, services, and system state.
  2. **Package** — install/remove software (`ansible.builtin.apt`, `ansible.builtin.yum`, `community.general.apk`).
  3. **Files** — create, update, and read files.
  4. **Cloud** — provision and configure AWS / GCP services.
- **`become`** — escalate privileges to run a task as root.
- **`name`** — human-readable description shown in playbook output.
- **YAML indentation** — spaces (never tabs) define the parent/child relationship.

## ✅ TODO

### 1. Create `site.yml`

```yaml
---
- name: Deploy Nginx Website on Alpine Linux
  hosts: alpine
  become: true

  tasks:
    - name: Install Nginx package
      community.general.apk:
        name: nginx
        state: present
        update_cache: true

    - name: Ensure custom web root directory exists
      ansible.builtin.file:
        path: /var/www/html
        state: directory
        mode: '0755'
        owner: nginx
        group: nginx

    - name: Copy website HTML file to the custom web root
      ansible.builtin.copy:
        src: index.html
        dest: /var/www/html/index.html
        mode: '0644'
        owner: nginx
        group: nginx

    - name: Copy custom Nginx configuration file
      ansible.builtin.copy:
        src: nginx.conf
        dest: /etc/nginx/nginx.conf
        mode: '0644'
        owner: root
        group: root
      notify: Restart Nginx

    - name: Start and enable Nginx service
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Restart Nginx
      ansible.builtin.service:
        name: nginx
        state: restarted
```

### 2. Run the playbook

```bash
$ ansible-playbook install.yaml -i host.ini -l alpine

PLAY [Install Nginx on alpine linux] *******************************************

TASK [Gathering Facts] *********************************************************
ok: [192.168.122.92]
ok: [192.168.122.153]

TASK [Install Nginx] ***********************************************************
ok: [192.168.122.92]
ok: [192.168.122.153]

PLAY RECAP *********************************************************************
192.168.122.153 : ok=2 changed=0 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
192.168.122.92  : ok=2 changed=0 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
```

### 3. Install a package

```yaml
---
- name: Install Nginx on alpine linux
  hosts: alpine
  become: true

  tasks:
    - name: Install Nginx
      community.general.apk:
        name: nginx
        state: present
        update_cache: true
```

### 4. Create a directory

```yaml
---
- name: Create directory using ansible
  hosts: alpine
  become: true

  tasks:
    - name: Create directory
      ansible.builtin.file:
        path: /root/my/
        state: directory
        mode: '0755'
        owner: root
        group: root
```

### 5. Create a file

```yaml
---
- name: Create file using ansible
  hosts: alpine
  become: true

  tasks:
    - name: Write file content
      ansible.builtin.copy:
        dest: /root/my.txt
        content: File_creation by ansible
        mode: '0644'
        owner: root
        group: root
```

### 6. Start a service

```yaml
---
- name: Start service on alpine
  hosts: alpine
  become: true

  tasks:
    - name: Start nginx
      ansible.builtin.service:
        name: nginx
        state: started
```

### 7. Check the result

- [ ] Browsed to `http://SERVER-IP` and confirmed the page loads.

## 🏆 Day 2 Challenge

Automate this full flow:

```text
Install nginx
       ↓
Start nginx
       ↓
Enable nginx at boot
       ↓
Verify nginx
```

Then visit:

```text
http://SERVER-IP
```

---

⬅️ [Day 1 — Setup and Lab](day-01-setup-and-lab.md) | ➡️ [Day 3 — Variables and Facts](day-03-variables-and-facts.md)
