# Clone skill repos
$ErrorActionPreference = "Continue"

$targetDir = ".skills-source"
if (-not (Test-Path $targetDir)) {
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
}

$repos = @(
    @{ name = "gsap-skills"; url = "https://github.com/greensock/gsap-skills.git" },
    @{ name = "animaxxing-skills"; url = "https://github.com/johnpolacek/animaxxing-skills.git" },
    @{ name = "MTSkills"; url = "https://github.com/nicekate/MTSkills.git" },
    @{ name = "AntislopUI"; url = "https://github.com/Adefebrian/AntislopUI.git" },
    @{ name = "threejs-skills"; url = "https://github.com/CloudAI-X/threejs-skills.git" },
    @{ name = "claudedesignskills"; url = "https://github.com/freshtechbro/claudedesignskills.git" },
    @{ name = "Three.js-Claude-Skill-Package"; url = "https://github.com/Impertio-Studio/Three.js-Claude-Skill-Package.git" }
)

foreach ($r in $repos) {
    $dest = Join-Path $targetDir $r.name
    if (-not (Test-Path $dest)) {
        Write-Host "Cloning $($r.name)..."
        git clone --depth 1 $r.url $dest
    } else {
        Write-Host "$($r.name) already exists."
    }
}
