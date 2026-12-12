$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765
$url = "http://localhost:$port/"
$dbPath = Join-Path $root ".netlify-local-db.json"

function Load-LocalDb {
  if (Test-Path $dbPath) {
    try {
      $raw = Get-Content $dbPath -Raw -Encoding UTF8 | ConvertFrom-Json
      return @{
        listings = @($raw.listings)
        inquiries = @($raw.inquiries)
      }
    } catch {}
  }
  return @{ listings = @(); inquiries = @() }
}

function Save-LocalDb($db) {
  $json = $db | ConvertTo-Json -Depth 6
  [System.IO.File]::WriteAllText($dbPath, $json, [System.Text.UTF8Encoding]::new($false))
}

function Send-Json($ctx, $status, $obj) {
  $json = $obj | ConvertTo-Json -Depth 6
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $ctx.Response.StatusCode = $status
  $ctx.Response.ContentType = "application/json; charset=utf-8"
  $ctx.Response.Headers["Cache-Control"] = "no-store"
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
$listener.Start()

Write-Host "Gramathu Kalam local server running at $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop." -ForegroundColor Yellow

$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".svg"  = "image/svg+xml"
  ".txt"  = "text/plain; charset=utf-8"
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.AbsolutePath

    if ($reqPath -eq "/api/barter-listings") {
      $db = Load-LocalDb
      if ($ctx.Request.HttpMethod -eq "GET") {
        $public = @(
          $db.listings |
            Where-Object { $_.status -in @("active", "approved") } |
            ForEach-Object {
              [ordered]@{
                id = $_.id
                member_name = $_.member_name
                member_location = $_.member_location
                village = $_.village
                district = $_.district
                product_name = $_.product_name
                product_description = $_.product_description
                category = $_.category
                quality = $_.quality
                quantity = $_.quantity
                unit = $_.unit
                rate = $_.rate
                exchange_item = $_.exchange_item
                trade_mode = $_.trade_mode
                status = $_.status
                share_phone_consent = [bool]$_.share_phone_consent
                public_phone = if ($_.share_phone_consent -eq $true) { $_.member_phone } else { $null }
                created_at = $_.created_at
              }
            }
        )
        Send-Json $ctx 200 @{ listings = $public }
      } elseif ($ctx.Request.HttpMethod -eq "POST") {
        $reader = New-Object System.IO.StreamReader($ctx.Request.InputStream, [System.Text.Encoding]::UTF8)
        $bodyText = $reader.ReadToEnd()
        $reader.Dispose()
        try {
          $body = $bodyText | ConvertFrom-Json
          $name = ("$($body.memberName)").Trim()
          $phone = ("$($body.memberPhone)").Trim()
          $village = ("$($body.village)").Trim()
          $district = ("$($body.district)").Trim()
          $product = ("$($body.productName)").Trim()
          $qty = [double]$body.quantity
          if (-not $name -or ($phone -replace '\D','').Length -lt 8 -or -not $village -or -not $district -or -not $product -or $qty -le 0) {
            Send-Json $ctx 400 @{ error = "Invalid required fields" }
          } else {
            $nextId = if ($db.listings.Count -gt 0) { ($db.listings | Measure-Object -Property id -Maximum).Maximum + 1 } else { 1 }
            $consent = ($body.sharePhoneConsent -eq $true)
            $item = [ordered]@{
              id = [int]$nextId
              member_name = $name
              member_phone = $phone
              member_location = "$village, $district"
              village = $village
              district = $district
              product_name = $product
              product_description = if ("$($body.productDescription)".Trim()) { "$($body.productDescription)".Trim() } else { $null }
              category = if ("$($body.category)".Trim()) { "$($body.category)".Trim() } else { "தானியங்கள்" }
              quality = if ("$($body.quality)".Trim()) { "$($body.quality)".Trim() } else { "முதல் தரம்" }
              quantity = $qty
              unit = if ("$($body.unit)".Trim()) { "$($body.unit)".Trim() } else { "கிலோ" }
              rate = if ($null -ne $body.rate -and "$($body.rate)" -ne "") { [double]$body.rate } else { $null }
              exchange_item = if ("$($body.exchangeItem)".Trim()) { "$($body.exchangeItem)".Trim() } else { $null }
              trade_mode = if ("$($body.tradeMode)".Trim()) { "$($body.tradeMode)".Trim() } else { "பண்டமாற்று" }
              status = "active"
              share_phone_consent = $consent
              created_at = (Get-Date).ToUniversalTime().ToString("o")
            }
            $db.listings = @($item) + @($db.listings)
            Save-LocalDb $db
            $publicCopy = [ordered]@{}
            foreach ($k in $item.Keys) {
              if ($k -ne "member_phone") { $publicCopy[$k] = $item[$k] }
            }
            $publicCopy["public_phone"] = if ($consent) { $phone } else { $null }
            Send-Json $ctx 201 @{ listing = $publicCopy }
          }
        } catch {
          Send-Json $ctx 400 @{ error = "Invalid JSON payload" }
        }
      } else {
        $ctx.Response.StatusCode = 405
      }
      $ctx.Response.Close()
      continue
    }

    if ($reqPath -eq "/api/inquiries") {
      if ($ctx.Request.HttpMethod -eq "POST") {
        $reader = New-Object System.IO.StreamReader($ctx.Request.InputStream, [System.Text.Encoding]::UTF8)
        $bodyText = $reader.ReadToEnd()
        $reader.Dispose()
        try {
          $body = $bodyText | ConvertFrom-Json
          $db = Load-LocalDb
          $nextId = if ($db.inquiries.Count -gt 0) { ($db.inquiries | Measure-Object -Property id -Maximum).Maximum + 1 } else { 1 }
          $inq = [ordered]@{
            id = [int]$nextId
            name = "$($body.name)".Trim()
            phone = "$($body.phone)".Trim()
            service_type = "$($body.serviceType)".Trim()
            message = "$($body.message)".Trim()
            created_at = (Get-Date).ToUniversalTime().ToString("o")
          }
          $db.inquiries = @($inq) + @($db.inquiries)
          Save-LocalDb $db
          Send-Json $ctx 201 @{ inquiry = @{ id = $inq.id; service_type = $inq.service_type; created_at = $inq.created_at } }
        } catch {
          Send-Json $ctx 400 @{ error = "Invalid inquiry payload" }
        }
      } else {
        $ctx.Response.StatusCode = 405
      }
      $ctx.Response.Close()
      continue
    }

    $rel = $reqPath.TrimStart('/')
    if ([string]::IsNullOrEmpty($rel)) { $rel = "index.html" }
    $path = Join-Path $root ($rel -replace '/', '\')
    if (Test-Path $path -PathType Leaf) {
      $ext = [System.IO.Path]::GetExtension($path).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
      $bytes = [System.IO.File]::ReadAllBytes($path)
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $ctx.Response.StatusCode = 404
    }
    $ctx.Response.Close()
  }
} finally {
  $listener.Stop()
}
