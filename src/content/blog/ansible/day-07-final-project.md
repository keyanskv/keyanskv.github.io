---
title: "Day 7 — Final Project: Complete Automated Web Server"
slug: "day-07-final-project"
description: "Combine everything from Days 1–6 into a single idempotent role-driven deployment."
date: "2026-09-07"
updated: "2026-09-07"
category: "Ansible"
tags:
  - Ansible
  - Final Project
  - DevOps
  - Web Server
featured: true
published: true
author: "Keyan"
day: 7
series: "7-Day Ansible Challenge"
difficulty: "Intermediate"
time: "2–3 hours"
---

# 📅 Day 7 — 🏆 Final Project

## Build a Complete Automated Web Server

From a fresh Linux machine, run **one command**:

```bash
ansible-playbook -i inventory/hosts.ini playbooks/site.yml
```

…and automatically get a working web server.

## 🎯 Goal

Combine everything from Days 1–6 into a single idempotent role-driven deployment.

## ✅ Your automation should

- [x] Connect to the server

  ```bash
  $ ansible all -m ping -i host.ini
  192.168.122.18 | SUCCESS => {
      "changed": false,
      "ping": "pong"
  }
  192.168.122.82 | SUCCESS => {
      "changed": false,
      "ping": "pong"
  }
  ```

- [ ] Update the package cache
- [ ] Install nginx
- [ ] Install Git
- [ ] Install curl
- [ ] Create the application directory
- [ ] Deploy the HTML page
- [ ] Configure nginx
- [ ] Start nginx
- [ ] Enable nginx at boot
- [ ] Restart nginx **only** when configuration changes
- [ ] Display server information
- [ ] Use variables
- [ ] Use templates
- [ ] Use handlers
- [ ] Use a role

## 🧱 Suggested role layout

```text
ansible-7day/
├── inventory/
│   └── hosts.ini
├── playbooks/
│   └── site.yml
├── roles/
│   └── my_app_role/
│       ├── tasks/main.yml
│       ├── handlers/main.yml
│       ├── templates/index.html.j2
│       ├── templates/nginx-site.conf.j2
│       ├── defaults/main.yml
│       └── vars/main.yml
└── ansible.cfg
```

## ▶️ Run it

```bash
$ ansible-playbook site.yml -i host.ini -l debian

PLAY [Deploy Nginx Application] ************************************************

TASK [Gathering Facts] *********************************************************
ok: [192.168.122.18]
ok: [192.168.122.82]

TASK [my_app_role : Update apt package cache] **********************************
ok: [192.168.122.18]
ok: [192.168.122.82]

TASK [my_app_role : Install required packages (Nginx, Git, Curl)] **************
ok: [192.168.122.82]
ok: [192.168.122.18]

TASK [my_app_role : Create application directory] ******************************
ok: [192.168.122.82]
ok: [192.168.122.18]

TASK [my_app_role : Deploy application index.html page] ************************
ok: [192.168.122.82]
ok: [192.168.122.18]

TASK [my_app_role : Configure Nginx site] **************************************
ok: [192.168.122.18]
ok: [192.168.122.82]

TASK [my_app_role : Ensure Nginx is started and enabled at boot] ***************
ok: [192.168.122.18]
ok: [192.168.122.82]

TASK [my_app_role : Display server information] ********************************
ok: [192.168.122.18] => {
    "msg": [
        "OS Family: Debian",
        "Distribution: Debian 13.6",
        "IP Address: 192.168.122.18",
        "Memory Total: 464 MB"
    ]
}
ok: [192.168.122.82] => {
    "msg": [
        "OS Family: Debian",
        "Distribution: Debian 13.6",
        "IP Address: 192.168.122.82",
        "Memory Total: 464 MB"
    ]
}

PLAY RECAP *********************************************************************
192.168.122.18 : ok=8 changed=0 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
192.168.122.82 : ok=8 changed=0 unreachable=0 failed=0 skipped=0 rescued=0 ignored=0
```

> Note `changed=0` — that's idempotency working correctly on a re-run.

## 🖼️ Final architecture

```text
                 Ansible
                    │
                    ▼
            ┌───────────────┐
            │ Control Node  │
            │    Laptop     │
            └───────┬───────┘
                    │ SSH
                    ▼
            ┌───────────────┐
            │ Linux Server  │
            │               │
            │    Nginx      │
            │      │        │
            │      ▼        │
            │   Website     │
            └───────────────┘
```

## 📝 Your 7-Day Checklist

| Day | Topic                          | Challenge           | Status |
| --- | ------------------------------ | ------------------- | ------ |
| 1   | Installation + SSH + Inventory | `ansible ping`      | ☑      |
| 2   | Playbooks + Modules            | Install nginx       | ☑      |
| 3   | Variables + Facts              | Server information  | ☑      |
| 4   | Templates                      | Dynamic website     | ☑      |
| 5   | Loops + Conditions + Handlers  | Smart nginx config  | ☑      |
| 6   | Roles                          | Create nginx role   | ☑      |
| 7   | Final Project                  | Complete web server | ☑      |

---

## 🎮 Make It a Real Challenge

Give yourself points:

- 🟢 **Easy — 10 points:** complete the day's basic TODO.
- 🟡 **Medium — 20 points:** complete the challenge without copying a tutorial.
- 🔴 **Hard — 30 points:** add something extra yourself.

**Day 5 extra challenge:**

```text
If Debian/Ubuntu:
    install nginx with apt

If Alpine:
    install nginx with apk
```

## 🏅 Score

|   Score | Level                     |
| ------: | ------------------------- |
|    0–50 | 🌱 Ansible Beginner       |
|  51–100 | 🛠️ Ansible Learner       |
| 101–150 | ⚙️ Automation Builder     |
| 151–180 | 🚀 Ansible Practitioner   |
|    180+ | 🔥 Challenge Master       |

## 💡 Best Lab for You

If you're into **Docker + Linux/network automation**, do the whole challenge in a local lab:

```text
Your Linux Laptop
       │
       ├── Ansible
       │
       ├── Docker
       │    ├── Ubuntu Server
       │    ├── Ubuntu Server
       │    └── Ubuntu Server
       │
       └── Later:
            ├── FRRouting
            ├── Network automation
            └── Switch/router lab
```

That gives you a path from:

**Linux basics → Ansible → Docker lab → server automation → network automation → FRRouting/network devices.**

---

⬅️ [Day 6 — Roles](day-06-roles.md) | 🎉 *End of series*
