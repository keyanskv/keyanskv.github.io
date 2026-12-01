---
title: "Day 4 — Templates (Jinja2)"
slug: "day-04-templates"
description: "Generate dynamic configuration and web pages with Jinja2 templates instead of static files."
date: "2026-09-04"
updated: "2026-09-04"
category: "Ansible"
tags:
  - Ansible
  - Jinja2
  - Templates
  - Automation
featured: false
published: true
author: "Keyan"
day: 4
series: "7-Day Ansible Challenge"
difficulty: "Beginner+"
time: "1–2 hours"
---

# 📅 Day 4 — Templates with Jinja2

## 🎯 Goal

Generate dynamic configuration and web pages with Jinja2 templates instead of static files.

## 📖 Learn

- **Templates** — Jinja2 files (`.j2`) rendered on the control node and copied to the managed node.
- **`ansible.builtin.template`** — the module that renders and deploys a template.
- **Facts inside templates** — variables such as `ansible_hostname`, `ansible_default_ipv4.address`, and `ansible_distribution` are available automatically.
- **Idempotency** — the template module only reports `changed` when the rendered file differs from what's already on the host.

## ✅ TODO

### 1. Create the project structure

```text
ansible-7day/
├── inventory/
│   └── hosts.ini
├── playbooks/
│   └── site.yml
├── templates/
│   └── index.html.j2
└── ansible.cfg
```

### 2. Create the template

`templates/index.html.j2`

```html
<html>
<body>
    <h1>Hello {{ ansible_hostname }}</h1>
    <p>Managed by Ansible</p>
</body>
</html>
```

### 3. Deploy it with a playbook

`playbooks/site.yml`

```yaml
---
- name: Deploy website
  hosts: servers
  become: true
  gather_facts: true

  tasks:
    - name: Deploy website from template
      ansible.builtin.template:
        src: ../templates/index.html.j2
        dest: /var/www/html/index.html
        mode: '0644'
```

### 4. Run it

```bash
ansible-playbook -i inventory/hosts.ini playbooks/site.yml
```

### 5. Verify

```bash
curl http://SERVER-IP
```

You should see the hostname of the target server rendered into the page.

### 💡 Extra practice

- Add `ansible_distribution` and `ansible_default_ipv4.address` to the template.
- Use a `default()` filter so the template never fails when a fact is missing:

```html
<p>IP: {{ ansible_default_ipv4.address | default('No IP') }}</p>
```

- Template an `nginx.conf` instead of an HTML page and trigger a handler on change.

## 🏆 Day 4 Challenge

Build a webpage that automatically displays:

```text
Welcome to my server

Hostname: server1
Operating System: Ubuntu
Managed by: Ansible
```

---

⬅️ [Day 3 — Variables and Facts](day-03-variables-and-facts.md) | ➡️ [Day 5 — Loops, Conditions, Handlers](day-05-loops-conditions-handlers.md)
