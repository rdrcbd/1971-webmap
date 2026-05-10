var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_s1_1 = new ol.format.GeoJSON();
var features_s1_1 = format_s1_1.readFeatures(json_s1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s1_1.addFeatures(features_s1_1);
var lyr_s1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s1_1, 
                style: style_s1_1,
                popuplayertitle: 's1',
                interactive: true,
                title: '<img src="styles/legend/s1_1.png" /> s1'
            });
var format_s2_2 = new ol.format.GeoJSON();
var features_s2_2 = format_s2_2.readFeatures(json_s2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s2_2.addFeatures(features_s2_2);
var lyr_s2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s2_2, 
                style: style_s2_2,
                popuplayertitle: 's2',
                interactive: true,
                title: '<img src="styles/legend/s2_2.png" /> s2'
            });
var format_s3_3 = new ol.format.GeoJSON();
var features_s3_3 = format_s3_3.readFeatures(json_s3_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s3_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s3_3.addFeatures(features_s3_3);
var lyr_s3_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s3_3, 
                style: style_s3_3,
                popuplayertitle: 's3',
                interactive: true,
                title: '<img src="styles/legend/s3_3.png" /> s3'
            });
var format_s4_4 = new ol.format.GeoJSON();
var features_s4_4 = format_s4_4.readFeatures(json_s4_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s4_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s4_4.addFeatures(features_s4_4);
var lyr_s4_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s4_4, 
                style: style_s4_4,
                popuplayertitle: 's4',
                interactive: true,
                title: '<img src="styles/legend/s4_4.png" /> s4'
            });
var format_s5_5 = new ol.format.GeoJSON();
var features_s5_5 = format_s5_5.readFeatures(json_s5_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s5_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s5_5.addFeatures(features_s5_5);
var lyr_s5_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s5_5, 
                style: style_s5_5,
                popuplayertitle: 's5',
                interactive: true,
                title: '<img src="styles/legend/s5_5.png" /> s5'
            });
var format_s6_6 = new ol.format.GeoJSON();
var features_s6_6 = format_s6_6.readFeatures(json_s6_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s6_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s6_6.addFeatures(features_s6_6);
var lyr_s6_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s6_6, 
                style: style_s6_6,
                popuplayertitle: 's6',
                interactive: true,
                title: '<img src="styles/legend/s6_6.png" /> s6'
            });
var format_s7_7 = new ol.format.GeoJSON();
var features_s7_7 = format_s7_7.readFeatures(json_s7_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s7_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s7_7.addFeatures(features_s7_7);
var lyr_s7_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s7_7, 
                style: style_s7_7,
                popuplayertitle: 's7',
                interactive: true,
                title: '<img src="styles/legend/s7_7.png" /> s7'
            });
var format_s8_8 = new ol.format.GeoJSON();
var features_s8_8 = format_s8_8.readFeatures(json_s8_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s8_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s8_8.addFeatures(features_s8_8);
var lyr_s8_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s8_8, 
                style: style_s8_8,
                popuplayertitle: 's8',
                interactive: true,
                title: '<img src="styles/legend/s8_8.png" /> s8'
            });
var format_s9_9 = new ol.format.GeoJSON();
var features_s9_9 = format_s9_9.readFeatures(json_s9_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s9_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s9_9.addFeatures(features_s9_9);
var lyr_s9_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s9_9, 
                style: style_s9_9,
                popuplayertitle: 's9',
                interactive: true,
                title: '<img src="styles/legend/s9_9.png" /> s9'
            });
var format_s11_10 = new ol.format.GeoJSON();
var features_s11_10 = format_s11_10.readFeatures(json_s11_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_s11_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_s11_10.addFeatures(features_s11_10);
var lyr_s11_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_s11_10, 
                style: style_s11_10,
                popuplayertitle: 's11',
                interactive: true,
                title: '<img src="styles/legend/s11_10.png" /> s11'
            });
var format_Sector11_11 = new ol.format.GeoJSON();
var features_Sector11_11 = format_Sector11_11.readFeatures(json_Sector11_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector11_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector11_11.addFeatures(features_Sector11_11);
var lyr_Sector11_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector11_11, 
                style: style_Sector11_11,
                popuplayertitle: 'Sector11',
                interactive: true,
                title: '<img src="styles/legend/Sector11_11.png" /> Sector11'
            });
