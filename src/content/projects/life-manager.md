---
title: "Life Manager"
slug: "life-manager"
status: "planning"
stack: ["Python", "Flask", "SQLite", "CLI"]
order: 1
description: "Full-stack personal operations hub — Flask dashboard plus a fast terminal CLI over one shared SQLite core. Security-first: Tailscale-only access, encrypted backups."
overview: "Personal operations center: tasks, finances (debt snowball/avalanche planner, cashflow log), schedule — one shared database, two ways in: a graphical web dashboard and a `mgr` terminal command for fast keyboard-driven inputs."
why_it_matters: "Demonstrates full-stack architecture decisions under real constraints: a 500MB RAM budget, single-user security model (no public sockets, ever), and a phased build plan — foundation first, speed later."
current_status: "Planning. Build order defined: SQLite schema → core package → CLI → Flask skin → Tailscale binding."
---

## What it does
Personal operations center: tasks, finances (debt snowball/avalanche planner, cashflow log), schedule — one shared database, two ways in: a graphical web dashboard and a `mgr` terminal command for fast keyboard-driven inputs.

## Why it matters
Demonstrates full-stack architecture decisions under real constraints: a 500MB RAM budget, single-user security model (no public sockets, ever), and a phased build plan — foundation first, speed later.

## Status
Planning. Build order defined: SQLite schema → core package → CLI → Flask skin → Tailscale binding.
