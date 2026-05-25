const products = [
  { id: "copy-bn-8511-one", name: "Copia 8.5x11 blanco y negro", category: "digital", area: "Digital", price: 10, image: "imagen-bn-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-bn-8511-duplex", name: "Copia 8.5x11 blanco y negro", category: "digital", area: "Digital", price: 15, image: "imagen-bn-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "copy-color-8511-one", name: "Copia 8.5x11 a color", category: "digital", area: "Digital", price: 15, image: "imagen-color-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-color-8511-duplex", name: "Copia 8.5x11 a color", category: "digital", area: "Digital", price: 20, image: "imagen-color-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "copy-bn-8514-one", name: "Copia 8.5x14 blanco y negro", category: "digital", area: "Digital", price: 15, image: "imagen-bn-8514.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-bn-8514-duplex", name: "Copia 8.5x14 blanco y negro", category: "digital", area: "Digital", price: 20, image: "imagen-bn-8514-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "copy-color-8514-one", name: "Copia 8.5x14 a color", category: "digital", area: "Digital", price: 20, image: "imagen-color-8514.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-color-8514-duplex", name: "Copia 8.5x14 a color", category: "digital", area: "Digital", price: 25, image: "imagen-color-8514-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "copy-bn-1117-one", name: "Copia 11x17 blanco y negro", category: "digital", area: "Digital", price: 25, image: "imagen-bn-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-bn-1117-duplex", name: "Copia 11x17 blanco y negro", category: "digital", area: "Digital", price: 30, image: "imagen-bn-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "copy-color-1117-one", name: "Copia 11x17 a color", category: "digital", area: "Digital", price: 30, image: "imagen-color-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "copy-color-1117-duplex", name: "Copia 11x17 a color", category: "digital", area: "Digital", price: 35, image: "imagen-color-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "photo-2x2-shoot", name: "Fotos 2x2 - fotografia", category: "fotos", area: "Digital", price: 350, image: "imagen-fotos-2x2-fotografia.jpg", options: "Servicio de toma fotografica", fixedPrice: true },
  { id: "photo-2x2-print", name: "Fotos 2x2 - impresion", category: "fotos", area: "Digital", price: 150, image: "imagen-fotos-2x2-impresion.jpg", options: "Impresion de foto suministrada", fixedPrice: true },
  { id: "plast-bond-8511", name: "Plastificado bond 8.5x11", category: "terminacion", area: "Terminacion", price: 125, image: "imagen-plastificado-bond.jpg", options: "Plastificado en bond", fixedPrice: true },
  { id: "plast-bond-8514", name: "Plastificado bond 8.5x14", category: "terminacion", area: "Terminacion", price: 145, image: "imagen-plastificado-bond-8514.jpg", options: "Plastificado en bond", fixedPrice: true },
  { id: "plast-bond-1117", name: "Plastificado bond 11x17", category: "terminacion", area: "Terminacion", price: 175, image: "imagen-plastificado-bond-1117.jpg", options: "Plastificado en bond", fixedPrice: true },
  { id: "plast-cartonite-8511", name: "Plastificado cartonite 8.5x11", category: "terminacion", area: "Terminacion", price: 150, image: "imagen-plastificado-cartonite.jpg", options: "Plastificado en cartonite", fixedPrice: true },
  { id: "plast-cartonite-8514", name: "Plastificado cartonite 8.5x14", category: "terminacion", area: "Terminacion", price: 175, image: "imagen-plastificado-cartonite-8514.jpg", options: "Plastificado en cartonite", fixedPrice: true },
  { id: "plast-cartonite-1117", name: "Plastificado cartonite 11x17", category: "terminacion", area: "Terminacion", price: 200, image: "imagen-plastificado-cartonite-1117.jpg", options: "Plastificado en cartonite", fixedPrice: true },
  { id: "troquel-cartonite-8511", name: "Hoja troquelada cartonite 8.5x11", category: "terminacion", area: "Terminacion", price: 140, image: "imagen-troquel-cartonite.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-cartonite-1117", name: "Hoja troquelada cartonite 11x17", category: "terminacion", area: "Terminacion", price: 175, image: "imagen-troquel-cartonite-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-adhesivo-8511", name: "Hoja troquelada adhesivo 8.5x11", category: "terminacion", area: "Terminacion", price: 155, image: "imagen-troquel-adhesivo.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-adhesivo-1117", name: "Hoja troquelada adhesivo 11x17", category: "terminacion", area: "Terminacion", price: 185, image: "imagen-troquel-adhesivo-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-satinado-8511", name: "Hoja troquelada satinado 8.5x11", category: "terminacion", area: "Terminacion", price: 140, image: "imagen-troquel-satinado.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-satinado-1117", name: "Hoja troquelada satinado 11x17", category: "terminacion", area: "Terminacion", price: 175, image: "imagen-troquel-satinado-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-opalina-8511", name: "Hoja troquelada opalina 8.5x11", category: "terminacion", area: "Terminacion", price: 155, image: "imagen-troquel-opalina.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-opalina-1117", name: "Hoja troquelada opalina 11x17", category: "terminacion", area: "Terminacion", price: 180, image: "imagen-troquel-opalina-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-hilo-8511", name: "Hoja troquelada hilo blanco o crema 8.5x11", category: "terminacion", area: "Terminacion", price: 160, image: "imagen-troquel-hilo.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-hilo-1117", name: "Hoja troquelada hilo blanco o crema 11x17", category: "terminacion", area: "Terminacion", price: 190, image: "imagen-troquel-hilo-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-bond-8511", name: "Hoja troquelada bond 8.5x11", category: "terminacion", area: "Terminacion", price: 130, image: "imagen-troquel-bond.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "troquel-bond-1117", name: "Hoja troquelada bond 11x17", category: "terminacion", area: "Terminacion", price: 145, image: "imagen-troquel-bond-1117.jpg", options: "Corte troquelado", fixedPrice: true },
  { id: "cartonite-8511-one", name: "Impresion cartonite 8.5x11", category: "papeleria", area: "Digital", price: 50, image: "imagen-cartonite-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "cartonite-8511-duplex", name: "Impresion cartonite 8.5x11", category: "papeleria", area: "Digital", price: 60, image: "imagen-cartonite-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "cartonite-1117-one", name: "Impresion cartonite 11x17", category: "papeleria", area: "Digital", price: 75, image: "imagen-cartonite-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "cartonite-1117-duplex", name: "Impresion cartonite 11x17", category: "papeleria", area: "Digital", price: 85, image: "imagen-cartonite-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "cartonite-1319-one", name: "Impresion cartonite 13x19", category: "papeleria", area: "Digital", price: 85, image: "imagen-cartonite-1319.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "cartonite-1319-duplex", name: "Impresion cartonite 13x19", category: "papeleria", area: "Digital", price: 95, image: "imagen-cartonite-1319-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "adhesivo-8511", name: "Impresion adhesivo 8.5x11", category: "papeleria", area: "Digital", price: 55, image: "imagen-adhesivo-8511.jpg", options: "Hoja adhesiva", fixedPrice: true },
  { id: "adhesivo-1117", name: "Impresion adhesivo 11x17", category: "papeleria", area: "Digital", price: 85, image: "imagen-adhesivo-1117.jpg", options: "Hoja adhesiva", fixedPrice: true },
  { id: "satinado-8511-one", name: "Impresion satinado 8.5x11", category: "papeleria", area: "Digital", price: 45, image: "imagen-satinado-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "satinado-8511-duplex", name: "Impresion satinado 8.5x11", category: "papeleria", area: "Digital", price: 55, image: "imagen-satinado-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "satinado-1117-one", name: "Impresion satinado 11x17", category: "papeleria", area: "Digital", price: 65, image: "imagen-satinado-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "satinado-1117-duplex", name: "Impresion satinado 11x17", category: "papeleria", area: "Digital", price: 80, image: "imagen-satinado-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "opalina-8511-one", name: "Impresion opalina 8.5x11", category: "papeleria", area: "Digital", price: 55, image: "imagen-opalina-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "opalina-8511-duplex", name: "Impresion opalina 8.5x11", category: "papeleria", area: "Digital", price: 70, image: "imagen-opalina-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "opalina-1117-one", name: "Impresion opalina 11x17", category: "papeleria", area: "Digital", price: 80, image: "imagen-opalina-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "opalina-1117-duplex", name: "Impresion opalina 11x17", category: "papeleria", area: "Digital", price: 95, image: "imagen-opalina-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "hilo-8511-one", name: "Impresion hilo blanco o crema 8.5x11", category: "papeleria", area: "Digital", price: 50, image: "imagen-hilo-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "hilo-8511-duplex", name: "Impresion hilo blanco o crema 8.5x11", category: "papeleria", area: "Digital", price: 60, image: "imagen-hilo-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "hilo-1117-one", name: "Impresion hilo blanco o crema 11x17", category: "papeleria", area: "Digital", price: 70, image: "imagen-hilo-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "hilo-1117-duplex", name: "Impresion hilo blanco o crema 11x17", category: "papeleria", area: "Digital", price: 90, image: "imagen-hilo-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "bond-8511-one", name: "Impresion bond 8.5x11", category: "papeleria", area: "Digital", price: 30, image: "imagen-bond-8511.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "bond-8511-duplex", name: "Impresion bond 8.5x11", category: "papeleria", area: "Digital", price: 45, image: "imagen-bond-8511-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "bond-8514-one", name: "Impresion bond 8.5x14", category: "papeleria", area: "Digital", price: 35, image: "imagen-bond-8514.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "bond-8514-duplex", name: "Impresion bond 8.5x14", category: "papeleria", area: "Digital", price: 50, image: "imagen-bond-8514-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "bond-1117-one", name: "Impresion bond 11x17", category: "papeleria", area: "Digital", price: 40, image: "imagen-bond-1117.jpg", options: "Un solo lado", fixedPrice: true },
  { id: "bond-1117-duplex", name: "Impresion bond 11x17", category: "papeleria", area: "Digital", price: 55, image: "imagen-bond-1117-duplex.jpg", options: "Tiro y retiro", duplex: true, fixedPrice: true },
  { id: "client-material-8511-one", name: "Solo impresion 8.5x11", category: "digital", area: "Digital", price: 30, image: "imagen-material-cliente-8511.jpg", options: "Cliente trae su material - un solo lado", note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "client-material-8511-duplex", name: "Solo impresion 8.5x11", category: "digital", area: "Digital", price: 35, image: "imagen-material-cliente-8511-duplex.jpg", options: "Cliente trae su material - tiro y retiro", duplex: true, note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "client-material-8514-one", name: "Solo impresion 8.5x14", category: "digital", area: "Digital", price: 35, image: "imagen-material-cliente-8514.jpg", options: "Cliente trae su material - un solo lado", note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "client-material-8514-duplex", name: "Solo impresion 8.5x14", category: "digital", area: "Digital", price: 40, image: "imagen-material-cliente-8514-duplex.jpg", options: "Cliente trae su material - tiro y retiro", duplex: true, note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "client-material-1117-one", name: "Solo impresion 11x17", category: "digital", area: "Digital", price: 40, image: "imagen-material-cliente-1117.jpg", options: "Cliente trae su material - un solo lado", note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "client-material-1117-duplex", name: "Solo impresion 11x17", category: "digital", area: "Digital", price: 45, image: "imagen-material-cliente-1117-duplex.jpg", options: "Cliente trae su material - tiro y retiro", duplex: true, note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
  { id: "taza", name: "Taza personalizada", category: "personalizados", area: "Digital", price: 650, image: "imagen-taza-personalizada.jpg", options: "Personalizacion por unidad", fixedPrice: true },
  { id: "planchado", name: "Planchado", category: "personalizados", area: "Terminacion", price: 50, image: "imagen-planchado.jpg", options: "Servicio de planchado", fixedPrice: true },
  { id: "tshirt-sublimado", name: "T-shirt sublimado", category: "personalizados", area: "Digital", price: 850, image: "imagen-tshirt-sublimado.jpg", options: "Personalizacion por unidad", fixedPrice: true },
  { id: "dtf-yarda", name: "Yarda de DTF", category: "personalizados", area: "Digital", price: 850, image: "imagen-dtf-yarda.jpg", options: "Precio por yarda", fixedPrice: true },
  { id: "botones", name: "Botones", category: "personalizados", area: "Terminacion", price: 55, image: "imagen-botones.jpg", options: "Precio por unidad", fixedPrice: true },
  { id: "termos", name: "Termos personalizados", category: "personalizados", area: "Digital", price: 850, image: "imagen-termos.jpg", options: "Personalizacion por unidad", fixedPrice: true },
  { id: "imp-sublimacion", name: "Impresion de sublimacion", category: "personalizados", area: "Digital", price: 200, image: "imagen-sublimacion.jpg", options: "Impresion para sublimar", fixedPrice: true },
  { id: "carnet-simple", name: "Carnet", category: "personalizados", area: "Digital", price: 400, image: "imagen-carnet.jpg", options: "Opcion basica", fixedPrice: true },
  { id: "carnet-premium", name: "Carnet", category: "personalizados", area: "Digital", price: 700, image: "imagen-carnet-premium.jpg", options: "Opcion premium", fixedPrice: true },
  { id: "mousepad", name: "Mousepad personalizado", category: "personalizados", area: "Digital", price: 500, image: "imagen-mousepad.jpg", options: "Personalizacion por unidad", fixedPrice: true },
  { id: "talonario-simple", name: "Talonario", category: "papeleria", area: "Digital", price: 4500, image: "imagen-talonario.jpg", options: "Opcion basica", fixedPrice: true },
  { id: "talonario-premium", name: "Talonario", category: "papeleria", area: "Digital", price: 6800, image: "imagen-talonario-premium.jpg", options: "Opcion premium", fixedPrice: true },
  { id: "encuadernado", name: "Encuadernado", category: "terminacion", area: "Terminacion", price: 150, image: "imagen-encuadernado.jpg", options: "Servicio de encuadernacion", fixedPrice: true },
  { id: "diseno-manipulacion", name: "Diseno - manipulacion", category: "diseno", area: "Diseno", price: 450, image: "imagen-diseno-manipulacion.jpg", options: "Precio inicial sujeto al tiempo y ajustes solicitados por el cliente.", fixedPrice: true },
  { id: "diseno-desde-cero", name: "Diseno desde cero", category: "diseno", area: "Diseno", price: 750, image: "imagen-diseno-desde-cero.jpg", options: "Precio inicial sujeto al alcance y tiempo de trabajo requerido.", fixedPrice: true },
  { id: "corte-hojas", name: "Corte de hojas", category: "terminacion", area: "Terminacion", price: 50, image: "imagen-corte-hojas.jpg", options: "Desde RD$ 50. A partir de 20 hojas aumenta segun volumen.", fixedPrice: true },
  { id: "recordatorios-laminados", name: "100 recordatorios laminados", category: "papeleria", area: "Digital", price: 1850, image: "imagen-recordatorios-laminados.jpg", options: "Ambos lados y laminados", duplex: true, fixedPrice: true },
  { id: "recordatorios-sin-laminar", name: "100 recordatorios sin laminar", category: "papeleria", area: "Digital", price: 1200, image: "imagen-recordatorios.jpg", options: "Sin laminar", fixedPrice: true },
  { id: "laminado-8511", name: "Laminado 8.5x11", category: "terminacion", area: "Terminacion", price: 25, image: "imagen-laminado-8511.jpg", options: "Laminado por hoja", fixedPrice: true },
  { id: "laminado-1117", name: "Laminado 11x17", category: "terminacion", area: "Terminacion", price: 30, image: "imagen-laminado-1117.jpg", options: "Laminado por hoja", fixedPrice: true },
  { id: "sello-redondo", name: "Sello redondo", category: "sellos", area: "Terminacion", price: 2900, image: "imagen-sello-redondo.jpg", options: "Produccion de sello", fixedPrice: true },
  { id: "sello-cuadrado", name: "Sello cuadrado", category: "sellos", area: "Terminacion", price: 1900, image: "imagen-sello-cuadrado.jpg", options: "Produccion de sello", fixedPrice: true },
  { id: "diseno-sello", name: "Diseno de sello", category: "sellos", area: "Diseno", price: 450, image: "imagen-diseno-sello.jpg", options: "Arte para sello", fixedPrice: true },
  { id: "panaflex-alta", name: "Panaflex alta calidad", category: "gran-formato", area: "Plotter", price: 155, image: "imagen-panaflex-alta.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "panaflex-normal", name: "Panaflex calidad normal", category: "gran-formato", area: "Plotter", price: 145, image: "imagen-panaflex-normal.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "onevision-alta", name: "One vision alta calidad", category: "gran-formato", area: "Plotter", price: 150, image: "imagen-onevision-alta.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "onevision-normal", name: "One vision normal", category: "gran-formato", area: "Plotter", price: 140, image: "imagen-onevision-normal.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-coroplast-alta", name: "Coroplast con vinil alta calidad", category: "rigidos", area: "Plotter", price: 145, image: "imagen-vinil-coroplast-alta.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-coroplast-normal", name: "Coroplast con vinil normal", category: "rigidos", area: "Plotter", price: 140, image: "imagen-vinil-coroplast-normal.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-sintra-alta", name: "Sintra con vinil alta calidad", category: "rigidos", area: "Plotter", price: 155, image: "imagen-vinil-sintra-alta.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-sintra-normal", name: "Sintra con vinil normal", category: "rigidos", area: "Plotter", price: 150, image: "imagen-vinil-sintra-normal.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-alta", name: "Vinil alta calidad", category: "gran-formato", area: "Plotter", price: 60, image: "imagen-vinil-alta.jpg", options: "Solo impresion por pie", fixedPrice: true },
  { id: "vinil-alta-troquelado", name: "Vinil alta calidad troquelado", category: "gran-formato", area: "Plotter", price: 65, image: "imagen-vinil-alta-troquelado.jpg", options: "Impresion y troquelado por pie", fixedPrice: true },
  { id: "vinil-transparente", name: "Vinil transparente alta calidad", category: "gran-formato", area: "Plotter", price: 60, image: "imagen-vinil-transparente.jpg", options: "Solo impresion por pie", fixedPrice: true },
  { id: "vinil-transparente-troquelado", name: "Vinil transparente troquelado", category: "gran-formato", area: "Plotter", price: 65, image: "imagen-vinil-transparente-troquelado.jpg", options: "Impresion y troquelado por pie", fixedPrice: true },
  { id: "vinil-matte", name: "Vinil matte alta calidad", category: "gran-formato", area: "Plotter", price: 60, image: "imagen-vinil-matte.jpg", options: "Solo impresion por pie", fixedPrice: true },
  { id: "vinil-matte-troquelado", name: "Vinil matte troquelado", category: "gran-formato", area: "Plotter", price: 65, image: "imagen-vinil-matte-troquelado.jpg", options: "Impresion y troquelado por pie", fixedPrice: true },
  { id: "laminado-alta", name: "Laminado alta calidad", category: "gran-formato", area: "Plotter", price: 80, image: "imagen-laminado-alta.jpg", options: "Precio por pie", fixedPrice: true },
  { id: "vinil-corte-yarda", name: "Vinil de corte", category: "gran-formato", area: "Plotter", price: 350, image: "imagen-vinil-corte.jpg", options: "Precio por yarda", fixedPrice: true },
  { id: "plotter-material-cliente", name: "Solo impresion en material del cliente", category: "gran-formato", area: "Plotter", price: 40, image: "imagen-plotter-material-cliente.jpg", options: "Precio por pie", note: "Randy Print no se hace responsable por dificultades, danos o resultados derivados del material suministrado por el cliente.", fixedPrice: true },
];

const legacyRoutes = {
  "#catalogo": "catalogo.html",
  "#pedido": "pedido.html",
  "#cliente": "cliente.html",
  "#empleados": "empleados.html",
  "#contacto": "contacto.html",
};

if (legacyRoutes[window.location.hash]) {
  window.location.replace(legacyRoutes[window.location.hash]);
}

const authKey = "randyPrintSession";
const publicPages = ["acceso"];
const currentPage = document.body.dataset.page;
const isLocalPreview = ["localhost", "127.0.0.1", ""].includes(window.location.hostname);
const isHostedPage = (window.location.protocol === "http:" || window.location.protocol === "https:") && !isLocalPreview;

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(authKey) || sessionStorage.getItem(authKey));
  } catch {
    try {
      return JSON.parse(sessionStorage.getItem(authKey));
    } catch {
      return null;
    }
  }
}

function setSession(session) {
  const payload = JSON.stringify(session);
  try {
    localStorage.setItem(authKey, payload);
  } catch {
    sessionStorage.setItem(authKey, payload);
  }
}

function protectPage() {
  if (publicPages.includes(currentPage)) return;
  const session = getSession();
  if (!session) {
    const next = encodeURIComponent(`${location.pathname.split("/").pop()}${location.search}${location.hash}`);
    const staff = currentPage === "empleados" ? "&staff=1" : "";
    window.location.replace(`acceso.html?next=${next}${staff}`);
    return;
  }

  if (session.role === "Empleado" && currentPage !== "empleados" && currentPage !== "contacto") {
    window.location.replace("empleados.html");
    return;
  }

  if (session.role === "Cliente" && session.verified === false) {
    window.location.replace("acceso.html");
    return;
  }

  if (session.role === "Cliente" && currentPage === "empleados") {
    localStorage.removeItem(authKey);
    sessionStorage.removeItem(authKey);
    window.location.replace("acceso.html?next=empleados.html&staff=1");
  }
}

function initAccess() {
  const loginButton = document.querySelector("#loginButton");
  if (!loginButton) return;

  const createAccountButton = document.querySelector("#createAccountButton");
  const name = document.querySelector("#loginName");
  const email = document.querySelector("#loginEmail");
  const password = document.querySelector("#loginPassword");
  const employeeCode = document.querySelector("#employeeCode");
  const employeeCodeWrap = document.querySelector("#employeeCodeWrap");
  const employeeAreaAccess = document.querySelector("#employeeAreaAccess");
  const employeeAreaCode = document.querySelector("#employeeAreaCode");
  const employeeAreaCards = document.querySelectorAll(".employee-area-card");
  const internalAccess = document.querySelector("#internalAccess");
  const nameLabel = document.querySelector("#nameLabel");
  const message = document.querySelector("#accessMessage");
  const verificationPanel = document.querySelector("#verificationPanel");
  const verificationCode = document.querySelector("#verificationCode");
  const verifyButton = document.querySelector("#verifyButton");
  const params = new URLSearchParams(window.location.search);
  const staffMode = params.get("staff") === "1";
  let selectedArea = "Digital";

  if (staffMode) {
    employeeCodeWrap.hidden = false;
    employeeAreaAccess.hidden = false;
    internalAccess.hidden = false;
    nameLabel.textContent = "Nombre del empleado";
    name.placeholder = "Nombre y apellido del empleado";
    createAccountButton.textContent = "Crear cuenta de empleado";
    message.textContent = "Solo para empleados: usa tu codigo de empleado y el codigo de tu area.";
  } else {
    nameLabel.textContent = "Nombre del cliente";
    name.placeholder = "Nombre y apellido o empresa";
  }

  employeeAreaCards.forEach((card) => {
    card.addEventListener("click", () => {
      selectedArea = card.dataset.area;
      employeeAreaCards.forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
    });
  });

  function validateIdentity() {
    const rawName = name.value.trim();
    const rawEmail = email.value.trim().toLowerCase();
    const fakeWords = ["test", "prueba", "demo", "asdf", "qwerty", "fake", "falso"];
    const emailOk =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail) &&
      !rawEmail.endsWith("@example.com") &&
      !rawEmail.endsWith("@test.com") &&
      !rawEmail.endsWith("@demo.com") &&
      !rawEmail.includes("correo.com");
    const nameOk =
      rawName.length >= 5 &&
      (rawName.split(/\s+/).length >= 2 || rawName.length >= 8) &&
      !fakeWords.some((word) => rawName.toLowerCase().includes(word));

    if (!nameOk) {
      return "Escribe un nombre real: nombre y apellido o nombre de empresa.";
    }

    if (!emailOk) {
      return "Escribe un correo real y valido para recibir notificaciones.";
    }

    if (password.value.length < 8) {
      return "La contraseña es obligatoria y debe tener al menos 8 caracteres.";
    }

    return "";
  }

  async function enter(action) {
    const validationError = validateIdentity();
    if (validationError) {
      message.textContent = validationError;
      return;
    }

    const safeEmail = email.value.trim().toLowerCase();

    if (staffMode && !employeeCode.value.trim()) {
      message.textContent = "Escribe el codigo de empleado asignado por el administrador.";
      return;
    }

    if (staffMode && !employeeAreaCode.value.trim()) {
      message.textContent = "Escribe el codigo del area seleccionada.";
      return;
    }

    if (staffMode && isLocalPreview && !localEmployeeCodes.includes(employeeCode.value.trim())) {
      message.textContent = "Codigo de empleado incorrecto.";
      return;
    }

    if (staffMode && isLocalPreview && localAreaCodes[selectedArea] !== employeeAreaCode.value.trim()) {
      message.textContent = "Codigo del area incorrecto.";
      return;
    }

    if (isHostedPage) {
      const form = new FormData();
      form.append("name", name.value.trim());
      form.append("email", safeEmail);
      form.append("password", password.value);
      if (staffMode) {
        form.append("employee_code", employeeCode.value);
        form.append("selected_area", selectedArea);
        form.append("area_code", employeeAreaCode.value);
      }

      const endpoint = action === "register" && !staffMode ? "api/register.php" : "api/login.php";
      const response = await fetch(endpoint, { method: "POST", body: form, credentials: "include" });
      const data = await response.json();

      if (!data.ok) {
        message.textContent = data.message || "No se pudo completar el acceso.";
        return;
      }

      if (action === "register" && !staffMode) {
        verificationPanel.hidden = false;
        message.textContent = "Cuenta creada. Revisa tu correo y escribe el codigo de verificacion.";
        return;
      }
    }

    if (action === "register" && !staffMode && isLocalPreview) {
      verificationPanel.hidden = false;
      message.textContent = "Cuenta creada. Escribe el codigo enviado a tu correo para activar la cuenta.";
      setSession({
        name: name.value.trim(),
        email: safeEmail,
        role: "Cliente",
        verified: false,
        action,
        startedAt: new Date().toISOString(),
      });
      return;
    }

    setSession({
      name: name.value.trim() || "Usuario Randy Print",
      email: safeEmail,
      role: staffMode ? "Empleado" : "Cliente",
      area: staffMode ? selectedArea : null,
      verified: true,
      action,
      startedAt: new Date().toISOString(),
    });

    message.textContent = "Entrando...";
    const next = params.get("next");
    if (staffMode && (!next || next === "pedido.html")) {
      window.location.href = "empleados.html";
      return;
    }

    window.location.href = next || (staffMode ? "empleados.html" : "bienvenida.html");
  }

  verifyButton.addEventListener("click", async () => {
    if (!/^\d{6}$/.test(verificationCode.value.trim())) {
      message.textContent = "Escribe el codigo de 6 digitos enviado al correo.";
      return;
    }

    if (isHostedPage) {
      const form = new FormData();
      form.append("code", verificationCode.value.trim());
      const response = await fetch("api/verify_email.php", { method: "POST", body: form, credentials: "include" });
      const data = await response.json();
      if (!data.ok) {
        message.textContent = data.message || "No se pudo verificar el correo.";
        return;
      }
    }

    setSession({
      name: name.value.trim(),
      email: email.value.trim().toLowerCase(),
      role: "Cliente",
      verified: true,
      action: "register",
      startedAt: new Date().toISOString(),
    });
    window.location.href = "bienvenida.html";
  });

  window.RandyAccessEnter = enter;
  loginButton.addEventListener("click", () => enter("login"));
  createAccountButton.addEventListener("click", () => enter("register"));
  loginButton.onclick = () => enter("login");
  createAccountButton.onclick = () => enter("register");
  password.addEventListener("keydown", (event) => {
    if (event.key === "Enter") enter("login");
  });
}

