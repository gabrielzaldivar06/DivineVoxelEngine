param(
  [string]$WorkspaceRoot = "",
  [string]$ArtifactsDir = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

if (-not $WorkspaceRoot) {
  $WorkspaceRoot = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
}

if (-not $ArtifactsDir) {
  $ArtifactsDir = Join-Path $WorkspaceRoot ".artifacts\nature-pack"
}

Add-Type -AssemblyName System.Drawing

$assetsDir = Join-Path $WorkspaceRoot "static\assets"
$texturesDir = Join-Path $assetsDir "textures"
$compactedDir = Join-Path $assetsDir "compacted"
$extractRoot = Join-Path $ArtifactsDir "extracted"

function Ensure-Directory([string]$Path) {
  if (-not (Test-Path $Path)) {
    New-Item -ItemType Directory -Path $Path -Force | Out-Null
  }
}

function Ensure-Download([string]$Uri, [string]$DestinationPath) {
  if (Test-Path $DestinationPath) {
    return
  }

  Ensure-Directory -Path (Split-Path -Parent $DestinationPath)
  Invoke-WebRequest -Uri $Uri -OutFile $DestinationPath
}

function New-ArgbBitmap([int]$Width, [int]$Height) {
  return New-Object System.Drawing.Bitmap($Width, $Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
}

function Resize-ImagePath([string]$Path, [int]$Width, [int]$Height) {
  $source = [System.Drawing.Bitmap]::new($Path)
  try {
    return Resize-Bitmap -Bitmap $source -Width $Width -Height $Height
  }
  finally {
    $source.Dispose()
  }
}

function Resize-Bitmap {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [int]$Width,
    [int]$Height
  )

  $result = New-ArgbBitmap -Width $Width -Height $Height
  $graphics = [System.Drawing.Graphics]::FromImage($result)
  try {
    $graphics.Clear([System.Drawing.Color]::Transparent)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.DrawImage($Bitmap, 0, 0, $Width, $Height)
  }
  finally {
    $graphics.Dispose()
  }

  return $result
}

function Copy-Bitmap([System.Drawing.Bitmap]$Bitmap) {
  return Resize-Bitmap -Bitmap $Bitmap -Width $Bitmap.Width -Height $Bitmap.Height
}

function Open-BitmapCopy([string]$Path) {
  $source = [System.Drawing.Bitmap]::new($Path)
  try {
    return Copy-Bitmap -Bitmap $source
  }
  finally {
    $source.Dispose()
  }
}

function Clamp-Channel([double]$Value) {
  return [Math]::Max(0, [Math]::Min(255, [int][Math]::Round($Value)))
}

function New-AdjustedBitmap {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [double]$Brightness = 1,
    [double]$Contrast = 1,
    [double]$Saturation = 1,
    [double]$Red = 1,
    [double]$Green = 1,
    [double]$Blue = 1,
    [double]$Alpha = 1
  )

  $result = New-ArgbBitmap -Width $Bitmap.Width -Height $Bitmap.Height
  for ($x = 0; $x -lt $Bitmap.Width; $x++) {
    for ($y = 0; $y -lt $Bitmap.Height; $y++) {
      $color = $Bitmap.GetPixel($x, $y)
      if ($color.A -eq 0) {
        $result.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        continue
      }

      $r = $color.R / 255.0
      $g = $color.G / 255.0
      $b = $color.B / 255.0
      $luma = (0.2126 * $r) + (0.7152 * $g) + (0.0722 * $b)

      $r = $luma + (($r - $luma) * $Saturation)
      $g = $luma + (($g - $luma) * $Saturation)
      $b = $luma + (($b - $luma) * $Saturation)

      $r = ((($r - 0.5) * $Contrast) + 0.5) * $Brightness * $Red
      $g = ((($g - 0.5) * $Contrast) + 0.5) * $Brightness * $Green
      $b = ((($b - 0.5) * $Contrast) + 0.5) * $Brightness * $Blue

      $a = Clamp-Channel ($color.A * $Alpha)
      $result.SetPixel(
        $x,
        $y,
        [System.Drawing.Color]::FromArgb(
          $a,
          (Clamp-Channel ($r * 255)),
          (Clamp-Channel ($g * 255)),
          (Clamp-Channel ($b * 255))
        )
      )
    }
  }

  return $result
}

