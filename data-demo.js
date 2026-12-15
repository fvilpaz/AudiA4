// ============================================================================
// DATOS DE DEMO — CarLog (todo inventado: matrícula, bastidor, talleres, personas)
// Lo carga demo.html. Usa su propia clave de localStorage para no mezclarse
// con los datos reales de index.html.
// ============================================================================

window.AUDI_STORAGE_KEY = "carlog_demo_state_v1";

window.AUDI_DATA = {
  "vehicle": {
    "name": "Audi A4 B7 Sedán (8EC)",
    "engine": "1.6 Gasolina (Motor ALZ)",
    "power": "75 kW / 102 CV",
    "year": "2005 (11/2004–06/2008)",
    "plate": "1234 ABC",
    "vin": "WAUZZZ8E0D0000001",
    "color": "Negro (retrovisores plateados)",
    "garage": "Duerme en garaje · Interior muy cuidado",
    "currentKm": 224784,
    "initialKm": 223189,
    "itvLastDate": "2026-02-25",
    "itvLastKm": 208731,
    "itvNextDate": "2027-02-25",
    "lastUpdated": "2026-12-15"
  },
  "systemsStatus": [
    {
      "id": "refrigeracion",
      "name": "Sistema de Refrigeración",
      "level": "ok",
      "badge": "Reparado · En observación",
      "summary": "Brida trasera de culata con sensor G62 (06B121132H) sustituida el 14-15/12/2026 en Taller Oficial Demo (garantía 3 meses / 2.000 km). Vigilar nivel en frío durante 1 semana y comprobar que la aguja clava en 90 °C."
    },
    {
      "id": "emisiones",
      "name": "Emisiones · Lambda / Catalizador",
      "level": "critical",
      "badge": "Prioritario Pre-ITV",
      "summary": "Testigo Check Engine activo por código 16804:007 (P0420 / cortocircuito a masa). ITV de feb 2026 dio gases perfectos (CO 0,29%, Lambda 0,990). Seguir criterio del mecánico: revisar cableado y sonda lambda antes de tocar catalizador."
    },
    {
      "id": "aceite",
      "name": "Estanqueidad Aceite (Balancines)",
      "level": "warn",
      "badge": "Pendiente · Vigilar varilla",
      "summary": "Fuga de aceite por tapa y junta de balancines (ref. 06B103469AQ). Es circuito independiente del anticongelante. Controlar varilla cada 500 km para distinguir si solo suda o si el motor consume aceite."
    },
    {
      "id": "clima",
      "name": "Aire Acondicionado (Clima)",
      "level": "warn",
      "badge": "Sin servicio (ECON fijo)",
      "summary": "Testigo ECON encendido. Según el anterior dueño, dejó de funcionar tras una mala intervención de 600 € en un taller del polígono. Revisar carga, sensor G65 o válvula N280 cuando se estabilice la mecánica."
    },
    {
      "id": "electrico",
      "name": "Eléctrico · Cierres · Cuadro",
      "level": "info",
      "badge": "Varios pendientes",
      "summary": "Mando a distancia inoperativo (uso llave manual), maletero en modo bloqueo/valet (bombín horizontal), pantalla FIS del cuadro fundida y pilotos traseros LED con fallos intermitentes."
    },
    {
      "id": "carroceria",
      "name": "Carrocería y Estética",
      "level": "neutral",
      "badge": "Mejoras futuras",
      "summary": "Rejilla frontal central inferior rota por golpe de moto (buscar recambio original/desguace, no imprimir en PLA), roce en puerta trasera derecha y fundas pendientes para asiento/volante."
    }
  ],
  "actionPlan": [
    {
      "priority": "Alta",
      "done": false,
      "title": "1. Rodaje local de verificación (7 días en Fuengirola / Málaga)",
      "detail": "Aplazar el viaje de 1.100 km a Galicia hasta validar el sellado de la brida nueva (06B121132H). Revisar nivel de anticongelante G12++ en frío cada 2 días y comprobar que la aguja sube desde 50 °C y se clava en 90 °C. Si perdiera, tirar de garantía Taller Oficial Demo (3 meses / 2.000 km)."
    },
    {
      "priority": "Alta",
      "done": false,
      "title": "2. Control de varilla de aceite en frío cada 500 km (dato para el mecánico)",
      "detail": "Confirmar si el motor NO consume aceite internamente y la mancha es solo el rezume exterior de la tapa/junta de balancines (06B103469AQ). Dato clave antes de decidir cualquier inversión."
    },
    {
      "priority": "Alta",
      "done": false,
      "title": "3. Diagnóstico real pre-ITV en taller de un conocido (o Electromecánica Muestra / Ejemplo)",
      "detail": "Llevar informe Autel + ITV de feb 2026 (CO 0,29%, Lambda 0,990 hace solo 16.000 km). Comprobar que 17701:006 ya quedó resuelto y revisar con polímetro/osciloscopio el cortocircuito a masa de 16804:007 (cableado y sonda lambda) SIN cambiar catalizador a ciegas, siguiendo el criterio del mecánico."
    },
    {
      "priority": "Alta",
      "done": false,
      "title": "4. Puesta a punto de luces para pasar ITV antes del 25/02/2027",
      "detail": "Corregir los 2 fallos activos de Centralita (09): bombilla/plafón de matrícula (01504:030) y piloto trasero derecho (02397:029), además de regular el haz de luz de cruce derecha (defecto leve 4.1.10 en ITV 2026)."
    },
    {
      "priority": "Media",
      "done": false,
      "title": "5. Mantenimiento base: aceite 5W-40 + filtro, desagües bajo batería y balancines",
      "detail": "Aprovechar visita al taller de confianza para poner el contador de aceite a cero (5W-40 VW 502.00), limpiar los desagües de la caja de aguas bajo la batería (aviso del anterior dueño) y valorar montaje de tapa/junta de balancines (06B103469AQ) + tapón ciego del árbol de levas."
    },
    {
      "priority": "Baja",
      "done": false,
      "title": "6. Confort, cierres y estética (sin prisa pre-ITV)",
      "detail": "Revisar bombín/apertura del maletero (8E5962115B / 8E0827574C), recuperar mando a distancia de la llave, diagnosticar A/C (ECON / código 00819 sensor G65 o carga) antes del verano y cambiar la rejilla frontal inferior rota."
    }
  ],
  "diagnosticCodes": [
    {
      "code": "17701:006",
      "obd": "P1293",
      "status": "Resuelto (en verificación)",
      "severity": "ok",
      "component": "Termostato refrigeración controlada por mapa (F265)",
      "rawDetail": "Cortocircuito a positivo · Activo/Estático en diagnosis 10/12/2026",
      "explanation": "Asociado a la tapa/brida trasera de agua con sensor integrado (06B121132H). Taller Oficial Demo confirmó el 11/12 que al cambiar la tapa con su sensor se ataca este fallo. Comprobar en el próximo escaneo que ya no reaparece."
    },
    {
      "code": "16804:007",
      "obd": "P0420",
      "status": "Activo · Prioritario ITV",
      "severity": "critical",
      "component": "Sistema catalizador, banco 1 — Eficiencia por debajo del umbral",
      "rawDetail": "Cortocircuito a masa · Activo/Estático (enciende Check Engine MIL)",
      "explanation": "Taller Oficial Demo sugirió cambiar catalizador y sondas, pero el mecánico señaló que marca cortocircuito a masa (indicio eléctrico) y la ITV de feb 2026 dio gases perfectos (CO 0,29%, Lambda 0,990). Revisar cableado y sonda lambda primero."
    },
    {
      "code": "02397:029",
      "obd": "Centralita (09)",
      "status": "Activo · Luces / ITV",
      "severity": "warn",
      "component": "Lámpara luz trasera derecha",
      "rawDetail": "Cortocircuito a masa · Activo (Módulo 09 Centralita eléctrica)",
      "explanation": "Asociado a los pilotos traseros LED aftermarket. Revisar bombilla/piloto derecho antes de la ITV para apagar el aviso."
    },
    {
      "code": "01504:030",
      "obd": "Centralita (09)",
      "status": "Activo · Luces / ITV",
      "severity": "warn",
      "component": "Luz de matrícula",
      "rawDetail": "Interrupción / cortocircuito a positivo · Activo (Módulo 09)",
      "explanation": "Cambiar bombilla o plafón por halógena estándar (~5–15 €) antes de febrero 2027 para evitar defecto en ITV."
    },
    {
      "code": "00819",
      "obd": "Clima (08)",
      "status": "Esporádico · A/C",
      "severity": "warn",
      "component": "Sensor de alta presión de A/C (G65)",
      "rawDetail": "Pasivo/Esporádico · Relacionado con botón ECON fijo",
      "explanation": "Explica por qué el climatizador mantiene el testigo ECON fijo y no acopla el compresor (falta de gas o sensor G65)."
    },
    {
      "code": "17698 / 16501",
      "obd": "P1290 / P0117",
      "status": "Esporádico",
      "severity": "info",
      "component": "Sensores temperatura refrigerante (G83 / G62)",
      "rawDetail": "Señal alta / entrada baja · Pasivo/Esporádico",
      "explanation": "Derivado de bolsas de aire por pérdidas de anticongelante y residuos secos de refrigerante en el conector del sensor verde G62."
    },
    {
      "code": "16885 + otros 6",
      "obd": "Varios módulos",
      "status": "Esporádico",
      "severity": "info",
      "component": "Velocidad (16885), freno (00526), VIN airbag (01794), confort puerta (01031, 01331, 00913, 00912)",
      "rawDetail": "Códigos pasivos/esporádicos almacenados en memoria",
      "explanation": "Fallos puntuales históricos; conviene borrar y comprobar en el próximo escaneo si alguno reaparece."
    }
  ],
  "oemParts": [
    {
      "ref": "06B121132H",
      "name": "Brida / Tapa trasera de agua en culata + sensor G62",
      "category": "Refrigeración",
      "status": "Cambiada (15/12/2026)",
      "statusType": "ok",
      "notes": "Sustituida en Taller Oficial Demo (Factura 0001/D). Garantía 3 meses o 2.000 km."
    },
    {
      "ref": "06B103469AQ",
      "name": "Tapa de balancines y junta",
      "category": "Motor / Aceite",
      "status": "Pendiente (buscar desguace/alternativa)",
      "statusType": "warn",
      "notes": "Referencia facilitada por Taller Oficial Demo el 10/12/2026 (~35–60 € desguace + junta nueva ~15–25 €). Revisar también tapón ciego del árbol de levas (~10 €) y juntas de sensores Hall."
    },
    {
      "ref": "8E5962115B",
      "name": "Actuador / motor cierre maletero",
      "category": "Cierres / Eléctrico",
      "status": "Por diagnosticar",
      "statusType": "info",
      "notes": "Verificar si el fallo de apertura del maletero es mecánico del bombín o este actuador."
    },
    {
      "ref": "8E0827574C",
      "name": "Microinterruptor maneta apertura maletero",
      "category": "Cierres / Eléctrico",
      "status": "Por diagnosticar",
      "statusType": "info",
      "notes": "Revisar junto con el bombín en posición vertical y la recuperación del mando a distancia."
    },
    {
      "ref": "G12++ (Krafft 50%)",
      "name": "Anticongelante orgánico rosa VAG",
      "category": "Consumibles",
      "status": "En maletero",
      "statusType": "ok",
      "notes": "Garrafa de 5L comprada el 23/11/2026 (12 €). Usar siempre rosa G12/G12+/G13."
    }
  ],
  "invoiceAudit": {
    "number": "0001/D",
    "workshop": "Taller Oficial Demo S.L. (polígono)",
    "date": "2026-12-15",
    "entryDate": "2026-12-09",
    "km": 224766,
    "base": 422.57,
    "iva": 88.74,
    "total": 511.31,
    "warranty": "3 meses o 2.000 km",
    "items": [
      {
        "concept": "Diagnosis / Reset Autel (DIG)",
        "amount": "40,00 € + IVA (48,40 €)"
      },
      {
        "concept": "Tapa culata parte trasera con sensor (06B121132H)",
        "amount": "105,22 € + IVA"
      },
      {
        "concept": "Junta (añadida en factura final)",
        "amount": "10,19 € + IVA"
      },
      {
        "concept": "Sensor (añadido en factura final)",
        "amount": "23,75 € + IVA"
      },
      {
        "concept": "Anticongelante rosa 5 L (ARO — previsto descontar)",
        "amount": "13,41 € + IVA"
      },
      {
        "concept": "Mano de obra: sustituir tapa de agua (5,00 h × 46 €/h)",
        "amount": "230,00 € + IVA"
      }
    ],
    "observations": [
      "El presupuesto inicial A4.pdf era de 470,24 € (~454,01 € descontando la garrafa del maletero); la factura final subió a 511,31 € (+57,30 € sobre lo previsto).",
      "Se facturaron 5,00 horas de mano de obra (habitual en brida trasera: 1,5–2,5 h, aunque con diagnosis/purga puede subir algo).",
      "Se cobraron 5 L de anticongelante (13,41 € + IVA) pese a haberse confirmado por WhatsApp el 09/12 usar la garrafa Krafft G12++ del maletero.",
      "La pieza vieja entregada SÍ presentaba degradación real en el asiento de culata, costra rosa y restos de pasta/silicona de una chapuza anterior."
    ],
    "images": [
      "img/reparacion/2026-12-15_factura_inyecar_cabecera.jpg",
      "img/reparacion/2026-12-15_factura_inyecar_desglose.jpg",
      "img/reparacion/2026-12-15_factura_inyecar_totales.jpg"
    ]
  },
  "documents": [
    {
      "id": "doc-factura-inyecar-2026",
      "type": "Factura",
      "date": "2026-12-15",
      "km": 224766,
      "title": "Factura 0001/D — Taller Oficial Demo (Brida trasera + Sensor G62)",
      "issuer": "Taller Oficial Demo S.L.",
      "cost": 511.31,
      "status": "Pagada · Garantía 3m / 2.000 km",
      "summary": "Sustitución tapa trasera de culata con sensor (06B121132H), junta, sensor, 5 L anticongelante y 5,00 h de mano de obra. Base 422,57 € + IVA 88,74 € = 511,31 €.",
      "files": []
    },
    {
      "id": "doc-diagnosis-autel-2026",
      "type": "Diagnosis",
      "date": "2026-12-10",
      "km": 224766,
      "title": "Informe Diagnosis Autel — Lectura de centralita (3 páginas)",
      "issuer": "Taller Oficial Demo S.L.",
      "cost": 48.4,
      "status": "2 activos · 12 esporádicos",
      "summary": "Fallos activos de motor: 17701:006 (termostato/tapa de agua, atacado con la reparación) y 16804:007 (catalizador/cortocircuito a masa, pendiente de revisar sonda lambda y cableado).",
      "files": []
    },
    {
      "id": "doc-presupuesto-inyecar-2026",
      "type": "Factura",
      "date": "2026-12-09",
      "km": 224766,
      "title": "Presupuesto Oficial 1158/P — Taller Oficial Demo (PDFs originales)",
      "issuer": "Taller Oficial Demo S.L.",
      "cost": 470.24,
      "status": "Presupuesto inicial · 2 versiones PDF",
      "summary": "Documentos PDF oficiales enviados por el taller el 09/12/2026 (Orden 1158/P, 224.766 km, total 470,24 €). Incluye la versión inicial (A4.pdf) y la versión ampliada con las observaciones escritas de las 3 averías (fuga trasera de anticongelante, sondas lambda/catalizador y fuga de aceite por tapa y junta de balancines).",
      "files": []
    },
    {
      "id": "doc-inspeccion-inyecar-2026",
      "type": "Inspección",
      "date": "2026-12-09",
      "km": 224766,
      "title": "Inspección visual de fugas en taller (4 fotos)",
      "issuer": "Taller Oficial Demo S.L.",
      "cost": 0,
      "status": "Documentado",
      "summary": "Imágenes remitidas por el taller documentando la pérdida de anticongelante en la parte trasera de culata y el rezume de aceite en la tapa de balancines.",
      "files": []
    },
    {
      "id": "doc-itv-mijas-2026",
      "type": "ITV",
      "date": "2026-02-25",
      "km": 208731,
      "title": "Informe ITV Mijas — FAVORABLE (válida hasta 25/02/2027)",
      "issuer": "ITV Mijas (Málaga)",
      "cost": 0,
      "status": "FAVORABLE",
      "summary": "Emisiones impecables: CO ralentí 0,29%/0,20%, CO acelerado 0,30%/0,20%, Lambda 0,990/0,996. Único defecto leve: orientación haz luz de cruce derecha (4.1.10).",
      "files": []
    }
  ],
  "itvHistory": [
    {
      "date": "2026-02-25",
      "validUntil": "2027-02-25",
      "station": "ITV Mijas (Málaga)",
      "km": 208731,
      "result": "FAVORABLE",
      "emissions": {
        "coIdle": "0,29% / 0,20%",
        "coFastIdle": "0,30% / 0,20%",
        "lambda": "0,990 / 0,996"
      },
      "defects": [
        "Leve (4.1.10): Orientación del haz luminoso luz de cruce derecha."
      ],
      "takeaway": "Dato clave: hace solo ~16.000 km el catalizador y las sondas lambda dieron emisiones impecables. Refuerza la hipótesis del mecánico de revisar primero el fallo eléctrico/sonda antes de cambiar el catalizador.",
      "image": "img/itv/2026-02-25_itv_mijas_favorable.jpg"
    }
  ],
  "diagnosticProtocol": [
    {
      "title": "Comprobaciones rápidas en frío (en casa)",
      "items": [
        "Tapón de aceite: revisar el reverso para confirmar ausencia de emulsión blanquecina ('mayonesa').",
        "Vaso de expansión: anticongelante rosa G12/G12++/G13 limpio, sin película de aceite ni olor a gases de escape.",
        "Linterna en zona trasera de culata y empalme metálico delantero buscando posible costra rosa seca.",
        "Varilla de aceite en frío cada 500–1.000 km para confirmar al mecánico si el motor consume aceite o solo rezuma por balancines."
      ]
    },
    {
      "title": "Protocolo técnico para el próximo taller (pre-ITV)",
      "items": [
        "Fallo 16804:007 (P0420 / cortocircuito a masa): medir señal de sondas lambda y cableado con polímetro/osciloscopio antes de cambiar catalizador (~160–260 € homologado) o sondas (~45–75 €/ud).",
        "Refrigeración: si volviera a bajar nivel, prueba manual de presión en frío y revisar empalme metálico delantero.",
        "Fuga de aceite superior: al montar tapa de balancines (06B103469AQ) + junta nueva, revisar tapón ciego del árbol de levas (~10 €) y juntas de sensores Hall.",
        "Luces e ITV: cambiar bombillas de matrícula (01504:030) y revisar piloto trasero derecho LED (02397:029) o volver a pilotos halógenos de serie (~30–50 €). La pantalla FIS con píxeles fundidos NO afecta a la ITV."
      ]
    }
  ],
  "workshops": [
    {
      "name": "Taller Mecánico Demo",
      "city": "Málaga / Costa del Sol",
      "address": "Dirección de ejemplo, 1",
      "rating": "Confianza directa",
      "reviews": null,
      "hours": "Consultar vía un conocido / un familiar",
      "specialty": "Contacto directo de confianza (compañero de trabajo de un familiar)",
      "recommended": true,
      "role": "Opción prioritaria de confianza",
      "notes": "Primera opción a consultar con el informe Autel + ITV 2026 en mano para diagnosticar el fallo 16804:007 (cableado/sonda lambda), hacer cambio de aceite 5W-40, limpiar desagües bajo batería y valorar tapa de balancines (06B103469AQ) sin inflar presupuesto.",
      "mapsUrl": "",
      "phone": null
    },
    {
      "name": "Talleres Ejemplo",
      "city": "Málaga",
      "address": "Dirección de ejemplo, 1",
      "rating": "5.0 ★",
      "reviews": 290,
      "hours": "L–V 10:00–15:00 (imprescindible cita previa)",
      "specialty": "Mecánica general de alta confianza · Excelente reputación real",
      "recommended": true,
      "role": "Mejor valorado global",
      "notes": "290 reseñas con nota perfecta (5.0). Muy buena opción como taller multimarca de cabecera en Málaga para mantenimiento y segunda opinión mecánica.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Ejemplo+Talleres+Calle+Alora+10+Malaga",
      "phone": null
    },
    {
      "name": "Electromecánica Muestra",
      "city": "Málaga",
      "address": "Dirección de ejemplo, 1",
      "rating": "4.9 ★",
      "reviews": 92,
      "hours": "L–V 09:00–14:00",
      "specialty": "Especialista en diagnóstico eléctrico y electrónica del automóvil",
      "recommended": true,
      "role": "Ideal para fallo 16804:007 / Lambda",
      "notes": "Candidato nº 1 si reaparece 16804:007: comprobar señal de sondas lambda y cableado con polímetro/osciloscopio antes de cambiar piezas a ciegas, y revisar A/C y pilotos LED.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Electromecanica+Muestra+Avenida+Europa+115+Malaga",
      "phone": null
    },
    {
      "name": "Taller Centro Demo",
      "city": "Fuengirola",
      "address": "Dirección de ejemplo, 1",
      "rating": "4.8 ★",
      "reviews": 219,
      "hours": "L–V 08:30–16:30 (cita recomendada)",
      "specialty": "Mecánica general consolidada en Fuengirola",
      "recommended": true,
      "role": "Mejor opción local Fuengirola",
      "notes": "219 reseñas y horario cómodo cerca de casa. Ideal para cambios de aceite, revisiones periódicas, tapa de balancines y mantenimiento rutinario.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Talleres+Taller Centro Demo+Calle+Istan+4+Fuengirola",
      "phone": null
    },
    {
      "name": "Motor Demo",
      "city": "Las Lagunas (Mijas / Fuengirola)",
      "address": "Dirección de ejemplo, 1",
      "rating": "4.9 ★",
      "reviews": 35,
      "hours": "L–V 09:00–14:00 y 16:00–19:00 (admite WhatsApp)",
      "specialty": "Mecánica multimarca con horario partido (tardes)",
      "recommended": false,
      "role": "Alternativa con horario de tarde",
      "notes": "Buena alternativa en la zona de Las Lagunas si necesitas dejar o recoger el coche por la tarde.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Motor Demo+Fuengirola+Calle+San+Cristobal+8",
      "phone": null
    },
    {
      "name": "Taller Oficial Demo",
      "city": "Torremolinos (polígono)",
      "address": "Dirección de ejemplo, 1",
      "rating": "4.1 ★",
      "reviews": 250,
      "hours": "L–V 08:30–15:00 (aprox.)",
      "specialty": "Diagnosis Autel (48,40 €) · Mano de obra 46 €/h + IVA",
      "recommended": false,
      "role": "Taller donde se cambió la brida (Garantía activa)",
      "notes": "Realizaron la diagnosis y el cambio de brida trasera (511,31 €, garantía 3 meses / 2.000 km hasta marzo 2027). No ofrecen garantía en piezas aportadas por el cliente y fueron muy pesimistas con el coche. Acudir solo si hubiera que tirar de garantía de la brida.",
      "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Taller Oficial Demo+Electronic+El+polígono",
      "phone": null
    }
  ],
  "timeline": [
    {
      "id": "tl-01",
      "date": "2026-02-25",
      "km": 208731,
      "category": "ITV / Documentos",
      "verified": true,
      "source": "ITV Mijas",
      "status": "Resuelto",
      "cost": 0,
      "title": "ITV Mijas superada FAVORABLE (gases perfectos)",
      "description": "Inspección periódica favorable válida hasta el 25/02/2027. Emisiones impecables: CO ralentí 0,29%/0,20%, CO acelerado 0,30%/0,20%, Lambda 0,990/0,996. Único defecto leve: orientación haz luz de cruce derecha (4.1.10).",
      "tags": [
        "ITV",
        "Emisiones OK",
        "Verificado"
      ],
      "images": [
        "img/itv/2026-02-25_itv_mijas_favorable.jpg"
      ]
    },
    {
      "id": "tl-02",
      "date": "2026-10-01",
      "km": null,
      "category": "Teorías / Sin verificar",
      "verified": false,
      "source": "el anterior dueño (propietario anterior)",
      "status": "Histórico previo",
      "cost": 0,
      "title": "Antecedentes previos (propietario anterior): luces LED, 4-5 talleres y reparaciones previas",
      "description": "Relato del anterior dueño (sin facturas escritas): (1) En un taller recomendado pagó 50 € por revisión/diagnosis y le derivaron a Bosch (no llegó a llevarlo); (2) En un taller del el vendedor tampoco solucionaron el problema; (3) En un taller del polígono le cobraron 180 € por la fuga de anticongelante y al mes volvió a perder (confirmado después al ver restos de silicona en la brida vieja); (4) En otro taller del polígono tuvo el coche más de un mes, le cobraron 600 €, le montaron una pieza incorrecta intentando quitar el testigo y se lo devolvieron sin aire acondicionado (antes funcionaba); (5) Sospecha que el testigo Check Engine empezó al montar los pilotos traseros LED (que a veces no encienden y obligan a apagar/encender el coche 2-3 veces; vendió los faros originales por un portal de anuncios). el mecánico aclaró que los LED no suelen encender MIL salvo interferir en el circuito de freno.",
      "tags": [
        "Teoríal anterior dueño",
        "Sin factura",
        "Antecedentes"
      ],
      "images": []
    },
    {
      "id": "tl-03",
      "date": "2026-11-03",
      "km": 223189,
      "category": "Mecánica",
      "verified": true,
      "source": "el propietario / el mecánico",
      "status": "Histórico",
      "cost": 0,
      "title": "Evaluación inicial del Audi A4 B7 y consulta técnica con el mecánico",
      "description": "Recepción y revisión inicial del Audi A4 B7 1.6 gasolina (1234 ABC). Interior muy cuidado y vehículo siempre guardado en garaje, pero con Check Engine encendido, pantalla FIS fundida, clima en ECON y pérdida de anticongelante rosa cada ~2 semanas (llevaba así 1–1,5 años). el mecánico recomienda diagnosis real y taller serio antes de sacar conclusiones.",
      "tags": [
        "Estado inicial",
        "223.189 km",
        "el mecánico"
      ],
      "images": [
        "img/coche/2026-11-03_coche_05.jpg",
        "img/coche/2026-11-03_cuadro_testigo_inicial.jpg",
        "img/coche/2026-11-03_coche_01.jpg",
        "img/coche/2026-11-03_interior_clima_econ.jpg",
        "img/coche/2026-11-03_coche_02.jpg",
        "img/coche/2026-11-03_coche_06.jpg"
      ]
    },
    {
      "id": "tl-04",
      "date": "2026-11-23",
      "km": 223500,
      "category": "Mecánica",
      "verified": true,
      "source": "el propietario / el anterior dueño",
      "status": "Resuelto",
      "cost": 12,
      "title": "Compra anticongelante Krafft G12++ (12 €), cita en Taller Oficial Demo y aviso desagües",
      "description": "el propietario ya circula con el coche (sensaciones muy buenas en marcha). Compra garrafa de anticongelante orgánico rosa Krafft G-12++ 50% (12 €) y reserva cita en Bosch Car Service Taller Oficial Demo para el 9 de diciembre (diagnosis 48,40 €). el anterior dueño avisa además de limpiar periódicamente el desagüe de la caja de aguas debajo de la batería para evitar inundación al llover o lavarlo.",
      "tags": [
        "G12++",
        "Desagüe batería",
        "Cita Taller Oficial Demo"
      ],
      "images": [
        "img/coche/2026-11-23_garrafa_anticongelante_g12.jpg"
      ]
    },
    {
      "id": "tl-05",
      "date": "2026-11-25",
      "km": null,
      "category": "ITV / Documentos",
      "verified": true,
      "source": "el anterior dueño",
      "status": "Histórico",
      "cost": 0,
      "title": "Verificación de titularidad en DGT y seguro AXA",
      "description": "el anterior dueño comprueba en Tráfico que el Audi todavía figura a su nombre con seguro AXA mientras se gestionan los trámites de cambio de titularidad.",
      "tags": [
        "DGT",
        "Transferencia",
        "Seguro"
      ],
      "images": []
    },
    {
      "id": "tl-06",
      "date": "2026-12-09",
      "km": 224766,
      "category": "Urgente / ITV",
      "verified": true,
      "source": "Taller Oficial Demo",
      "status": "Verificado",
      "cost": 0,
      "title": "Inspección visual en Taller Oficial Demo y presupuesto inicial (470,24 €)",
      "description": "Taller Oficial Demo detecta tres puntos: (1) fuga de anticongelante por tapa trasera de culata (06B121132H), (2) fuga de aceite por tapa y junta de balancines (06B103469AQ), y (3) fallo en sondas lambda y catalizador. Envían 4 fotos de las fugas y presupuesto A4.pdf (470,24 €) para atacar primero la fuga de anticongelante.",
      "tags": [
        "Inspección",
        "06B121132H",
        "06B103469AQ"
      ],
      "images": [
        "img/diagnosis/2026-12-09_inyecar_inspeccion_01.jpg",
        "img/diagnosis/2026-12-09_inyecar_inspeccion_02.jpg",
        "img/diagnosis/2026-12-09_inyecar_inspeccion_03.jpg",
        "img/diagnosis/2026-12-09_inyecar_inspeccion_04.jpg"
      ]
    },
    {
      "id": "tl-07",
      "date": "2026-12-10",
      "km": 224766,
      "category": "Urgente / ITV",
      "verified": true,
      "source": "Diagnosis Autel + el mecánico",
      "status": "En seguimiento",
      "cost": 0,
      "title": "Informe Autel (17701:006 y 16804:007) y segunda opinión del mecánico",
      "description": "De 14 fallos memorizados, solo 2 de motor son Activos/Estáticos: 17701:006 (termostato/tapa de agua) y 16804:007 (catalizador con 'cortocircuito a masa'). el mecánico revisa las capturas y discrepa con cambiar el catalizador a ciegas: al indicar cortocircuito a masa apunta a fallo eléctrico o sonda lambda. Recomienda comprobar primero sonda/cableado y vigilar si el motor consume aceite.",
      "tags": [
        "Autel",
        "17701:006",
        "16804:007",
        "el mecánico"
      ],
      "images": [
        "img/diagnosis/2026-12-10_autel_diagnosis_01.jpg",
        "img/diagnosis/2026-12-10_autel_diagnosis_02.jpg",
        "img/diagnosis/2026-12-10_autel_diagnosis_03.jpg"
      ]
    },
    {
      "id": "tl-08",
      "date": "2026-12-15",
      "km": 224766,
      "category": "Mecánica",
      "verified": true,
      "source": "Taller Oficial Demo",
      "status": "Resuelto",
      "cost": 511.31,
      "title": "Sustitución brida trasera de culata + sensor G62 (Factura 0001/D · 511,31 €)",
      "description": "Recogida del coche reparado con garantía de 3 meses o 2.000 km. La pieza vieja retirada muestra claramente erosión en el alojamiento de la junta, costra rosa de anticongelante y restos de silicona de una reparación chapucera previa. El sensor verde de 4 pines (G62) tenía restos secos en el conector. Se registran discrepancias en la factura (5h de mano de obra y 5L de anticongelante cobrados).",
      "tags": [
        "Factura 0001/D",
        "511,31 €",
        "Brida vieja",
        "Garantía"
      ],
      "images": [
        "img/reparacion/2026-12-15_factura_inyecar_cabecera.jpg",
        "img/reparacion/2026-12-15_factura_inyecar_desglose.jpg",
        "img/reparacion/2026-12-15_factura_inyecar_totales.jpg",
        "img/reparacion/2026-12-15_brida_vieja_asiento_culata.jpg",
        "img/reparacion/2026-12-15_brida_vieja_silicona_junta.jpg",
        "img/reparacion/2026-12-15_sensor_verde_g62_residuos.jpg"
      ]
    },
    {
      "id": "tl-09",
      "date": "2026-12-15",
      "km": 224784,
      "category": "Eléctrico / Cierres",
      "verified": true,
      "source": "el propietario",
      "status": "Pendiente",
      "cost": 0,
      "title": "Control post-reparación (224.784 km) y bloqueo de maletero",
      "description": "Arranque en frío normal (aguja en 50 °C) y ralentí estable (~850 rpm) con Check Engine aún encendido por el fallo pendiente 16804:007. Además, el bombín del maletero aparece en posición horizontal (modo bloqueo/valet) y la llave con mando a distancia no funciona, por lo que actualmente solo abre manualmente con llave.",
      "tags": [
        "224.784 km",
        "Maletero",
        "Llave",
        "Check Engine"
      ],
      "images": [
        "img/pendientes/2026-12-15_cuadro_arranque_50c.jpg",
        "img/pendientes/2026-12-15_cuadro_ralenti_224784km.jpg",
        "img/pendientes/2026-12-15_bombin_maletero.jpg"
      ]
    },
    {
      "id": "tl-10",
      "date": "2026-12-15",
      "km": 224784,
      "category": "Estética / Carrocería",
      "verified": true,
      "source": "el propietario",
      "status": "Pendiente",
      "cost": 0,
      "title": "Rejilla frontal inferior rota por golpe de moto",
      "description": "Una moto aparcada delante rompió la rejilla central inferior del paragolpes. Descartada impresión 3D en PLA (se deforma con calor del radiador y sol); pendiente buscar rejilla de sustitución/desguace para Audi A4 B7 (8EC).",
      "tags": [
        "Rejilla frontal",
        "Paragolpes",
        "Estética"
      ],
      "images": [
        "img/pendientes/2026-12-15_rejilla_frontal_rota.jpg"
      ]
    }
  ],
  "maintenancePlan": [
    {
      "id": "mnt-aceite",
      "name": "Cambio de aceite motor + filtro de aceite",
      "intervalKm": 10000,
      "intervalMonths": 12,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "5W-40 sintético norma VW 502.00 (aprox. 3,5 L en 1.6 ALZ)",
      "priority": "Alta",
      "notes": "Sin fecha verificada del último cambio por el anterior dueño. Conviene hacerlo cuanto antes o aprovechar la próxima visita al taller para poner el contador a cero."
    },
    {
      "id": "mnt-varilla",
      "name": "Control manual nivel aceite y anticongelante en frío",
      "intervalKm": 500,
      "intervalMonths": 1,
      "lastKm": 224784,
      "lastDate": "2026-12-15",
      "recommendedSpec": "Anticongelante G12++ rosa · Nivel entre MIN y MAX en frío",
      "priority": "Alta",
      "notes": "Revisión obligatoria durante las primeras semanas tras cambiar la brida y para comprobar consumo real de aceite."
    },
    {
      "id": "mnt-desague",
      "name": "Limpieza desagües caja de aguas (bajo batería)",
      "intervalKm": 15000,
      "intervalMonths": 12,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "Retirar hojas y comprobar goma de drenaje",
      "priority": "Media",
      "notes": "Aviso expreso del anterior dueño: si se atasca entra agua al interior con lluvia o lavado."
    },
    {
      "id": "mnt-filtros",
      "name": "Filtro de aire + filtro de habitáculo (polen)",
      "intervalKm": 15000,
      "intervalMonths": 12,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "Recambio compatible Audi A4 B7 8EC 1.6 ALZ",
      "priority": "Media",
      "notes": "Revisar estado en el próximo cambio de aceite."
    },
    {
      "id": "mnt-bujias",
      "name": "Bujías de encendido (motor gasolina 1.6 ALZ)",
      "intervalKm": 40000,
      "intervalMonths": 48,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "NGK BKUR6ET-10 o equivalente VAG",
      "priority": "Media",
      "notes": "Influyen directamente en el ralentí, consumo y emisiones de cara a la ITV."
    },
    {
      "id": "mnt-distribucion",
      "name": "Kit correa de distribución + bomba de agua",
      "intervalKm": 90000,
      "intervalMonths": 60,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "Inspección visual obligatoria si se desconoce último cambio",
      "priority": "Alta",
      "notes": "Preguntar al anterior dueño si recuerda a qué kilómetros se cambió la última vez."
    },
    {
      "id": "mnt-frenos",
      "name": "Líquido de frenos DOT 4 y revisión pastillas",
      "intervalKm": 30000,
      "intervalMonths": 24,
      "lastKm": null,
      "lastDate": null,
      "recommendedSpec": "DOT 4 clase 6 (VW 501 14)",
      "priority": "Baja",
      "notes": "Comprobar espesor de pastillas y discos."
    },
    {
      "id": "mnt-itv",
      "name": "Inspección Técnica de Vehículos (ITV)",
      "byDateOnly": true,
      "intervalKm": null,
      "intervalMonths": 12,
      "lastKm": 208731,
      "lastDate": "2026-02-25",
      "nextDate": "2027-02-25",
      "recommendedSpec": "Vencimiento anual: 25/02/2027 (sin testigo MIL encendido)",
      "priority": "Alta",
      "notes": "Imprescindible resolver el testigo Check Engine (16804:007) y las luces antes de febrero 2027."
    }
  ],
  "maintenanceLog": [
    {
      "id": "log-1",
      "date": "2026-11-23",
      "km": 223500,
      "type": "Consumible",
      "title": "Compra garrafa anticongelante Krafft G-12++ 50% (5L)",
      "workshop": "Compra particular",
      "cost": 12,
      "notes": "Líquido orgánico rosa para rellenos preventivos previos a la reparación."
    },
    {
      "id": "log-2",
      "date": "2026-12-15",
      "km": 224766,
      "type": "Reparación",
      "title": "Cambio brida trasera de culata + junta + sensor G62 + diagnosis",
      "workshop": "Taller Oficial Demo",
      "cost": 511.31,
      "notes": "Factura 0001/D. Garantía 3 meses / 2.000 km. Pieza ref. 06B121132H."
    }
  ],
  "gallery": []
};
