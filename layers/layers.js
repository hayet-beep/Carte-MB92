var wms_layers = [];

var format_polygone_0 = new ol.format.GeoJSON();
var features_polygone_0 = format_polygone_0.readFeatures(json_polygone_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_polygone_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_polygone_0.addFeatures(features_polygone_0);
var lyr_polygone_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_polygone_0, 
                style: style_polygone_0,
                popuplayertitle: 'polygone',
                interactive: false,
                title: '<img src="styles/legend/polygone_0.png" /> polygone'
            });
var format_Landuse_1 = new ol.format.GeoJSON();
var features_Landuse_1 = format_Landuse_1.readFeatures(json_Landuse_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Landuse_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Landuse_1.addFeatures(features_Landuse_1);
var lyr_Landuse_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Landuse_1, 
                style: style_Landuse_1,
                popuplayertitle: 'Landuse',
                interactive: false,
    title: 'Landuse<br />\
    <img src="styles/legend/Landuse_1_0.png" /> cemetery<br />\
    <img src="styles/legend/Landuse_1_1.png" /> forest<br />\
    <img src="styles/legend/Landuse_1_2.png" /> grass<br />\
    <img src="styles/legend/Landuse_1_3.png" /> nature_reserve<br />\
    <img src="styles/legend/Landuse_1_4.png" /> park<br />' });
var format_batiments_2 = new ol.format.GeoJSON();
var features_batiments_2 = format_batiments_2.readFeatures(json_batiments_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batiments_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batiments_2.addFeatures(features_batiments_2);
var lyr_batiments_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batiments_2, 
                style: style_batiments_2,
                popuplayertitle: 'batiments',
                interactive: false,
                title: '<img src="styles/legend/batiments_2.png" /> batiments'
            });
var format_Roads_3 = new ol.format.GeoJSON();
var features_Roads_3 = format_Roads_3.readFeatures(json_Roads_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_3.addFeatures(features_Roads_3);
var lyr_Roads_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_3, 
                style: style_Roads_3,
                popuplayertitle: 'Roads',
                interactive: false,
                title: '<img src="styles/legend/Roads_3.png" /> Roads'
            });
var format_Area_4 = new ol.format.GeoJSON();
var features_Area_4 = format_Area_4.readFeatures(json_Area_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Area_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Area_4.addFeatures(features_Area_4);
var lyr_Area_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Area_4, 
                style: style_Area_4,
                popuplayertitle: 'Area',
                interactive: false,
    title: 'Area<br />\
    <img src="styles/legend/Area_4_0.png" /> Mer<br />\
    <img src="styles/legend/Area_4_1.png" /> Terre<br />' });
var format_Boats_5 = new ol.format.GeoJSON();
var features_Boats_5 = format_Boats_5.readFeatures(json_Boats_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Boats_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Boats_5.addFeatures(features_Boats_5);
var lyr_Boats_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Boats_5, 
                style: style_Boats_5,
                popuplayertitle: 'Boats',
                interactive: false,
                title: '<img src="styles/legend/Boats_5.png" /> Boats'
            });
var format_Building_6 = new ol.format.GeoJSON();
var features_Building_6 = format_Building_6.readFeatures(json_Building_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Building_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Building_6.addFeatures(features_Building_6);
var lyr_Building_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Building_6, 
                style: style_Building_6,
                popuplayertitle: 'Building',
                interactive: false,
                title: '<img src="styles/legend/Building_6.png" /> Building'
            });
var format_AOT_7 = new ol.format.GeoJSON();
var features_AOT_7 = format_AOT_7.readFeatures(json_AOT_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AOT_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AOT_7.addFeatures(features_AOT_7);
var lyr_AOT_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AOT_7, 
                style: style_AOT_7,
                popuplayertitle: 'AOT',
                interactive: false,
    title: 'AOT<br />\
    <img src="styles/legend/AOT_7_0.png" /> A.O.T Exterior<br />\
    <img src="styles/legend/AOT_7_1.png" /> A.O.T Interior<br />' });