function Mix-Color {
  param(
    [System.Drawing.Color]$A,
    [System.Drawing.Color]$B,
    [double]$Factor
  )

  $t = [Math]::Max(0.0, [Math]::Min(1.0, $Factor))
  $inv = 1.0 - $t
  $alpha = Clamp-Channel (($A.A * $inv) + ($B.A * $t))
  $red = Clamp-Channel (($A.R * $inv) + ($B.R * $t))
  $green = Clamp-Channel (($A.G * $inv) + ($B.G * $t))
  $blue = Clamp-Channel (($A.B * $inv) + ($B.B * $t))
  return [System.Drawing.Color]::FromArgb($alpha, $red, $green, $blue)
}

function New-GrassySideTile {
  param(
    [System.Drawing.Bitmap]$Rock,
    [System.Drawing.Bitmap]$Grass,
    [System.Drawing.Bitmap]$Soil
  )

  $height = $Rock.Height
  $width = $Rock.Width
  $result = New-ArgbBitmap -Width $width -Height $height
  $grassBand = [Math]::Max(6, [int]($height * 0.18))
  $soilBand = [Math]::Max(10, [int]($height * 0.14))
  $fadeBand = [Math]::Max(6, [int]($height * 0.08))

  for ($x = 0; $x -lt $width; $x++) {
    for ($y = 0; $y -lt $height; $y++) {
      $grassColor = $Grass.GetPixel($x, $y)
      $soilColor = $Soil.GetPixel($x, $y)
      $rockColor = $Rock.GetPixel($x, $y)

      if ($y -lt $grassBand) {
        $color = Mix-Color $soilColor $grassColor 0.78
      }
      elseif ($y -lt ($grassBand + $fadeBand)) {
        $t = ($y - $grassBand) / [double]$fadeBand
        $color = Mix-Color (Mix-Color $soilColor $grassColor 0.65) $soilColor $t
      }
      elseif ($y -lt ($grassBand + $fadeBand + $soilBand)) {
        $color = Mix-Color $rockColor $soilColor 0.7
      }
      elseif ($y -lt ($grassBand + ($fadeBand * 2) + $soilBand)) {
        $t = ($y - ($grassBand + $fadeBand + $soilBand)) / [double]$fadeBand
        $color = Mix-Color (Mix-Color $rockColor $soilColor 0.72) $rockColor $t
      }
      else {
        $color = $rockColor
      }

      if ((($x * 13) + ($y * 7)) % 19 -eq 0) {
        $color = Mix-Color $color $soilColor 0.14
      }

      $result.SetPixel($x, $y, $color)
    }
  }

  return $result
}

function New-FarmlandTile {
  param(
    [System.Drawing.Bitmap]$Dirt,
    [double]$Moisture = 0
  )

  $result = Copy-Bitmap $Dirt
  $period = [Math]::Max(6, [int]($result.Height / 8))
  for ($x = 0; $x -lt $result.Width; $x++) {
    for ($y = 0; $y -lt $result.Height; $y++) {
      $color = $result.GetPixel($x, $y)
      $band = ($y % $period) / [double]$period
      $furrow = 1.0 - [Math]::Abs(($band * 2.0) - 1.0)
      $shadow = 1.0 - ($furrow * (0.18 + ($Moisture * 0.12)))
      $brightness = (0.98 - ($Moisture * 0.08)) * $shadow
      $wetBlue = 1.0 + ($Moisture * 0.04)
      $wetGreen = 1.0 + ($Moisture * 0.02)
      $result.SetPixel(
        $x,
        $y,
        [System.Drawing.Color]::FromArgb(
          $color.A,
          (Clamp-Channel ($color.R * $brightness)),
          (Clamp-Channel ($color.G * $brightness * $wetGreen)),
          (Clamp-Channel ($color.B * $brightness * $wetBlue))
        )
      )
    }
  }

  return $result
}

function New-PillarTile {
  param(
    [System.Drawing.Bitmap]$Rock,
    [double]$TopLight = 1.06,
    [double]$BottomLight = 0.84
  )

  $result = Copy-Bitmap $Rock
  for ($x = 0; $x -lt $result.Width; $x++) {
    for ($y = 0; $y -lt $result.Height; $y++) {
      $color = $result.GetPixel($x, $y)
      $gradient = $TopLight + (($BottomLight - $TopLight) * ($y / [double]([Math]::Max(1, $result.Height - 1))))
      $result.SetPixel(
        $x,
        $y,
        [System.Drawing.Color]::FromArgb(
          $color.A,
          (Clamp-Channel ($color.R * $gradient)),
          (Clamp-Channel ($color.G * $gradient)),
          (Clamp-Channel ($color.B * $gradient))
        )
      )
    }
  }

  return $result
}

