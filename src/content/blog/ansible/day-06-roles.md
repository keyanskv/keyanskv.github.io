---
title: "Day 6 — Roles"
slug: "day-06-roles"
description: "Learn how professional Ansible projects are organised — break large playbooks into small, reusable roles."
date: "2026-09-06"
updated: "2026-09-06"
category: "Ansible"
tags:
  - Ansible
  - Roles
  - DevOps
  - Automation
featured: false
published: true
author: "Keyan"
day: 6
series: "7-Day Ansible Challenge"
difficulty: "Intermediate"
time: "1–2 hours"
---

# 📅 Day 6 — Roles

## 🎯 Goal

Learn how professional Ansible projects are organised — break large playbooks into small, reusable roles.

## 📖 Learn

- **Roles** — a standard directory structure that packages tasks, handlers, templates, files, defaults, and vars for reuse.
- **`tasks`** — the individual units of work executed on managed nodes.
- **`handlers`** — tasks triggered by `notify` when another task changes something.
- **`templates`** — Jinja2 files for customisable configuration, combined with loops and conditions.
- **`defaults`** — lowest-priority role variables, easy to override.
- **`vars`** — higher-priority role variables.
- **`files`** — static files copied to managed nodes.

## ✅ TODO

### 1. Create an nginx role

```bash
mkdir -p roles/nginx/{tasks,handlers,templates,files,defaults,vars}
```

Structure:

```text
ansible-7day/
├── inventory/
│   └── hosts.ini
├── playbooks/
│   └── site.yml
├── roles/
│   └── nginx/
│       ├── tasks/
│       │   └── main.yml
│       ├── handlers/
│       │   └── main.yml
│       ├── templates/
│       │   └── nginx.conf
│       ├── files/
│       ├── defaults/
│       │   └── main.yml
│       └── vars/
│           └── main.yml
└── ansible.cfg
```

### 2. Move tasks into the role

`roles/nginx/tasks/main.yml`

```yaml
---
- name: Install Nginx package
  community.general.apk:
    name: nginx
    state: present
    update_cache: true

- name: Deploy Nginx configuration from template
  ansible.builtin.template:
    src: nginx.conf
    dest: /etc/nginx/nginx.conf
    owner: root
    group: root
    mode: '0644'
  notify: Restart Nginx

- name: Start and enable Nginx service
  ansible.builtin.service:
    name: nginx
    state: started
    enabled: true
```

### 3. Move templates into the role

`roles/nginx/templates/nginx.conf` — your Jinja2-enabled nginx configuration.

### 4. Move handlers into the role

`roles/nginx/handlers/main.yml`

```yaml
---
- name: Restart Nginx
  ansible.builtin.service:
    name: nginx
    state: restarted
```

### 5. Run the role from `site.yml`

```yaml
---
- name: Configure alpine web servers
  hosts: alpine
  become: true
  roles:
    - nginx
```

```bash
$ ansible-playbook site.yml -i host.ini

PLAY [alpine] ******************************************************************

TASK [Gathering Facts] *********************************************************
ok: [192.168.122.153]
ok: [192.168.122.92]

TASK [nginx : Install Nginx package] *******************************************
ok: [192.168.122.153]
ok: [192.168.122.92]

TASK [nginx : Deploy Nginx configuration from template] ************************
ok: [192.168.122.153]
ok: [192.168.122.92]

TASK [nginx : Start and enable Nginx service] **********************************
changed: [192.168.122.92]
changed: [192.168.122.153]

PLAY RECAP *********************************************************************
192.168.122.153 : ok=4 changed=1 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
192.168.122.92  : ok=4 changed=1 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
```

Final tree:

```bash
$ tree
.
├── host.ini
├── roles
│   └── nginx
│       ├── handlers
│       │   └── main.yml
│       ├── tasks
│       │   └── main.yml
│       └── templates
│           └── nginx.conf
└── site.yml

6 directories, 5 files
```

Reference repo: <https://github.com/keyanskv/ansible-from-zero/tree/master/day-6>

## 🏆 Day 6 Challenge

Your `site.yml` should be this simple:

```yaml
---
- name: Configure web servers
  hosts: servers
  become: true

  roles:
    - nginx
```

If this works, you're starting to think like an Ansible developer. 🔥

---

⬅️ [Day 5 — Loops, Conditions, Handlers](day-05-loops-conditions-handlers.md) | ➡️ [Day 7 — Final Project](day-07-final-project.md)