var format_Roads_8 = new ol.format.GeoJSON();
var features_Roads_8 = format_Roads_8.readFeatures(json_Roads_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Roads_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_8.addFeatures(features_Roads_8);
var lyr_Roads_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_8, 
                style: style_Roads_8,
                popuplayertitle: 'Roads',
                interactive: false,
                title: '<img src="styles/legend/Roads_8.png" /> Roads'
            });
var format_Planfloor_9 = new ol.format.GeoJSON();
var features_Planfloor_9 = format_Planfloor_9.readFeatures(json_Planfloor_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Planfloor_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Planfloor_9.addFeatures(features_Planfloor_9);
var lyr_Planfloor_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Planfloor_9,
maxResolution:0.5600893230452393,
 
                style: style_Planfloor_9,
                popuplayertitle: 'Plan floor',
                interactive: false,
                title: '<img src="styles/legend/Planfloor_9.png" /> Plan floor'
            });
var format_Mainofficeetage1Salles_10 = new ol.format.GeoJSON();
var features_Mainofficeetage1Salles_10 = format_Mainofficeetage1Salles_10.readFeatures(json_Mainofficeetage1Salles_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mainofficeetage1Salles_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mainofficeetage1Salles_10.addFeatures(features_Mainofficeetage1Salles_10);
var lyr_Mainofficeetage1Salles_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mainofficeetage1Salles_10,
maxResolution:0.5600893230452393,
 
                style: style_Mainofficeetage1Salles_10,
                popuplayertitle: 'Main-office-etage1-Salles',
                interactive: true,
                title: '<img src="styles/legend/Mainofficeetage1Salles_10.png" /> Main-office-etage1-Salles'
            });
var format_Extincteurs_11 = new ol.format.GeoJSON();
var features_Extincteurs_11 = format_Extincteurs_11.readFeatures(json_Extincteurs_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Extincteurs_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Extincteurs_11.addFeatures(features_Extincteurs_11);
var lyr_Extincteurs_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Extincteurs_11,
maxResolution:0.5600893230452393,
 
                style: style_Extincteurs_11,
                popuplayertitle: 'Extincteurs',
                interactive: false,
                title: '<img src="styles/legend/Extincteurs_11.png" /> Extincteurs'
            });