var format_Sector9_12 = new ol.format.GeoJSON();
var features_Sector9_12 = format_Sector9_12.readFeatures(json_Sector9_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector9_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector9_12.addFeatures(features_Sector9_12);
var lyr_Sector9_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector9_12, 
                style: style_Sector9_12,
                popuplayertitle: 'Sector9',
                interactive: true,
                title: '<img src="styles/legend/Sector9_12.png" /> Sector9'
            });
var format_Sector8_13 = new ol.format.GeoJSON();
var features_Sector8_13 = format_Sector8_13.readFeatures(json_Sector8_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector8_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector8_13.addFeatures(features_Sector8_13);
var lyr_Sector8_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector8_13, 
                style: style_Sector8_13,
                popuplayertitle: 'Sector8',
                interactive: true,
                title: '<img src="styles/legend/Sector8_13.png" /> Sector8'
            });
var format_Sector7_14 = new ol.format.GeoJSON();
var features_Sector7_14 = format_Sector7_14.readFeatures(json_Sector7_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector7_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector7_14.addFeatures(features_Sector7_14);
var lyr_Sector7_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector7_14, 
                style: style_Sector7_14,
                popuplayertitle: 'Sector7',
                interactive: true,
                title: '<img src="styles/legend/Sector7_14.png" /> Sector7'
            });
var format_Sector6_15 = new ol.format.GeoJSON();
var features_Sector6_15 = format_Sector6_15.readFeatures(json_Sector6_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector6_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector6_15.addFeatures(features_Sector6_15);
var lyr_Sector6_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector6_15, 
                style: style_Sector6_15,
                popuplayertitle: 'Sector6',
                interactive: true,
                title: '<img src="styles/legend/Sector6_15.png" /> Sector6'
            });
var format_Sector5_16 = new ol.format.GeoJSON();
var features_Sector5_16 = format_Sector5_16.readFeatures(json_Sector5_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector5_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector5_16.addFeatures(features_Sector5_16);
var lyr_Sector5_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector5_16, 
                style: style_Sector5_16,
                popuplayertitle: 'Sector5',
                interactive: true,
                title: '<img src="styles/legend/Sector5_16.png" /> Sector5'
            });
var format_sector4_17 = new ol.format.GeoJSON();
var features_sector4_17 = format_sector4_17.readFeatures(json_sector4_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector4_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector4_17.addFeatures(features_sector4_17);
var lyr_sector4_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector4_17, 
                style: style_sector4_17,
                popuplayertitle: 'sector4',
                interactive: true,
                title: '<img src="styles/legend/sector4_17.png" /> sector4'
            });
var format_Sector3_18 = new ol.format.GeoJSON();
var features_Sector3_18 = format_Sector3_18.readFeatures(json_Sector3_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector3_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector3_18.addFeatures(features_Sector3_18);
var lyr_Sector3_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector3_18, 
                style: style_Sector3_18,
                popuplayertitle: 'Sector3',
                interactive: true,
                title: '<img src="styles/legend/Sector3_18.png" /> Sector3'
            });
var format_Sector2_19 = new ol.format.GeoJSON();
var features_Sector2_19 = format_Sector2_19.readFeatures(json_Sector2_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector2_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector2_19.addFeatures(features_Sector2_19);
var lyr_Sector2_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector2_19, 
                style: style_Sector2_19,
                popuplayertitle: 'Sector2',
                interactive: true,
                title: '<img src="styles/legend/Sector2_19.png" /> Sector2'
            });
var format_Sector1_20 = new ol.format.GeoJSON();
var features_Sector1_20 = format_Sector1_20.readFeatures(json_Sector1_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sector1_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sector1_20.addFeatures(features_Sector1_20);
var lyr_Sector1_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sector1_20, 
                style: style_Sector1_20,
                popuplayertitle: 'Sector1',
                interactive: true,
                title: '<img src="styles/legend/Sector1_20.png" /> Sector1'
            });
var group_Sector1 = new ol.layer.Group({
                                layers: [lyr_Sector1_20,],
                                fold: 'open',
                                title: 'Sector 1'});
var group_Sector2 = new ol.layer.Group({
                                layers: [lyr_Sector2_19,],
                                fold: 'open',
                                title: 'Sector 2'});
var group_Sector3 = new ol.layer.Group({
                                layers: [lyr_Sector3_18,],
                                fold: 'open',
                                title: 'Sector3'});
var group_Sector4 = new ol.layer.Group({
                                layers: [lyr_sector4_17,],
                                fold: 'open',
                                title: 'Sector4'});
