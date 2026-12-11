+++
draft = false
date = 2026-12-11T18:50:00+01:00
title = "Garmin Zwift Sync: one indoor ride, one FIT file"
description = "An open source Python project to combine Garmin training data with Zwift virtual routes, without a hosted backend."
slug = "garmin-zwift-sync"
authors = ["Fabrizio Regalli"]
tags = ["garmin", "zwift", "python", "cycling", "opensource", "self-hosted"]
categories = []
externalLink = ""
series = []
disableComments = true
disableShare = false
+++

Cycling and open source are two of my interests, and this time they came together in a small project called [Garmin Zwift Sync](https://github.com/fabreg/garmin-zwift-sync).

## The problem

My indoor cycling setup includes a Garmin Edge 840, a Venu 4, a Wahoo KICKR CORE 2 and Zwift running on macOS.

When I record the same ride on Garmin and Zwift, I end up with two FIT files. The Garmin recording contains native training metrics, while Zwift provides the virtual route, distance and elevation. Neither file alone contains everything I would like to see in Garmin Connect.

I wanted to combine the useful parts of both recordings into a single indoor cycling activity, without inventing data or counting the same workout twice.

## How it works

The idea is to use the original Garmin FIT file as the base and enrich it with recorded Zwift route data, rather than trying to recreate Garmin's proprietary training metrics.

The experimental pipeline works as follows:

1. Inspect both FIT files and check their integrity.
2. Match the recordings using timestamps and overlapping sensor samples, rejecting uncertain matches.
3. Preserve the Garmin physiological metrics and raw Connect IQ developer data.
4. Integrate the virtual route, distance and elevation recorded by Zwift.
5. Produce a separate FIT file, leaving both originals untouched.

The result remains a virtual cycling activity. Missing GPS samples are not fabricated, and unsupported or ambiguous inputs are rejected.

## A lightweight, self-hosted approach

I wanted something suitable for a small home server, not another cloud service to maintain.

The project is written in Python and can run locally from the command line. SQLite tracks the preparation of activity pairs and prevents the same pair from being processed repeatedly. There is also an optional Flask dashboard for viewing local job history and an opt-in Telegram notification module.

The idea is to run the processing as a scheduled, one-shot job, without requiring a permanent worker, a separate database server or a heavy JavaScript frontend.

Linux, macOS and Raspberry Pi are the intended environments. Docker packaging is on the roadmap.

## First results

A manually merged activity was successfully imported into Garmin Connect, where the virtual map and route totals appeared alongside the original Garmin training metrics. This is a first proof of concept, not a guarantee of compatibility across devices or Garmin challenges.

The experimental local merge has since reproduced the key metrics and developer data from that original test. In a separate benchmark on my Debian x86_64 desktop, using recordings from a roughly 95-minute ride, the merge took:

| Measurement | Result |
| --- | ---: |
| Execution time | 1.783 seconds |
| Peak memory usage | 56.73 MiB |

This is a single merge-only benchmark, not a measurement of the complete synchronization pipeline or Raspberry Pi performance.

I also tested the local preparation workflow twice with the same recordings: the first run prepared one output, and the second correctly recognized it as already prepared.

## Try it locally

The source code is available under the MIT license. With Python 3.10 or later, the initial FIT inspection can be run with:

```bash
git clone https://github.com/fabreg/garmin-zwift-sync.git
cd garmin-zwift-sync
python3 fitcheck.py /path/to/garmin.fit /path/to/zwift.fit
```

To try the experimental merge:

```bash
python3 fitmerge.py /path/to/garmin.fit /path/to/zwift.fit \
  --output /private/path/merged.fit
```

See the [experimental features guide](https://github.com/fabreg/garmin-zwift-sync/blob/main/docs/experimental.md) for the optional Garmin FIT SDK validator, local processing, dashboard and notifications.

## What's next?

The local processing pipeline is working, but there is still more to do: repeat the tests with new rides, validate more FIT layouts and devices, automate file acquisition, measure performance on Raspberry Pi and evaluate a safe, explicitly authorized workflow for Garmin Connect.

Automatic upload, replacement and deletion of remote activities are not currently supported. The project does not guarantee training load, badge or challenge eligibility after importing modified files.

This is an experimental independent project, not affiliated with Garmin, Zwift or Wahoo.

If you have a similar indoor cycling setup or are interested in FIT files, feel free to take a look, open an issue or contribute.

**GitHub:** [fabreg/garmin-zwift-sync](https://github.com/fabreg/garmin-zwift-sync)