function initLogout() {
  document.querySelectorAll("[data-logout]").forEach((button) => {
    button.addEventListener("click", () => {
      localStorage.removeItem(authKey);
      sessionStorage.removeItem(authKey);
      window.location.href = "acceso.html";
    });
  });
}

const branchInfo = {
  principal: {
    name: "Principal 5to Centenario",
    phone: "18092450015",
    displayPhone: "8092450015",
  },
  romulo: {
    name: "Romulo Betancourt",
    phone: "18097840454",
    displayPhone: "8097840454",
  },
};

const sizeMultipliers = {
  carta: 1,
  oficio: 1.12,
  a4: 1.08,
  "11x17": 1.8,
  "12x18": 2,
  personalizado: 2.8,
};

const finishPrices = {
  ninguno: 0,
  laminado: 80,
  troquelado: 120,
  corte: 40,
  doblez: 50,
  instalacion: 250,
};

const priorityPrices = {
  Normal: 0,
  Urgente: 300,
  Express: 600,
};

const localEmployeeCodes = ["EMP-1001", "EMP-1002", "EMP-1003"];
const localAreaCodes = {
  Digital: "DIG-2026",
  Plotter: "PLO-2026",
  Terminacion: "TER-2026",
  Diseno: "DIS-2026",
  Caja: "CAJ-2026",
};

