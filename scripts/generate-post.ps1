# scripts/generate-post.ps1
# Run this in VS Code terminal or double-click

$ErrorActionPreference = "Stop"

# Colors
$Green = "`e[32m"
$Yellow = "`e[33m"
$Red = "`e[31m"
$Reset = "`e[0m"

Write-Host "$Green╔══════════════════════════════════════╗$Reset"
Write-Host "$Green║     TechSilo Blog Generator          ║$Reset"
Write-Host "$Green╚══════════════════════════════════════╝$Reset"

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "$Red❌ Error: Run this from the TechSilo project root$Reset"
    exit 1
}

# Load .env.local if exists
if (Test-Path ".env.local") {
    Get-Content ".env.local" | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.*)$') {
            $key = $matches[1].Trim()
            $val = $matches[2].Trim().Trim('"').Trim("'")
            if (-not [Environment]::GetEnvironmentVariable($key)) {
                [Environment]::SetEnvironmentVariable($key, $val, "Process")
            }
        }
    }
}

if (-not $env:GROQ_API_KEY) {
    Write-Host "$Red❌ GROQ_API_KEY not found!$Reset"
    Write-Host "Set it in .env.local or run: `$env:GROQ_API_KEY = 'your-key'"
    exit 1
}

Write-Host "$Yellow🚀 Generating blog post...$Reset`n"

node scripts/blog-cli.mjs

Write-Host "`n$Yellow✨ Done! Restart dev server to see new posts.$Reset"