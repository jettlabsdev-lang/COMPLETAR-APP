# hubup Frontend

SaaS B2B de consultoría empresarial — **Sprint 1: Dashboard general de eficiencia**.

## Alcance Sprint 1

- Panel principal de la empresa seleccionada
- Primer set de indicadores calculados desde datos cargados: **ventas, compras, inventario**
- Semáforo visual (buen / regular / mal nivel de eficiencia)
- Selector de empresa y período

Fuera de alcance: tableros por proceso, carga de datos, usuarios, catálogo completo de KPIs.

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Arquitectura

Feature First (`app/`, `features/`, `shared/`).

```
UI → TanStack Query → services → mocks (Sprint 1)
```

## Convenciones

- Named exports only
- No `any`
- Sin hardcodear datos en UI
- Código en inglés; copy de UI en español
- Cero comentarios narrativos