const receiptTaxRates = {
  "Sin comprobante": 0,
  "Comprobante normal": 0.18,
  "Comprobante gubernamental": 0.18,
};

function calculatePlotterPrice(product, width, height) {
  const w = Math.max(Number(width || 0), 0);
  const h = Math.max(Number(height || 0), 0);
  const options = product.options.toLowerCase();
  const isPlotterByFoot = product.area === "Plotter" && !options.includes("yarda");
  if (!isPlotterByFoot) {
    return null;
  }
  if (!w || !h) return 0;

  const squareFeet = (w * h) / 144;
  const base = squareFeet * product.price;
  let minimum = 650;

  if (w >= 54 && h > 10 && h <= 16) {
    minimum = 650 + Math.ceil((h - 10) / 2) * 50;
  }

  return Math.max(base, minimum);
}

function playVerificationSound() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(740, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(980, audioContext.currentTime + 0.12);
    gain.gain.setValueAtTime(0.001, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, audioContext.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.32);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.34);
  } catch {
    // Audio is optional and depends on browser permissions.
  }
}

const sampleOrders = [
  { id: "RP-1051", title: "Tarjetas en opalina", area: "Digital", branch: "Principal 5to Centenario", status: "Pendiente", detail: "500 unidades - Arte adjunto", customerEmail: "cliente@correo.com", fileName: "arte-tarjetas-opalina.pdf", fileUrl: "data:text/plain;charset=utf-8,Archivo%20Randy%20Print" },
  { id: "RP-1048", title: "Stickers troquelados", area: "Terminacion", branch: "Romulo Betancourt", status: "En produccion", detail: "100 unidades - Laminado brillo", customerEmail: "cliente@correo.com", fileName: "stickers-troquel.ai", fileUrl: "data:text/plain;charset=utf-8,Archivo%20Randy%20Print" },
  { id: "RP-1032", title: "Banner 2x1 m", area: "Plotter", branch: "Principal 5to Centenario", status: "Listo", detail: "1 unidad - Ojales incluidos", customerEmail: "cliente@correo.com", fileName: "banner-2x1m.pdf", fileUrl: "data:text/plain;charset=utf-8,Archivo%20Randy%20Print" },
  { id: "RP-1054", title: "Arte para brochure", area: "Diseno", branch: "Principal 5to Centenario", status: "Pendiente", detail: "Crear diseno desde cero", customerEmail: "cliente@correo.com", fileName: "referencia-brochure.jpg", fileUrl: "data:text/plain;charset=utf-8,Archivo%20Randy%20Print" },
  { id: "RP-1055", title: "Comprobante transferencia", area: "Caja", branch: "Romulo Betancourt", status: "Validar pago", detail: "Pedido de vinil adhesivo", customerEmail: "cliente@correo.com", fileName: "comprobante-transferencia.png", fileUrl: "data:text/plain;charset=utf-8,Archivo%20Randy%20Print", paymentMethod: "Transferencia", paymentStatus: "Validar pago", total: "RD$ 4,500", priority: "Urgente" },
];

