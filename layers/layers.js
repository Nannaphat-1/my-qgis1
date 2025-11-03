var wms_layers = [];

var format_Layer1_0 = new ol.format.GeoJSON();
var features_Layer1_0 = format_Layer1_0.readFeatures(json_Layer1_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Layer1_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Layer1_0.addFeatures(features_Layer1_0);
var lyr_Layer1_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Layer1_0, 
                style: style_Layer1_0,
                popuplayertitle: 'ฝน Layer 1',
                interactive: true,
                title: '<img src="styles/legend/Layer1_0.png" /> ฝน Layer 1'
            });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

lyr_Layer1_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);
var layersList = [lyr_Layer1_0,lyr_OpenStreetMap_1,lyr_OpenStreetMap_2];
lyr_Layer1_0.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Layer1_0.set('fieldImages', {'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Layer1_0.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Layer1_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});