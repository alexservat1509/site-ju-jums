# ============================================================================
#  Ju&Jum's : crée les versions légères des photos (format AVIF, trois tailles)
#
#  À lancer après avoir AJOUTÉ ou REMPLACÉ une photo .jpg dans assets/images/.
#  Vos photos .jpg ne sont jamais modifiées : les versions légères sont rangées
#  dans assets/images/web/, et seules celles qui manquent ou qui sont plus
#  anciennes que la photo sont refaites.
#
#  Il faut ffmpeg (gratuit : https://ffmpeg.org). Depuis le dossier du site :
#     powershell -ExecutionPolicy Bypass -File outils\alleger-images.ps1
# ============================================================================
param(
  [string[]]$Dossiers = @('accueil', 'creations', 'instagram', 'avis', 'a-propos', 'ateliers'),
  [int]$Qualite = 23   # plus petit = plus fidèle et plus lourd (23 : différence invisible à l'oeil)
)

$racine = Split-Path -Parent $PSScriptRoot
$images = Join-Path $racine 'assets\images'

foreach ($outil in 'ffmpeg', 'ffprobe') {
  if (-not (Get-Command $outil -ErrorAction SilentlyContinue)) {
    Write-Output "$outil est introuvable : installez ffmpeg, puis relancez ce script."
    exit 1
  }
}

# Seules les photos utilisées par le site sont traitées
$pages = (Get-ChildItem -LiteralPath $racine -Filter '*.html' | ForEach-Object { [IO.File]::ReadAllText($_.FullName) }) -join "`n"
$faites = 0
$erreurs = 0

foreach ($dossier in $Dossiers) {
  $entree = Join-Path $images $dossier
  if (-not (Test-Path -LiteralPath $entree)) { continue }
  $sortie = Join-Path $images "web\$dossier"
  if (-not (Test-Path -LiteralPath $sortie)) { New-Item -ItemType Directory -Path $sortie | Out-Null }

  foreach ($photo in Get-ChildItem -LiteralPath $entree -Filter '*.jpg') {
    if (-not $pages.Contains("assets/images/$dossier/$($photo.Name)")) { continue }
    if ($photo.Name -like '*-poster.jpg') { continue }   # image d'attente de la vidéo : affichée telle quelle
    $largeur = [int](& ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 $photo.FullName)

    # 500 et 800 pixels de large, plus la taille d'origine (nom sans chiffre à la fin)
    $versions = @(@{ Suffixe = ''; Largeur = $largeur })
    foreach ($taille in 500, 800) {
      if ($largeur -gt $taille) { $versions += @{ Suffixe = "-$taille"; Largeur = $taille } }
    }

    foreach ($version in $versions) {
      $fichier = Join-Path $sortie "$($photo.BaseName)$($version.Suffixe).avif"
      if ((Test-Path -LiteralPath $fichier) -and (Get-Item -LiteralPath $fichier).LastWriteTime -ge $photo.LastWriteTime) { continue }
      $filtre = "scale=$($version.Largeur):-2:flags=lanczos:out_range=full,format=yuv420p"
      & ffmpeg -hide_banner -v error -y -i $photo.FullName -vf $filtre -c:v libaom-av1 -still-picture 1 -crf $Qualite -b:v 0 -cpu-used 4 -color_range pc -colorspace smpte170m $fichier
      if ($LASTEXITCODE -eq 0) { $faites++; Write-Output "OK  web/$dossier/$([IO.Path]::GetFileName($fichier))" }
      else { $erreurs++; Write-Output "ERREUR  $dossier/$($photo.Name)" }
    }
  }
}

# Logos : même image, sans aucune perte, dans un format plus léger (WebP)
foreach ($logo in Get-ChildItem -LiteralPath (Join-Path $images 'logo') -Filter '*.png') {
  $fichier = [IO.Path]::ChangeExtension($logo.FullName, '.webp')
  if ((Test-Path -LiteralPath $fichier) -and (Get-Item -LiteralPath $fichier).LastWriteTime -ge $logo.LastWriteTime) { continue }
  & ffmpeg -hide_banner -v error -y -i $logo.FullName -c:v libwebp -lossless 1 -compression_level 6 -quality 100 $fichier
  if ($LASTEXITCODE -eq 0) { $faites++; Write-Output "OK  logo/$([IO.Path]::GetFileName($fichier))" }
  else { $erreurs++; Write-Output "ERREUR  logo/$($logo.Name)" }
}

Write-Output "$faites image(s) créée(s), $erreurs erreur(s)."
if ($erreurs -gt 0) { exit 1 }
