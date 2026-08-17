var wms_layers = [];


        var lyr_GoogleSateliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satelite Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_WorldImagery_1 = new ol.layer.Tile({
            'title': 'World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleTerrainHybrid_2 = new ol.layer.Tile({
            'title': 'Google Terrain Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_3 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelite_4 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Sungai_5 = new ol.format.GeoJSON();
var features_Sungai_5 = format_Sungai_5.readFeatures(json_Sungai_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sungai_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sungai_5.addFeatures(features_Sungai_5);
var lyr_Sungai_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sungai_5, 
                style: style_Sungai_5,
                popuplayertitle: 'Sungai',
                interactive: false,
                title: '<img src="styles/legend/Sungai_5.png" /> Sungai'
            });
var format_Jalan_6 = new ol.format.GeoJSON();
var features_Jalan_6 = format_Jalan_6.readFeatures(json_Jalan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_6.addFeatures(features_Jalan_6);
var lyr_Jalan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_6, 
                style: style_Jalan_6,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_6.png" /> Jalan'
            });
var format_AreaLuar_7 = new ol.format.GeoJSON();
var features_AreaLuar_7 = format_AreaLuar_7.readFeatures(json_AreaLuar_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaLuar_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaLuar_7.addFeatures(features_AreaLuar_7);
var lyr_AreaLuar_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaLuar_7, 
                style: style_AreaLuar_7,
                popuplayertitle: 'Area Luar',
                interactive: false,
                title: '<img src="styles/legend/AreaLuar_7.png" /> Area Luar'
            });
var format_BatasDesa_8 = new ol.format.GeoJSON();
var features_BatasDesa_8 = format_BatasDesa_8.readFeatures(json_BatasDesa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasDesa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_8.addFeatures(features_BatasDesa_8);
var lyr_BatasDesa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_8, 
                style: style_BatasDesa_8,
                popuplayertitle: 'Batas Desa',
                interactive: true,
                title: '<img src="styles/legend/BatasDesa_8.png" /> Batas Desa'
            });
var format_BatasKecamatan_9 = new ol.format.GeoJSON();
var features_BatasKecamatan_9 = format_BatasKecamatan_9.readFeatures(json_BatasKecamatan_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKecamatan_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKecamatan_9.addFeatures(features_BatasKecamatan_9);
var lyr_BatasKecamatan_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKecamatan_9, 
                style: style_BatasKecamatan_9,
                popuplayertitle: 'Batas Kecamatan',
                interactive: false,
                title: '<img src="styles/legend/BatasKecamatan_9.png" /> Batas Kecamatan'
            });
var format_BatasKabupaten_10 = new ol.format.GeoJSON();
var features_BatasKabupaten_10 = format_BatasKabupaten_10.readFeatures(json_BatasKabupaten_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKabupaten_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKabupaten_10.addFeatures(features_BatasKabupaten_10);
var lyr_BatasKabupaten_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKabupaten_10, 
                style: style_BatasKabupaten_10,
                popuplayertitle: 'Batas Kabupaten',
                interactive: false,
                title: '<img src="styles/legend/BatasKabupaten_10.png" /> Batas Kabupaten'
            });
var format_BatasProvinsi_11 = new ol.format.GeoJSON();
var features_BatasProvinsi_11 = format_BatasProvinsi_11.readFeatures(json_BatasProvinsi_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasProvinsi_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasProvinsi_11.addFeatures(features_BatasProvinsi_11);
var lyr_BatasProvinsi_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasProvinsi_11, 
                style: style_BatasProvinsi_11,
                popuplayertitle: 'Batas Provinsi',
                interactive: false,
                title: '<img src="styles/legend/BatasProvinsi_11.png" /> Batas Provinsi'
            });
var format_TitikPentingDesa_12 = new ol.format.GeoJSON();
var features_TitikPentingDesa_12 = format_TitikPentingDesa_12.readFeatures(json_TitikPentingDesa_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TitikPentingDesa_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TitikPentingDesa_12.addFeatures(features_TitikPentingDesa_12);
var lyr_TitikPentingDesa_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TitikPentingDesa_12, 
                style: style_TitikPentingDesa_12,
                popuplayertitle: 'Titik Penting Desa',
                interactive: true,
    title: 'Titik Penting Desa<br />\
    <img src="styles/legend/TitikPentingDesa_12_0.png" /> Balai Desa<br />\
    <img src="styles/legend/TitikPentingDesa_12_1.png" /> Balai Kampung<br />\
    <img src="styles/legend/TitikPentingDesa_12_2.png" /> Jembatan Ciberong<br />\
    <img src="styles/legend/TitikPentingDesa_12_3.png" /> Lapangan<br />\
    <img src="styles/legend/TitikPentingDesa_12_4.png" /> Masjid Al Barokah<br />\
    <img src="styles/legend/TitikPentingDesa_12_5.png" /> PKD<br />\
    <img src="styles/legend/TitikPentingDesa_12_6.png" /> SDN Cisalak 01<br />\
    <img src="styles/legend/TitikPentingDesa_12_7.png" /> SDN Cisalak 02<br />\
    <img src="styles/legend/TitikPentingDesa_12_8.png" /> SDN Cisalak 03<br />\
    <img src="styles/legend/TitikPentingDesa_12_9.png" /> SMK YPIA Cimanggu<br />\
    <img src="styles/legend/TitikPentingDesa_12_10.png" /> SMP PGRI 18 Cimanggu<br />\
    <img src="styles/legend/TitikPentingDesa_12_11.png" /> TPU Pagergunung<br />' });

