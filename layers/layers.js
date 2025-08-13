var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_eau_1 = new ol.format.GeoJSON();
var features_eau_1 = format_eau_1.readFeatures(json_eau_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_eau_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_eau_1.addFeatures(features_eau_1);
var lyr_eau_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_eau_1, 
                style: style_eau_1,
                popuplayertitle: 'eau',
                interactive: true,
                title: '<img src="styles/legend/eau_1.png" /> eau'
            });
var format_Limite_2 = new ol.format.GeoJSON();
var features_Limite_2 = format_Limite_2.readFeatures(json_Limite_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Limite_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Limite_2.addFeatures(features_Limite_2);
var lyr_Limite_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Limite_2, 
                style: style_Limite_2,
                popuplayertitle: 'Limite',
                interactive: true,
                title: '<img src="styles/legend/Limite_2.png" /> Limite'
            });
var format_Point_3 = new ol.format.GeoJSON();
var features_Point_3 = format_Point_3.readFeatures(json_Point_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Point_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Point_3.addFeatures(features_Point_3);
var lyr_Point_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Point_3, 
                style: style_Point_3,
                popuplayertitle: 'Point',
                interactive: true,
                title: '<img src="styles/legend/Point_3.png" /> Point'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_eau_1.setVisible(true);lyr_Limite_2.setVisible(true);lyr_Point_3.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_eau_1,lyr_Limite_2,lyr_Point_3];
lyr_eau_1.set('fieldAliases', {'ID': 'ID', });
lyr_Limite_2.set('fieldAliases', {'FNODE_': 'FNODE_', 'TNODE_': 'TNODE_', 'LPOLY_': 'LPOLY_', 'RPOLY_': 'RPOLY_', 'LENGTH': 'LENGTH', 'MUNIC_S_': 'MUNIC_S_', 'MUNIC_S_ID': 'MUNIC_S_ID', 'MUS_CO_ASS': 'MUS_CO_ASS', 'MUS_CO_TYP': 'MUS_CO_TYP', 'MUS_DA_MOD': 'MUS_DA_MOD', 'MUS_DA_AJU': 'MUS_DA_AJU', });
lyr_Point_3.set('fieldAliases', {'Identifian': 'Identifian', 'Nom_minist': 'Nom_minist', 'Nombre_sit': 'Nombre_sit', 'Nom_site': 'Nom_site', 'Adresse': 'Adresse', 'Descriptio': 'Descriptio', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Probabilit': 'Probabilit', 'Activite_s': 'Activite_s', 'Eaux_soute': 'Eaux_soute', 'Eaux_surfa': 'Eaux_surfa', 'Sols_conta': 'Sols_conta', 'Sediments_': 'Sediments_', 'Cote_class': 'Cote_class', 'Cote_plani': 'Cote_plani', 'Etat_carac': 'Etat_carac', 'Etat_rehab': 'Etat_rehab', 'Etat_post_': 'Etat_post_', 'Etat_avanc': 'Etat_avanc', 'Niveau_ava': 'Niveau_ava', 'Annee_reha': 'Annee_reha', 'Couts_enco': 'Couts_enco', 'Couts_en_1': 'Couts_en_1', 'Couts_en_2': 'Couts_en_2', 'Couts_en_3': 'Couts_en_3', 'URL': 'URL', });
lyr_eau_1.set('fieldImages', {'ID': 'Range', });
lyr_Limite_2.set('fieldImages', {'FNODE_': 'Range', 'TNODE_': 'Range', 'LPOLY_': 'Range', 'RPOLY_': 'Range', 'LENGTH': 'TextEdit', 'MUNIC_S_': 'Range', 'MUNIC_S_ID': 'Range', 'MUS_CO_ASS': 'TextEdit', 'MUS_CO_TYP': 'TextEdit', 'MUS_DA_MOD': 'DateTime', 'MUS_DA_AJU': 'DateTime', });
lyr_Point_3.set('fieldImages', {'Identifian': 'TextEdit', 'Nom_minist': 'TextEdit', 'Nombre_sit': 'Range', 'Nom_site': 'TextEdit', 'Adresse': 'TextEdit', 'Descriptio': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'Probabilit': 'TextEdit', 'Activite_s': 'TextEdit', 'Eaux_soute': 'TextEdit', 'Eaux_surfa': 'TextEdit', 'Sols_conta': 'TextEdit', 'Sediments_': 'TextEdit', 'Cote_class': 'TextEdit', 'Cote_plani': 'TextEdit', 'Etat_carac': 'TextEdit', 'Etat_rehab': 'TextEdit', 'Etat_post_': 'TextEdit', 'Etat_avanc': 'TextEdit', 'Niveau_ava': 'TextEdit', 'Annee_reha': 'TextEdit', 'Couts_enco': 'TextEdit', 'Couts_en_1': 'Range', 'Couts_en_2': 'Range', 'Couts_en_3': 'TextEdit', 'URL': 'TextEdit', });
lyr_eau_1.set('fieldLabels', {'ID': 'no label', });
lyr_Limite_2.set('fieldLabels', {'FNODE_': 'no label', 'TNODE_': 'no label', 'LPOLY_': 'no label', 'RPOLY_': 'no label', 'LENGTH': 'no label', 'MUNIC_S_': 'no label', 'MUNIC_S_ID': 'no label', 'MUS_CO_ASS': 'no label', 'MUS_CO_TYP': 'no label', 'MUS_DA_MOD': 'no label', 'MUS_DA_AJU': 'no label', });
lyr_Point_3.set('fieldLabels', {'Identifian': 'no label', 'Nom_minist': 'no label', 'Nombre_sit': 'no label', 'Nom_site': 'no label', 'Adresse': 'no label', 'Descriptio': 'no label', 'Longitude': 'no label', 'Latitude': 'no label', 'Probabilit': 'no label', 'Activite_s': 'no label', 'Eaux_soute': 'no label', 'Eaux_surfa': 'no label', 'Sols_conta': 'no label', 'Sediments_': 'no label', 'Cote_class': 'no label', 'Cote_plani': 'no label', 'Etat_carac': 'no label', 'Etat_rehab': 'no label', 'Etat_post_': 'no label', 'Etat_avanc': 'no label', 'Niveau_ava': 'no label', 'Annee_reha': 'no label', 'Couts_enco': 'no label', 'Couts_en_1': 'no label', 'Couts_en_2': 'no label', 'Couts_en_3': 'no label', 'URL': 'no label', });
lyr_Point_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});