---
title: "Day 5 — Handlers, Loops and Conditions"
slug: "day-05-loops-conditions-handlers"
description: "Make your automation smarter: repeat work with loops, branch with conditions, and react to change with handlers."
date: "2026-09-05"
updated: "2026-09-05"
category: "Ansible"
tags:
  - Ansible
  - Loops
  - Handlers
  - Conditions
featured: false
published: true
author: "Keyan"
day: 5
series: "7-Day Ansible Challenge"
difficulty: "Beginner+"
time: "1–2 hours"
---

# 📅 Day 5 — Handlers + Loops + Conditions

## 🎯 Goal

Make your automation smarter: repeat work with loops, branch with conditions, and react to change with handlers.

## 📖 Learn

- **Loops** — run one task many times with different values (`loop:`).
- **Conditions** — run a task only when an expression is true (`when:`).
- **Handlers** — special tasks that run only when a notifying task reports `changed`.
- **`when`** — the conditional keyword; behaves like an `if` statement.
- **`notify`** — triggers a handler after a task changes something.

## ✅ TODO

### 1. Install multiple packages with a loop

```yaml
---
- name: Install tasks using loop
  hosts: alpine
  become: true

  tasks:
    - name: Install system packages
      community.general.apk:
        name: "{{ item }}"
        state: present
        update_cache: true
      loop:
        - vim
        - tmux
```

### 2. Create multiple directories

```yaml
---
- name: Configure directories on target hosts
  hosts: all
  become: true

  tasks:
    - name: Create multiple standard directories
      ansible.builtin.file:
        path: "/var/www/{{ item }}"
        state: directory
        owner: nginx
        group: nginx
        mode: '0755'
      loop:
        - html
        - assets
        - uploads
```

Run and observe the per-item output:

```bash
$ ansible-playbook dir.yaml -i host.ini -l alpine

TASK [Create multiple standard directories] ************************************
ok: [192.168.122.92] => (item=html)
changed: [192.168.122.92] => (item=assets)
changed: [192.168.122.92] => (item=uploads)
```

### 3. Use `when`

```yaml
---
- name: Use when keyword
  hosts: alpine
  become: true

  tasks:
    - name: Install specialized tools
      community.general.apk:
        name: htop
        state: present
      when: install_debug_tools | default(false) | bool
```

### 4. Create a handler

```yaml
---
- name: Demo for an ansible handler
  hosts: alpine
  become: true

  tasks:
    - name: Copy the nginx conf file
      ansible.builtin.copy:
        src: nginx.conf
        dest: /etc/nginx/nginx.conf
        owner: root
        group: root
        mode: '0644'
      notify: Restart the nginx service   # case-sensitive!

  handlers:
    - name: Restart the nginx service
      ansible.builtin.service:
        name: nginx
        state: restarted
```

### 5. Restart nginx automatically when configuration changes

```yaml
---
- name: Restart nginx on alpine linux
  hosts: alpine
  become: true

  tasks:
    - name: Service restart
      ansible.builtin.service:
        name: nginx
        state: restarted
```

> Handlers only fire when the notifying task reports `changed`. Run the playbook twice — the second run should show `changed=0` and the handler should not execute.

### Quick reference

```yaml
- name: Install packages
  ansible.builtin.apt:
    name: "{{ item }}"
    state: present
  loop:
    - nginx
    - curl
    - git
```

```yaml
handlers:
  - name: Restart nginx
    ansible.builtin.service:
      name: nginx
      state: restarted
```

```yaml
notify: Restart nginx
```

## 🏆 Day 5 Challenge

Create automation that:

```text
Install nginx
    ↓
Deploy configuration
    ↓
Configuration changed?
    ↓
YES → Restart nginx
NO  → Do nothing
```

This is an important Ansible concept:

> **Idempotency** — running your playbook repeatedly should not unnecessarily change the system.

---

⬅️ [Day 4 — Templates](day-04-templates.md) | ➡️ [Day 6 — Roles](day-06-roles.md)
