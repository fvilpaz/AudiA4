# 🚗 Audi A4 B7 1.6 ALZ (`2927 DKR`) — Dossier Vivo y Libro de Mantenimiento

Aplicación web estática (100% compatible con `file://` en local y con **GitHub Pages**) que centraliza todo el historial mecánico, diagnosis Autel, facturas, informes ITV, talleres recomendados, galería de fotos y control de mantenimiento preventivo del **Audi A4 B7 Sedán (8EC) 1.6 102 CV (2005)**.

## ✨ Qué incluye

- **📊 Resumen**: Ficha técnica completa (`WAUZZZ8E95A431078`), KPIs automáticos (inversión, kilómetros, días hasta la próxima ITV), semáforo por sistemas y checklist de plan de acción inmediato.
- **⏱️ Historial y Línea Temporal**: Cronología completa desde el origen con David hasta la actualidad, separando visualmente **hechos verificados** (ITV, Autel, facturas, pieza desmontada) de **teorías sin verificar**.
- **🔧 Diagnosis, Piezas e ITV**: Tabla de códigos Autel (`17701:006`, `16804:007` y esporádicos), contraste entre Inyecar y Walter, referencias OEM copiables en un clic (`06B121132H`, `06B103469AQ`, `8E5962115B`, `8E0827574C`), auditoría de la factura `1300/F` (`511,31 €`) e informe ITV de Mijas (`25/02/2026`).
- **🛠️ Mantenimiento y Mi Libro**: Control de intervalos por kilómetros (cambio de aceite, revisión de varilla/anticongelante, desagües bajo batería, filtros, bujías, distribución, frenos e ITV) + libro histórico personal donde registrar cada intervención.
- **📍 Talleres**: Selección de los 4 mejores talleres de Málaga y Fuengirola con enlace directo a Google Maps + histórico de Inyecar.
- **🖼️ Galería (33 fotos)**: Organizada por álbumes (`Coche y Estado Inicial`, `Inspección y Diagnosis`, `Reparación y Factura`, `ITV y Documentos`, `Seguimiento y Pendientes`) con visor lightbox a pantalla completa.

## 🚀 Uso local y actualización para GitHub

1. Abre directamente `index.html` en cualquier navegador (no necesita servidor).
2. Usa **Actualizar km**, **Registrar hecho** o **`+ Nueva entrada`** para ir añadiendo cambios de aceite, reparaciones, arañazos o nuevas fotos (los cambios se guardan automáticamente en el navegador).
3. Cuando quieras guardar tus cambios en el repositorio de GitHub, pulsa **`⬇ Exportar data.js`**, sustituye el archivo `data.js` de esta carpeta y haz `git commit` + `git push`.

> **Privacidad:** El archivo `.gitignore` excluye automáticamente todos los `.zip` y exportaciones crudas de WhatsApp para que nunca se suban conversaciones privadas a GitHub.