lyr_GoogleSateliteHybrid_0.setVisible(true);lyr_WorldImagery_1.setVisible(true);lyr_GoogleTerrainHybrid_2.setVisible(true);lyr_OpenStreetMap_3.setVisible(true);lyr_GoogleSatelite_4.setVisible(true);lyr_Sungai_5.setVisible(true);lyr_Jalan_6.setVisible(true);lyr_AreaLuar_7.setVisible(true);lyr_BatasDesa_8.setVisible(true);lyr_BatasKecamatan_9.setVisible(true);lyr_BatasKabupaten_10.setVisible(true);lyr_BatasProvinsi_11.setVisible(true);lyr_TitikPentingDesa_12.setVisible(true);
var layersList = [lyr_GoogleSateliteHybrid_0,lyr_WorldImagery_1,lyr_GoogleTerrainHybrid_2,lyr_OpenStreetMap_3,lyr_GoogleSatelite_4,lyr_Sungai_5,lyr_Jalan_6,lyr_AreaLuar_7,lyr_BatasDesa_8,lyr_BatasKecamatan_9,lyr_BatasKabupaten_10,lyr_BatasProvinsi_11,lyr_TitikPentingDesa_12];
lyr_Sungai_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'surface': 'surface', 'smoothness': 'smoothness', 'import': 'import', 'layer': 'layer', 'bridge': 'bridge', 'highway': 'highway', 'width': 'width', 'waterway': 'waterway', 'tunnel': 'tunnel', 'name': 'name', });
lyr_Jalan_6.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'surface': 'surface', 'smoothness': 'smoothness', 'import': 'import', 'layer': 'layer', 'bridge': 'bridge', 'highway': 'highway', 'width': 'width', 'waterway': 'waterway', 'tunnel': 'tunnel', 'name': 'name', });
lyr_AreaLuar_7.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasDesa_8.set('fieldAliases', {'fid': 'fid', 'NAMOBJ': 'NAMOBJ', 'METADATA': 'METADATA', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'UUPP': 'UUPP', });
lyr_BatasKecamatan_9.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_BatasKabupaten_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_BatasProvinsi_11.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'LUAS': 'LUAS', });
lyr_TitikPentingDesa_12.set('fieldAliases', {'fid': 'fid', 'Lokasi': 'Lokasi', 'Foto': 'Foto', });
lyr_Sungai_5.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'surface': '', 'smoothness': '', 'import': '', 'layer': '', 'bridge': '', 'highway': '', 'width': '', 'waterway': '', 'tunnel': '', 'name': '', });
lyr_Jalan_6.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'surface': '', 'smoothness': '', 'import': '', 'layer': '', 'bridge': '', 'highway': '', 'width': '', 'waterway': '', 'tunnel': '', 'name': '', });
lyr_AreaLuar_7.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasDesa_8.set('fieldImages', {'fid': '', 'NAMOBJ': '', 'METADATA': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'UUPP': '', });
lyr_BatasKecamatan_9.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_BatasKabupaten_10.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_BatasProvinsi_11.set('fieldImages', {'fid': '', 'OBJECTID': '', 'NAMOBJ': '', 'FCODE': '', 'REMARK': '', 'METADATA': '', 'SRS_ID': '', 'KDBBPS': '', 'KDCBPS': '', 'KDCPUM': '', 'KDEBPS': '', 'KDEPUM': '', 'KDPBPS': '', 'KDPKAB': '', 'KDPPUM': '', 'LUASWH': '', 'TIPADM': '', 'WADMKC': '', 'WADMKD': '', 'WADMKK': '', 'WADMPR': '', 'WIADKC': '', 'WIADKK': '', 'WIADPR': '', 'WIADKD': '', 'UUPP': '', 'LUAS': '', });
lyr_TitikPentingDesa_12.set('fieldImages', {'fid': 'TextEdit', 'Lokasi': 'TextEdit', 'Foto': 'ExternalResource', });
lyr_Sungai_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'surface': 'no label', 'smoothness': 'no label', 'import': 'no label', 'layer': 'no label', 'bridge': 'no label', 'highway': 'no label', 'width': 'no label', 'waterway': 'no label', 'tunnel': 'no label', 'name': 'no label', });
lyr_Jalan_6.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'surface': 'no label', 'smoothness': 'no label', 'import': 'no label', 'layer': 'no label', 'bridge': 'no label', 'highway': 'no label', 'width': 'no label', 'waterway': 'no label', 'tunnel': 'no label', 'name': 'no label', });
lyr_AreaLuar_7.set('fieldLabels', {'fid': 'no label', 'NAMOBJ': 'no label', 'METADATA': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'UUPP': 'no label', });
lyr_BatasDesa_8.set('fieldLabels', {'fid': 'hidden field', 'NAMOBJ': 'hidden field', 'METADATA': 'hidden field', 'WADMKC': 'inline label - visible with data', 'WADMKD': 'inline label - visible with data', 'WADMKK': 'inline label - visible with data', 'WADMPR': 'inline label - visible with data', 'UUPP': 'hidden field', });
lyr_BatasKecamatan_9.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_BatasKabupaten_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_BatasProvinsi_11.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'LUAS': 'no label', });
lyr_TitikPentingDesa_12.set('fieldLabels', {'fid': 'hidden field', 'Lokasi': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_TitikPentingDesa_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});