function New-BarkTile {
  param(
    [System.Drawing.Bitmap]$Soil,
    [System.Drawing.Bitmap]$Rock
  )

  $width = $Soil.Width
  $height = $Soil.Height
  $result = New-ArgbBitmap -Width $width -Height $height
  for ($x = 0; $x -lt $width; $x++) {
    for ($y = 0; $y -lt $height; $y++) {
      $soilColor = $Soil.GetPixel($x, $y)
      $rockColor = $Rock.GetPixel($x, $y)
      $verticalBand = 0.5 + (0.5 * [Math]::Sin(($x / [double][Math]::Max(1, $width - 1)) * [Math]::PI * 11.0 + ($y / [double][Math]::Max(1, $height - 1)) * 1.7))
      $fineBand = 0.5 + (0.5 * [Math]::Sin(($x / [double][Math]::Max(1, $width - 1)) * [Math]::PI * 27.0 + ($y / [double][Math]::Max(1, $height - 1)) * 4.2))
      $grainFactor = 0.58 + ($verticalBand * 0.28) + ($fineBand * 0.14)
      $warmBase = Mix-Color $soilColor $rockColor 0.34
      if ((($x + ($y * 2)) % 17) -lt 3) {
        $warmBase = Mix-Color $warmBase $rockColor 0.22
      }

      $knotDistance = [Math]::Abs($x - ($width * 0.35)) + ([Math]::Abs($y - ($height * 0.28)) * 0.55)
      if ($knotDistance -lt ($width * 0.12)) {
        $warmBase = Mix-Color $warmBase $soilColor 0.3
      }

      $result.SetPixel(
        $x,
        $y,
        [System.Drawing.Color]::FromArgb(
          255,
          (Clamp-Channel ($warmBase.R * $grainFactor * 1.03)),
          (Clamp-Channel ($warmBase.G * $grainFactor * 0.9)),
          (Clamp-Channel ($warmBase.B * $grainFactor * 0.72))
        )
      )
    }
  }

  return $result
}

function New-MaskedTexture {
  param(
    [System.Drawing.Bitmap]$MaskBitmap,
    [System.Drawing.Bitmap]$BaseBitmap,
    [double]$BrightnessMin = 0.82,
    [double]$BrightnessMax = 1.12,
    [double]$Red = 1,
    [double]$Green = 1,
    [double]$Blue = 1,
    [double]$AlphaBoost = 1
  )

  $base = Resize-Bitmap -Bitmap $BaseBitmap -Width $MaskBitmap.Width -Height $MaskBitmap.Height
  $result = New-ArgbBitmap -Width $MaskBitmap.Width -Height $MaskBitmap.Height
  try {
    for ($x = 0; $x -lt $MaskBitmap.Width; $x++) {
      for ($y = 0; $y -lt $MaskBitmap.Height; $y++) {
        $maskColor = $MaskBitmap.GetPixel($x, $y)
        if ($maskColor.A -eq 0) {
          $result.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
          continue
        }

        $baseColor = $base.GetPixel($x, $y)
        $maskLuma = (($maskColor.R / 255.0) * 0.3) + (($maskColor.G / 255.0) * 0.59) + (($maskColor.B / 255.0) * 0.11)
        $brightness = $BrightnessMin + (($BrightnessMax - $BrightnessMin) * $maskLuma)
        $alpha = Clamp-Channel ($maskColor.A * $AlphaBoost)
        $result.SetPixel(
          $x,
          $y,
          [System.Drawing.Color]::FromArgb(
            $alpha,
            (Clamp-Channel ($baseColor.R * $brightness * $Red)),
            (Clamp-Channel ($baseColor.G * $brightness * $Green)),
            (Clamp-Channel ($baseColor.B * $brightness * $Blue))
          )
        )
      }
    }
  }
  finally {
    $base.Dispose()
  }

  return $result
}

