import { GOBIERNO_VASCO_ADMINISTRATIVO_C1 } from "./oppositions.js";
import { createOppositionResourceFactory } from "./resource-factory.js";
import explicacionesPrincipiosRectores from "./explanations/gobierno-vasco-administrativo-c1/tema-01/capitulo-iii-titulo-i-ce-principios-rectores.js";
import explicacionesArticulos30a38 from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-capitulo-ii-titulo-i-ce.js";
import explicacionesArticulos53a55 from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-constitucion-capitulo-iv-y-v.js";
import explicacionesArticulos10a13 from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-constitucion-espanola-articulos-10-a-13.js";
import explicacionesArticulos14a29 from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-constitucion-espanola-articulos-14-a-29-2022.js";
import explicacionesEstructuraConstitucion from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-estructura-constitucion-espanola.js";
import explicacionesConstitucionKaixoOpe2022 from "./explanations/gobierno-vasco-administrativo-c1/tema-01/test-constitucion-estructura-contenido-derechos-deberes-fundamentales-kaixo.js";
import explicacionesOrganizacionTerritorial1 from "./explanations/gobierno-vasco-administrativo-c1/tema-02/test-organizacion-territorial-del-estado-numero-1.js";
import explicacionesOrganizacionTerritorial2 from "./explanations/gobierno-vasco-administrativo-c1/tema-02/test-organizacion-territorial-del-estado-numero-2.js";
import explicacionesOrganizacionTerritorial3 from "./explanations/gobierno-vasco-administrativo-c1/tema-02/test-organizacion-territorial-del-estado-numero-3.js";
import explicacionesOrganizacionTerritorial4 from "./explanations/gobierno-vasco-administrativo-c1/tema-02/test-organizacion-territorial-del-estado-numero-4-competencias.js";
import explicacionesTema03 from "./explanations/gobierno-vasco-administrativo-c1/tema-03/index.js";
import explicacionesTema04 from "./explanations/gobierno-vasco-administrativo-c1/tema-04/index.js";
import explicacionesTema05 from "./explanations/gobierno-vasco-administrativo-c1/tema-05/index.js";
import explicacionesTema06 from "./explanations/gobierno-vasco-administrativo-c1/tema-06/index.js";
import explicacionesTema07 from "./explanations/gobierno-vasco-administrativo-c1/tema-07/index.js";
import explicacionesTema08 from "./explanations/gobierno-vasco-administrativo-c1/tema-08/index.js";
import explicacionesTema09 from "./explanations/gobierno-vasco-administrativo-c1/tema-09/index.js";
import explicacionesTema10 from "./explanations/gobierno-vasco-administrativo-c1/tema-10/index.js";
import explicacionesTema11 from "./explanations/gobierno-vasco-administrativo-c1/tema-11/index.js";
import explicacionesTema12 from "./explanations/gobierno-vasco-administrativo-c1/tema-12/index.js";
import explicacionesTema13 from "./explanations/gobierno-vasco-administrativo-c1/tema-13/index.js";
import explicacionesTema15 from "./explanations/gobierno-vasco-administrativo-c1/tema-15/index.js";
import explicacionesTema16 from "./explanations/gobierno-vasco-administrativo-c1/tema-16/index.js";
import explicacionesTema17 from "./explanations/gobierno-vasco-administrativo-c1/tema-17/index.js";
import explicacionesTema18 from "./explanations/gobierno-vasco-administrativo-c1/tema-18/index.js";
import explicacionesTema19 from "./explanations/gobierno-vasco-administrativo-c1/tema-19/index.js";
import explicacionesTema20 from "./explanations/gobierno-vasco-administrativo-c1/tema-20/index.js";
import explicacionesDocumentoAdministrativo from "./explanations/gobierno-vasco-administrativo-c1/tema-21/test-documento-administrativo-articulos-26-y-27.js";
import explicacionesTema28 from "./explanations/gobierno-vasco-administrativo-c1/tema-28/index.js";
import explicacionesTema29 from "./explanations/gobierno-vasco-administrativo-c1/tema-29/index.js";
import explicacionesTema30 from "./explanations/gobierno-vasco-administrativo-c1/tema-30/index.js";
import explicacionesTema31 from "./explanations/gobierno-vasco-administrativo-c1/tema-31/index.js";
import explicacionesTema32 from "./explanations/gobierno-vasco-administrativo-c1/tema-32/index.js";
import explicacionesTema33 from "./explanations/gobierno-vasco-administrativo-c1/tema-33/index.js";
import explicacionesTema34 from "./explanations/gobierno-vasco-administrativo-c1/tema-34/index.js";
import testPrincipiosRectores from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/capitulo-iii-titulo-i-ce-principios-rectores.js";
import testCapituloII from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/test-capitulo-ii-titulo-i-ce.js";
import testCapitulosIVyV from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/test-constitucion-capitulo-iv-y-v.js";
import testArticulos10a13 from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/test-constitucion-espanola-articulos-10-a-13.js";
import testArticulos14a29 from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/test-constitucion-espanola-articulos-14-a-29-2022.js";
import testEstructura from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-ivot/test-estructura-constitucion-espanola.js";
import testConstitucionKaixoOpe2022 from "./tests/gobierno-vasco-administrativo-c1/tema-01/tests-kaixo/test-constitucion-estructura-contenido-derechos-deberes-fundamentales.js";
import testOrganizacionTerritorial1 from "./tests/gobierno-vasco-administrativo-c1/tema-02/tests-ivot/test-organizacion-territorial-del-estado-numero-1.js";
import testOrganizacionTerritorial2 from "./tests/gobierno-vasco-administrativo-c1/tema-02/tests-ivot/test-organizacion-territorial-del-estado-numero-2.js";
import testOrganizacionTerritorial3 from "./tests/gobierno-vasco-administrativo-c1/tema-02/tests-ivot/test-organizacion-territorial-del-estado-numero-3.js";
import testOrganizacionTerritorial4 from "./tests/gobierno-vasco-administrativo-c1/tema-02/tests-ivot/test-organizacion-territorial-del-estado-numero-4-competencias.js";
import testOrganizacionTerritorialKaixoOpe2022 from "./tests/gobierno-vasco-administrativo-c1/tema-02/tests-kaixo/test-organizacion-territorial-del-estado.js";
import testEspacioEuropeo1 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-ivot/test-espacio-europeo-i.js";
import testEspacioEuropeo2 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-ivot/test-espacio-europeo-ii.js";
import testEspacioEuropeo3 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-ivot/test-espacio-europeo-iii.js";
import testInstitucionesUnionEuropea1 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-ivot/test-instituciones-union-europea-i.js";
import testInstitucionesUnionEuropea2 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-ivot/test-instituciones-union-europea-ii.js";
import testUnionEuropeaKaixoOpe2022 from "./tests/gobierno-vasco-administrativo-c1/tema-03/tests-kaixo/test-derecho-union-europea-instituciones-actos-juridicos.js";
import testEstatutoVascoTituloPreliminar from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-ivot/test-estatuto-autonomia-pais-vasco-titulo-preliminar.js";
import testEstatutoVascoCompetencias1 from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-ivot/test-estatuto-autonomia-pais-vasco-competencias-numero-1.js";
import testEstatutoVascoCompetencias2 from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-ivot/test-estatuto-autonomia-pais-vasco-competencias-numero-2.js";
import testEstatutoVascoCompetencias3 from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-ivot/test-estatuto-autonomia-pais-vasco-competencias-numero-3.js";
import testEstatutoVascoArticulos24a33 from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-ivot/test-estatuto-autonomia-pais-vasco-articulos-24-a-33.js";
import testOrganizacionPoliticaVascaKaixoOpe2022 from "./tests/gobierno-vasco-administrativo-c1/tema-04/tests-kaixo/test-organizacion-politica-administrativa-cae.js";
import testAspectosGeneralesCompetencias1 from "./tests/gobierno-vasco-administrativo-c1/tema-05/tests-ivot/test-aspectos-generales-distribucion-competencias-numero-1.js";
import testAspectosGeneralesCompetencias2 from "./tests/gobierno-vasco-administrativo-c1/tema-05/tests-ivot/test-aspectos-generales-distribucion-competencias-numero-2.js";
import testAspectosGeneralesCompetencias3 from "./tests/gobierno-vasco-administrativo-c1/tema-05/tests-ivot/test-aspectos-generales-distribucion-competencias-numero-3.js";
import testIgualdadArticulos1a3 from "./tests/gobierno-vasco-administrativo-c1/tema-06/tests-ivot/test-decreto-legislativo-1-2023-igualdad-articulos-1-a-3.js";
import testCompetenciasIgualdadArticulos4a8 from "./tests/gobierno-vasco-administrativo-c1/tema-06/tests-ivot/test-competencias-de-igualdad-articulos-4-a-8.js";
import testIgualdadArticulos19a21 from "./tests/gobierno-vasco-administrativo-c1/tema-06/tests-ivot/test-decreto-legislativo-1-2023-igualdad-articulos-19-a-21.js";
import testIgualdadArticulos23a25 from "./tests/gobierno-vasco-administrativo-c1/tema-06/tests-ivot/test-decreto-legislativo-1-2023-igualdad-articulos-23-a-25.js";
import testIgualdadViolenciaMachista from "./tests/gobierno-vasco-administrativo-c1/tema-06/tests-ivot/test-decreto-legislativo-1-2023-violencia-machista-contra-las-mujeres.js";
import testAdministracionElectronica38a46 from "./tests/gobierno-vasco-administrativo-c1/tema-07/tests-ivot/test-ley-40-2015-funcionamiento-electronico-sector-publico-articulos-38-a-46.js";
import testNormalizacionLinguistica1a3 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-1-a-3.js";
import testNormalizacionLinguistica4a6 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-4-a-6.js";
import testNormalizacionLinguistica7a11 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-7-a-11.js";
import testNormalizacionLinguistica11y12 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-11-y-12.js";
import testNormalizacionLinguistica13a16 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-13-a-16.js";
import testNormalizacionLinguistica17a21 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-17-a-21.js";
import testNormalizacionLinguistica22a25 from "./tests/gobierno-vasco-administrativo-c1/tema-08/tests-ivot/test-normalizacion-linguistica-articulos-22-a-25.js";
import testEmpleoPublico26a30 from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-26-a-30.js";
import testEmpleoPublico161y162Derechos from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-161-y-162.js";
import testEmpleoPublico161a166 from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-161-a-166.js";
import testEmpleoPublico167a171 from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-167-a-171.js";
import testEmpleoPublico172a177 from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-172-a-177.js";
import testEmpleoPublico178a180TiposFaltas from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-178-a-180-tipos-de-faltas.js";
import testEmpleoPublico181a184 from "./tests/gobierno-vasco-administrativo-c1/tema-09/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-181-a-184.js";
import testProteccionDatos1a3 from "./tests/gobierno-vasco-administrativo-c1/tema-10/tests-ivot/test-ley-organica-3-2018-proteccion-datos-articulos-1-a-3.js";
import testProteccionDatos4a12 from "./tests/gobierno-vasco-administrativo-c1/tema-10/tests-ivot/test-ley-organica-3-2018-proteccion-datos-articulos-4-a-12.js";
import testProteccionDatos13a18 from "./tests/gobierno-vasco-administrativo-c1/tema-10/tests-ivot/test-ley-organica-3-2018-proteccion-datos-articulos-13-a-18.js";
import testPrevencionRiesgos1a4 from "./tests/gobierno-vasco-administrativo-c1/tema-11/tests-ivot/test-ley-31-1995-prevencion-riesgos-laborales-articulos-1-a-4.js";
import testPrevencionRiesgosNumero2 from "./tests/gobierno-vasco-administrativo-c1/tema-11/tests-ivot/test-ley-31-1995-prevencion-riesgos-laborales-numero-2.js";
import testPrevencionRiesgosConsultaParticipacion from "./tests/gobierno-vasco-administrativo-c1/tema-11/tests-ivot/test-ley-31-1995-consulta-participacion-trabajadores.js";
import testPrevencionRiesgosComiteSeguridadSalud from "./tests/gobierno-vasco-administrativo-c1/tema-11/tests-ivot/test-ley-31-1995-comite-seguridad-salud.js";
import testPantallasVisualizacionDatos1 from "./tests/gobierno-vasco-administrativo-c1/tema-12/tests-ivot/test-prevencion-riesgos-laborales-pantallas-visualizacion-datos-numero-1.js";
import testPantallasVisualizacionDatos2 from "./tests/gobierno-vasco-administrativo-c1/tema-12/tests-ivot/test-prevencion-riesgos-laborales-pantallas-visualizacion-datos-numero-2.js";
import testNocionesBasicasPrimerosAuxilios from "./tests/gobierno-vasco-administrativo-c1/tema-13/tests-ivot/test-nociones-basicas-primeros-auxilios.js";
import testPresupuestoGastosEjecucion1 from "./tests/gobierno-vasco-administrativo-c1/tema-15/tests-ivot/test-presupuesto-gastos-ejecucion-gasto-numero-1.js";
import testPresupuestoGastosEjecucion2 from "./tests/gobierno-vasco-administrativo-c1/tema-15/tests-ivot/test-presupuesto-gastos-ejecucion-gasto-numero-2.js";
import testPresupuestosClasificacionIngresos from "./tests/gobierno-vasco-administrativo-c1/tema-16/tests-ivot/test-presupuestos-clasificacion-ingresos.js";
import testPresupuestoIngresosClasificacionFases from "./tests/gobierno-vasco-administrativo-c1/tema-16/tests-ivot/test-presupuesto-ingresos-clasificacion-y-fases-ejecucion.js";
import testEmpleoPublico40a44 from "./tests/gobierno-vasco-administrativo-c1/tema-17/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-40-a-44.js";
import testEmpleoPublico45a50 from "./tests/gobierno-vasco-administrativo-c1/tema-17/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-45-a-50.js";
import testEmpleoPublico51y52 from "./tests/gobierno-vasco-administrativo-c1/tema-17/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-51-y-52.js";
import testEmpleoPublico53a62 from "./tests/gobierno-vasco-administrativo-c1/tema-17/tests-ivot/test-ley-11-2022-empleo-publico-vasco-articulos-53-a-62.js";
import testEmpleoPublico76y77 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-76-y-77.js";
import testEmpleoPublico78y79 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-78-y-79.js";
import testEmpleoPublico80a82 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-80-a-82.js";
import testEmpleoPublico94a96 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-94-a-96.js";
import testEmpleoPublico97a99 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-97-a-99.js";
import testEmpleoPublico100y101 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-100-y-101.js";
import testEmpleoPublico102a104 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-102-a-104.js";
import testEmpleoPublico105 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulo-105.js";
import testEmpleoPublico106a111 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-106-a-111.js";
import testEmpleoPublico112y113 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-112-y-113.js";
import testEmpleoPublico136a138 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-136-a-138.js";
import testEmpleoPublico139y140 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-139-y-140.js";
import testEmpleoPublico141y142 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-141-y-142.js";
import testEmpleoPublico143a145 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-143-a-145.js";
import testEmpleoPublico146a148 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-146-a-148.js";
import testEmpleoPublico149a152 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-149-a-152.js";
import testEmpleoPublico153a155 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-153-a-155.js";
import testEmpleoPublico156a160 from "./tests/gobierno-vasco-administrativo-c1/tema-18/tests-ivot/test-de-la-ley-11-2022-de-empleo-publico-vasco-articulos-156-a-160.js";
import testGestionDocumentacionArchivos1 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-1.js";
import testGestionDocumentacionArchivos2 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-2.js";
import testGestionDocumentacionArchivos3 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-3.js";
import testGestionDocumentacionArchivos4 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-4.js";
import testGestionDocumentacionArchivos5 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-5.js";
import testGestionDocumentacionArchivos6 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-6.js";
import testGestionDocumentacionArchivos7 from "./tests/gobierno-vasco-administrativo-c1/tema-19/tests-ivot/test-gestion-documentacion-archivos-oficina-numero-7.js";
import testRegistrosElectronicosEuskadi1 from "./tests/gobierno-vasco-administrativo-c1/tema-20/tests-ivot/test-registros-electronicos-euskadi-numero-1.js";
import testRegistrosElectronicosEuskadi2 from "./tests/gobierno-vasco-administrativo-c1/tema-20/tests-ivot/test-registros-electronicos-euskadi-numero-2.js";
import testRegistrosElectronicosEuskadi3 from "./tests/gobierno-vasco-administrativo-c1/tema-20/tests-ivot/test-registros-electronicos-euskadi-numero-3.js";
import testDocumentoAdministrativo from "./tests/gobierno-vasco-administrativo-c1/tema-21/tests-ivot/test-documento-administrativo-articulos-26-y-27.js";
import testFuentesDerecho1 from "./tests/gobierno-vasco-administrativo-c1/tema-28/tests-ivot/test-de-fuentes-del-derecho-1.js";
import testFuentesDerecho2 from "./tests/gobierno-vasco-administrativo-c1/tema-28/tests-ivot/test-de-fuentes-del-derecho-2.js";
import testLey40Articulos5a7 from "./tests/gobierno-vasco-administrativo-c1/tema-29/tests-ivot/test-de-la-ley-40-2015-articulos-5-a-7.js";
import testLey40Articulos8y9 from "./tests/gobierno-vasco-administrativo-c1/tema-29/tests-ivot/test-de-la-ley-40-2015-numero-2-articulos-8-y-9.js";
import testLey40Articulos10y11 from "./tests/gobierno-vasco-administrativo-c1/tema-29/tests-ivot/test-de-la-ley-40-2015-regimen-juridico-sector-publico-articulos-10-y-11.js";
import testLey40Articulos12a14 from "./tests/gobierno-vasco-administrativo-c1/tema-29/tests-ivot/test-ley-40-2015-articulos-12-a-14.js";
import testLey40Articulos15a18 from "./tests/gobierno-vasco-administrativo-c1/tema-29/tests-ivot/test-ley-40-2015-articulos-15-a-18.js";
import testLey39Articulos24y25 from "./tests/gobierno-vasco-administrativo-c1/tema-30/tests-ivot/test-ley-39-2015-silencio-administrativo-articulos-24-y-25.js";
import testLey39Articulos34a40 from "./tests/gobierno-vasco-administrativo-c1/tema-30/tests-ivot/test-ley-39-2015-articulos-34-a-40.js";
import testLey39Articulos41a44 from "./tests/gobierno-vasco-administrativo-c1/tema-30/tests-ivot/test-ley-39-2015-articulos-41-a-44.js";
import testLey39Articulos45y46 from "./tests/gobierno-vasco-administrativo-c1/tema-30/tests-ivot/test-ley-39-2015-articulos-45-y-46.js";
import testLey39Articulos47a52 from "./tests/gobierno-vasco-administrativo-c1/tema-30/tests-ivot/test-ley-39-2015-articulos-47-a-52.js";
import testLey39Articulos3a8 from "./tests/gobierno-vasco-administrativo-c1/tema-31/tests-ivot/test-ley-39-2015-articulos-3-a-8.js";
import testLey39Articulos9a12 from "./tests/gobierno-vasco-administrativo-c1/tema-31/tests-ivot/test-ley-39-2015-articulos-9-a-12.js";
import testLey40Articulos23y24 from "./tests/gobierno-vasco-administrativo-c1/tema-31/tests-ivot/test-ley-40-2015-articulos-23-y-24.js";
import testLey39Articulo53 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulo-53.js";
import testLey39Articulos55a62 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-55-a-62.js";
import testLey39Articulos62a66 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-62-a-66.js";
import testLey39Articulos67y68 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-67-y-68.js";
import testLey39Articulos6769y70 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-67-69-y-70.js";
import testLey39Articulos70a74 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-70-a-74.js";
import testLey39Articulos75a77 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-75-a-77.js";
import testLey39Articulos787980y82 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-78-79-80-y-82.js";
import testLey39Articulo83 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulo-83.js";
import testLey39Articulos85y86 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-85-y-86.js";
import testLey39Articulos87y88 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-87-y-88.js";
import testLey39Articulos89y90 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-89-y-90.js";
import testLey39Articulos91a95 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulos-91-a-95.js";
import testLey39Articulo96 from "./tests/gobierno-vasco-administrativo-c1/tema-32/tests-ivot/test-ley-39-2015-articulo-96.js";
import testLey39Articulos106a109 from "./tests/gobierno-vasco-administrativo-c1/tema-33/tests-ivot/test-ley-39-2015-articulos-106-a-109.js";
import testLey39Articulos112a120 from "./tests/gobierno-vasco-administrativo-c1/tema-33/tests-ivot/test-ley-39-2015-articulos-112-a-120.js";
import testLey39Articulos121a124 from "./tests/gobierno-vasco-administrativo-c1/tema-33/tests-ivot/test-ley-39-2015-articulos-121-a-124.js";
import testLey39Articulos125y126 from "./tests/gobierno-vasco-administrativo-c1/tema-33/tests-ivot/test-ley-39-2015-articulos-125-y-126.js";
import testLey40Articulos32y33 from "./tests/gobierno-vasco-administrativo-c1/tema-34/tests-ivot/test-ley-40-2015-articulos-32-y-33.js";
import testLey40Articulos34a37 from "./tests/gobierno-vasco-administrativo-c1/tema-34/tests-ivot/test-ley-40-2015-articulos-34-a-37.js";
import teoriaConstitucion from "./resources/gobierno-vasco-administrativo-c1/tema-01/teoria/tema-1-la-constitucion-espanola.js";
import teoriaOrganizacionTerritorial from "./resources/gobierno-vasco-administrativo-c1/tema-02/teoria/tema-2-organizacion-territorial.js";
import teoriaUnionEuropea from "./resources/gobierno-vasco-administrativo-c1/tema-03/teoria/tema-03-union-europea.js";
import teoriaOrganizacionPoliticaCapv from "./resources/gobierno-vasco-administrativo-c1/tema-04/teoria/tema-4-organizacion-politica-administrativa-capv.js";
import teoriaGobiernoVasco from "./resources/gobierno-vasco-administrativo-c1/tema-05/teoria/tema-05-gobierno-vasco.js";
import teoriaIgualdad from "./resources/gobierno-vasco-administrativo-c1/tema-06/teoria/tema-06-igualdad.js";
import teoriaAdministracionElectronica from "./resources/gobierno-vasco-administrativo-c1/tema-07/teoria/tema-07-administracion-electronica.js";
import teoriaNormalizacionLinguistica from "./resources/gobierno-vasco-administrativo-c1/tema-08/teoria/tema-08-normalizacion-linguistica.js";
import teoriaPersonalServicioPublico from "./resources/gobierno-vasco-administrativo-c1/tema-09/teoria/tema-9-personal-al-servicio.js";
import teoriaProteccionDatos from "./resources/gobierno-vasco-administrativo-c1/tema-10/teoria/tema-10-gobierno-vasco.js";
import teoriaPrevencionRiesgosLaborales from "./resources/gobierno-vasco-administrativo-c1/tema-11/teoria/tema-11-gobierno-vasco.js";
import teoriaPantallasVisualizacionDatos from "./resources/gobierno-vasco-administrativo-c1/tema-12/teoria/tema-12-gobierno-vasco.js";
import teoriaPrimerosAuxilios from "./resources/gobierno-vasco-administrativo-c1/tema-13/teoria/tema-13-gobierno-vasco.js";
import teoriaPresupuestoGastos from "./resources/gobierno-vasco-administrativo-c1/tema-15/teoria/tema-15-presupuesto-gastos.js";
import teoriaPresupuestoIngresos from "./resources/gobierno-vasco-administrativo-c1/tema-16/teoria/tema-16-presupuesto-ingresos.js";
import teoriaEmpleoPublicoVasco from "./resources/gobierno-vasco-administrativo-c1/tema-17/teoria/tema-17-empleo-publico-vasco.js";
import teoriaAccesoEmpleoPublicoVasco from "./resources/gobierno-vasco-administrativo-c1/tema-18/teoria/tema-18-empleo-publico-vasco.js";
import teoriaGestionDocumental from "./resources/gobierno-vasco-administrativo-c1/tema-19/teoria/tema-19-gobierno-vasco.js";
import teoriaRegistrosElectronicosEuskadi from "./resources/gobierno-vasco-administrativo-c1/tema-20/teoria/tema-20-gobierno-vasco.js";
import teoriaDocumentoAdministrativo from "./resources/gobierno-vasco-administrativo-c1/tema-21/teoria/tema-21-documento-administrativo.js";
import resumenSituacionesAdministrativas from "./resources/gobierno-vasco-administrativo-c1/tema-18/resumen/resumen-situaciones-administrativas.js";
import explicacionAdscripcionProvisional from "./resources/gobierno-vasco-administrativo-c1/tema-18/explicaciones/articulo-105-adscripcion-provisional.js";
import teoriaFuentesDerechoAdministrativo from "./resources/gobierno-vasco-administrativo-c1/tema-28/teoria/tema-28-fuentes-derecho-administrativo.js";
import teoriaOrganizacionAdministrativa from "./resources/gobierno-vasco-administrativo-c1/tema-29/teoria/tema-29-organizacion-administrativa.js";
import casoPracticoLey40Articulos5a18 from "./practical-cases/gobierno-vasco-administrativo-c1/tema-29/caso-practico-01/caso-practico-ley-40-2015-articulos-5-a-18.js";
import casoPracticoLey40Articulos5a18Avanzado from "./practical-cases/gobierno-vasco-administrativo-c1/tema-29/caso-practico-02/caso-practico-ley-40-2015-articulos-5-a-18-nivel-avanzado.js";
import teoriaActoAdministrativo from "./resources/gobierno-vasco-administrativo-c1/tema-30/teoria/tema-30-acto-administrativo.js";
import teoriaProcedimientoAdministrativo from "./resources/gobierno-vasco-administrativo-c1/tema-31/teoria/tema-31-procedimiento-administrativo.js";
import teoriaFasesProcedimientoAdministrativo from "./resources/gobierno-vasco-administrativo-c1/tema-32/teoria/tema-32-fases-procedimiento-administrativo.js";
import teoriaRevisionActos from "./resources/gobierno-vasco-administrativo-c1/tema-33/teoria/tema-33-revision-actos.js";
import teoriaResponsabilidadAdministraciones from "./resources/gobierno-vasco-administrativo-c1/tema-34/teoria/tema-34-responsabilidad-administraciones.js";
import { supuestosPracticosTema35 } from "./practical-cases/gobierno-vasco-administrativo-c1/tema-35/index.js";

