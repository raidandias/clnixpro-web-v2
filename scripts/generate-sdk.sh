#!/bin/bash
# Gerador de SDK do ClinicXPro
# Uso: ./scripts/generate-sdk.sh [modulo]
# Sem argumento: gera todos os módulos disponíveis.
# Exemplos:
#   ./scripts/generate-sdk.sh            -> gera tudo
#   ./scripts/generate-sdk.sh auth       -> gera só auth
#   ./scripts/generate-sdk.sh items      -> gera só items
#
# Módulos futuros (descomentar quando o back-end estiver pronto):
#   schedule | medical-care | orders | financial

API_URL="${API_URL:-http://localhost:3000}"
SDK_DIR="src/sdk"

# ─── mapa: nome → (swagger-path, pasta-sdk) ─────────────────────
declare -A SWAGGER_PATH=(
  [auth]="auth"
  [users]="users"
  [accounts]="accounts"
  [items]="items"
  [health-insurances]="health-insurances"
  [health-patient]="health-patient"
  [professionals]="professionals"
  [files]="files"
  # Sprint 1 — descomentar após implementar no back-end:
  # [schedule]="schedule"
  # [medical-care]="medical-care"
  # Sprint 3 — descomentar após implementar no back-end:
  # [orders]="orders"
  # Sprint 5 — descomentar após implementar no back-end:
  # [financial]="financial"
)

declare -A SDK_FOLDER=(
  [auth]="auth"
  [users]="users"
  [accounts]="accounts"
  [items]="health-items"
  [health-insurances]="health-insurances"
  [health-patient]="health-patient"
  [professionals]="professionals"
  [files]="files"
  # [schedule]="schedule"
  # [medical-care]="medical-care"
  # [orders]="orders"
  # [financial]="financial"
)

# ─── verificação da API ─────────────────────────────────────────
check_api() {
  if ! curl -s --max-time 3 "$API_URL" > /dev/null 2>&1; then
    echo "❌  API não está acessível em $API_URL"
    echo "    Inicie o back-end com: cd ../clinixpro-api && pnpm start:dev"
    exit 1
  fi
}

# ─── gerar um módulo ─────────────────────────────────────────────
generate_module() {
  local name=$1
  local swagger="${SWAGGER_PATH[$name]}"
  local folder="${SDK_FOLDER[$name]}"

  if [[ -z "$swagger" ]]; then
    echo "⚠️   Módulo '$name' não encontrado. Módulos disponíveis: ${!SWAGGER_PATH[*]}"
    exit 1
  fi

  local url="$API_URL/docs/api/${swagger}-json"
  local out="$SDK_DIR/$folder"

  echo "▶  Gerando SDK: $name"
  echo "   Spec: $url"
  echo "   Out:  $out"

  # Mantém a estrutura "flat" (api.ts/base.ts/...) usada pelos SDKs já existentes.
  # NÃO use withSeparateModelsAndApi: isso geraria pastas models/ + apis/ e
  # quebraria todos os imports `@/sdk/<modulo>/api`.
  openapi-generator-cli generate \
    -i "$url" \
    -g typescript-axios \
    -o "$out" \
    --additional-properties=supportsES6=true

  if [[ $? -eq 0 ]]; then
    echo "✅  $name → $out"
  else
    echo "❌  Falha ao gerar $name"
    exit 1
  fi
}

# ─── main ────────────────────────────────────────────────────────
check_api

if [[ -n "$1" ]]; then
  generate_module "$1"
else
  echo "🚀  Gerando todos os SDKs disponíveis..."
  for name in "${!SWAGGER_PATH[@]}"; do
    generate_module "$name"
    echo ""
  done
  echo "🎉  Todos os SDKs gerados com sucesso!"
fi