function Save-AtlasGrid {
  param(
    [System.Drawing.Bitmap[]]$Tiles,
    [int]$TilesX,
    [int]$TilesY,
    [string]$Path
  )

  if ($Tiles.Count -eq 0) {
    throw "Save-AtlasGrid requires at least one tile."
  }

  $tileWidth = $Tiles[0].Width
  $tileHeight = $Tiles[0].Height
  $atlas = New-ArgbBitmap -Width ($tileWidth * $TilesX) -Height ($tileHeight * $TilesY)
  $graphics = [System.Drawing.Graphics]::FromImage($atlas)
  try {
    $graphics.Clear([System.Drawing.Color]::Transparent)
    for ($i = 0; $i -lt $Tiles.Count; $i++) {
      $tileX = ($i % $TilesX) * $tileWidth
      $tileY = [int]([Math]::Floor($i / $TilesX)) * $tileHeight
      $graphics.DrawImage($Tiles[$i], $tileX, $tileY, $tileWidth, $tileHeight)
    }
  }
  finally {
    $graphics.Dispose()
  }

  try {
    Save-Png -Bitmap $atlas -Path $Path
  }
  finally {
    $atlas.Dispose()
  }
}

function Save-Png([System.Drawing.Bitmap]$Bitmap, [string]$Path) {
  $Bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)
}

function Save-Atlas2x2 {
  param(
    [System.Drawing.Bitmap]$TopLeft,
    [System.Drawing.Bitmap]$TopRight,
    [System.Drawing.Bitmap]$BottomLeft,
    [System.Drawing.Bitmap]$BottomRight,
    [string]$Path
  )

  $tileWidth = $TopLeft.Width
  $tileHeight = $TopLeft.Height
  $atlas = New-ArgbBitmap -Width ($tileWidth * 2) -Height ($tileHeight * 2)
  $graphics = [System.Drawing.Graphics]::FromImage($atlas)
  try {
    $graphics.Clear([System.Drawing.Color]::Transparent)
    $graphics.DrawImage($TopLeft, 0, 0, $tileWidth, $tileHeight)
    $graphics.DrawImage($TopRight, $tileWidth, 0, $tileWidth, $tileHeight)
    $graphics.DrawImage($BottomLeft, 0, $tileHeight, $tileWidth, $tileHeight)
    $graphics.DrawImage($BottomRight, $tileWidth, $tileHeight, $tileWidth, $tileHeight)
  }
  finally {
    $graphics.Dispose()
  }

  try {
    Save-Png -Bitmap $atlas -Path $Path
  }
  finally {
    $atlas.Dispose()
  }
}

function Expand-ZipIfNeeded([string]$ZipPath, [string]$DestinationPath) {
  Ensure-Directory -Path $DestinationPath
  $hasFiles = Get-ChildItem -Path $DestinationPath -Recurse -File -ErrorAction SilentlyContinue | Select-Object -First 1
  if (-not $hasFiles) {
    Expand-Archive -LiteralPath $ZipPath -DestinationPath $DestinationPath -Force
  }
}

function Find-ColorMapPath([string]$Directory, [string]$AssetId) {
  $match = Get-ChildItem -Path $Directory -Recurse -Filter "${AssetId}*_Color.jpg" | Select-Object -First 1
  if (-not $match) {
    throw "Could not find color map for $AssetId in $Directory"
  }
  return $match.FullName
}

function Get-TextureSourcePath([string]$TexturesPath, [string]$NodeId, [string]$VariationId) {
  if ($NodeId -eq "dve_missing") {
    return Join-Path $TexturesPath "missing.png"
  }
  if ($VariationId) {
    return Join-Path (Join-Path $TexturesPath $NodeId) ("{0}.png" -f $VariationId)
  }
  return Join-Path $TexturesPath ("{0}.png" -f $NodeId)
}

function Test-JsonProperty($Object, [string]$Name) {
  return $null -ne $Object -and $null -ne $Object.PSObject.Properties[$Name]
}

function Slice-AtlasBitmap {
  param(
    [System.Drawing.Bitmap]$Bitmap,
    [int]$TilesX,
    [int]$TilesY
  )

  $tileWidth = [int]($Bitmap.Width / $TilesX)
  $tileHeight = [int]($Bitmap.Height / $TilesY)
  $tiles = @()
  for ($y = 0; $y -lt $TilesY; $y++) {
    for ($x = 0; $x -lt $TilesX; $x++) {
      $tile = New-ArgbBitmap -Width $tileWidth -Height $tileHeight
      $graphics = [System.Drawing.Graphics]::FromImage($tile)
      try {
        $destinationRect = New-Object System.Drawing.Rectangle(0, 0, $tileWidth, $tileHeight)
        $sourceRect = New-Object System.Drawing.Rectangle(([int]($x * $tileWidth)), ([int]($y * $tileHeight)), $tileWidth, $tileHeight)
        $graphics.DrawImage(
          $Bitmap,
          $destinationRect,
          $sourceRect,
          [System.Drawing.GraphicsUnit]::Pixel
        )
      }
      finally {
        $graphics.Dispose()
      }
      $tiles += $tile
    }
  }
  return ,$tiles
}

