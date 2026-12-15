# Expediente Tecnico Audi A4 B7 1.6 ALZ

Web estatica personal para llevar el control tecnico, mantenimiento, documentacion e historial del Audi A4 B7 Sedan (8EC) 1.6 102 CV. Funciona en local abriendo `index.html` y publicada en [GitHub Pages](https://fvilpaz.github.io/AudiA4/).

## Secciones

- **Dashboard**: ficha tecnica del vehiculo, metricas principales (gasto acumulado, kilometraje, cuenta atras de ITV), estado por sistemas y plan de accion inmediato.
- **Historial**: linea temporal cronologica con filtros y buscador, diferenciando hechos verificados (ITV, diagnosis, facturas) de antecedentes sin confirmar.
- **Documentacion y Diagnosis**: archivo desplegable con facturas, presupuestos oficiales en PDF, informes de diagnosis Autel e ITV, tabla de codigos de fallo, referencias OEM copiables y protocolo de comprobaciones.
- **Mantenimiento**: control preventivo por kilometros (aceite, filtros, desagues bajo bateria, bujias, distribucion, frenos e ITV) y libro historico de intervenciones.
- **Talleres**: listado de talleres seleccionados en Malaga y Fuengirola con horarios, valoraciones y enlace a Google Maps.
- **Galeria**: separada en Galeria del Coche y Averias/Diagnostico, con visor ampliado.

## Estructura

```text
AudiA4/
├── index.html      # Estructura principal (mobile-first)
├── styles.css      # Estilos dark responsive e iconos SVG
├── app.js          # Logica de vistas, filtros, localStorage y exportacion
├── data.js         # Datos del vehiculo, historial, documentos y mantenimiento
├── docs/           # Presupuestos PDF y documentacion archivada
└── img/            # Fotos organizadas por categoria (coche, diagnosis, reparacion, itv, pendientes)
```

## Uso y actualizacion

1. Abrir `index.html` directamente en el navegador o entrar en `https://fvilpaz.github.io/AudiA4/`.
2. Registrar cambios de aceite, kilometraje, nuevas fotos o documentos desde los botones **Nueva entrada** o **Actualizar**. Los cambios se guardan en `localStorage`.
3. Pulsar **Exportar** para descargar el `data.js` actualizado, sustituir el archivo local y hacer `git push`.

## Autor

Fernando Vilas Paz ([GitHub](https://github.com/fvilpaz) | [CV](https://fvilpaz.github.io/cv/) | [LinkedIn](https://linkedin.com/in/fernando-vilas-paz-1626901a9))
