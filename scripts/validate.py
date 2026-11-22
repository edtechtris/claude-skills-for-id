"""Check every skill in skills/ before it ships.

Checks:
- SKILL.md exists and starts with YAML frontmatter containing name and description
- name matches the folder name
- description is 200 characters or fewer (the Claude app's upload limit)
- SKILL.md is under 500 lines
- every references/... or assets/... path mentioned in a skill's .md files exists
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "skills"
MAX_DESC = 200
MAX_LINES = 500
errors = []


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    fields = {}
    for line in m.group(1).splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            fields[key.strip()] = value.strip().strip('"').strip("'")
    return fields


for skill in sorted(p for p in ROOT.iterdir() if p.is_dir()):
    md = skill / "SKILL.md"
    if not md.exists():
        errors.append(f"{skill.name}: no SKILL.md")
        continue
    text = md.read_text(encoding="utf-8")
    fm = frontmatter(text)
    if fm is None:
        errors.append(f"{skill.name}: SKILL.md has no frontmatter")
        continue
    if fm.get("name") != skill.name:
        errors.append(f"{skill.name}: name '{fm.get('name')}' does not match folder")
    desc = fm.get("description", "")
    if not desc:
        errors.append(f"{skill.name}: missing description")
    elif len(desc) > MAX_DESC:
        errors.append(f"{skill.name}: description is {len(desc)} chars (max {MAX_DESC})")
    lines = text.count("\n") + 1
    if lines > MAX_LINES:
        errors.append(f"{skill.name}: SKILL.md is {lines} lines (max {MAX_LINES})")
    for doc in skill.rglob("*.md"):
        for ref in set(re.findall(r"`((?:references|assets)/[^`\s]+)`", doc.read_text(encoding="utf-8"))):
            if not (skill / ref).exists():
                errors.append(f"{skill.name}: {doc.name} points to missing file {ref}")
    print(f"ok  {skill.name}" if not any(e.startswith(skill.name + ":") for e in errors) else f"ERR {skill.name}")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print("All skills valid.")