const storageKey = "randyPrintOrders";

function money(value) {
  return `RD$ ${Number(value).toLocaleString("es-DO")}`;
}

function productLabel(product) {
  return `${product.name} - ${product.options} - ${money(product.price)}`;
}

function getProduct(id) {
  return products.find((product) => product.id === id) || products[0];
}

function getStoredOrders() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function setStoredOrders(orders) {
  localStorage.setItem(storageKey, JSON.stringify(orders));
}

function buildEmailMessage(order, status) {
  const subjects = {
    "En produccion": "Tu pedido ya esta en produccion",
    "Listo": "Tu pedido esta listo para retirar",
    "Validar pago": "Necesitamos validar el pago de tu pedido",
    "Pendiente": "Tu pedido fue recibido",
  };

  return {
    to: order.customerEmail || "cliente@correo.com",
    subject: subjects[status] || `Actualizacion de tu pedido ${order.id}`,
    body: `Hola ${order.customerName || "cliente"}, tu pedido ${order.id} (${order.title}) cambio a estado: ${status}. Sucursal: ${order.branch}.`,
  };
}

function initCatalog() {
  const grid = document.querySelector("#catalogGrid");
  if (!grid) return;

  const search = document.querySelector("#catalogSearch");
  const chips = document.querySelectorAll(".chip");
  let activeCategory = "todos";

  function render() {
    const term = (search?.value || "").toLowerCase().trim();
    grid.innerHTML = "";

    products
      .filter((product) => activeCategory === "todos" || product.category === activeCategory)
      .filter((product) => `${product.name} ${product.options} ${product.area}`.toLowerCase().includes(term))
      .forEach((product) => {
        const card = document.createElement("article");
        card.className = "product-card";
        card.dataset.category = product.category;
        card.innerHTML = `
          <div class="image-slot">${product.image}</div>
          <div>
            <h3>${product.name}</h3>
            <p>${product.options}</p>
            ${product.note ? `<p class="catalog-note">${product.note}</p>` : ""}
          </div>
          <div class="product-meta">
            <span class="pill">${product.area}</span>
            <span class="pill">${money(product.price)}</span>
          </div>
          <a class="small-button" href="pedido.html?producto=${product.id}">Cotizar</a>
        `;
        grid.append(card);
      });
  }

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.category;
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      render();
    });
  });

  search?.addEventListener("input", render);
  render();
}