const relatedTheoryByTestId = new Map([
  [testEstructura.id, {
    resourceId: teoriaConstitucion.id,
    selection: { blockIds: ["estructura"] },
  }],
  [testArticulos10a13.id, {
    resourceId: teoriaConstitucion.id,
    selection: { articles: { from: 10, to: 13 } },
  }],
  [testArticulos14a29.id, {
    resourceId: teoriaConstitucion.id,
    selection: { articles: { from: 14, to: 29 } },
  }],
  [testCapituloII.id, {
    resourceId: teoriaConstitucion.id,
    selection: { articles: { from: 30, to: 38 } },
  }],
  [testPrincipiosRectores.id, {
    resourceId: teoriaConstitucion.id,
    selection: { articles: { from: 39, to: 52 } },
  }],
  [testCapitulosIVyV.id, {
    resourceId: teoriaConstitucion.id,
    selection: { articles: { from: 53, to: 55 } },
  }],
  [testOrganizacionTerritorial1.id, {
    resourceId: teoriaOrganizacionTerritorial.id,
    selection: { articles: { from: 137, to: 142 } },
  }],
  [testOrganizacionTerritorial4.id, {
    resourceId: teoriaOrganizacionTerritorial.id,
    selection: { articles: { from: 148, to: 149 } },
  }],
  [testEstatutoVascoTituloPreliminar.id, {
    resourceId: teoriaOrganizacionPoliticaCapv.id,
    selection: { articles: { from: 1, to: 9 } },
  }],
  [testEstatutoVascoCompetencias1.id, {
    resourceId: teoriaOrganizacionPoliticaCapv.id,
    selection: { articles: { from: 10, to: 12 } },
  }],
  [testEstatutoVascoCompetencias2.id, {
    resourceId: teoriaOrganizacionPoliticaCapv.id,
    selection: { articles: { from: 10, to: 20 } },
  }],
  [testEstatutoVascoCompetencias3.id, {
    resourceId: teoriaOrganizacionPoliticaCapv.id,
    selection: { articles: { from: 20, to: 23 } },
  }],
  [testEstatutoVascoArticulos24a33.id, {
    resourceId: teoriaOrganizacionPoliticaCapv.id,
    selection: { articles: { from: 24, to: 33 } },
  }],
  [testAspectosGeneralesCompetencias1.id, {
    resourceId: teoriaGobiernoVasco.id,
    selection: { blockIds: ["distribucion-general-competencias-capv"] },
  }],
  [testAspectosGeneralesCompetencias2.id, {
    resourceId: teoriaGobiernoVasco.id,
    selection: { blockIds: ["autonomia-financiera-haciendas-vascas"] },
  }],
  [testAspectosGeneralesCompetencias3.id, {
    resourceId: teoriaGobiernoVasco.id,
    selection: { blockIds: ["competencias-entidades-locales"] },
  }],
  [testIgualdadArticulos1a3.id, {
    resourceId: teoriaIgualdad.id,
    selection: { articles: { from: 1, to: 3 } },
  }],
  [testCompetenciasIgualdadArticulos4a8.id, {
    resourceId: teoriaIgualdad.id,
    selection: { articles: { from: 4, to: 8 } },
  }],
  [testIgualdadArticulos19a21.id, {
    resourceId: teoriaIgualdad.id,
    selection: { articles: { from: 19, to: 21 } },
  }],
  [testIgualdadArticulos23a25.id, {
    resourceId: teoriaIgualdad.id,
    selection: { articles: { from: 23, to: 25 } },
  }],
  [testAdministracionElectronica38a46.id, {
    resourceId: teoriaAdministracionElectronica.id,
    selection: { articles: { from: 38, to: 46 } },
  }],
  [testNormalizacionLinguistica1a3.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 1, to: 3 } },
  }],
  [testNormalizacionLinguistica4a6.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 4, to: 6 } },
  }],
  [testNormalizacionLinguistica7a11.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 7, to: 11 } },
  }],
  [testNormalizacionLinguistica11y12.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 11, to: 12 } },
  }],
  [testNormalizacionLinguistica13a16.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 13, to: 16 } },
  }],
  [testNormalizacionLinguistica17a21.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 17, to: 21 } },
  }],
  [testNormalizacionLinguistica22a25.id, {
    resourceId: teoriaNormalizacionLinguistica.id,
    selection: { articles: { from: 22, to: 25 } },
  }],
  [testEmpleoPublico26a30.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 26, to: 30 } },
  }],
  [testEmpleoPublico161y162Derechos.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 161, to: 162 } },
  }],
  [testEmpleoPublico161a166.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 161, to: 166 } },
  }],
  [testEmpleoPublico167a171.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 167, to: 171 } },
  }],
  [testEmpleoPublico172a177.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 172, to: 177 } },
  }],
  [testEmpleoPublico178a180TiposFaltas.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 178, to: 180 } },
  }],
  [testEmpleoPublico181a184.id, {
    resourceId: teoriaPersonalServicioPublico.id,
    selection: { articles: { from: 181, to: 184 } },
  }],
  [testProteccionDatos1a3.id, {
    resourceId: teoriaProteccionDatos.id,
    selection: { articles: { from: 1, to: 3 } },
  }],
  [testProteccionDatos4a12.id, {
    resourceId: teoriaProteccionDatos.id,
    selection: { articles: { from: 4, to: 12 } },
  }],
  [testProteccionDatos13a18.id, {
    resourceId: teoriaProteccionDatos.id,
    selection: { articles: { from: 13, to: 18 } },
  }],
  [testPrevencionRiesgos1a4.id, {
    resourceId: teoriaPrevencionRiesgosLaborales.id,
    selection: { articles: { from: 1, to: 4 } },
  }],
  [testPrevencionRiesgosNumero2.id, {
    resourceId: teoriaPrevencionRiesgosLaborales.id,
    selection: { articles: { from: 14, to: 25 } },
  }],
  [testPantallasVisualizacionDatos1.id, {
    resourceId: teoriaPantallasVisualizacionDatos.id,
    selection: {
      blockIds: [
        "1-presentacion",
        "2-definiciones",
        "3-responsabilidades-del-empresariado-la-evaluacion-de-riesgos",
        "4-medidas-correctoras-tecnicas-u-organizativas",
        "5-vigilancia-de-la-salud",
      ],
    },
  }],
  [testPantallasVisualizacionDatos2.id, {
    resourceId: teoriaPantallasVisualizacionDatos.id,
    selection: {
      blockIds: [
        "6-efectos-sobre-la-salud",
        "8-ergonomia-del-puesto-de-trabajo-pvd-y-su-entorno",
        "9-postura-de-trabajo",
      ],
    },
  }],
  [testNocionesBasicasPrimerosAuxilios.id, {
    resourceId: teoriaPrimerosAuxilios.id,
    selection: {
      blockIds: [
        "1-introduccion",
        "3-reanimacion-cardio-pulmonar-r-c-p",
        "4-hemorragias",
        "5-quemaduras",
        "6-fracturas",
        "8-obstruccion-de-las-vias-aereas",
      ],
    },
  }],
  [testPresupuestoGastosEjecucion1.id, {
    resourceId: teoriaPresupuestoGastos.id,
    selection: { blockIds: ["concepto-gasto-publico"] },
  }],
  [testPresupuestoGastosEjecucion2.id, {
    resourceId: teoriaPresupuestoGastos.id,
    selection: {
      blockIds: [
        "fases-ejecucion",
        "principios-ejecucion",
        "competencias-ejecucion",
        "autorizacion-definicion",
        "autorizacion-tecnicas-presupuestarias",
      ],
    },
  }],
  [testPresupuestosClasificacionIngresos.id, {
    resourceId: teoriaPresupuestoIngresos.id,
    selection: { blockIds: ["ejecucion-presupuesto-ingresos"] },
  }],
  [testPresupuestoIngresosClasificacionFases.id, {
    resourceId: teoriaPresupuestoIngresos.id,
    selection: {
      blockIds: [
        "ejecucion-presupuesto-ingresos",
        "fases-ejecucion-presupuesto-ingresos",
      ],
    },
  }],
  [testEmpleoPublico40a44.id, {
    resourceId: teoriaEmpleoPublicoVasco.id,
    selection: { articles: { from: 40, to: 44 } },
  }],
  [testEmpleoPublico45a50.id, {
    resourceId: teoriaEmpleoPublicoVasco.id,
    selection: { articles: { from: 45, to: 50 } },
  }],
  [testEmpleoPublico51y52.id, {
    resourceId: teoriaEmpleoPublicoVasco.id,
    selection: { articles: { from: 51, to: 52 } },
  }],
  [testEmpleoPublico53a62.id, {
    resourceId: teoriaEmpleoPublicoVasco.id,
    selection: { articles: { from: 53, to: 62 } },
  }],
  [testEmpleoPublico76y77.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 76, to: 78 } },
  }],
  [testEmpleoPublico78y79.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 78, to: 79 } },
  }],
  [testEmpleoPublico80a82.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 80, to: 82 } },
  }],
  [testEmpleoPublico94a96.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 94, to: 96 } },
  }],
  [testEmpleoPublico97a99.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 97, to: 99 } },
  }],
  [testEmpleoPublico100y101.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 100, to: 101 } },
  }],
  [testEmpleoPublico102a104.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 102, to: 104 } },
  }],
  [testEmpleoPublico105.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 105, to: 105 } },
  }],
  [testEmpleoPublico106a111.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 106, to: 111 } },
  }],
  [testEmpleoPublico112y113.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 112, to: 113 } },
  }],
  [testEmpleoPublico136a138.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 136, to: 138 } },
  }],
  [testEmpleoPublico139y140.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 139, to: 140 } },
  }],
  [testEmpleoPublico141y142.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 141, to: 142 } },
  }],
  [testEmpleoPublico143a145.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 143, to: 145 } },
  }],
  [testEmpleoPublico146a148.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 146, to: 148 } },
  }],
  [testEmpleoPublico149a152.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 149, to: 152 } },
  }],
  [testEmpleoPublico153a155.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 153, to: 155 } },
  }],
  [testEmpleoPublico156a160.id, {
    resourceId: teoriaAccesoEmpleoPublicoVasco.id,
    selection: { articles: { from: 156, to: 160 } },
  }],
  [testGestionDocumentacionArchivos1.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "documento",
      "validez-documento",
      "componentes-documento",
    ] },
  }],
  [testGestionDocumentacionArchivos2.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "ciclo-de-vida",
      "expediente",
      "componentes-expediente",
    ] },
  }],
  [testGestionDocumentacionArchivos3.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "cuadro-de-clasificacion",
      "calendario-de-conservacion",
    ] },
  }],
  [testGestionDocumentacionArchivos4.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "normativa",
      "ambito-y-niveles-de-archivo",
    ] },
  }],
  [testGestionDocumentacionArchivos5.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "clasificacion",
      "ordenacion",
      "descripcion",
      "archivado-de-expedientes",
      "instalacion",
      "transferencia",
      "tareas-previas-a-la-transferencia",
      "consulta",
      "expurgo",
    ] },
  }],
  [testGestionDocumentacionArchivos6.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "ley-39-articulo-9",
      "ley-39-articulo-10",
      "ley-39-articulo-11",
      "ley-40-articulo-40",
      "ley-40-articulo-41",
      "ley-40-articulo-42",
      "ley-40-articulo-43",
    ] },
  }],
  [testGestionDocumentacionArchivos7.id, {
    resourceId: teoriaGestionDocumental.id,
    selection: { blockIds: [
      "sustitucion-por-copias-autenticas",
      "preservacion-electronica",
    ] },
  }],
  [testRegistrosElectronicosEuskadi1.id, {
    resourceId: teoriaRegistrosElectronicosEuskadi.id,
    selection: { blockIds: [
      "organizacion-y-funcionamiento-de-los-registros-electronicos",
      "concepto-de-registro-electronico",
      "funcionamiento-del-registro-electronico",
      "marco-legal-del-registro-electronico",
      "copias-autenticas-y-recibos",
    ] },
  }],
  [testRegistrosElectronicosEuskadi2.id, {
    resourceId: teoriaRegistrosElectronicosEuskadi.id,
    selection: { blockIds: [
      "funcionamiento-del-registro-electronico",
      "clases-de-registros-electronicos",
      "caracteristicas-del-registro-electronico",
      "opciones-de-presentacion",
      "asistencia-y-digitalizacion-en-oamr",
      "requisitos-de-presentacion",
      "sistema-de-intercambio-registral",
    ] },
  }],
  [testRegistrosElectronicosEuskadi3.id, {
    resourceId: teoriaRegistrosElectronicosEuskadi.id,
    selection: { blockIds: [
      "asistencia-y-digitalizacion-en-oamr",
      "copias-autenticas-y-recibos",
      "representacion-y-apoderamientos",
      "sistema-de-intercambio-registral",
      "sistemas-de-interoperabilidad",
    ] },
  }],
  [testDocumentoAdministrativo.id, {
    resourceId: teoriaDocumentoAdministrativo.id,
    selection: { blockIds: [
      "emision-documentos-articulo-26",
      "documentos-administrativos-validos",
      "firma-electronica",
      "documentos-otros-formatos",
      "copias-autenticas-articulo-27",
      "personal-habilitado-y-registro",
      "digitalizacion",
      "requisitos-copias-autenticas",
      "derecho-a-solicitar-copias",
      "copias-con-legislacion-especifica",
    ] },
  }],
  [testFuentesDerecho1.id, {
    resourceId: teoriaFuentesDerechoAdministrativo.id,
    selection: {
      blockIds: [
        "jerarquia-y-enumeracion-de-las-fuentes-del-derecho-administrativo",
        "especial-referencia-a-la-ley",
      ],
    },
  }],
  [testFuentesDerecho2.id, {
    resourceId: teoriaFuentesDerechoAdministrativo.id,
    selection: {
      blockIds: [
        "especial-referencia-a-la-ley",
        "especial-referencia-al-reglamento",
        "el-principio-de-legalidad-en-la-administracion-publica",
      ],
    },
  }],
  [testLey40Articulos5a7.id, {
    resourceId: teoriaOrganizacionAdministrativa.id,
    selection: { articles: { from: 5, to: 7 } },
  }],
  [testLey40Articulos8y9.id, {
    resourceId: teoriaOrganizacionAdministrativa.id,
    selection: { articles: { from: 8, to: 9 } },
  }],
  [testLey40Articulos10y11.id, {
    resourceId: teoriaOrganizacionAdministrativa.id,
    selection: { articles: { from: 10, to: 11 } },
  }],
  [testLey40Articulos12a14.id, {
    resourceId: teoriaOrganizacionAdministrativa.id,
    selection: { articles: { from: 12, to: 14 } },
  }],
  [testLey40Articulos15a18.id, {
    resourceId: teoriaOrganizacionAdministrativa.id,
    selection: { articles: { from: 15, to: 18 } },
  }],
  [testLey39Articulos24y25.id, {
    resourceId: teoriaActoAdministrativo.id,
    selection: { articles: { from: 24, to: 25 } },
  }],
  [testLey39Articulos34a40.id, {
    resourceId: teoriaActoAdministrativo.id,
    selection: { articles: { from: 34, to: 41 } },
  }],
  [testLey39Articulos41a44.id, {
    resourceId: teoriaActoAdministrativo.id,
    selection: { articles: { from: 41, to: 44 } },
  }],
  [testLey39Articulos45y46.id, {
    resourceId: teoriaActoAdministrativo.id,
    selection: { articles: { from: 45, to: 46 } },
  }],
  [testLey39Articulos47a52.id, {
    resourceId: teoriaActoAdministrativo.id,
    selection: { articles: { from: 47, to: 52 } },
  }],
  [testLey39Articulos3a8.id, {
    resourceId: teoriaProcedimientoAdministrativo.id,
    selection: {
      blockIds: ["ley-39-2015-interesados"],
      articles: { from: 3, to: 8 },
    },
  }],
  [testLey39Articulos9a12.id, {
    resourceId: teoriaProcedimientoAdministrativo.id,
    selection: {
      blockIds: ["ley-39-2015-interesados"],
      articles: { from: 7, to: 12 },
    },
  }],
  [testLey40Articulos23y24.id, {
    resourceId: teoriaProcedimientoAdministrativo.id,
    selection: {
      blockIds: ["ley-40-2015-abstencion-recusacion"],
      articles: { from: 23, to: 24 },
    },
  }],
  [testLey39Articulo53.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [53] },
  }],
  [testLey39Articulos55a62.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articles: { from: 55, to: 62 } },
  }],
  [testLey39Articulos62a66.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articles: { from: 62, to: 66 } },
  }],
  [testLey39Articulos67y68.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [66, 67, 68] },
  }],
  [testLey39Articulos6769y70.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [67, 69, 70] },
  }],
  [testLey39Articulos70a74.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articles: { from: 70, to: 74 } },
  }],
  [testLey39Articulos75a77.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articles: { from: 75, to: 77 } },
  }],
  [testLey39Articulos787980y82.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [75, 78, 79, 80, 82] },
  }],
  [testLey39Articulo83.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [83] },
  }],
  [testLey39Articulos85y86.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [85, 86] },
  }],
  [testLey39Articulos87y88.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [87, 88] },
  }],
  [testLey39Articulos89y90.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [89, 90] },
  }],
  [testLey39Articulos91a95.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articles: { from: 91, to: 95 } },
  }],
  [testLey39Articulo96.id, {
    resourceId: teoriaFasesProcedimientoAdministrativo.id,
    selection: { articleNumbers: [96] },
  }],
  [testLey39Articulos106a109.id, {
    resourceId: teoriaRevisionActos.id,
    selection: { articleNumbers: [106, 107, 108, 109, 112] },
  }],
  [testLey39Articulos112a120.id, {
    resourceId: teoriaRevisionActos.id,
    selection: { articles: { from: 112, to: 120 } },
  }],
  [testLey39Articulos121a124.id, {
    resourceId: teoriaRevisionActos.id,
    selection: { articleNumbers: [112, 121, 122, 123, 124] },
  }],
  [testLey39Articulos125y126.id, {
    resourceId: teoriaRevisionActos.id,
    selection: { articleNumbers: [114, 123, 124, 125, 126] },
  }],
  [testLey40Articulos32y33.id, {
    resourceId: teoriaResponsabilidadAdministraciones.id,
    selection: { articles: { from: 32, to: 33 } },
  }],
  [testLey40Articulos34a37.id, {
    resourceId: teoriaResponsabilidadAdministraciones.id,
    selection: { articles: { from: 34, to: 37 } },
  }],
]);

