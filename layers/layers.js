var wms_layers = [];

var format_Wawtown_0 = new ol.format.GeoJSON();
var features_Wawtown_0 = format_Wawtown_0.readFeatures(json_Wawtown_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Wawtown_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Wawtown_0.addFeatures(features_Wawtown_0);
var lyr_Wawtown_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Wawtown_0, 
                style: style_Wawtown_0,
                popuplayertitle: 'Waw town',
                interactive: true,
                title: '<img src="styles/legend/Wawtown_0.png" /> Waw town'
            });
var format_WaterwaysofWaw_1 = new ol.format.GeoJSON();
var features_WaterwaysofWaw_1 = format_WaterwaysofWaw_1.readFeatures(json_WaterwaysofWaw_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WaterwaysofWaw_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WaterwaysofWaw_1.addFeatures(features_WaterwaysofWaw_1);
var lyr_WaterwaysofWaw_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WaterwaysofWaw_1, 
                style: style_WaterwaysofWaw_1,
                popuplayertitle: 'Waterways of Waw',
                interactive: true,
                title: '<img src="styles/legend/WaterwaysofWaw_1.png" /> Waterways of Waw'
            });
var format_Waw_town_roads_line_2 = new ol.format.GeoJSON();
var features_Waw_town_roads_line_2 = format_Waw_town_roads_line_2.readFeatures(json_Waw_town_roads_line_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Waw_town_roads_line_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waw_town_roads_line_2.addFeatures(features_Waw_town_roads_line_2);
var lyr_Waw_town_roads_line_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waw_town_roads_line_2, 
                style: style_Waw_town_roads_line_2,
                popuplayertitle: 'Waw_town_roads_line',
                interactive: true,
                title: '<img src="styles/legend/Waw_town_roads_line_2.png" /> Waw_town_roads_line'
            });

lyr_Wawtown_0.setVisible(true);lyr_WaterwaysofWaw_1.setVisible(true);lyr_Waw_town_roads_line_2.setVisible(true);
var layersList = [lyr_Wawtown_0,lyr_WaterwaysofWaw_1,lyr_Waw_town_roads_line_2];
lyr_Wawtown_0.set('fieldAliases', {'ST': 'ST', 'ST_PCODE': 'ST_PCODE', 'DT': 'DT', 'DT_PCODE': 'DT_PCODE', 'TS': 'TS', 'TS_PCODE': 'TS_PCODE', 'VT': 'VT', 'VT_PCODE': 'VT_PCODE', 'VT_MMR': 'VT_MMR', 'SELF_ADMIN': 'SELF_ADMIN', 'SUB_TS': 'SUB_TS', 'Remark': 'Remark', 'Pcode_V': 'Pcode_V', });
lyr_WaterwaysofWaw_1.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'uid': 'uid', 'user': 'user', 'timestamp': 'timestamp', 'waterway': 'waterway', 'name': 'name', });
lyr_Waw_town_roads_line_2.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'uid': 'uid', 'user': 'user', 'timestamp': 'timestamp', 'smoothness': 'smoothness', 'railway': 'railway', 'layer': 'layer', 'highway': 'highway', 'bridge': 'bridge', 'width': 'width', 'tunnel': 'tunnel', 'name': 'name', 'oneway': 'oneway', 'surface': 'surface', });
lyr_Wawtown_0.set('fieldImages', {'ST': 'TextEdit', 'ST_PCODE': 'TextEdit', 'DT': 'TextEdit', 'DT_PCODE': 'TextEdit', 'TS': 'TextEdit', 'TS_PCODE': 'TextEdit', 'VT': 'TextEdit', 'VT_PCODE': 'TextEdit', 'VT_MMR': 'TextEdit', 'SELF_ADMIN': 'TextEdit', 'SUB_TS': 'TextEdit', 'Remark': 'TextEdit', 'Pcode_V': 'TextEdit', });
lyr_WaterwaysofWaw_1.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'uid': 'Range', 'user': 'TextEdit', 'timestamp': 'DateTime', 'waterway': 'TextEdit', 'name': 'TextEdit', });
lyr_Waw_town_roads_line_2.set('fieldImages', {'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'uid': 'Range', 'user': 'TextEdit', 'timestamp': 'DateTime', 'smoothness': 'TextEdit', 'railway': 'TextEdit', 'layer': 'TextEdit', 'highway': 'TextEdit', 'bridge': 'TextEdit', 'width': 'TextEdit', 'tunnel': 'TextEdit', 'name': 'TextEdit', 'oneway': 'TextEdit', 'surface': 'TextEdit', });
lyr_Wawtown_0.set('fieldLabels', {'ST': 'no label', 'ST_PCODE': 'no label', 'DT': 'no label', 'DT_PCODE': 'no label', 'TS': 'no label', 'TS_PCODE': 'no label', 'VT': 'no label', 'VT_PCODE': 'no label', 'VT_MMR': 'no label', 'SELF_ADMIN': 'no label', 'SUB_TS': 'no label', 'Remark': 'no label', 'Pcode_V': 'no label', });
lyr_WaterwaysofWaw_1.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'uid': 'no label', 'user': 'no label', 'timestamp': 'no label', 'waterway': 'no label', 'name': 'no label', });
lyr_Waw_town_roads_line_2.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'uid': 'no label', 'user': 'no label', 'timestamp': 'no label', 'smoothness': 'no label', 'railway': 'no label', 'layer': 'no label', 'highway': 'no label', 'bridge': 'no label', 'width': 'no label', 'tunnel': 'no label', 'name': 'no label', 'oneway': 'no label', 'surface': 'no label', });
lyr_Waw_town_roads_line_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});