function initOrder() {
  const material = document.querySelector("#material");
  if (!material) return;

  const customerName = document.querySelector("#customerName");
  const customerEmail = document.querySelector("#customerEmail");
  const size = document.querySelector("#size");
  const quantity = document.querySelector("#quantity");
  const finish = document.querySelector("#finish");
  const branch = document.querySelector("#branch");
  const designService = document.querySelector("#designService");
  const priority = document.querySelector("#priority");
  const priorityBadge = document.querySelector("#priorityBadge");
  const receiptType = document.querySelector("#receiptType");
  const quoteSubtotal = document.querySelector("#quoteSubtotal");
  const quoteTax = document.querySelector("#quoteTax");
  const plotterSizeFields = document.querySelector("#plotterSizeFields");
  const plotterWidth = document.querySelector("#plotterWidth");
  const plotterHeight = document.querySelector("#plotterHeight");
  const payOnlineButton = document.querySelector("#payOnlineButton");
  const designPanel = document.querySelector("#designPanel");
  const designBrief = document.querySelector("#designBrief");
  const ideasDropzone = document.querySelector("#ideasDropzone");
  const ideasInput = document.querySelector("#ideasInput");
  const quoteTotal = document.querySelector("#quoteTotal");
  const quoteSummary = document.querySelector("#quoteSummary");
  const assignedArea = document.querySelector("#assignedArea");
  const routingNote = document.querySelector("#routingNote");
  const notificationPreview = document.querySelector("#notificationPreview");
  const productNote = document.querySelector("#productNote");
  const duplexPreview = document.querySelector("#duplexPreview");
  const dropzone = document.querySelector("#dropzone");
  const fileInput = document.querySelector("#fileInput");
  const emailPreview = document.querySelector("#emailPreview");
  let uploadedFile = null;
  let uploadedIdeas = [];
  const session = getSession();

  if (session?.role === "Cliente") {
    customerName.value = session.name || "";
    customerEmail.value = session.email || "";
  }

  products.forEach((product) => {
    const option = document.createElement("option");
    option.value = product.id;
    option.textContent = productLabel(product);
    material.append(option);
  });

  branch.innerHTML = `
    <option value="principal">Principal 5to Centenario</option>
    <option value="romulo">Romulo Betancourt</option>
  `;

  const selectedProduct = new URLSearchParams(window.location.search).get("producto");
  if (selectedProduct && products.some((product) => product.id === selectedProduct)) {
    material.value = selectedProduct;
  }

  function updateQuote() {
    const product = getProduct(material.value);
    const routedArea = designService.checked ? "Diseno" : product.area;
    const qty = Math.max(Number(quantity.value || 1), 1);
    const multiplier = sizeMultipliers[size.value] || 1;
    const serviceMultiplier = product.fixedPrice ? 1 : multiplier;
    const plotterPrice = calculatePlotterPrice(product, plotterWidth.value, plotterHeight.value);
    const extras =
      (finishPrices[finish.value] || 0) +
      (designService.checked ? 350 : 0) +
      (priorityPrices[priority.value] || 0);
    const baseLine = plotterPrice === null ? qty * product.price * serviceMultiplier : qty * plotterPrice;
    const subtotal = baseLine + extras;
    const tax = subtotal * (receiptTaxRates[receiptType.value] || 0);
    const total = subtotal + tax;
    const location = branchInfo[branch.value];
    const isPlotterSized = plotterPrice !== null;

    plotterSizeFields.hidden = !isPlotterSized;
    quoteSubtotal.textContent = `Subtotal: ${money(subtotal)}`;
    quoteTax.textContent = `Impuesto: ${money(tax)}`;
    quoteTotal.textContent = money(total);
    const sizeText = isPlotterSized
      ? (plotterWidth.value && plotterHeight.value ? `${plotterWidth.value} x ${plotterHeight.value} pulgadas` : "medidas pendientes")
      : product.fixedPrice ? product.options : size.options[size.selectedIndex].text;
    quoteSummary.textContent = `${qty} unidad(es) de ${product.name}, ${sizeText}. Retiro en ${location.name}. Prioridad: ${priority.value}.`;
    priorityBadge.textContent = priority.value === "Normal" ? "Prioridad normal" : `${priority.value}: aparece primero en cola`;
    assignedArea.textContent = routedArea;
    routingNote.textContent = `${routedArea} trabaja la orden. Caja recibe los datos de pago y todos los empleados reciben alerta general.`;
    notificationPreview.textContent = `Alerta interna: ${routedArea} recibe #RP-NUEVO para ${location.name}; empleados reciben aviso general y el cliente sera notificado por correo al cambiar estado.`;
    productNote.hidden = !product.note;
    productNote.textContent = product.note || "";
    duplexPreview.hidden = !product.duplex;
    payOnlineButton.hidden = document.querySelector('input[name="payment"]:checked')?.value !== "Pago web";
    emailPreview.innerHTML = `
      <strong>Correo automatico</strong>
      <span>Para: ${customerEmail.value || "cliente@correo.com"}</span>
      <span>Cuando el estado cambie, el sistema enviara una notificacion por correo.</span>
    `;
  }

  [customerName, customerEmail, material, size, quantity, finish, branch, designService, priority, receiptType, plotterWidth, plotterHeight].forEach((control) => {
    control.addEventListener("input", updateQuote);
    control.addEventListener("change", updateQuote);
  });

  document.querySelectorAll('input[name="payment"]').forEach((control) => {
    control.addEventListener("change", updateQuote);
  });

  designService.addEventListener("change", () => {
    designPanel.hidden = !designService.checked;
    updateQuote();
  });

  dropzone.addEventListener("click", () => fileInput.click());
  dropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropzone.classList.add("is-dragging");
  });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("is-dragging"));
  dropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropzone.classList.remove("is-dragging");
    const file = event.dataTransfer.files[0];
    if (file) handleFile(file);
  });
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) handleFile(file);
  });

  ideasDropzone.addEventListener("click", () => ideasInput.click());
  ideasDropzone.addEventListener("dragover", (event) => {
    event.preventDefault();
    ideasDropzone.classList.add("is-dragging");
  });
  ideasDropzone.addEventListener("dragleave", () => ideasDropzone.classList.remove("is-dragging"));
  ideasDropzone.addEventListener("drop", (event) => {
    event.preventDefault();
    ideasDropzone.classList.remove("is-dragging");
    handleIdeas([...event.dataTransfer.files]);
  });
  ideasInput.addEventListener("change", () => handleIdeas([...ideasInput.files]));

  function handleFile(file) {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      uploadedFile = {
        name: file.name,
        url: reader.result,
      };
      dropzone.querySelector("span").textContent = `${file.name} listo para que empleados lo descarguen`;
    });
    reader.readAsDataURL(file);
  }

  function handleIdeas(files) {
    uploadedIdeas = files.map((file) => file.name);
    ideasDropzone.querySelector("span").textContent = uploadedIdeas.length
      ? `${uploadedIdeas.length} referencia(s) agregada(s)`
      : "Imagenes, bocetos, logos o ejemplos";
  }

  document.querySelector("#submitOrder")?.addEventListener("click", async () => {
    const product = getProduct(material.value);
    const location = branchInfo[branch.value];
    if (isHostedPage) {
      if (!fileInput.files[0] && !designService.checked) {
        notificationPreview.textContent = "Sube el arte o marca solicitar diseno profesional para explicar lo que necesitas.";
        return;
      }

      const form = new FormData();
      form.append("product_id", product.id);
      form.append("product_name", product.name);
      form.append("assigned_area", designService.checked ? "Diseno" : product.area);
      form.append("unit_price", String(product.price));
      form.append("branch", location.name);
      form.append("size_label", size.options[size.selectedIndex].text);
      form.append("finish_label", finish.options[finish.selectedIndex].text);
      form.append("quantity", String(Math.max(Number(quantity.value || 1), 1)));
      form.append("total", quoteTotal.textContent.replace(/[^\d.]/g, ""));
      form.append("payment_method", document.querySelector('input[name="payment"]:checked')?.value || "Efectivo al retirar");
      form.append("receipt_type", receiptType.value);
      form.append("subtotal", quoteSubtotal.textContent.replace(/[^\d.]/g, ""));
      form.append("tax", quoteTax.textContent.replace(/[^\d.]/g, ""));
      form.append("plotter_width", plotterWidth.value);
      form.append("plotter_height", plotterHeight.value);
      form.append("priority", priority.value);
      form.append("design_requested", designService.checked ? "1" : "0");
      form.append("design_brief", designBrief.value);
      if (fileInput.files[0]) form.append("art_file", fileInput.files[0]);
      [...ideasInput.files].forEach((file) => form.append("idea_files[]", file));

      const response = await fetch("api/create_order.php", { method: "POST", body: form, credentials: "include" });
      const data = await response.json();
      if (!data.ok) {
        notificationPreview.textContent = data.message || "No se pudo enviar el pedido.";
        return;
      }
      notificationPreview.textContent = `Pedido ${data.public_id} enviado: ${data.assigned_area} fue notificado.`;
      document.querySelectorAll(".steps li").forEach((step, index) => {
        if (index < 2) step.classList.add("done");
      });
      return;
    }

    const id = `RP-${Date.now().toString().slice(-5)}`;
    const order = {
      id,
      title: product.name,
      area: designService.checked ? "Diseno" : product.area,
      branch: location.name,
      status: "Pendiente",
      detail: `${Math.max(Number(quantity.value || 1), 1)} unidades - ${finish.options[finish.selectedIndex].text}`,
      customerName: customerName.value || "Cliente Randy Print",
      customerEmail: customerEmail.value || "cliente@correo.com",
      fileName: uploadedFile?.name || "archivo-pendiente.pdf",
      fileUrl: uploadedFile?.url || "data:text/plain;charset=utf-8,Archivo%20pendiente",
      priority: priority.value,
      receiptType: receiptType.value,
      paymentMethod: document.querySelector('input[name="payment"]:checked')?.value || "Efectivo al retirar",
      total: quoteTotal.textContent,
      designRequested: designService.checked,
      designBrief: designBrief.value,
      ideas: uploadedIdeas,
    };
    const orders = getStoredOrders();
    orders.unshift(order);
    setStoredOrders(orders);
    notificationPreview.textContent = `Pedido ${id} enviado: ${order.area} fue notificado para trabajar en ${location.name}.`;
    emailPreview.innerHTML = `
      <strong>Correo preparado</strong>
      <span>Para: ${order.customerEmail}</span>
      <span>El empleado podra descargar ${order.fileName} y al cambiar el estado se enviara el email.</span>
    `;
    document.querySelectorAll(".steps li").forEach((step, index) => {
      if (index < 2) step.classList.add("done");
    });
  });

  updateQuote();

  payOnlineButton.addEventListener("click", async () => {
    notificationPreview.textContent = "Procesando pago seguro...";
    if (isHostedPage) {
      const response = await fetch("api/create_payment.php", {
        method: "POST",
        body: new URLSearchParams({ amount: quoteTotal.textContent.replace(/[^\d.]/g, "") }),
        credentials: "include",
      });
      const data = await response.json();
      if (data.redirect_url) {
        window.location.href = data.redirect_url;
        return;
      }
      notificationPreview.textContent = data.message || "La pasarela de pago no esta configurada.";
      return;
    }
    playVerificationSound();
    notificationPreview.textContent = "Pago verificado. En produccion se confirmara con la pasarela bancaria.";
  });
}