function Place-CompactedTile {
  param(
    [System.Drawing.Graphics]$Graphics,
    [System.Drawing.Bitmap]$Bitmap,
    [int]$Index,
    [int]$TileWidth,
    [int]$TileHeight,
    [int]$AtlasWidth
  )

  $columns = [int]($AtlasWidth / $TileWidth)
  $x = ($Index % $columns) * $TileWidth
  $y = [int]([Math]::Floor($Index / $columns)) * $TileHeight
  $resized = Resize-Bitmap -Bitmap $Bitmap -Width $TileWidth -Height $TileHeight
  try {
    $Graphics.DrawImage($resized, $x, $y, $TileWidth, $TileHeight)
  }
  finally {
    $resized.Dispose()
  }
}

Ensure-Directory -Path $extractRoot

$downloads = @(
  @{ Id = "Grass005"; Zip = Join-Path $ArtifactsDir "Grass005_1K-JPG.zip"; Uri = "https://ambientcg.com/get?file=Grass005_1K-JPG.zip" },
  @{ Id = "Ground103"; Zip = Join-Path $ArtifactsDir "Ground103_1K-JPG.zip"; Uri = "https://ambientcg.com/get?file=Ground103_1K-JPG.zip" },
  @{ Id = "Rock063"; Zip = Join-Path $ArtifactsDir "Rock063_1K-JPG.zip"; Uri = "https://ambientcg.com/get?file=Rock063_1K-JPG.zip" }
)

foreach ($download in $downloads) {
  Ensure-Download -Uri $download.Uri -DestinationPath $download.Zip
  Expand-ZipIfNeeded -ZipPath $download.Zip -DestinationPath (Join-Path $extractRoot $download.Id)
}

$grassPath = Find-ColorMapPath -Directory (Join-Path $extractRoot "Grass005") -AssetId "Grass005"
$groundPath = Find-ColorMapPath -Directory (Join-Path $extractRoot "Ground103") -AssetId "Ground103"
$rockPath = Find-ColorMapPath -Directory (Join-Path $extractRoot "Rock063") -AssetId "Rock063"

$targetTileSize = 64

$grass = Resize-ImagePath -Path $grassPath -Width $targetTileSize -Height $targetTileSize
$soil = Resize-ImagePath -Path $groundPath -Width $targetTileSize -Height $targetTileSize
$rock = Resize-ImagePath -Path $rockPath -Width $targetTileSize -Height $targetTileSize

