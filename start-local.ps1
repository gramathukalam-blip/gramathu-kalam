$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765
$url = "http://localhost:$port/"
$dbPath = Join-Path $root ".netlify-local-db.json"

function Get-AdminPassword {
  if ($env:ADMIN_PASSWORD -and $env:ADMIN_PASSWORD.Trim()) {
    return $env:ADMIN_PASSWORD.Trim()
  }
  return "Gramathu@2026"
}

function Test-AdminHeader($ctx) {
  $provided = $ctx.Request.Headers["x-admin-password"]
  return ($null -ne $provided -and $provided.Trim() -ceq (Get-AdminPassword))
}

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

function Read-JsonBody($ctx) {
  $reader = New-Object System.IO.StreamReader($ctx.Request.InputStream, [System.Text.Encoding]::UTF8)
  $bodyText = $reader.ReadToEnd()
  $reader.Dispose()
  if ([string]::IsNullOrWhiteSpace($bodyText)) { return $null }
  return ($bodyText | ConvertFrom-Json)
}

function Format-ListingResponse($item, $isAdmin) {
  $consent = ($item.share_phone_consent -eq $true)
  return [ordered]@{
    id = $item.id
    member_name = $item.member_name
    member_location = $item.member_location
    village = $item.village
    district = $item.district
    product_name = $item.product_name
    product_description = $item.product_description
    category = $item.category
    quality = $item.quality
    quantity = $item.quantity
    unit = $item.unit
    rate = $item.rate
    exchange_item = $item.exchange_item
    trade_mode = $item.trade_mode
    status = $item.status
    share_phone_consent = [bool]$consent
    public_phone = if ($consent) { $item.member_phone } else { $null }
    admin_phone = if ($isAdmin) { $item.member_phone } else { $null }
    created_at = $item.created_at
  }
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

    if ($reqPath -eq "/api/admin-verify") {
      if ($ctx.Request.HttpMethod -ne "POST") {
        $ctx.Response.StatusCode = 405
      } else {
        $body = $null
        try { $body = Read-JsonBody $ctx } catch {}
        $pw = if ($body -and $body.password) { "$($body.password)".Trim() } else { "$($ctx.Request.Headers['x-admin-password'])".Trim() }
        if ($pw -and ($pw -ceq (Get-AdminPassword))) {
          Send-Json $ctx 200 @{ ok = $true }
        } else {
          Send-Json $ctx 401 @{ ok = $false; error = "Invalid admin password." }
        }
      }
      $ctx.Response.Close()
      continue
    }

    if ($reqPath -eq "/api/barter-listings") {
      $db = Load-LocalDb
      $isAdmin = Test-AdminHeader $ctx

      if ($ctx.Request.HttpMethod -eq "GET") {
        $public = @(
          $db.listings |
            Where-Object { $_.status -in @("active", "approved") } |
            ForEach-Object { Format-ListingResponse $_ $isAdmin }
        )
        Send-Json $ctx 200 @{ listings = $public }
      } elseif ($ctx.Request.HttpMethod -eq "POST") {
        try {
          $body = Read-JsonBody $ctx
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
            Send-Json $ctx 201 @{ listing = (Format-ListingResponse $item $isAdmin) }
          }
        } catch {
          Send-Json $ctx 400 @{ error = "Invalid JSON payload" }
        }
      } elseif ($ctx.Request.HttpMethod -in @("PUT", "PATCH")) {
        if (-not $isAdmin) {
          Send-Json $ctx 401 @{ error = "Unauthorized: Admin login required." }
        } else {
          try {
            $body = Read-JsonBody $ctx
            $id = [int]$body.id
            $name = ("$($body.memberName)").Trim()
            $phone = ("$($body.memberPhone)").Trim()
            $village = ("$($body.village)").Trim()
            $district = ("$($body.district)").Trim()
            $product = ("$($body.productName)").Trim()
            $qty = [double]$body.quantity
            if ($id -le 0 -or -not $name -or ($phone -replace '\D','').Length -lt 8 -or -not $village -or -not $district -or -not $product -or $qty -le 0) {
              Send-Json $ctx 400 @{ error = "Invalid listing update payload." }
            } else {
              $updatedItem = $null
              $newList = @()
              foreach ($existing in $db.listings) {
                if ([int]$existing.id -eq $id) {
                  $consent = ($body.sharePhoneConsent -eq $true)
                  $updatedItem = [ordered]@{
                    id = $id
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
                    status = if ("$($body.status)".Trim()) { "$($body.status)".Trim() } else { "active" }
                    share_phone_consent = $consent
                    created_at = $existing.created_at
                  }
                  $newList += $updatedItem
                } else {
                  $newList += $existing
                }
              }
              if ($null -eq $updatedItem) {
                Send-Json $ctx 404 @{ error = "Listing not found." }
              } else {
                $db.listings = $newList
                Save-LocalDb $db
                Send-Json $ctx 200 @{ listing = (Format-ListingResponse $updatedItem $true) }
              }
            }
          } catch {
            Send-Json $ctx 400 @{ error = "Invalid JSON payload." }
          }
        }
      } elseif ($ctx.Request.HttpMethod -eq "DELETE") {
        if (-not $isAdmin) {
          Send-Json $ctx 401 @{ error = "Unauthorized: Admin login required." }
        } else {
          $idStr = $ctx.Request.QueryString["id"]
          if (-not $idStr) {
            try {
              $body = Read-JsonBody $ctx
              $idStr = "$($body.id)"
            } catch {}
          }
          $id = 0
          [void][int]::TryParse("$idStr", [ref]$id)
          if ($id -le 0) {
            Send-Json $ctx 400 @{ error = "Valid listing ID is required." }
          } else {
            $beforeCount = $db.listings.Count
            $remaining = @($db.listings | Where-Object { [int]$_.id -ne $id })
            if ($remaining.Count -eq $beforeCount) {
              Send-Json $ctx 404 @{ error = "Listing not found." }
            } else {
              $db.listings = $remaining
              Save-LocalDb $db
              Send-Json $ctx 200 @{ deletedId = $id }
            }
          }
        }
      } else {
        $ctx.Response.StatusCode = 405
      }
      $ctx.Response.Close()
      continue
    }

    if ($reqPath -eq "/api/inquiries") {
      if ($ctx.Request.HttpMethod -eq "POST") {
        try {
          $body = Read-JsonBody $ctx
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