function initEmployees() {
  const queue = document.querySelector("#employeeQueue");
  if (!queue) return;

  const notice = document.querySelector("#employeeNotice");
  const mailLog = document.querySelector("#mailLog");
  const buttons = document.querySelectorAll(".role-chip");
  const session = getSession();
  let activeRole = session?.area || "Digital";

  buttons.forEach((button) => {
    if (session?.role === "Empleado" && session.area && button.dataset.role !== session.area) {
      button.hidden = true;
    }
    button.classList.toggle("active", button.dataset.role === activeRole);
  });

  async function getEmployeeOrders() {
    if (!isHostedPage) {
      return [...getStoredOrders(), ...sampleOrders];
    }

    try {
      const response = await fetch("api/orders.php", { credentials: "include" });
      const data = await response.json();
      if (!data.ok) return [];

      return data.orders.map((order) => ({
        id: order.public_id,
        title: order.product_name,
        area: order.assigned_area,
        branch: order.branch,
        status: order.status,
        detail: `${order.quantity} unidades - ${order.finish_label}`,
        customerEmail: order.customer_email,
        paymentMethod: order.payment_method,
        paymentStatus: order.payment_status,
        total: `RD$ ${Number(order.total || 0).toLocaleString("es-DO")}`,
        priority: order.priority,
        designRequested: order.design_requested === "1" || order.design_requested === 1,
        designBrief: order.design_brief,
        fileName: order.original_name,
        fileUrl: `api/download_file.php?public_id=${encodeURIComponent(order.public_id)}`,
      }));
    } catch {
      return [];
    }
  }

  async function renderQueue() {
    const orders = (await getEmployeeOrders()).filter((order) => order.area === activeRole || activeRole === "Caja");
    queue.innerHTML = "";
    notice.textContent = `Mostrando cola de ${activeRole}. ${orders.length} trabajo(s) pendiente(s).`;

    orders.forEach((order) => {
      const item = document.createElement("article");
      item.className = "queue-item";
      item.innerHTML = `
        <div>
          <strong>#${order.id} - ${order.title}</strong>
          ${order.priority && order.priority !== "Normal" ? `<span class="priority-badge">${order.priority}</span>` : ""}
          <span>${order.detail} - Retiro: ${order.branch}</span>
          <span>Cliente: ${order.customerEmail || "correo pendiente"}</span>
          ${order.designRequested ? `<span>Diseno solicitado: ${order.designBrief || "Ver referencias del cliente"}</span>` : ""}
          ${activeRole === "Caja" ? `<span>Registro caja: ${order.paymentMethod || "Pendiente"} - ${order.paymentStatus || "Pendiente de pago"} - ${order.total || ""}</span>` : ""}
        </div>
        <div class="file-actions">
          <a class="download-link" href="${order.fileUrl || "#"}" download="${order.fileName || "arte-randy-print.pdf"}">Descargar archivo</a>
          <small>${order.fileName || "Sin archivo adjunto"}</small>
        </div>
        <select data-order-id="${order.id}" aria-label="Actualizar estado ${order.id}">
          <option>${order.status}</option>
          <option>Pendiente</option>
          <option>En produccion</option>
          <option>Listo</option>
          <option>Validar pago</option>
        </select>
      `;
      queue.append(item);
    });

    queue.querySelectorAll("select").forEach((select) => {
      select.addEventListener("change", () => {
        const order = orders.find((item) => item.id === select.dataset.orderId);
        if (!order) return;

        order.status = select.value;
        updateStoredOrderStatus(order.id, select.value);
        const email = buildEmailMessage(order, select.value);
        mailLog.innerHTML = `
          <strong>Correo enviado a ${email.to}</strong>
          <span>Asunto: ${email.subject}</span>
          <span>${email.body}</span>
        `;

        if (isHostedPage) {
          const form = new FormData();
          form.append("public_id", order.id);
          form.append("status", select.value);
          fetch("api/update_order_status.php", { method: "POST", body: form, credentials: "include" })
            .then((response) => response.json())
            .then((data) => {
              if (!data.ok) {
                mailLog.innerHTML = `<strong>No se pudo notificar</strong><span>${data.message || "Error actualizando estado."}</span>`;
              }
            })
            .catch(() => {
              mailLog.innerHTML = "<strong>No se pudo notificar</strong><span>Revisa la conexion del servidor.</span>";
            });
        }
      });
    });
  }

  function updateStoredOrderStatus(id, status) {
    const stored = getStoredOrders();
    const next = stored.map((order) => (order.id === id ? { ...order, status } : order));
    setStoredOrders(next);
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeRole = button.dataset.role;
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderQueue();
    });
  });

  renderQueue();
}