try {
  $grassTop = New-AdjustedBitmap -Bitmap $grass -Brightness 1.04 -Contrast 1.08 -Saturation 0.9 -Red 0.96 -Green 1.08 -Blue 0.94
  $soilBase = New-AdjustedBitmap -Bitmap $soil -Brightness 0.98 -Contrast 1.1 -Saturation 0.88 -Red 1.03 -Green 0.98 -Blue 0.92
  $rockBase = New-AdjustedBitmap -Bitmap $rock -Brightness 0.98 -Contrast 1.12 -Saturation 0.84 -Red 1.01 -Green 1.0 -Blue 0.98
  $rockDark = New-AdjustedBitmap -Bitmap $rockBase -Brightness 0.78 -Contrast 1.08 -Saturation 0.72 -Red 0.92 -Green 0.96 -Blue 1.02
  $grassDark = New-AdjustedBitmap -Bitmap $grassTop -Brightness 0.72 -Contrast 1.05 -Saturation 0.7 -Red 0.9 -Green 0.94 -Blue 0.98

  $dreamSide = New-GrassySideTile -Rock $rockBase -Grass $grassTop -Soil $soilBase
  $dreadSide = New-GrassySideTile -Rock $rockDark -Grass $grassDark -Soil (New-AdjustedBitmap -Bitmap $soilBase -Brightness 0.84 -Contrast 1.06 -Saturation 0.72 -Red 0.95 -Green 0.92 -Blue 0.98)
  $farmland = New-FarmlandTile -Dirt $soilBase -Moisture 0.12
  $farmlandMoist = New-FarmlandTile -Dirt (New-AdjustedBitmap -Bitmap $soilBase -Brightness 0.88 -Contrast 1.08 -Saturation 0.82 -Blue 1.04) -Moisture 0.65
  $dreamPillarTop = New-AdjustedBitmap -Bitmap $rockBase -Brightness 1.06 -Contrast 1.06 -Saturation 0.82
  $dreadPillarTop = New-AdjustedBitmap -Bitmap $rockDark -Brightness 0.92 -Contrast 1.08 -Saturation 0.7
  $dreamPillarConnected = New-PillarTile -Rock $rockBase -TopLight 1.04 -BottomLight 0.86
  $dreamPillarUp = New-PillarTile -Rock $rockBase -TopLight 1.12 -BottomLight 0.9
  $dreamPillarDown = New-PillarTile -Rock $rockBase -TopLight 0.98 -BottomLight 0.8
  $dreadPillarConnected = New-PillarTile -Rock $rockDark -TopLight 0.98 -BottomLight 0.74
  $dreadPillarUp = New-PillarTile -Rock $rockDark -TopLight 1.04 -BottomLight 0.78
  $dreadPillarDown = New-PillarTile -Rock $rockDark -TopLight 0.92 -BottomLight 0.68
  $barkBase = New-BarkTile -Soil $soilBase -Rock $rockBase
  $foliageBright = New-AdjustedBitmap -Bitmap $grassTop -Brightness 1.04 -Contrast 1.04 -Saturation 1.02 -Red 0.92 -Green 1.12 -Blue 0.9
  $foliageMid = New-AdjustedBitmap -Bitmap $grassTop -Brightness 0.92 -Contrast 1.02 -Saturation 0.98 -Red 0.94 -Green 1.02 -Blue 0.88
  $foliageDark = New-AdjustedBitmap -Bitmap $grassDark -Brightness 0.92 -Contrast 1.08 -Saturation 0.92 -Red 0.84 -Green 0.96 -Blue 0.82

  $dreamGrassMask = Open-BitmapCopy -Path (Join-Path $texturesDir "dve_dream_grass.png")
  $dreadGrassMask = Open-BitmapCopy -Path (Join-Path $texturesDir "dve_dread_grass.png")
  $dreamVineMask = Open-BitmapCopy -Path (Join-Path $texturesDir "dve_dream_vine.png")
  $dreamLeavesMask = Open-BitmapCopy -Path (Join-Path $texturesDir "dve_dream_leaves.png")
  $wheatMaskAtlas = Open-BitmapCopy -Path (Join-Path $texturesDir "dve_wheat.png")
  try {
    $dreamGrassTexture = New-MaskedTexture -MaskBitmap $dreamGrassMask -BaseBitmap $foliageBright -BrightnessMin 0.84 -BrightnessMax 1.18 -Red 0.92 -Green 1.1 -Blue 0.88
    $dreadGrassTexture = New-MaskedTexture -MaskBitmap $dreadGrassMask -BaseBitmap $foliageDark -BrightnessMin 0.76 -BrightnessMax 1.08 -Red 0.86 -Green 0.98 -Blue 0.82
    $dreamVineTexture = New-MaskedTexture -MaskBitmap $dreamVineMask -BaseBitmap $foliageMid -BrightnessMin 0.72 -BrightnessMax 1.06 -Red 0.84 -Green 1.0 -Blue 0.8 -AlphaBoost 0.96
    $dreamLeavesTexture = New-MaskedTexture -MaskBitmap $dreamLeavesMask -BaseBitmap $foliageBright -BrightnessMin 0.74 -BrightnessMax 1.14 -Red 0.9 -Green 1.08 -Blue 0.86 -AlphaBoost 0.92

    $wheatTiles = Slice-AtlasBitmap -Bitmap $wheatMaskAtlas -TilesX 4 -TilesY 2
    try {
      $stageTiles = @()
      for ($i = 0; $i -lt $wheatTiles.Count; $i++) {
        $maturity = $i / [double]([Math]::Max(1, $wheatTiles.Count - 1))
        $stageBase = Mix-Color $foliageBright.GetPixel([Math]::Min($targetTileSize - 1, 8 + ($i * 3)), [Math]::Min($targetTileSize - 1, 8 + ($i * 2))) $soilBase.GetPixel([Math]::Min($targetTileSize - 1, 20 + $i), [Math]::Min($targetTileSize - 1, 20 + ($i * 2))) (0.08 + ($maturity * 0.34))
        $stageBitmap = New-ArgbBitmap -Width $wheatTiles[$i].Width -Height $wheatTiles[$i].Height
        for ($x = 0; $x -lt $stageBitmap.Width; $x++) {
          for ($y = 0; $y -lt $stageBitmap.Height; $y++) {
            $color = [System.Drawing.Color]::FromArgb(
              255,
              (Clamp-Channel ($stageBase.R * (0.9 + ($maturity * 0.24)))),
              (Clamp-Channel ($stageBase.G * (1.02 - ($maturity * 0.18)))),
              (Clamp-Channel ($stageBase.B * (0.82 - ($maturity * 0.26))))
            )
            $stageBitmap.SetPixel($x, $y, $color)
          }
        }
        try {
          $stageTiles += (New-MaskedTexture -MaskBitmap $wheatTiles[$i] -BaseBitmap $stageBitmap -BrightnessMin 0.84 -BrightnessMax 1.12 -Red 1.02 -Green 1.0 -Blue 0.82)
        }
        finally {
          $stageBitmap.Dispose()
        }
      }

      Save-AtlasGrid -Tiles $stageTiles -TilesX 4 -TilesY 2 -Path (Join-Path $texturesDir "dve_wheat.png")
    }
    finally {
      foreach ($tile in $wheatTiles) {
        $tile.Dispose()
      }
      foreach ($tile in $stageTiles) {
        $tile.Dispose()
      }
    }

    Save-Png -Bitmap $barkBase -Path (Join-Path $texturesDir "dve_dream_log.png")
    Save-Png -Bitmap $dreamGrassTexture -Path (Join-Path $texturesDir "dve_dream_grass.png")
    Save-Png -Bitmap $dreadGrassTexture -Path (Join-Path $texturesDir "dve_dread_grass.png")
    Save-Png -Bitmap $dreamVineTexture -Path (Join-Path $texturesDir "dve_dream_vine.png")
    Save-Png -Bitmap $dreamLeavesTexture -Path (Join-Path $texturesDir "dve_dream_leaves.png")

    $dreamGrassTexture.Dispose()
    $dreadGrassTexture.Dispose()
    $dreamVineTexture.Dispose()
    $dreamLeavesTexture.Dispose()
  }
  finally {
    $dreamGrassMask.Dispose()
    $dreadGrassMask.Dispose()
    $dreamVineMask.Dispose()
    $dreamLeavesMask.Dispose()
    $wheatMaskAtlas.Dispose()
  }

  Save-Png -Bitmap $soilBase -Path (Join-Path $texturesDir "dve_dirt.png")
  Save-Png -Bitmap $farmland -Path (Join-Path $texturesDir "dve_farmland.png")
  Save-Png -Bitmap $farmlandMoist -Path (Join-Path $texturesDir "dve_farmland_moist.png")
  Save-Png -Bitmap $grassTop -Path (Join-Path $texturesDir "dve_dream_grass_block.png")

  Save-Atlas2x2 -TopLeft $rockBase -TopRight $dreamSide -BottomLeft $grassTop -BottomRight $rockBase -Path (Join-Path $texturesDir "dve_dream_stone.png")
  Save-Atlas2x2 -TopLeft $rockDark -TopRight $dreadSide -BottomLeft $grassDark -BottomRight $rockDark -Path (Join-Path $texturesDir "dve_dread_stone.png")
  Save-Atlas2x2 -TopLeft $dreamPillarTop -TopRight $dreamPillarConnected -BottomLeft $dreamPillarUp -BottomRight $dreamPillarDown -Path (Join-Path $texturesDir "dve_dream_stone_pillar.png")
  Save-Atlas2x2 -TopLeft $dreadPillarTop -TopRight $dreadPillarConnected -BottomLeft $dreadPillarUp -BottomRight $dreadPillarDown -Path (Join-Path $texturesDir "dve_dread_stone_pillar.png")

  $hdrSource = Join-Path $ArtifactsDir "nature_reserve_forest_4k.hdr"
  Ensure-Download -Uri "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/nature_reserve_forest_4k.hdr" -DestinationPath $hdrSource
  Copy-Item -LiteralPath $hdrSource -Destination (Join-Path $assetsDir "nature_reserve_forest.hdr") -Force
  Copy-Item -LiteralPath $hdrSource -Destination (Join-Path $assetsDir "skybox.hdr") -Force

  $voxelJsonPath = Join-Path $compactedDir "dve_voxel.json"
  $voxelAtlasPath = Join-Path $compactedDir "dve_voxel.png"
  $voxelData = Get-Content -LiteralPath $voxelJsonPath -Raw | ConvertFrom-Json
  $atlasWidth = [int]$voxelData.size[0]
  $atlasHeight = [int]$voxelData.size[1]
  $tileWidth = [int]$voxelData.textureSize[0]
  $tileHeight = [int]$voxelData.textureSize[1]
  $voxelAtlas = New-ArgbBitmap -Width $atlasWidth -Height $atlasHeight
  $atlasGraphics = [System.Drawing.Graphics]::FromImage($voxelAtlas)
  try {
    $atlasGraphics.Clear([System.Drawing.Color]::Transparent)
    foreach ($node in $voxelData.nodes) {
      $basePath = Get-TextureSourcePath -TexturesPath $texturesDir -NodeId $node.id -VariationId ""
      if (Test-Path $basePath) {
        $sourceBitmap = [System.Drawing.Bitmap]::new($basePath)
        try {
          if (Test-JsonProperty -Object $node -Name "atlas") {
            $tiles = Slice-AtlasBitmap -Bitmap $sourceBitmap -TilesX ([int]$node.atlas[0]) -TilesY ([int]$node.atlas[1])
            try {
              for ($i = 0; $i -lt $tiles.Count; $i++) {
                Place-CompactedTile -Graphics $atlasGraphics -Bitmap $tiles[$i] -Index ([int]$node.index[$i]) -TileWidth $tileWidth -TileHeight $tileHeight -AtlasWidth $atlasWidth
              }
            }
            finally {
              foreach ($tile in $tiles) {
                $tile.Dispose()
              }
            }
          }
          elseif ($node.index -is [int] -or $node.index -is [long]) {
            Place-CompactedTile -Graphics $atlasGraphics -Bitmap $sourceBitmap -Index ([int]$node.index) -TileWidth $tileWidth -TileHeight $tileHeight -AtlasWidth $atlasWidth
          }
        }
        finally {
          $sourceBitmap.Dispose()
        }
      }

      if (Test-JsonProperty -Object $node -Name "variations") {
        foreach ($variation in $node.variations) {
          $variationPath = Get-TextureSourcePath -TexturesPath $texturesDir -NodeId $node.id -VariationId $variation.id
          if (-not (Test-Path $variationPath)) {
            continue
          }

          $variationBitmap = [System.Drawing.Bitmap]::new($variationPath)
          try {
            if (Test-JsonProperty -Object $variation -Name "atlas") {
              $tiles = Slice-AtlasBitmap -Bitmap $variationBitmap -TilesX ([int]$variation.atlas[0]) -TilesY ([int]$variation.atlas[1])
              try {
                for ($i = 0; $i -lt $tiles.Count; $i++) {
                  Place-CompactedTile -Graphics $atlasGraphics -Bitmap $tiles[$i] -Index ([int]$variation.index[$i]) -TileWidth $tileWidth -TileHeight $tileHeight -AtlasWidth $atlasWidth
                }
              }
              finally {
                foreach ($tile in $tiles) {
                  $tile.Dispose()
                }
              }
            }
            else {
              Place-CompactedTile -Graphics $atlasGraphics -Bitmap $variationBitmap -Index ([int]$variation.index) -TileWidth $tileWidth -TileHeight $tileHeight -AtlasWidth $atlasWidth
            }
          }
          finally {
            $variationBitmap.Dispose()
          }
        }
      }
    }

    Save-Png -Bitmap $voxelAtlas -Path $voxelAtlasPath
  }
  finally {
    $atlasGraphics.Dispose()
    $voxelAtlas.Dispose()
  }
}
finally {
  $barkBase.Dispose()
  $foliageBright.Dispose()
  $foliageMid.Dispose()
  $foliageDark.Dispose()
  $grass.Dispose()
  $soil.Dispose()
  $rock.Dispose()
}

Write-Host "Nature pack assets generated into static/assets and static/assets/compacted."