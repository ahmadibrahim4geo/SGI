"""Read back experimental assets and record the scope and limits of verification."""
from pathlib import Path
from PIL import Image
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent.parent
checks = []

def criterion(identifier, status, evidence):
    checks.append(dict(id=identifier, status=status, evidence=evidence, review_mode="SELF_REVIEW"))

manifest = json.loads((ROOT / "models-manifest.json").read_text(encoding="utf-8"))
assert len(manifest) == 12
hashes = set()
for item in manifest:
    path = ROOT / item["file"]
    with Image.open(path) as im:
        im.load()
        assert im.size == (1536, 1024)
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    assert digest == item["sha256"]
    hashes.add(digest)
    generation = json.loads((ROOT / "generation-records" / (item["id"] + ".json")).read_text(encoding="utf-8"))
    assert generation["sha256"] == digest
    assert (ROOT / generation["prompt_file"]).is_file()
assert len(hashes) == 12
criterion("12_labelled_primary_models", "VERIFIED", "12 distinct decoded PNGs at 1536x1024, matching manifest and generation-record SHA256; captions visually inspected.")

for filename in ["comparison.png", "supplement/hybrid-comparison.png", "supplement/hybrid-details.png"]:
    with Image.open(ROOT / filename) as im:
        im.load()
        assert im.width > 1000
criterion("individual_images_and_comparison", "VERIFIED", "Primary contact sheet, twelve original files, three-way hybrid board and material crops decoded and visually inspected.")

required = ["01-comparison-and-plan.md", "02-style-profiles.md", "03-scene-contract.md", "04-science-review.md", "05-visual-progression.md", "06-integration-plan.md", "07-reference-style-audit.md", "08-hybrid-profile.md", "prompts.json", "supplement/sgi-hybrid-prompt.json"]
for name in required:
    assert (ROOT / name).stat().st_size > 100
json_paths = list(ROOT.rglob("*.json"))
for p in json_paths:
    json.loads(p.read_text(encoding="utf-8"))
broken = []
for p in ROOT.glob("*.md"):
    for target in re.findall(r"\]\(([^)]+)\)", p.read_text(encoding="utf-8")):
        if "://" not in target and not target.startswith("#"):
            if not (p.parent / target.split("#")[0]).is_file():
                broken.append(dict(file=p.name,target=target))
assert not broken, broken
criterion("definitions_prompts_reports_plan", "VERIFIED", f"All required documents read back, {len(json_paths)} JSON files parsed, local Markdown links resolved. Science and progression reviews include limitations.")

baseline = json.loads((ROOT / "core-baseline.json").read_text(encoding="utf-8"))
for name, digest in baseline["files"].items():
    assert hashlib.sha256((PROJECT / name).read_bytes()).hexdigest() == digest, name
tracked = subprocess.check_output(["git", "diff", "--name-only", "HEAD"], cwd=PROJECT, text=True).strip()
assert tracked == "", tracked
criterion("isolated_experiment_and_core_preservation", "VERIFIED", "Eight baseline file hashes unchanged; git diff --name-only HEAD is empty.")

ui = json.loads((ROOT / "review/ui-verification.json").read_text(encoding="utf-8"))
assert ui["status"] == "VERIFIED" and ui["page_errors"] == []
criterion("viewer_operation", "VERIFIED", "review/ui-verification.json: 12 cards, 18 images decoded, 25 local links, selection, keyboard dialog, Escape, focus return, close button, RTL, widths 390 and 1280.")
for name in ["sgi-pictorial-atlas", "sgi-hybrid-illustration"]:
    record = json.loads((ROOT / "generation-records" / (name + ".json")).read_text(encoding="utf-8"))
    assert record["sha256"] == hashlib.sha256((ROOT / record["file"]).read_bytes()).hexdigest()
criterion("panoramic_foundation_and_hybrid", "VERIFIED", "Two supplemental images generated and inspected against mountain panorama and realism-60. Actual prompts, hashes, material crops and user clarification preserved. Map probe retained only in attempts.")
criterion("scientific_geometry_preservation", "PARTIAL", "Continuous river and plausible inner deposition/outer erosion retained at scene scale. Small bank edges, foliage, fractures and grains were repainted. Exact metric geometry was not established.")
criterion("ten_strictly_increasing_realism_steps", "PARTIAL", "Lower steps distinct. Upper steps visually close. Revised 90% improved texture; 90 to 100 ordering remains uncertain. See 05-visual-progression.md.")
criterion("distinct_anime_identity", "PARTIAL", "Anime specimen generated, but separation from the other drawn styles is modest in this scene.")
criterion("style_transfer_across_multiple_scenes", "NOT_RUN", "Hybrid prototype uses one fixed valley. Transfer to another phenomenon remains proposed work.")
criterion("final_user_approval_and_integration", "NOT_RUN", "User review gate remains pending. No production skill, README, root index, plugin or remote branch changes performed during this trial.")

report = dict(request_id="ISTYLE-01", task_id="style-realism-trial", revision="panoramic-hybrid-review-2", checked_at=datetime.now(timezone.utc).isoformat(), overall_status="PARTIAL", review_mode="SELF_REVIEW", production_commit=baseline["commit"], criteria=checks, scope_note="Artifact delivery and viewer checks succeeded. Scientific exactness, all-step monotonicity and production integration are not claimed complete.")
(ROOT / "verification.json").write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
print(json.dumps(dict(overall_status=report["overall_status"],primary_images=len(manifest),unchanged_core_files=len(baseline["files"]),json_files_checked=len(json_paths),broken_markdown_links=len(broken),criteria={c["id"]:c["status"] for c in checks}),ensure_ascii=False))