function initWelcome() {
  const welcomeName = document.querySelector("#welcomeName");
  if (!welcomeName) return;

  const session = getSession();
  const displayName = session?.name ? `, ${session.name}` : "";
  welcomeName.textContent = `Bienvenido${displayName}. Desde aqui puedes cotizar, subir archivos, elegir sucursal y seguir el estado de tus trabajos.`;
}

function initContact() {
  const whatsappLink = document.querySelector("#whatsappLink");
  const cards = document.querySelectorAll(".location-card");
  if (!whatsappLink || !cards.length) return;

  function setWhatsapp(branch, phone) {
    const message = encodeURIComponent(`Hola Randy Print, quiero cotizar un pedido en ${branch}.`);
    whatsappLink.href = `https://wa.me/${phone}?text=${message}`;
    whatsappLink.textContent = `WhatsApp ${branch}`;
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      cards.forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      setWhatsapp(card.dataset.branch, card.dataset.phone);
    });
  });

  const active = document.querySelector(".location-card.active") || cards[0];
  setWhatsapp(active.dataset.branch, active.dataset.phone);
}

function initHelpWidget() {
  if (document.querySelector(".help-widget") || document.body.dataset.page === "empleados") return;

  const message = encodeURIComponent("Hola Randy Print, necesito ayuda con un pedido.");
  const widget = document.createElement("aside");
  widget.className = "help-widget";
  widget.setAttribute("aria-label", "Ayuda directa de Randy Print");
  widget.innerHTML = `
    <strong>Necesitas ayuda?</strong>
    <div class="help-actions">
      <a href="https://wa.me/${branchInfo.principal.phone}?text=${message}" target="_blank" rel="noreferrer">WhatsApp 5to</a>
      <a href="https://wa.me/${branchInfo.romulo.phone}?text=${message}" target="_blank" rel="noreferrer">WhatsApp Romulo</a>
      <a href="tel:+${branchInfo.principal.phone}">Llamar 5to</a>
      <a href="tel:+${branchInfo.romulo.phone}">Llamar Romulo</a>
    </div>
  `;
  document.body.append(widget);
}

protectPage();
initAccess();
initLogout();
initCatalog();
initOrder();
initEmployees();
initContact();
initWelcome();
initHelpWidget();
