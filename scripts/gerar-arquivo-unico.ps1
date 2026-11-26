<#
.SYNOPSIS
  Gera dist/kyodo-site-completo.html: o site inteiro em um unico arquivo.

.DESCRIPTION
  Junta no index.html todos os arquivos de css/, js/ e img/ (fotos convertidas
  em base64). O resultado abre com dois cliques em qualquer computador, sem
  precisar das pastas ao lado. Rode de novo sempre que alterar o site.

  Obs.: este arquivo usa apenas caracteres ASCII (sem acentos) para funcionar
  no Windows PowerShell 5.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts\gerar-arquivo-unico.ps1
#>

$ErrorActionPreference = 'Stop'

$raiz = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$tiposDeImagem = @{ '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.png' = 'image/png'; '.webp' = 'image/webp'; '.svg' = 'image/svg+xml' }

function Ler-Texto([string]$caminhoRelativo) {
  return [IO.File]::ReadAllText((Join-Path $raiz $caminhoRelativo), $utf8)
}

function Converter-ImagemEmDataUri([IO.FileInfo]$arquivo) {
  $tipo = $tiposDeImagem[$arquivo.Extension.ToLower()]
  $base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($arquivo.FullName))
  return "data:$tipo;base64,$base64"
}

# ---------- Imagens ----------
$imagens = @{}
Get-ChildItem (Join-Path $raiz 'img') -File |
  Where-Object { $tiposDeImagem.ContainsKey($_.Extension.ToLower()) } |
  ForEach-Object { $imagens[$_.Name] = Converter-ImagemEmDataUri $_ }

$html = Ler-Texto 'index.html'

# ---------- CSS: troca cada <link> pelo conteudo do arquivo ----------
$html = [regex]::Replace($html, '<link rel="stylesheet" href="([^"]+)">', {
    param($m) "<style>`n$(Ler-Texto $m.Groups[1].Value)</style>"
  })

# ---------- JS: junta todos os scripts, na mesma ordem, no fim do <body> ----------
# (scripts inline nao aceitam "defer", por isso vao para o fim da pagina)
$padraoScript = '\s*<script src="([^"]+)" defer></script>'
$arquivosJs = [regex]::Matches($html, $padraoScript) | ForEach-Object { $_.Groups[1].Value }
$html = [regex]::Replace($html, $padraoScript, '')
$html = [regex]::Replace($html, '\s*<!-- Scripts:[^>]*-->', '')

$mapaDeImagens = ($imagens.GetEnumerator() | ForEach-Object { "  '$($_.Key)': '$($_.Value)'" }) -join ",`n"
$js = "window.KYODO = window.KYODO || {};`nKYODO.imagensEmbutidas = {`n$mapaDeImagens`n};`n"
foreach ($arquivo in $arquivosJs) {
  $js += "`n/* ===== $arquivo ===== */`n" + (Ler-Texto $arquivo)
}
$js = $js.Replace('</script', '<\/script')
$html = $html.Replace('</body>', "<script>`n$js</script>`n</body>")

# ---------- Imagens usadas direto no HTML ----------
$html = [regex]::Replace($html, '(src|href)="img/([^"]+)"', {
    param($m)
    $atributo = $m.Groups[1].Value
    $nome = $m.Groups[2].Value
    if ($imagens.ContainsKey($nome)) { "$atributo=`"$($imagens[$nome])`"" } else { $m.Value }
  })

# ---------- Salvar ----------
$pastaSaida = Join-Path $raiz 'dist'
New-Item -ItemType Directory -Force $pastaSaida | Out-Null
$saida = Join-Path $pastaSaida 'kyodo-site-completo.html'
[IO.File]::WriteAllText($saida, $html, $utf8)

$tamanhoMb = [math]::Round((Get-Item $saida).Length / 1MB, 1)
Write-Host "Gerado: dist\kyodo-site-completo.html ($tamanhoMb MB, $($imagens.Count) imagens, $($arquivosJs.Count) scripts)"