var group_Sector5 = new ol.layer.Group({
                                layers: [lyr_Sector5_16,],
                                fold: 'open',
                                title: 'Sector 5'});
var group_Sector6 = new ol.layer.Group({
                                layers: [lyr_Sector6_15,],
                                fold: 'open',
                                title: 'Sector 6'});
var group_Sector7 = new ol.layer.Group({
                                layers: [lyr_Sector7_14,],
                                fold: 'open',
                                title: 'Sector7'});
var group_Sector8 = new ol.layer.Group({
                                layers: [lyr_Sector8_13,],
                                fold: 'open',
                                title: 'Sector8'});
var group_Sector9 = new ol.layer.Group({
                                layers: [lyr_Sector9_12,],
                                fold: 'open',
                                title: 'Sector9'});
var group_Sector11 = new ol.layer.Group({
                                layers: [lyr_Sector11_11,],
                                fold: 'open',
                                title: 'Sector11'});

lyr_OSMStandard_0.setVisible(true);lyr_s1_1.setVisible(true);lyr_s2_2.setVisible(true);lyr_s3_3.setVisible(true);lyr_s4_4.setVisible(true);lyr_s5_5.setVisible(true);lyr_s6_6.setVisible(true);lyr_s7_7.setVisible(true);lyr_s8_8.setVisible(true);lyr_s9_9.setVisible(true);lyr_s11_10.setVisible(true);lyr_Sector11_11.setVisible(true);lyr_Sector9_12.setVisible(true);lyr_Sector8_13.setVisible(true);lyr_Sector7_14.setVisible(true);lyr_Sector6_15.setVisible(true);lyr_Sector5_16.setVisible(true);lyr_sector4_17.setVisible(true);lyr_Sector3_18.setVisible(true);lyr_Sector2_19.setVisible(true);lyr_Sector1_20.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_s1_1,lyr_s2_2,lyr_s3_3,lyr_s4_4,lyr_s5_5,lyr_s6_6,lyr_s7_7,lyr_s8_8,lyr_s9_9,lyr_s11_10,group_Sector11,group_Sector9,group_Sector8,group_Sector7,group_Sector6,group_Sector5,group_Sector4,group_Sector3,group_Sector2,group_Sector1];
lyr_s1_1.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s2_2.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s3_3.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s4_4.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s5_5.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s6_6.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s7_7.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s8_8.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s9_9.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_s11_10.set('fieldAliases', {'Dist_name': 'Dist_name', });
lyr_Sector11_11.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector9_12.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector8_13.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector7_14.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector6_15.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector5_16.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_sector4_17.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector3_18.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector2_19.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_Sector1_20.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'Image': 'Image', 'Operation': 'Operation', });
lyr_s1_1.set('fieldImages', {'Dist_name': '', });
lyr_s2_2.set('fieldImages', {'Dist_name': '', });
lyr_s3_3.set('fieldImages', {'Dist_name': '', });
lyr_s4_4.set('fieldImages', {'Dist_name': '', });
lyr_s5_5.set('fieldImages', {'Dist_name': '', });
lyr_s6_6.set('fieldImages', {'Dist_name': '', });
lyr_s7_7.set('fieldImages', {'Dist_name': '', });
lyr_s8_8.set('fieldImages', {'Dist_name': '', });
lyr_s9_9.set('fieldImages', {'Dist_name': '', });
lyr_s11_10.set('fieldImages', {'Dist_name': '', });
lyr_Sector11_11.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector9_12.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector8_13.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector7_14.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector6_15.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector5_16.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_sector4_17.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector3_18.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_Sector2_19.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': '', });
lyr_Sector1_20.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', 'Image': 'ExternalResource', 'Operation': 'TextEdit', });
lyr_s1_1.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s2_2.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s3_3.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s4_4.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s5_5.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s6_6.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s7_7.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s8_8.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s9_9.set('fieldLabels', {'Dist_name': 'no label', });
lyr_s11_10.set('fieldLabels', {'Dist_name': 'no label', });
lyr_Sector11_11.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector9_12.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector8_13.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector7_14.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector6_15.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector5_16.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_sector4_17.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector3_18.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector2_19.set('fieldLabels', {'id': 'hidden field', 'Name': 'no label', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector1_20.set('fieldLabels', {'id': 'hidden field', 'Name': 'inline label - always visible', 'descriptio': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMo': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'no label', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'Image': 'inline label - always visible', 'Operation': 'inline label - always visible', });
lyr_Sector1_20.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});