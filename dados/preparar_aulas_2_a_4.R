# Gera dados/aula_2.js, aula_3.js e aula_4.js.
# Uso: Rscript dados/preparar_aulas_2_a_4.R <pasta com os CSV>. Origem de cada um: README.
p <- function(f) file.path(commandArgs(trailingOnly = TRUE)[1], f)
br <- function(x, d = 2) paste(formatC(x, format = "f", digits = d), collapse = ",")

## Aula 2: FPM em reais da época e em reais de dezembro de 2025
t <- read.csv(p("transferencias_nacional_mensal_1997_2025.csv"), fileEncoding = "UTF-8")
f <- t[t$item == "FPM", ]
em_centavos <- f$ano == 2024 & f$mes == 9            # o arquivo desse mês veio em centavos
f$total[em_centavos] <- f$total[em_centavos] / 100
i <- read.csv(p("ipca_numero_indice_1996_2025.csv"))
f$ind <- i$indice[match(sprintf("%d-%02d-01", f$ano, f$mes), i$mes)]
stopifnot(!anyNA(f$ind))
f$real <- f$total * i$indice[i$mes == "2025-12-01"] / f$ind
a <- aggregate(cbind(total, real) ~ ano, f, sum)
meses <- table(f$ano); incompletos <- names(meses)[meses != 12]
a <- a[!a$ano %in% incompletos, ]                    # 2022 tem 11 meses
u <- a[a$ano == 2025, ]; v <- a[a$ano == 1997, ]
cat("anos fora:", incompletos, "| vezes nominal", u$total / v$total, "real", u$real / v$real, "\n")
m <- sapply(split(f, f$ano), function(x) x$total[x$mes == 3][1] / x$total[x$mes == 2][1] - 1)
cat("marco contra fevereiro, em %:", paste(names(m), round(100 * m)), "| anos com queda:", sum(m < 0), "de", length(m), "\n")

b <- read.csv(p("base_municipal.csv"), fileEncoding = "UTF-8")
cap <- c(1100205,1200401,1302603,1400100,1501402,1600303,1721000,2111300,2211001,2304400,2408102,2507507,
         2611606,2704302,2800308,2927408,3106200,3205309,3304557,3550308,4106902,4205407,4314902,5002704,5103403,5208707,5300108)
k <- b[match(cap, b$cod_ibge), ]; stopifnot(!anyNA(k$atendimento), nrow(k) == 27)
k$sem_pct <- 100 - k$atendimento; k$sem <- k$populacao * k$sem_pct / 100
print(k[order(-k$sem), c("municipio", "uf", "populacao", "atendimento", "sem", "sem_pct")], row.names = FALSE)
writeLines(c("// Gerado por dados/preparar_aulas_2_a_4.R",
  sprintf("const FPM = {ano:[%s], epoca:[%s], real:[%s]}; // bilhões de reais", paste(a$ano, collapse = ","), br(a$total / 1e9), br(a$real / 1e9)),
  sprintf("const CAPITAIS = [%s]; // [nome, população, %% sem rede de esgoto]",
    paste(sprintf('["%s",%d,%.2f]', k$municipio, k$populacao, k$sem_pct), collapse = ","))), "dados/aula_2.js", useBytes = TRUE)

## Aula 3: renda do responsável nos 5.570 municípios
r <- read.csv(p("municipios_censo2022.csv"), fileEncoding = "UTF-8"); stopifnot(!anyNA(r$renda_responsavel))
g <- r$pop_2022 > 100000
cat("municipios", nrow(r), "media", mean(r$renda_responsavel), "| grandes", sum(g), "media", mean(r$renda_responsavel[g]), "\n")
set.seed(2027)
for (n in c(30, 100, 300)) { s <- replicate(2000, mean(sample(r$renda_responsavel, n))); cat("n", n, "95% entre", round(quantile(s, c(.025, .975))), "\n") }
o <- order(!g)
writeLines(c("// Gerado por dados/preparar_aulas_2_a_4.R. Renda média do responsável, em reais; primeiro os municípios com mais de 100 mil habitantes",
  sprintf("const RENDA = [%s];", paste(round(r$renda_responsavel[o]), collapse = ",")), sprintf("const GRANDES = %d;", sum(g))), "dados/aula_3.js")

## Aula 4: as mesmas escolas em 2023 e em 2025
d <- read.csv2(p("ideb_anos_iniciais_2015_2025.csv"), colClasses = "character", fileEncoding = "UTF-8-BOM")
d <- d[d$serie_indicador_rendimento == "Série (N x P)", ]
d$v <- suppressWarnings(as.numeric(sub(",", ".", d$valor)))
w <- merge(d[d$ano == "2023", c("cod_inep", "v")], d[d$ano == "2025", c("cod_inep", "v")], by = "cod_inep")
w <- w[complete.cases(w), ]; names(w) <- c("cod", "a", "b")
x <- w[w$a <= 5.2, ]; y <- w[w$a >= 6.8, ]
cat(sprintf("escolas %d, media %.2f -> %.2f | piores %d: %.2f -> %.2f, subiram %d | melhores %d: %.2f -> %.2f, cairam %d\n",
  nrow(w), mean(w$a), mean(w$b), nrow(x), mean(x$a), mean(x$b), sum(x$b > x$a), nrow(y), mean(y$a), mean(y$b), sum(y$b < y$a)))
w <- w[order(w$a, w$b), ]
writeLines(c("// Gerado por dados/preparar_aulas_2_a_4.R. [Ideb 2023, Ideb 2025] por escola",
  sprintf("const PARES = [%s];", paste(sprintf("[%s,%s]", w$a, w$b), collapse = ","))), "dados/aula_4.js")
