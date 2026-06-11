# VanRotas Frontend

Frontend mobile-first em React para o VanRotas, inspirado nas telas de referência.

## Rodar

```bash
npm install
npm run dev
```

## Verificar

```bash
npm run lint
npm run build
```

## Rotas principais

- `/passageiro/hoje`
- `/passageiro/rota`
- `/passageiro/pagar`
- `/passageiro/perfil`
- `/motorista/inicio`
- `/motorista/mapa`
- `/motorista/passageiros`
- `/admin/painel`
- `/admin/frota`
- `/admin/financeiro`
- `/admin/config`

## Dados

Não há integração com banco de dados. Os modelos ficam em `src/data/models.js` e o acesso
centralizado em `src/data/dataService.js`. A implementação atual retorna um snapshot vazio,
permitindo que as telas exibam estados sem dados até a futura integração.
