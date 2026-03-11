param(
  [ValidateSet(2, 3, 5)]
  [int]$Scale = 2
)

$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$drawFullDestination = [System.Drawing.Rectangle]::new(0, 0, 1, 1)

function Test-IsSurfaceDataTexture([string]$relativePath) {
  return $relativePath -match '(^|\\).+(_n|_s)\.png$'
}

$projectRoot = Split-Path -Parent $PSScriptRoot
$sourceRoot = Join-Path $projectRoot "static/assets/textures"
$targetRoot = Join-Path $projectRoot ("static/assets/textures-upscaled/x{0}" -f $Scale)

if (!(Test-Path $sourceRoot)) {
  throw "Texture source directory not found: $sourceRoot"
}

if (Test-Path $targetRoot) {
  Remove-Item -Recurse -Force $targetRoot
}

New-Item -ItemType Directory -Force -Path $targetRoot | Out-Null

$pngFiles = Get-ChildItem -Path $sourceRoot -Recurse -File -Filter *.png

foreach ($file in $pngFiles) {
  $relativePath = $file.FullName.Substring($sourceRoot.Length).TrimStart('\\')
  $destinationPath = Join-Path $targetRoot $relativePath
  $destinationDir = Split-Path -Parent $destinationPath
  New-Item -ItemType Directory -Force -Path $destinationDir | Out-Null
  $preserveSurfaceData = Test-IsSurfaceDataTexture $relativePath

  $bitmap = [System.Drawing.Bitmap]::new($file.FullName)
  try {
    $scaledBitmap = [System.Drawing.Bitmap]::new($bitmap.Width * $Scale, $bitmap.Height * $Scale)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($scaledBitmap)
      $imageAttributes = [System.Drawing.Imaging.ImageAttributes]::new()
      try {
        $graphics.InterpolationMode = if ($preserveSurfaceData) {
          [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
        }
        else {
          [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        }
        $graphics.PixelOffsetMode = if ($preserveSurfaceData) {
          [System.Drawing.Drawing2D.PixelOffsetMode]::Half
        }
        else {
          [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        }
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $graphics.SmoothingMode = if ($preserveSurfaceData) {
          [System.Drawing.Drawing2D.SmoothingMode]::None
        }
        else {
          [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        }
        $graphics.Clear([System.Drawing.Color]::Transparent)
        $imageAttributes.SetWrapMode([System.Drawing.Drawing2D.WrapMode]::TileFlipXY)
        $drawDestination = [System.Drawing.Rectangle]::new(0, 0, $scaledBitmap.Width, $scaledBitmap.Height)
        $graphics.DrawImage(
          $bitmap,
          $drawDestination,
          0,
          0,
          $bitmap.Width,
          $bitmap.Height,
          [System.Drawing.GraphicsUnit]::Pixel,
          $imageAttributes
        )
      }
      finally {
        $imageAttributes.Dispose()
        $graphics.Dispose()
      }

      $scaledBitmap.Save($destinationPath, [System.Drawing.Imaging.ImageFormat]::Png)
    }
    finally {
      $scaledBitmap.Dispose()
    }
  }
  finally {
    $bitmap.Dispose()
  }
}

Write-Host ("Upscaled textures written to {0}" -f $targetRoot)