const theoryNoticeByTestId = new Map([
  [testConstitucionKaixoOpe2022.id, "Sin vínculo teórico directo"],
  [testOrganizacionTerritorialKaixoOpe2022.id, "Sin vínculo teórico directo"],
  [testOrganizacionTerritorial2.id, "Sin vínculo teórico directo"],
  [testOrganizacionTerritorial3.id, "Sin vínculo teórico directo"],
  [testEspacioEuropeo1.id, "Sin vínculo teórico directo"],
  [testEspacioEuropeo2.id, "Sin vínculo teórico directo"],
  [testEspacioEuropeo3.id, "Sin vínculo teórico directo"],
  [testInstitucionesUnionEuropea1.id, "Sin vínculo teórico directo"],
  [testInstitucionesUnionEuropea2.id, "Sin vínculo teórico directo"],
  [testUnionEuropeaKaixoOpe2022.id, "Sin vínculo teórico directo"],
  [testOrganizacionPoliticaVascaKaixoOpe2022.id, "Sin vínculo teórico directo"],
  [testIgualdadViolenciaMachista.id, "Sin vínculo teórico directo"],
  [testPrevencionRiesgosConsultaParticipacion.id, "Sin vínculo teórico directo"],
  [testPrevencionRiesgosComiteSeguridadSalud.id, "Sin vínculo teórico directo"],
]);

