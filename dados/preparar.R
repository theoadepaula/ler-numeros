# Conta as escolas por valor do Ideb 2025 (DF, rede estadual, anos iniciais).
# Uso: Rscript dados/preparar.R <ideb_anos_iniciais_2015_2025.csv>
arq <- commandArgs(trailingOnly = TRUE)[1]
d <- read.csv2(arq, colClasses = "character", fileEncoding = "UTF-8-BOM")
d <- d[d$ano == "2025" & d$serie_indicador_rendimento == "Série (N x P)", ]
v <- suppressWarnings(as.numeric(sub(",", ".", d$valor)))
stopifnot(all(d$valor[is.na(v)] == "-"), !anyDuplicated(d$cod_inep))
n <- table(v[!is.na(v)])
v <- v[!is.na(v)]
cat(sprintf("com=%d sem=%d media=%.3f mediana=%.1f min=%.1f max=%.1f abaixo_de_5.5=%d de_7_ou_mais=%d\n",
  length(v), nrow(d) - length(v), mean(v), median(v), min(v), max(v), sum(v < 5.5), sum(v >= 7)))
writeLines(c("// Gerado por dados/preparar.R. [Ideb, número de escolas]",
  sprintf("const IDEB_2025 = [%s];", paste(sprintf("[%s,%d]", names(n), n), collapse = ", ")),
  sprintf("const SEM_RESULTADO = %d;", nrow(d) - length(v))), "dados/ideb_df_2025.js")
