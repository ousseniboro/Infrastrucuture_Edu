var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_dgot11_1 = new ol.format.GeoJSON();
var features_dgot11_1 = format_dgot11_1.readFeatures(json_dgot11_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dgot11_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dgot11_1.addFeatures(features_dgot11_1);
var lyr_dgot11_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dgot11_1, 
                style: style_dgot11_1,
                popuplayertitle: 'dgot1 (1)',
                interactive: true,
    title: 'dgot1 (1)<br />\
    <img src="styles/legend/dgot11_1_0.png" /> Bon<br />\
    <img src="styles/legend/dgot11_1_1.png" /> Défectueux<br />\
    <img src="styles/legend/dgot11_1_2.png" /> Moyen<br />\
    <img src="styles/legend/dgot11_1_3.png" /> Publique<br />' });

lyr_communes_bf_0.setVisible(true);lyr_dgot11_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_dgot11_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'ind_nb_points_eau': 'ind_nb_points_eau', 'ind_menages_2025_fictif': 'ind_menages_2025_fictif', });
lyr_dgot11_1.set('fieldAliases', {'Région': 'Région', 'province': 'province', 'Région_1': 'Région_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Précision': 'Précision', 'Sources financement': 'Sources financement', 'Disponibilité électricité': 'Disponibilité électricité', 'Disponibilité eau potable': 'Disponibilité eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'ind_nb_points_eau': 'Range', 'ind_menages_2025_fictif': 'Range', });
lyr_dgot11_1.set('fieldImages', {'Région': 'TextEdit', 'province': 'TextEdit', 'Région_1': 'TextEdit', 'Commune': 'TextEdit', 'Arrondissement': 'TextEdit', 'Villages': 'TextEdit', 'Nom de Infrastructures': 'TextEdit', 'Nom complet de l\'infrastructure': 'TextEdit', 'Categorie Infrastructure': 'TextEdit', 'Etat infrastructure': 'TextEdit', 'Accessibilite physique': 'TextEdit', 'Fonctionnalite': 'TextEdit', 'Materiaux_construction': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Précision': 'TextEdit', 'Sources financement': 'TextEdit', 'Disponibilité électricité': 'TextEdit', 'Disponibilité eau potable': 'TextEdit', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'inline label - always visible', 'code_com': 'inline label - always visible', 'nom': 'inline label - always visible', 'province': 'inline label - always visible', 'ind_nb_points_eau': 'inline label - always visible', 'ind_menages_2025_fictif': 'inline label - always visible', });
lyr_dgot11_1.set('fieldLabels', {'Région': 'inline label - always visible', 'province': 'inline label - always visible', 'Région_1': 'inline label - always visible', 'Commune': 'inline label - always visible', 'Arrondissement': 'inline label - always visible', 'Villages': 'inline label - always visible', 'Nom de Infrastructures': 'inline label - always visible', 'Nom complet de l\'infrastructure': 'inline label - always visible', 'Categorie Infrastructure': 'inline label - always visible', 'Etat infrastructure': 'inline label - always visible', 'Accessibilite physique': 'inline label - always visible', 'Fonctionnalite': 'inline label - always visible', 'Materiaux_construction': 'inline label - always visible', 'Latitude': 'inline label - always visible', 'Longitude': 'inline label - always visible', 'Altitude': 'inline label - always visible', 'Précision': 'inline label - always visible', 'Sources financement': 'inline label - always visible', 'Disponibilité électricité': 'inline label - always visible', 'Disponibilité eau potable': 'inline label - always visible', });
lyr_dgot11_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});