const answerExplanationsByTestId = new Map([
  [explicacionesPrincipiosRectores.testId, explicacionesPrincipiosRectores],
  [explicacionesArticulos30a38.testId, explicacionesArticulos30a38],
  [explicacionesArticulos53a55.testId, explicacionesArticulos53a55],
  [explicacionesArticulos10a13.testId, explicacionesArticulos10a13],
  [explicacionesArticulos14a29.testId, explicacionesArticulos14a29],
  [explicacionesEstructuraConstitucion.testId, explicacionesEstructuraConstitucion],
  [
    explicacionesConstitucionKaixoOpe2022.testId,
    explicacionesConstitucionKaixoOpe2022,
  ],
  [explicacionesOrganizacionTerritorial1.testId, explicacionesOrganizacionTerritorial1],
  [explicacionesOrganizacionTerritorial2.testId, explicacionesOrganizacionTerritorial2],
  [explicacionesOrganizacionTerritorial3.testId, explicacionesOrganizacionTerritorial3],
  [explicacionesOrganizacionTerritorial4.testId, explicacionesOrganizacionTerritorial4],
  ...explicacionesTema03.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema04.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema05.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema06.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema07.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema08.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema09.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema10.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema11.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema12.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema13.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema15.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema16.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema17.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema18.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema19.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema20.map((explanations) => [explanations.testId, explanations]),
  [explicacionesDocumentoAdministrativo.testId, explicacionesDocumentoAdministrativo],
  ...explicacionesTema28.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema29.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema30.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema31.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema32.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema33.map((explanations) => [explanations.testId, explanations]),
  ...explicacionesTema34.map((explanations) => [explanations.testId, explanations]),
]);

