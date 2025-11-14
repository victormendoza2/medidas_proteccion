var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1 = new ol.format.GeoJSON();
var features_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1 = format_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.readFeatures(json_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.addFeatures(features_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1);
var lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1, 
                style: style_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1,
                popuplayertitle: 'medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero',
                interactive: true,
    title: 'medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero<br />\
    <img src="styles/legend/medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1_0.png" /> MUY SEVERO<br />\
    <img src="styles/legend/medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1_1.png" /> SEVERO<br />\
    <img src="styles/legend/medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1_2.png" /> LEVE<br />\
    <img src="styles/legend/medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1_3.png" /> MODERADO<br />\
    <img src="styles/legend/medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1_4.png" /> NO ESPECIFICA<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1];
lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.set('fieldAliases', {'fid': 'fid', 'N°': 'N°', 'FRENTE POLICIAL': 'FRENTE POLICIAL', 'DIVISIÓN POLICIAL - COMANDANCIA RURAL - COM. SECTORIAL': 'DIVISIÓN POLICIAL - COMANDANCIA RURAL - COM. SECTORIAL', 'NOMBRE DE DEPARTAMENTO': 'NOMBRE DE DEPARTAMENTO', 'NOMBRE DE LA PROVINCIA': 'NOMBRE DE LA PROVINCIA', 'NOMBRE DEL DISTRITO': 'NOMBRE DEL DISTRITO', 'NOMBRE DE LA COMISARÍA': 'NOMBRE DE LA COMISARÍA', 'TIPO A/ B/ C/ D/ E': 'TIPO A/ B/ C/ D/ E', 'A FAVOR DE QUIÉN SE EMITE LA MEDIDA DE PROTECCIÓN': 'A FAVOR DE QUIÉN SE EMITE LA MEDIDA DE PROTECCIÓN', 'EDAD': 'EDAD', 'SEXO (M / F)': 'SEXO (M / F)', 'NÚMERO TELEFÓNICO (FIJO Y/O CELULAR)': 'NÚMERO TELEFÓNICO (FIJO Y/O CELULAR)', 'DIRECCIÓN': 'DIRECCIÓN', 'QUIÉN EMITE LA MEDIDA DE PROTECCIÓN ': 'QUIÉN EMITE LA MEDIDA DE PROTECCIÓN ', 'FECH/ DE EMISIÓN DEL DOCUMENTO MEDI/NTE EL CU/L EL ORG/NO JUDICI/L D/ / CONOCER / L/ PNP L/ MEDID/ DE PROTECCIÓN': 'FECH/ DE EMISIÓN DEL DOCUMENTO MEDI/NTE EL CU/L EL ORG/NO JUDICI/L D/ / CONOCER / L/ PNP L/ MEDID/ DE PROTECCIÓN', 'FECHA DE INGRESO DE LA MEDID/ DE PROTECCIÓN A LA COMISARIA   ': 'FECHA DE INGRESO DE LA MEDID/ DE PROTECCIÓN A LA COMISARIA   ', 'MOTIVO DE LA MEDIDA DE PROTECCION (TIPO DE VIOLENCIA)': 'MOTIVO DE LA MEDIDA DE PROTECCION (TIPO DE VIOLENCIA)', 'TIPO DE MEDIDA DE PROTECCION': 'TIPO DE MEDIDA DE PROTECCION', 'EN CONTRA DE QUIÉN SE EMITE LA MEDIDA PROTECCIÓN': 'EN CONTRA DE QUIÉN SE EMITE LA MEDIDA PROTECCIÓN', 'NACIONALIDAD': 'NACIONALIDAD', 'DOCUMENTO FORMULADO POR LA COMISARÍA DANDO CUENTA AL JUZGADO SOBRE LA EJECUCIÓN DE LA MEDIDA ': 'DOCUMENTO FORMULADO POR LA COMISARÍA DANDO CUENTA AL JUZGADO SOBRE LA EJECUCIÓN DE LA MEDIDA ', 'nivel': 'nivel', });
lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.set('fieldImages', {'fid': 'TextEdit', 'N°': 'TextEdit', 'FRENTE POLICIAL': 'TextEdit', 'DIVISIÓN POLICIAL - COMANDANCIA RURAL - COM. SECTORIAL': 'TextEdit', 'NOMBRE DE DEPARTAMENTO': 'TextEdit', 'NOMBRE DE LA PROVINCIA': 'TextEdit', 'NOMBRE DEL DISTRITO': 'TextEdit', 'NOMBRE DE LA COMISARÍA': 'TextEdit', 'TIPO A/ B/ C/ D/ E': 'TextEdit', 'A FAVOR DE QUIÉN SE EMITE LA MEDIDA DE PROTECCIÓN': 'TextEdit', 'EDAD': 'TextEdit', 'SEXO (M / F)': 'TextEdit', 'NÚMERO TELEFÓNICO (FIJO Y/O CELULAR)': 'TextEdit', 'DIRECCIÓN': 'TextEdit', 'QUIÉN EMITE LA MEDIDA DE PROTECCIÓN ': 'TextEdit', 'FECH/ DE EMISIÓN DEL DOCUMENTO MEDI/NTE EL CU/L EL ORG/NO JUDICI/L D/ / CONOCER / L/ PNP L/ MEDID/ DE PROTECCIÓN': 'TextEdit', 'FECHA DE INGRESO DE LA MEDID/ DE PROTECCIÓN A LA COMISARIA   ': 'DateTime', 'MOTIVO DE LA MEDIDA DE PROTECCION (TIPO DE VIOLENCIA)': 'TextEdit', 'TIPO DE MEDIDA DE PROTECCION': 'TextEdit', 'EN CONTRA DE QUIÉN SE EMITE LA MEDIDA PROTECCIÓN': 'TextEdit', 'NACIONALIDAD': 'TextEdit', 'DOCUMENTO FORMULADO POR LA COMISARÍA DANDO CUENTA AL JUZGADO SOBRE LA EJECUCIÓN DE LA MEDIDA ': 'TextEdit', 'nivel': 'TextEdit', });
lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.set('fieldLabels', {'fid': 'no label', 'N°': 'no label', 'FRENTE POLICIAL': 'no label', 'DIVISIÓN POLICIAL - COMANDANCIA RURAL - COM. SECTORIAL': 'no label', 'NOMBRE DE DEPARTAMENTO': 'no label', 'NOMBRE DE LA PROVINCIA': 'no label', 'NOMBRE DEL DISTRITO': 'no label', 'NOMBRE DE LA COMISARÍA': 'no label', 'TIPO A/ B/ C/ D/ E': 'no label', 'A FAVOR DE QUIÉN SE EMITE LA MEDIDA DE PROTECCIÓN': 'no label', 'EDAD': 'no label', 'SEXO (M / F)': 'no label', 'NÚMERO TELEFÓNICO (FIJO Y/O CELULAR)': 'no label', 'DIRECCIÓN': 'no label', 'QUIÉN EMITE LA MEDIDA DE PROTECCIÓN ': 'no label', 'FECH/ DE EMISIÓN DEL DOCUMENTO MEDI/NTE EL CU/L EL ORG/NO JUDICI/L D/ / CONOCER / L/ PNP L/ MEDID/ DE PROTECCIÓN': 'no label', 'FECHA DE INGRESO DE LA MEDID/ DE PROTECCIÓN A LA COMISARIA   ': 'no label', 'MOTIVO DE LA MEDIDA DE PROTECCION (TIPO DE VIOLENCIA)': 'no label', 'TIPO DE MEDIDA DE PROTECCION': 'no label', 'EN CONTRA DE QUIÉN SE EMITE LA MEDIDA PROTECCIÓN': 'no label', 'NACIONALIDAD': 'no label', 'DOCUMENTO FORMULADO POR LA COMISARÍA DANDO CUENTA AL JUZGADO SOBRE LA EJECUCIÓN DE LA MEDIDA ': 'no label', 'nivel': 'no label', });
lyr_medidas_de_proteccin_detallado_com_san_jos_01_cada_mesenero_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});