lyr_polygone_0.setVisible(true);lyr_Landuse_1.setVisible(true);lyr_batiments_2.setVisible(true);lyr_Roads_3.setVisible(true);lyr_Area_4.setVisible(true);lyr_Boats_5.setVisible(true);lyr_Building_6.setVisible(true);lyr_AOT_7.setVisible(true);lyr_Roads_8.setVisible(true);lyr_Planfloor_9.setVisible(true);lyr_Mainofficeetage1Salles_10.setVisible(true);lyr_Extincteurs_11.setVisible(true);
var layersList = [lyr_polygone_0,lyr_Landuse_1,lyr_batiments_2,lyr_Roads_3,lyr_Area_4,lyr_Boats_5,lyr_Building_6,lyr_AOT_7,lyr_Roads_8,lyr_Planfloor_9,lyr_Mainofficeetage1Salles_10,lyr_Extincteurs_11];
lyr_polygone_0.set('fieldAliases', {'id': 'id', });
lyr_Landuse_1.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', });
lyr_batiments_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_Roads_3.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Area_4.set('fieldAliases', {'id': 'id', 'insee': 'insee', 'nom': 'nom', 'wikipedia': 'wikipedia', 'surf_ha': 'surf_ha', });
lyr_Boats_5.set('fieldAliases', {'Id': 'Id', 'Batiment': 'Batiment', 'Etage': 'Etage', 'Nom': 'Nom', });
lyr_Building_6.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'type': 'type', });
lyr_AOT_7.set('fieldAliases', {'Id': 'Id', 'AOT': 'AOT', 'Zone': 'Zone', });
lyr_Roads_8.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'name': 'name', 'ref': 'ref', 'oneway': 'oneway', 'maxspeed': 'maxspeed', 'layer': 'layer', 'bridge': 'bridge', 'tunnel': 'tunnel', });
lyr_Planfloor_9.set('fieldAliases', {'Id': 'Id', 'Batiment': 'Batiment', 'Etage': 'Etage', });
lyr_Mainofficeetage1Salles_10.set('fieldAliases', {'Id': 'Id', 'Batiment': 'Batiment', 'Etage': 'Etage', 'Bureaux': 'Bureaux', });
lyr_Extincteurs_11.set('fieldAliases', {'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHand': 'EntityHand', 'Text': 'Text', });
lyr_polygone_0.set('fieldImages', {'id': 'TextEdit', });
lyr_Landuse_1.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', });
lyr_batiments_2.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_Roads_3.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Area_4.set('fieldImages', {'id': 'TextEdit', 'insee': 'TextEdit', 'nom': 'TextEdit', 'wikipedia': 'TextEdit', 'surf_ha': 'TextEdit', });
lyr_Boats_5.set('fieldImages', {'Id': 'TextEdit', 'Batiment': 'TextEdit', 'Etage': 'TextEdit', 'Nom': 'TextEdit', });
lyr_Building_6.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'type': 'TextEdit', });
lyr_AOT_7.set('fieldImages', {'Id': 'TextEdit', 'AOT': 'TextEdit', 'Zone': 'TextEdit', });
lyr_Roads_8.set('fieldImages', {'osm_id': 'TextEdit', 'code': 'Range', 'fclass': 'TextEdit', 'name': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'maxspeed': 'Range', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'tunnel': 'TextEdit', });
lyr_Planfloor_9.set('fieldImages', {'Id': 'TextEdit', 'Batiment': 'TextEdit', 'Etage': 'TextEdit', });
lyr_Mainofficeetage1Salles_10.set('fieldImages', {'Id': 'TextEdit', 'Batiment': 'TextEdit', 'Etage': 'TextEdit', 'Bureaux': 'TextEdit', });
lyr_Extincteurs_11.set('fieldImages', {'Layer': 'TextEdit', 'PaperSpace': 'CheckBox', 'SubClasses': 'TextEdit', 'Linetype': 'TextEdit', 'EntityHand': 'TextEdit', 'Text': 'TextEdit', });
lyr_polygone_0.set('fieldLabels', {'id': 'no label', });
lyr_Landuse_1.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', });
lyr_batiments_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_Roads_3.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Area_4.set('fieldLabels', {'id': 'no label', 'insee': 'no label', 'nom': 'no label', 'wikipedia': 'no label', 'surf_ha': 'no label', });
lyr_Boats_5.set('fieldLabels', {'Id': 'no label', 'Batiment': 'no label', 'Etage': 'no label', 'Nom': 'no label', });
lyr_Building_6.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'type': 'no label', });
lyr_AOT_7.set('fieldLabels', {'Id': 'no label', 'AOT': 'no label', 'Zone': 'no label', });
lyr_Roads_8.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'name': 'no label', 'ref': 'no label', 'oneway': 'no label', 'maxspeed': 'no label', 'layer': 'no label', 'bridge': 'no label', 'tunnel': 'no label', });
lyr_Planfloor_9.set('fieldLabels', {'Id': 'no label', 'Batiment': 'no label', 'Etage': 'no label', });
lyr_Mainofficeetage1Salles_10.set('fieldLabels', {'Id': 'no label', 'Batiment': 'no label', 'Etage': 'no label', 'Bureaux': 'no label', });
lyr_Extincteurs_11.set('fieldLabels', {'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHand': 'no label', 'Text': 'no label', });
lyr_Extincteurs_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});