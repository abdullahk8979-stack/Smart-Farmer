# PowerShell script to add authentication to all HTML pages
$authSnippet = @"

    <!-- Authentication Script -->
    <script src="auth.js"></script>
    <script>
        // Require authentication before page loads
        if (!isLoggedIn()) {
            window.location.href = 'login.html';
        }
    </script>
"@

# List of HTML files to protect (excluding login and registration)
$filesToProtect = @(
    "fieldCrops.html",
    "vegetable.html",
    "organic.html",
    "Animal.html",
    "water-management.html",
    "service.html",
    "blog.html",
    "market_place.html",
    "subsidy.html",
    "Labor_log.html",
    "workers.html",
    "labor-profile.html",
    "payments.html",
    "ai chat.html",
    "live weather.html"
)

foreach ($file in $filesToProtect) {
    $filePath = "c:\Users\rafin\oneDrive\Desktop\Project ff\$file"
    
    if (Test-Path $filePath) {
        $content = Get-Content $filePath -Raw
        
        # Check if auth.js is already added
        if ($content -notmatch "auth\.js") {
            # Find </head> tag and add authentication snippet before it
            $content = $content -replace '</head>', "$authSnippet`n</head>"
            
            # Write back to file
            Set-Content -Path $filePath -Value $content -NoNewline
            
            Write-Host "Added authentication to $file" -ForegroundColor Green
        } else {
            Write-Host "Authentication already exists in $file" -ForegroundColor Yellow
        }
    } else {
        Write-Host "File not found: $file" -ForegroundColor Red
    }
}

Write-Host "`nAuthentication protection added to all pages!" -ForegroundColor Cyan
