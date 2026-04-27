# WORKSPACE-HUB

## Troubleshooting

## npm 403 Forbidden / corporate proxy

Ak `npm install` zlyhá s:
`403 Forbidden - GET https://registry.npmjs.org/...`

Možné príčiny:
- firemná policy blokuje npm registry
- proxy nepovoľuje daný package
- workspace nemá internet na npm registry
- používa sa nesprávna npm proxy konfigurácia

Možné riešenia:
- spustiť `npm install` v prostredí s povoleným npm registry
- použiť firemný npm mirror, ak existuje
- nastaviť `registry` podľa firemnej dokumentácie
- nepoužívať scaffold balíčky typu `create-vite` a projekt vytvoriť ručne

Nepoužívaj a neukladaj do repozitára žiadne tokeny ani súkromné registry credentials.
