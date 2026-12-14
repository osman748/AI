#!/usr/bin/env python3
"""Offline parser for Nova's fictional Digital Forensics Case 01.

Uses only the Python standard library. Reads the supplied synthetic JSON and
writes a normalised event timeline plus a reconciliation/hash manifest.
Never opens network sockets. Original evidence files are never modified.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import platform
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

PARSER_VERSION = "1.1.0"
ENDPOINT_OFFSET = timedelta(minutes=2)
ENDPOINT_SOURCE = "Synthetic endpoint event export"
FIELDS = [
    "evidence_id", "source", "event_id", "original_timestamp",
    "normalised_utc", "event_type", "account", "source_address",
    "destination_address", "details",
]


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def normalise_timestamp(value: str, source: str) -> str:
    original = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if original.tzinfo is None:
        raise ValueError(f"Timestamp lacks timezone: {value}")
    adjusted = original - ENDPOINT_OFFSET if source == ENDPOINT_SOURCE else original
    return adjusted.astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dataset", type=Path, help="Path to CASE-01-SYNTHETIC-EVIDENCE.json")
    parser.add_argument("--out", type=Path, default=Path("case01-output"), help="Output directory")
    args = parser.parse_args()

    try:
        source_path = args.dataset.resolve(strict=True)
        raw = source_path.read_bytes()
        case = json.loads(raw)
    except (OSError, json.JSONDecodeError) as exc:
        raise SystemExit(f"Cannot read a valid JSON dataset: {exc}") from exc

    if not isinstance(case, dict):
        raise SystemExit("Dataset root must be a JSON object.")
    if case.get("classification") != "TRAINING_ONLY_SYNTHETIC":
        raise SystemExit("Refusing to process a dataset not explicitly marked training-only synthetic.")
    items = case.get("evidenceItems")
    if not isinstance(items, list):
        raise SystemExit("Dataset evidenceItems must be a list; no timeline was produced.")

    args.out.mkdir(parents=True, exist_ok=True)
    records = []
    warnings = []
    skipped = []
    observed_ids = []
    source_event_count = 0

    for item_index, item in enumerate(items):
        if not isinstance(item, dict):
            warnings.append(f"evidenceItems[{item_index}] is not an object")
            continue
        evidence_id = item.get("evidenceId", "")
        source = item.get("source", "")
        events = item.get("events")
        if not isinstance(events, list):
            warnings.append(f"Evidence item {evidence_id or item_index} has no valid events list")
            continue

        for event_index, event in enumerate(events):
            source_event_count += 1
            location = f"{evidence_id or 'item-' + str(item_index)} event index {event_index}"
            if not isinstance(event, dict):
                skipped.append({"location": location, "event_id": "", "reason": "event is not a JSON object"})
                continue

            raw_event_id = event.get("eventId", "")
            if isinstance(raw_event_id, str):
                event_id = raw_event_id
                if event_id:
                    observed_ids.append(event_id)
            else:
                event_id = json.dumps(raw_event_id, sort_keys=True) if raw_event_id is not None else ""
                warnings.append(f"{location} has a non-string eventId")
            original = event.get("timestamp")
            if not isinstance(original, str) or not original.strip():
                skipped.append({"location": location, "event_id": event_id, "reason": "missing or non-string timestamp"})
                continue
            try:
                normalised = normalise_timestamp(original, source)
            except (TypeError, ValueError) as exc:
                skipped.append({"location": location, "event_id": event_id, "reason": f"invalid timestamp: {exc}"})
                continue

            if not event_id:
                warnings.append(f"{location} has a valid timestamp but no eventId")
            records.append({
                "evidence_id": evidence_id,
                "source": source,
                "event_id": event_id,
                "original_timestamp": original,
                "normalised_utc": normalised,
                "event_type": event.get("eventType", ""),
                "account": event.get("account", ""),
                "source_address": event.get("sourceAddress", ""),
                "destination_address": event.get("destinationAddress", ""),
                "details": event.get("details", ""),
            })

    duplicate_ids = sorted(event_id for event_id, count in Counter(observed_ids).items() if count > 1)
    for event_id in duplicate_ids:
        warnings.append(f"Duplicate eventId detected: {event_id}; records were retained for investigator review")
    for entry in skipped:
        warnings.append(f"Skipped {entry['location']} ({entry['event_id'] or 'no event ID'}): {entry['reason']}")

    records.sort(key=lambda row: (row["normalised_utc"], row["evidence_id"], row["event_id"]))
    timeline_path = args.out / "normalised_timeline.csv"
    with timeline_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.DictWriter(stream, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(records)

    status = "complete" if not warnings else "completed_with_warnings"
    manifest = {
        "case_id": case.get("caseId"),
        "classification": case.get("classification"),
        "parser_version": PARSER_VERSION,
        "python_version": platform.python_version(),
        "dataset_file": source_path.name,
        "dataset_bytes": len(raw),
        "dataset_sha256": hashlib.sha256(raw).hexdigest(),
        "processing_status": status,
        "source_event_count": source_event_count,
        "event_count": len(records),  # Backward-compatible alias used by the existing curriculum CI.\n        "processed_event_count": len(records),
        "skipped_event_count": len(skipped),
        "skipped_events": skipped,
        "duplicate_event_ids": duplicate_ids,
        "warning_count": len(warnings),
        "warnings": warnings,
        "normalisation_rule": "Subtract two minutes only from Synthetic endpoint event export, as specified by this synthetic exercise; preserve every original timestamp in a separate column.",
        "timeline_file": timeline_path.name,
        "timeline_sha256": sha256_file(timeline_path),
        "generated_utc": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "network_activity": "None. This parser performs offline file processing only.",
    }
    manifest_path = args.out / "evidence_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({
        "case_id": manifest["case_id"],
        "processing_status": status,
        "source_events": source_event_count,
        "events_written": len(records),
        "events_skipped": len(skipped),
        "duplicate_event_ids": duplicate_ids,
        "warning_count": len(warnings),
        "dataset_sha256": manifest["dataset_sha256"],
        "timeline": str(timeline_path),
        "manifest": str(manifest_path),
        "network_activity": "none",
    }, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