const {
  explanationResource,
  summaryResource,
  testResource,
  theoryResource,
  practicalCaseResource,
} = createOppositionResourceFactory(
  GOBIERNO_VASCO_ADMINISTRATIVO_C1,
  {
    relatedTheoryByTestId,
    theoryNoticeByTestId,
    answerExplanationsByTestId,
  },
);

export const gobiernoVascoAdministrativoC1Resources = Object.freeze([
  theoryResource(teoriaConstitucion),
  testResource(testEstructura),
  testResource(testArticulos10a13),
  testResource(testArticulos14a29),
  testResource(testCapituloII),
  testResource(testPrincipiosRectores),
  testResource(testCapitulosIVyV),
  testResource(testConstitucionKaixoOpe2022),
  theoryResource(teoriaOrganizacionTerritorial),
  testResource(testOrganizacionTerritorial1),
  testResource(testOrganizacionTerritorial2),
  testResource(testOrganizacionTerritorial3),
  testResource(testOrganizacionTerritorial4),
  testResource(testOrganizacionTerritorialKaixoOpe2022),
  theoryResource(teoriaUnionEuropea),
  testResource(testEspacioEuropeo1),
  testResource(testEspacioEuropeo2),
  testResource(testEspacioEuropeo3),
  testResource(testInstitucionesUnionEuropea1),
  testResource(testInstitucionesUnionEuropea2),
  testResource(testUnionEuropeaKaixoOpe2022),
  theoryResource(teoriaOrganizacionPoliticaCapv),
  testResource(testEstatutoVascoTituloPreliminar),
  testResource(testEstatutoVascoCompetencias1),
  testResource(testEstatutoVascoCompetencias2),
  testResource(testEstatutoVascoCompetencias3),
  testResource(testEstatutoVascoArticulos24a33),
  testResource(testOrganizacionPoliticaVascaKaixoOpe2022),
  theoryResource(teoriaGobiernoVasco),
  testResource(testAspectosGeneralesCompetencias1),
  testResource(testAspectosGeneralesCompetencias2),
  testResource(testAspectosGeneralesCompetencias3),
  theoryResource(teoriaIgualdad),
  testResource(testIgualdadArticulos1a3),
  testResource(testCompetenciasIgualdadArticulos4a8),
  testResource(testIgualdadArticulos19a21),
  testResource(testIgualdadArticulos23a25),
  testResource(testIgualdadViolenciaMachista),
  theoryResource(teoriaAdministracionElectronica),
  testResource(testAdministracionElectronica38a46),
  theoryResource(teoriaNormalizacionLinguistica),
  testResource(testNormalizacionLinguistica1a3),
  testResource(testNormalizacionLinguistica4a6),
  testResource(testNormalizacionLinguistica7a11),
  testResource(testNormalizacionLinguistica11y12),
  testResource(testNormalizacionLinguistica13a16),
  testResource(testNormalizacionLinguistica17a21),
  testResource(testNormalizacionLinguistica22a25),
  theoryResource(teoriaPersonalServicioPublico),
  testResource(testEmpleoPublico26a30),
  testResource(testEmpleoPublico161y162Derechos),
  testResource(testEmpleoPublico161a166),
  testResource(testEmpleoPublico167a171),
  testResource(testEmpleoPublico172a177),
  testResource(testEmpleoPublico178a180TiposFaltas),
  testResource(testEmpleoPublico181a184),
  theoryResource(teoriaProteccionDatos),
  testResource(testProteccionDatos1a3),
  testResource(testProteccionDatos4a12),
  testResource(testProteccionDatos13a18),
  theoryResource(teoriaPrevencionRiesgosLaborales),
  testResource(testPrevencionRiesgos1a4),
  testResource(testPrevencionRiesgosNumero2),
  testResource(testPrevencionRiesgosConsultaParticipacion),
  testResource(testPrevencionRiesgosComiteSeguridadSalud),
  theoryResource(teoriaPantallasVisualizacionDatos),
  testResource(testPantallasVisualizacionDatos1),
  testResource(testPantallasVisualizacionDatos2),
  theoryResource(teoriaPrimerosAuxilios),
  testResource(testNocionesBasicasPrimerosAuxilios),
  theoryResource(teoriaPresupuestoGastos),
  testResource(testPresupuestoGastosEjecucion1),
  testResource(testPresupuestoGastosEjecucion2),
  theoryResource(teoriaPresupuestoIngresos),
  testResource(testPresupuestosClasificacionIngresos),
  testResource(testPresupuestoIngresosClasificacionFases),
  theoryResource(teoriaEmpleoPublicoVasco),
  testResource(testEmpleoPublico40a44),
  testResource(testEmpleoPublico45a50),
  testResource(testEmpleoPublico51y52),
  testResource(testEmpleoPublico53a62),
  theoryResource(teoriaAccesoEmpleoPublicoVasco),
  summaryResource(resumenSituacionesAdministrativas),
  explanationResource(explicacionAdscripcionProvisional),
  testResource(testEmpleoPublico76y77),
  testResource(testEmpleoPublico78y79),
  testResource(testEmpleoPublico80a82),
  testResource(testEmpleoPublico94a96),
  testResource(testEmpleoPublico97a99),
  testResource(testEmpleoPublico100y101),
  testResource(testEmpleoPublico102a104),
  testResource(testEmpleoPublico105),
  testResource(testEmpleoPublico106a111),
  testResource(testEmpleoPublico112y113),
  testResource(testEmpleoPublico136a138),
  testResource(testEmpleoPublico139y140),
  testResource(testEmpleoPublico141y142),
  testResource(testEmpleoPublico143a145),
  testResource(testEmpleoPublico146a148),
  testResource(testEmpleoPublico149a152),
  testResource(testEmpleoPublico153a155),
  testResource(testEmpleoPublico156a160),
  theoryResource(teoriaGestionDocumental),
  testResource(testGestionDocumentacionArchivos1),
  testResource(testGestionDocumentacionArchivos2),
  testResource(testGestionDocumentacionArchivos3),
  testResource(testGestionDocumentacionArchivos4),
  testResource(testGestionDocumentacionArchivos5),
  testResource(testGestionDocumentacionArchivos6),
  testResource(testGestionDocumentacionArchivos7),
  theoryResource(teoriaRegistrosElectronicosEuskadi),
  testResource(testRegistrosElectronicosEuskadi1),
  testResource(testRegistrosElectronicosEuskadi2),
  testResource(testRegistrosElectronicosEuskadi3),
  theoryResource(teoriaDocumentoAdministrativo),
  testResource(testDocumentoAdministrativo),
  theoryResource(teoriaFuentesDerechoAdministrativo),
  testResource(testFuentesDerecho1),
  testResource(testFuentesDerecho2),
  theoryResource(teoriaOrganizacionAdministrativa),
  practicalCaseResource(casoPracticoLey40Articulos5a18),
  practicalCaseResource(casoPracticoLey40Articulos5a18Avanzado),
  testResource(testLey40Articulos5a7),
  testResource(testLey40Articulos8y9),
  testResource(testLey40Articulos10y11),
  testResource(testLey40Articulos12a14),
  testResource(testLey40Articulos15a18),
  theoryResource(teoriaActoAdministrativo),
  testResource(testLey39Articulos24y25),
  testResource(testLey39Articulos34a40),
  testResource(testLey39Articulos41a44),
  testResource(testLey39Articulos45y46),
  testResource(testLey39Articulos47a52),
  theoryResource(teoriaProcedimientoAdministrativo),
  testResource(testLey39Articulos3a8),
  testResource(testLey39Articulos9a12),
  testResource(testLey40Articulos23y24),
  theoryResource(teoriaFasesProcedimientoAdministrativo),
  testResource(testLey39Articulo53),
  testResource(testLey39Articulos55a62),
  testResource(testLey39Articulos62a66),
  testResource(testLey39Articulos67y68),
  testResource(testLey39Articulos6769y70),
  testResource(testLey39Articulos70a74),
  testResource(testLey39Articulos75a77),
  testResource(testLey39Articulos787980y82),
  testResource(testLey39Articulo83),
  testResource(testLey39Articulos85y86),
  testResource(testLey39Articulos87y88),
  testResource(testLey39Articulos89y90),
  testResource(testLey39Articulos91a95),
  testResource(testLey39Articulo96),
  theoryResource(teoriaRevisionActos),
  testResource(testLey39Articulos106a109),
  testResource(testLey39Articulos112a120),
  testResource(testLey39Articulos121a124),
  testResource(testLey39Articulos125y126),
  theoryResource(teoriaResponsabilidadAdministraciones),
  testResource(testLey40Articulos32y33),
  testResource(testLey40Articulos34a37),
  ...supuestosPracticosTema35.map(practicalCaseResource),
]);
