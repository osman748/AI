#!/usr/bin/env python3
"""Offline parser for Nova's fictional Digital Forensics Case 01.

Uses only the Python standard library. Reads the supplied JSON and writes a
hash manifest plus a normalised event timeline. Never opens network sockets.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path

ENDPOINT_OFFSET = timedelta(minutes=2)
ENDPOINT_SOURCE = "Synthetic endpoint event export"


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

    source_path = args.dataset.resolve(strict=True)
    raw = source_path.read_bytes()
    case = json.loads(raw)
    if case.get("classification") != "TRAINING_ONLY_SYNTHETIC":
        raise SystemExit("Refusing to process a dataset not explicitly marked training-only synthetic.")

    args.out.mkdir(parents=True, exist_ok=True)
    records = []
    for item in case.get("evidenceItems", []):
        evidence_id = item.get("evidenceId", "")
        source = item.get("source", "")
        for event in item.get("events", []):
            original = event.get("timestamp")
            if not original:
                continue
            records.append({
                "evidence_id": evidence_id,
                "source": source,
                "event_id": event.get("eventId", ""),
                "original_timestamp": original,
                "normalised_utc": normalise_timestamp(original, source),
                "event_type": event.get("eventType", ""),
                "account": event.get("account", ""),
                "source_address": event.get("sourceAddress", ""),
                "destination_address": event.get("destinationAddress", ""),
                "details": event.get("details", ""),
            })

    records.sort(key=lambda row: (row["normalised_utc"], row["evidence_id"], row["event_id"]))
    timeline_path = args.out / "normalised_timeline.csv"
    fields = list(records[0]) if records else []
    with timeline_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        writer.writerows(records)

    manifest = {
        "case_id": case.get("caseId"),
        "classification": case.get("classification"),
        "dataset_file": source_path.name,
        "dataset_bytes": len(raw),
        "dataset_sha256": hashlib.sha256(raw).hexdigest(),
        "event_count": len(records),
        "normalisation_rule": "Subtract two minutes only from Synthetic endpoint event export; preserve every original timestamp in a separate column.",
        "timeline_file": timeline_path.name,
        "timeline_sha256": sha256_file(timeline_path),
        "generated_utc": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "network_activity": "None. This parser performs offline file processing only.",
    }
    manifest_path = args.out / "evidence_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({
        "case_id": manifest["case_id"],
        "events_written": len(records),
        "dataset_sha256": manifest["dataset_sha256"],
        "timeline": str(timeline_path),
        "manifest": str(manifest_path),
        "network_activity": "none",
    }, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
