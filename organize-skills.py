import os
import shutil
from pathlib import Path

source_dir = Path(".skills-source")
dest_dir = Path(".claude/skills")
dest_dir.mkdir(parents=True, exist_ok=True)

print("Scanning repos in .skills-source...")
skills_found = []

for repo in sorted(source_dir.iterdir()):
    if not repo.is_dir():
        continue
    print(f"\nRepo: {repo.name}")
    # Find all SKILL.md files
    skill_files = list(repo.glob("**/SKILL.md"))
    if skill_files:
        for sf in skill_files:
            skill_folder = sf.parent
            # Relative skill name
            skill_rel = skill_folder.relative_to(repo)
            if str(skill_rel) == ".":
                target_name = repo.name
            else:
                target_name = f"{repo.name}_{str(skill_rel).replace('/', '_').replace('\\', '_')}"
            
            dest_skill_folder = dest_dir / target_name
            if dest_skill_folder.exists():
                shutil.rmtree(dest_skill_folder)
            shutil.copytree(skill_folder, dest_skill_folder)
            print(f"  Copied skill '{target_name}' from {sf.relative_to(source_dir)}")
            skills_found.append((target_name, dest_skill_folder / "SKILL.md"))
    else:
        # Check if the repo itself has markdown documentation or skills
        md_files = list(repo.glob("*.md"))
        print(f"  No SKILL.md found directly. Found markdown files: {[f.name for f in md_files]}")
        # If repo is itself a skill or collection
        target_name = repo.name
        dest_skill_folder = dest_dir / target_name
        if dest_skill_folder.exists():
            shutil.rmtree(dest_skill_folder)
        shutil.copytree(repo, dest_skill_folder, ignore=shutil.ignore_patterns(".git"))
        print(f"  Copied whole repo as skill '{target_name}'")

print(f"\nTotal skills in .claude/skills: {len(list(dest_dir.iterdir()))}")
for item in sorted(dest_dir.iterdir()):
    print(f" - {item.name}")
