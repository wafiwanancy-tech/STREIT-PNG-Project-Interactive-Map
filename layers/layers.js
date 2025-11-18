ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([140.595237, -5.224629, 145.194487, -2.386794]);
var wms_layers = [];


        var lyr_GoogleTerrain_0 = new ol.layer.Tile({
            'title': 'Google Terrain',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_2 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_EastSepikProvince_3 = new ol.format.GeoJSON();
var features_EastSepikProvince_3 = format_EastSepikProvince_3.readFeatures(json_EastSepikProvince_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_EastSepikProvince_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EastSepikProvince_3.addFeatures(features_EastSepikProvince_3);
var lyr_EastSepikProvince_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EastSepikProvince_3, 
                style: style_EastSepikProvince_3,
                popuplayertitle: 'East Sepik Province',
                interactive: true,
                title: '<img src="styles/legend/EastSepikProvince_3.png" /> East Sepik Province'
            });
var format_SandaunProvince_4 = new ol.format.GeoJSON();
var features_SandaunProvince_4 = format_SandaunProvince_4.readFeatures(json_SandaunProvince_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SandaunProvince_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SandaunProvince_4.addFeatures(features_SandaunProvince_4);
var lyr_SandaunProvince_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SandaunProvince_4, 
                style: style_SandaunProvince_4,
                popuplayertitle: 'Sandaun Province',
                interactive: true,
                title: '<img src="styles/legend/SandaunProvince_4.png" /> Sandaun Province'
            });
var format_Major_Rivers_5 = new ol.format.GeoJSON();
var features_Major_Rivers_5 = format_Major_Rivers_5.readFeatures(json_Major_Rivers_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Major_Rivers_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Major_Rivers_5.addFeatures(features_Major_Rivers_5);
var lyr_Major_Rivers_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Major_Rivers_5, 
                style: style_Major_Rivers_5,
                popuplayertitle: 'Major_Rivers',
                interactive: true,
                title: '<img src="styles/legend/Major_Rivers_5.png" /> Major_Rivers'
            });
var format_River_6 = new ol.format.GeoJSON();
var features_River_6 = format_River_6.readFeatures(json_River_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_River_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_River_6.addFeatures(features_River_6);
var lyr_River_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_River_6, 
                style: style_River_6,
                popuplayertitle: 'River',
                interactive: true,
                title: '<img src="styles/legend/River_6.png" /> River'
            });
var format_Waterways_STREIT_7 = new ol.format.GeoJSON();
var features_Waterways_STREIT_7 = format_Waterways_STREIT_7.readFeatures(json_Waterways_STREIT_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Waterways_STREIT_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Waterways_STREIT_7.addFeatures(features_Waterways_STREIT_7);
var lyr_Waterways_STREIT_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Waterways_STREIT_7, 
                style: style_Waterways_STREIT_7,
                popuplayertitle: 'Waterways_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Waterways_STREIT_7.png" /> Waterways_STREIT'
            });
var format_SiteVisits_Evaluation_8 = new ol.format.GeoJSON();
var features_SiteVisits_Evaluation_8 = format_SiteVisits_Evaluation_8.readFeatures(json_SiteVisits_Evaluation_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_SiteVisits_Evaluation_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SiteVisits_Evaluation_8.addFeatures(features_SiteVisits_Evaluation_8);
cluster_SiteVisits_Evaluation_8 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_SiteVisits_Evaluation_8
});
var lyr_SiteVisits_Evaluation_8 = new ol.layer.Vector({
                declutter: false,
                source:cluster_SiteVisits_Evaluation_8, 
                style: style_SiteVisits_Evaluation_8,
                popuplayertitle: 'Site Visits_Evaluation',
                interactive: true,
                title: '<img src="styles/legend/SiteVisits_Evaluation_8.png" /> Site Visits_Evaluation'
            });
var format_Roads_STREIT_9 = new ol.format.GeoJSON();
var features_Roads_STREIT_9 = format_Roads_STREIT_9.readFeatures(json_Roads_STREIT_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Roads_STREIT_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Roads_STREIT_9.addFeatures(features_Roads_STREIT_9);
var lyr_Roads_STREIT_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Roads_STREIT_9, 
                style: style_Roads_STREIT_9,
                popuplayertitle: 'Roads_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Roads_STREIT_9.png" /> Roads_STREIT'
            });
var format_Road_PNG_10 = new ol.format.GeoJSON();
var features_Road_PNG_10 = format_Road_PNG_10.readFeatures(json_Road_PNG_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Road_PNG_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Road_PNG_10.addFeatures(features_Road_PNG_10);
var lyr_Road_PNG_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Road_PNG_10, 
                style: style_Road_PNG_10,
                popuplayertitle: 'Road_PNG',
                interactive: true,
                title: '<img src="styles/legend/Road_PNG_10.png" /> Road_PNG'
            });
var format_Airstrips_STREIT_11 = new ol.format.GeoJSON();
var features_Airstrips_STREIT_11 = format_Airstrips_STREIT_11.readFeatures(json_Airstrips_STREIT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Airstrips_STREIT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Airstrips_STREIT_11.addFeatures(features_Airstrips_STREIT_11);
var lyr_Airstrips_STREIT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Airstrips_STREIT_11, 
                style: style_Airstrips_STREIT_11,
                popuplayertitle: 'Airstrips_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Airstrips_STREIT_11.png" /> Airstrips_STREIT'
            });
var format_Resource_Centers_STREIT_12 = new ol.format.GeoJSON();
var features_Resource_Centers_STREIT_12 = format_Resource_Centers_STREIT_12.readFeatures(json_Resource_Centers_STREIT_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Resource_Centers_STREIT_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Resource_Centers_STREIT_12.addFeatures(features_Resource_Centers_STREIT_12);
var lyr_Resource_Centers_STREIT_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Resource_Centers_STREIT_12, 
                style: style_Resource_Centers_STREIT_12,
                popuplayertitle: 'Resource_Centers_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Resource_Centers_STREIT_12.png" /> Resource_Centers_STREIT'
            });
var format_Bank_Access_Points_STREIT_13 = new ol.format.GeoJSON();
var features_Bank_Access_Points_STREIT_13 = format_Bank_Access_Points_STREIT_13.readFeatures(json_Bank_Access_Points_STREIT_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Bank_Access_Points_STREIT_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bank_Access_Points_STREIT_13.addFeatures(features_Bank_Access_Points_STREIT_13);
var lyr_Bank_Access_Points_STREIT_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bank_Access_Points_STREIT_13, 
                style: style_Bank_Access_Points_STREIT_13,
                popuplayertitle: 'Bank_Access_Points_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Bank_Access_Points_STREIT_13.png" /> Bank_Access_Points_STREIT'
            });
var format_Cocoa_Nurseries_STREIT_14 = new ol.format.GeoJSON();
var features_Cocoa_Nurseries_STREIT_14 = format_Cocoa_Nurseries_STREIT_14.readFeatures(json_Cocoa_Nurseries_STREIT_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Cocoa_Nurseries_STREIT_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cocoa_Nurseries_STREIT_14.addFeatures(features_Cocoa_Nurseries_STREIT_14);
var lyr_Cocoa_Nurseries_STREIT_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cocoa_Nurseries_STREIT_14, 
                style: style_Cocoa_Nurseries_STREIT_14,
                popuplayertitle: 'Cocoa_Nurseries_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Cocoa_Nurseries_STREIT_14.png" /> Cocoa_Nurseries_STREIT'
            });
var format_Fishery_Groups_STREIT_15 = new ol.format.GeoJSON();
var features_Fishery_Groups_STREIT_15 = format_Fishery_Groups_STREIT_15.readFeatures(json_Fishery_Groups_STREIT_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Fishery_Groups_STREIT_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fishery_Groups_STREIT_15.addFeatures(features_Fishery_Groups_STREIT_15);
var lyr_Fishery_Groups_STREIT_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Fishery_Groups_STREIT_15, 
                style: style_Fishery_Groups_STREIT_15,
                popuplayertitle: 'Fishery_Groups_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Fishery_Groups_STREIT_15.png" /> Fishery_Groups_STREIT'
            });
var format_Solar_Systems_STREIT_16 = new ol.format.GeoJSON();
var features_Solar_Systems_STREIT_16 = format_Solar_Systems_STREIT_16.readFeatures(json_Solar_Systems_STREIT_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Solar_Systems_STREIT_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Solar_Systems_STREIT_16.addFeatures(features_Solar_Systems_STREIT_16);
var lyr_Solar_Systems_STREIT_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Solar_Systems_STREIT_16, 
                style: style_Solar_Systems_STREIT_16,
                popuplayertitle: 'Solar_Systems_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Solar_Systems_STREIT_16.png" /> Solar_Systems_STREIT'
            });
var format_Vanilla_Groups_STREIT_17 = new ol.format.GeoJSON();
var features_Vanilla_Groups_STREIT_17 = format_Vanilla_Groups_STREIT_17.readFeatures(json_Vanilla_Groups_STREIT_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Vanilla_Groups_STREIT_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vanilla_Groups_STREIT_17.addFeatures(features_Vanilla_Groups_STREIT_17);
var lyr_Vanilla_Groups_STREIT_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vanilla_Groups_STREIT_17, 
                style: style_Vanilla_Groups_STREIT_17,
                popuplayertitle: 'Vanilla_Groups_STREIT',
                interactive: true,
                title: '<img src="styles/legend/Vanilla_Groups_STREIT_17.png" /> Vanilla_Groups_STREIT'
            });

lyr_GoogleTerrain_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_OpenStreetMap_2.setVisible(true);lyr_EastSepikProvince_3.setVisible(true);lyr_SandaunProvince_4.setVisible(true);lyr_Major_Rivers_5.setVisible(true);lyr_River_6.setVisible(true);lyr_Waterways_STREIT_7.setVisible(true);lyr_SiteVisits_Evaluation_8.setVisible(true);lyr_Roads_STREIT_9.setVisible(true);lyr_Road_PNG_10.setVisible(true);lyr_Airstrips_STREIT_11.setVisible(true);lyr_Resource_Centers_STREIT_12.setVisible(true);lyr_Bank_Access_Points_STREIT_13.setVisible(true);lyr_Cocoa_Nurseries_STREIT_14.setVisible(true);lyr_Fishery_Groups_STREIT_15.setVisible(true);lyr_Solar_Systems_STREIT_16.setVisible(true);lyr_Vanilla_Groups_STREIT_17.setVisible(true);
var layersList = [lyr_GoogleTerrain_0,lyr_GoogleHybrid_1,lyr_OpenStreetMap_2,lyr_EastSepikProvince_3,lyr_SandaunProvince_4,lyr_Major_Rivers_5,lyr_River_6,lyr_Waterways_STREIT_7,lyr_SiteVisits_Evaluation_8,lyr_Roads_STREIT_9,lyr_Road_PNG_10,lyr_Airstrips_STREIT_11,lyr_Resource_Centers_STREIT_12,lyr_Bank_Access_Points_STREIT_13,lyr_Cocoa_Nurseries_STREIT_14,lyr_Fishery_Groups_STREIT_15,lyr_Solar_Systems_STREIT_16,lyr_Vanilla_Groups_STREIT_17];
lyr_EastSepikProvince_3.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Area': 'Area', 'Geocode': 'Geocode', 'Totpop': 'Totpop', 'Totmal': 'Totmal', 'Totfem': 'Totfem', 'Pop_0': 'Pop_0', 'Mal_0': 'Mal_0', 'Fem_0': 'Fem_0', 'Pop_0to4': 'Pop_0to4', 'Mal_0to4': 'Mal_0to4', 'Fem_0to4': 'Fem_0to4', 'Pop_5to8': 'Pop_5to8', 'Mal_5to8': 'Mal_5to8', 'Fem_5to8': 'Fem_5to8', 'Pop_9to14': 'Pop_9to14', 'Mal_9to14': 'Mal_9to14', 'Fem_9to14': 'Fem_9to14', 'Pop_10to19': 'Pop_10to19', 'Mal_10to19': 'Mal_10to19', 'Fem_10to19': 'Fem_10to19', 'Pop_15to19': 'Pop_15to19', 'Mal_15to19': 'Mal_15to19', 'Fem_15to19': 'Fem_15to19', 'Pop_15to49': 'Pop_15to49', 'Mal_15to49': 'Mal_15to49', 'Fem_15to49': 'Fem_15to49', 'Citpop': 'Citpop', 'Citmal': 'Citmal', 'Citfem': 'Citfem', 'Sratio_tot': 'Sratio_tot', 'Sratio_cit': 'Sratio_cit', 'Citpop18': 'Citpop18', 'Citmal18': 'Citmal18', 'Citfem18': 'Citfem18', 'Citpercent': 'Citpercent', 'Density': 'Density', 'Reghh': 'Reghh', 'Cithh': 'Cithh', 'Hhsize': 'Hhsize', 'Howner': 'Howner', 'Traddwel': 'Traddwel', 'Hagric': 'Hagric', 'Hfoodgrow': 'Hfoodgrow', 'Hincome': 'Hincome', 'Hfoodsell': 'Hfoodsell', 'Pop0_14': 'Pop0_14', 'Mal0_14': 'Mal0_14', 'Fem0_14': 'Fem0_14', 'Pop65ov': 'Pop65ov', 'Mal65ov': 'Mal65ov', 'Fem65ov': 'Fem65ov', 'Depratio': 'Depratio', 'Totmedian': 'Totmedian', 'Malmedian': 'Malmedian', 'Femmedian': 'Femmedian', 'Totmarried': 'Totmarried', 'Malmarried': 'Malmarried', 'Femmarried': 'Femmarried', 'Tot_smam': 'Tot_smam', 'Mal_smam': 'Mal_smam', 'Fem_smam': 'Fem_smam', 'Malhead': 'Malhead', 'Femhead': 'Femhead', 'T_migrant': 'T_migrant', 'M_migrant': 'M_migrant', 'F_migrant': 'F_migrant', 'T_provmig': 'T_provmig', 'M_provmig': 'M_provmig', 'F_provmig': 'F_provmig', 'T_attend': 'T_attend', 'M_attend': 'M_attend', 'F_attend': 'F_attend', 'T618_att': 'T618_att', 'M618_att': 'M618_att', 'F618_att': 'F618_att', 'T10_att': 'T10_att', 'M10_att': 'M10_att', 'F10_att': 'F10_att', 'T_grad6': 'T_grad6', 'M_grad6': 'M_grad6', 'F_grad6': 'F_grad6', 'T_grad10': 'T_grad10', 'M_grad10': 'M_grad10', 'F_grad10': 'F_grad10', 'T_qual': 'T_qual', 'M_qual': 'M_qual', 'F_qual': 'F_qual', 'T_literate': 'T_literate', 'M_literate': 'M_literate', 'F_literate': 'F_literate', 'Totactive': 'Totactive', 'Malactive': 'Malactive', 'Femactive': 'Femactive', 'Totemploy': 'Totemploy', 'Malemploy': 'Malemploy', 'Fememploy': 'Fememploy', 'T_educind': 'T_educind', 'M_educind': 'M_educind', 'F_educind': 'F_educind', 'T_medind': 'T_medind', 'M_medind': 'M_medind', 'F_medind': 'F_medind', });
lyr_SandaunProvince_4.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Area': 'Area', 'Geocode': 'Geocode', 'Totpop': 'Totpop', 'Totmal': 'Totmal', 'Totfem': 'Totfem', 'Pop_0': 'Pop_0', 'Mal_0': 'Mal_0', 'Fem_0': 'Fem_0', 'Pop_0to4': 'Pop_0to4', 'Mal_0to4': 'Mal_0to4', 'Fem_0to4': 'Fem_0to4', 'Pop_5to8': 'Pop_5to8', 'Mal_5to8': 'Mal_5to8', 'Fem_5to8': 'Fem_5to8', 'Pop_9to14': 'Pop_9to14', 'Mal_9to14': 'Mal_9to14', 'Fem_9to14': 'Fem_9to14', 'Pop_10to19': 'Pop_10to19', 'Mal_10to19': 'Mal_10to19', 'Fem_10to19': 'Fem_10to19', 'Pop_15to19': 'Pop_15to19', 'Mal_15to19': 'Mal_15to19', 'Fem_15to19': 'Fem_15to19', 'Pop_15to49': 'Pop_15to49', 'Mal_15to49': 'Mal_15to49', 'Fem_15to49': 'Fem_15to49', 'Citpop': 'Citpop', 'Citmal': 'Citmal', 'Citfem': 'Citfem', 'Sratio_tot': 'Sratio_tot', 'Sratio_cit': 'Sratio_cit', 'Citpop18': 'Citpop18', 'Citmal18': 'Citmal18', 'Citfem18': 'Citfem18', 'Citpercent': 'Citpercent', 'Density': 'Density', 'Reghh': 'Reghh', 'Cithh': 'Cithh', 'Hhsize': 'Hhsize', 'Howner': 'Howner', 'Traddwel': 'Traddwel', 'Hagric': 'Hagric', 'Hfoodgrow': 'Hfoodgrow', 'Hincome': 'Hincome', 'Hfoodsell': 'Hfoodsell', 'Pop0_14': 'Pop0_14', 'Mal0_14': 'Mal0_14', 'Fem0_14': 'Fem0_14', 'Pop65ov': 'Pop65ov', 'Mal65ov': 'Mal65ov', 'Fem65ov': 'Fem65ov', 'Depratio': 'Depratio', 'Totmedian': 'Totmedian', 'Malmedian': 'Malmedian', 'Femmedian': 'Femmedian', 'Totmarried': 'Totmarried', 'Malmarried': 'Malmarried', 'Femmarried': 'Femmarried', 'Tot_smam': 'Tot_smam', 'Mal_smam': 'Mal_smam', 'Fem_smam': 'Fem_smam', 'Malhead': 'Malhead', 'Femhead': 'Femhead', 'T_migrant': 'T_migrant', 'M_migrant': 'M_migrant', 'F_migrant': 'F_migrant', 'T_provmig': 'T_provmig', 'M_provmig': 'M_provmig', 'F_provmig': 'F_provmig', 'T_attend': 'T_attend', 'M_attend': 'M_attend', 'F_attend': 'F_attend', 'T618_att': 'T618_att', 'M618_att': 'M618_att', 'F618_att': 'F618_att', 'T10_att': 'T10_att', 'M10_att': 'M10_att', 'F10_att': 'F10_att', 'T_grad6': 'T_grad6', 'M_grad6': 'M_grad6', 'F_grad6': 'F_grad6', 'T_grad10': 'T_grad10', 'M_grad10': 'M_grad10', 'F_grad10': 'F_grad10', 'T_qual': 'T_qual', 'M_qual': 'M_qual', 'F_qual': 'F_qual', 'T_literate': 'T_literate', 'M_literate': 'M_literate', 'F_literate': 'F_literate', 'Totactive': 'Totactive', 'Malactive': 'Malactive', 'Femactive': 'Femactive', 'Totemploy': 'Totemploy', 'Malemploy': 'Malemploy', 'Fememploy': 'Fememploy', 'T_educind': 'T_educind', 'M_educind': 'M_educind', 'F_educind': 'F_educind', 'T_medind': 'T_medind', 'M_medind': 'M_medind', 'F_medind': 'F_medind', });
lyr_Major_Rivers_5.set('fieldAliases', {'IGDS_CLASS': 'IGDS_CLASS', 'IGDS_COLOR': 'IGDS_COLOR', 'GROUP': 'GROUP', 'IGDS_STYLE': 'IGDS_STYLE', 'WEIGHT': 'WEIGHT', });
lyr_River_6.set('fieldAliases', {'IGDS_CLASS': 'IGDS_CLASS', 'IGDS_COLOR': 'IGDS_COLOR', 'GROUP': 'GROUP', 'IGDS_STYLE': 'IGDS_STYLE', 'WEIGHT': 'WEIGHT', });
lyr_Waterways_STREIT_7.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Length': 'Length', 'Villages': 'Villages', 'Wards': 'Wards', 'LLG': 'LLG', 'District': 'District', 'Impact Pop': 'Impact Pop', 'Tools Dis?': 'Tools Dis?', 'Ward Man': 'Ward Man', 'Contact': 'Contact', 'Time 1': 'Time 1', 'Fare 1': 'Fare 1', 'Time 2': 'Time 2', 'Fare 2': 'Fare 2', 'Time 3': 'Time 3', 'Fare 3': 'Fare 3', });
lyr_SiteVisits_Evaluation_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'Agency': 'Agency', 'Type': 'Type', 'Date': 'Date', 'Remarks': 'Remarks', });
lyr_Roads_STREIT_9.set('fieldAliases', {'Id': 'Id', 'Name': 'Name', 'Length': 'Length', 'Y_min': 'Y_min', 'Type': 'Type', 'RMG Member': 'RMG Member', 'Contractor': 'Contractor', 'Status': 'Status', 'Imp Wards': 'Imp Wards', 'Imp HH': 'Imp HH', 'Imp Pop': 'Imp Pop', });
lyr_Road_PNG_10.set('fieldAliases', {'ROAD_NAME': 'ROAD_NAME', 'SURFACE': 'SURFACE', 'CONDITION': 'CONDITION', 'TYPE': 'TYPE', 'GPS_TIME': 'GPS_TIME', 'DATAFILE': 'DATAFILE', 'GPS_LENGTH': 'GPS_LENGTH', });
lyr_Airstrips_STREIT_11.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAME': 'NAME', 'TYPE': 'TYPE', 'CLASS': 'CLASS', 'RUNWAY_DIM': 'RUNWAY_DIM', 'STOPWY_DIM': 'STOPWY_DIM', 'CLERWY_DIM': 'CLERWY_DIM', 'STRIP_DIM': 'STRIP_DIM', 'SLOPE': 'SLOPE', 'RUN_SURF': 'RUN_SURF', 'STOP_SURF': 'STOP_SURF', 'ADMIN_AUTH': 'ADMIN_AUTH', 'STATUS': 'STATUS', 'DISTRICT': 'DISTRICT', 'NAME_1': 'NAME_1', });
lyr_Resource_Centers_STREIT_12.set('fieldAliases', {'Name': 'Name', 'X': 'X', 'Y': 'Y', });
lyr_Bank_Access_Points_STREIT_13.set('fieldAliases', {'Name': 'Name', 'Sno': 'Sno', 'Province': 'Province', 'District': 'District', 'LLG': 'LLG', 'Ward': 'Ward', 'Village': 'Village', 'GPS___X': 'GPS___X', 'GPS___Y': 'GPS___Y', 'Contact__': 'Contact__', 'Service_Pr': 'Service_Pr', 'X': 'X', 'Y': 'Y', 'Service Pr': 'Service Pr', 'Contact_Pe': 'Contact_Pe', 'Contact Pe': 'Contact Pe', });
lyr_Cocoa_Nurseries_STREIT_14.set('fieldAliases', {'Name': 'Name', 'Photo_of_N': 'Photo_of_N', 'Photo_of_1': 'Photo_of_1', 'Province': 'Province', 'District': 'District', 'LLGs': 'LLGs', 'Ward_Numbe': 'Ward_Numbe', 'Village_Na': 'Village_Na', '_GPS_readi': '_GPS_readi', '_GPS_rea_1': '_GPS_rea_1', 'cluster_gr': 'cluster_gr', 'name_Group': 'name_Group', 'seedlings_': 'seedlings_', 'Who_develo': 'Who_develo', 'If_other__': 'If_other__', 'any_fee': 'any_fee', 'supported_': 'supported_', 'If_others_': 'If_others_', 'location': 'location', 'covered': 'covered', 'water': 'water', 'before_thi': 'before_thi', 'Bud_Stick': 'Bud_Stick', 'budders': 'budders', 'Labour': 'Labour', 'polybags': 'polybags', 'budding_ta': 'budding_ta', 'Seedlings': 'Seedlings', 'types_of_s': 'types_of_s', 'age_seedli': 'age_seedli', 'size_seedl': 'size_seedl', 'condition': 'condition', 'training': 'training', 'Name_train': 'Name_train', 'received_a': 'received_a', 'index': 'index', 'Photo of N': 'Photo of N', 'Ward Numbe': 'Ward Numbe', 'Village Na': 'Village Na', 'latitude': 'latitude', 'longitude': 'longitude', 'cluster gr': 'cluster gr', 'name Group': 'name Group', 'seedling_1': 'seedling_1', 'Who develo': 'Who develo', 'any fee': 'any fee', 'supported': 'supported', 'before thi': 'before thi', 'Bud Stick': 'Bud Stick', 'budding ta': 'budding ta', 'types of s': 'types of s', 'age seedli': 'age seedli', 'size seedl': 'size seedl', 'Name train': 'Name train', 'received a': 'received a', 'seedling_2': 'seedling_2', 'seedling_3': 'seedling_3', 'If_Others': 'If_Others', 'If Others': 'If Others', 'Farmer_Ben': 'Farmer_Ben', 'Farmer_B_1': 'Farmer_B_1', 'Who_deve_1': 'Who_deve_1', 'URL': 'URL', 'Farmer Ben': 'Farmer Ben', 'Who deve_1': 'Who deve_1', });
lyr_Fishery_Groups_STREIT_15.set('fieldAliases', {'Name': 'Name', 'MSMEID': 'MSMEID', 'GPS_X': 'GPS_X', 'GPS_Y': 'GPS_Y', 'LLG': 'LLG', 'Village': 'Village', 'Ward': 'Ward', 'TypeSME': 'TypeSME', 'ContactPer': 'ContactPer', 'ContactNum': 'ContactNum', 'TotalMembe': 'TotalMembe', 'IPAReg': 'IPAReg', 'IRCReg': 'IRCReg', 'BankAccoun': 'BankAccoun', 'FAOReg': 'FAOReg', 'X': 'X', 'Y': 'Y', 'Remarks': 'Remarks', });
lyr_Solar_Systems_STREIT_16.set('fieldAliases', {'Name': 'Name', 'Site__': 'Site__', 'Province': 'Province', 'District': 'District', 'LLG': 'LLG', 'X': 'X', 'Y': 'Y', });
lyr_Vanilla_Groups_STREIT_17.set('fieldAliases', {'Name': 'Name', 'SMEID': 'SMEID', 'MSMEID': 'MSMEID', 'GPS_X': 'GPS_X', 'GPS_Y': 'GPS_Y', 'District': 'District', 'LLG': 'LLG', 'President': 'President', 'PContactNo': 'PContactNo', 'NameSME': 'NameSME', 'Category': 'Category', 'ResPerson': 'ResPerson', 'Men': 'Men', 'Women': 'Women', 'Youth': 'Youth', 'No_': 'No_', 'X': 'X', 'Y': 'Y', 'Ward_No': 'Ward_No', 'Ward No': 'Ward No', });
lyr_EastSepikProvince_3.set('fieldImages', {'Id': 'TextEdit', 'Name': 'TextEdit', 'Area': 'TextEdit', 'Geocode': 'TextEdit', 'Totpop': 'Range', 'Totmal': 'Range', 'Totfem': 'Range', 'Pop_0': 'Range', 'Mal_0': 'Range', 'Fem_0': 'Range', 'Pop_0to4': 'Range', 'Mal_0to4': 'Range', 'Fem_0to4': 'Range', 'Pop_5to8': 'Range', 'Mal_5to8': 'Range', 'Fem_5to8': 'Range', 'Pop_9to14': 'Range', 'Mal_9to14': 'Range', 'Fem_9to14': 'Range', 'Pop_10to19': 'Range', 'Mal_10to19': 'Range', 'Fem_10to19': 'Range', 'Pop_15to19': 'Range', 'Mal_15to19': 'Range', 'Fem_15to19': 'Range', 'Pop_15to49': 'Range', 'Mal_15to49': 'Range', 'Fem_15to49': 'Range', 'Citpop': 'Range', 'Citmal': 'Range', 'Citfem': 'Range', 'Sratio_tot': 'TextEdit', 'Sratio_cit': 'TextEdit', 'Citpop18': 'Range', 'Citmal18': 'Range', 'Citfem18': 'Range', 'Citpercent': 'TextEdit', 'Density': 'TextEdit', 'Reghh': 'Range', 'Cithh': 'Range', 'Hhsize': 'TextEdit', 'Howner': 'TextEdit', 'Traddwel': 'TextEdit', 'Hagric': 'TextEdit', 'Hfoodgrow': 'TextEdit', 'Hincome': 'TextEdit', 'Hfoodsell': 'TextEdit', 'Pop0_14': 'TextEdit', 'Mal0_14': 'TextEdit', 'Fem0_14': 'TextEdit', 'Pop65ov': 'TextEdit', 'Mal65ov': 'TextEdit', 'Fem65ov': 'TextEdit', 'Depratio': 'TextEdit', 'Totmedian': 'TextEdit', 'Malmedian': 'TextEdit', 'Femmedian': 'TextEdit', 'Totmarried': 'TextEdit', 'Malmarried': 'TextEdit', 'Femmarried': 'TextEdit', 'Tot_smam': 'TextEdit', 'Mal_smam': 'TextEdit', 'Fem_smam': 'TextEdit', 'Malhead': 'TextEdit', 'Femhead': 'TextEdit', 'T_migrant': 'TextEdit', 'M_migrant': 'TextEdit', 'F_migrant': 'TextEdit', 'T_provmig': 'TextEdit', 'M_provmig': 'TextEdit', 'F_provmig': 'TextEdit', 'T_attend': 'TextEdit', 'M_attend': 'TextEdit', 'F_attend': 'TextEdit', 'T618_att': 'TextEdit', 'M618_att': 'TextEdit', 'F618_att': 'TextEdit', 'T10_att': 'TextEdit', 'M10_att': 'TextEdit', 'F10_att': 'TextEdit', 'T_grad6': 'TextEdit', 'M_grad6': 'TextEdit', 'F_grad6': 'TextEdit', 'T_grad10': 'TextEdit', 'M_grad10': 'TextEdit', 'F_grad10': 'TextEdit', 'T_qual': 'TextEdit', 'M_qual': 'TextEdit', 'F_qual': 'TextEdit', 'T_literate': 'TextEdit', 'M_literate': 'TextEdit', 'F_literate': 'TextEdit', 'Totactive': 'TextEdit', 'Malactive': 'TextEdit', 'Femactive': 'TextEdit', 'Totemploy': 'TextEdit', 'Malemploy': 'TextEdit', 'Fememploy': 'TextEdit', 'T_educind': 'TextEdit', 'M_educind': 'TextEdit', 'F_educind': 'TextEdit', 'T_medind': 'TextEdit', 'M_medind': 'TextEdit', 'F_medind': 'TextEdit', });
lyr_SandaunProvince_4.set('fieldImages', {'Id': 'TextEdit', 'Name': 'TextEdit', 'Area': 'TextEdit', 'Geocode': 'TextEdit', 'Totpop': 'Range', 'Totmal': 'Range', 'Totfem': 'Range', 'Pop_0': 'Range', 'Mal_0': 'Range', 'Fem_0': 'Range', 'Pop_0to4': 'Range', 'Mal_0to4': 'Range', 'Fem_0to4': 'Range', 'Pop_5to8': 'Range', 'Mal_5to8': 'Range', 'Fem_5to8': 'Range', 'Pop_9to14': 'Range', 'Mal_9to14': 'Range', 'Fem_9to14': 'Range', 'Pop_10to19': 'Range', 'Mal_10to19': 'Range', 'Fem_10to19': 'Range', 'Pop_15to19': 'Range', 'Mal_15to19': 'Range', 'Fem_15to19': 'Range', 'Pop_15to49': 'Range', 'Mal_15to49': 'Range', 'Fem_15to49': 'Range', 'Citpop': 'Range', 'Citmal': 'Range', 'Citfem': 'Range', 'Sratio_tot': 'TextEdit', 'Sratio_cit': 'TextEdit', 'Citpop18': 'Range', 'Citmal18': 'Range', 'Citfem18': 'Range', 'Citpercent': 'TextEdit', 'Density': 'TextEdit', 'Reghh': 'Range', 'Cithh': 'Range', 'Hhsize': 'TextEdit', 'Howner': 'TextEdit', 'Traddwel': 'TextEdit', 'Hagric': 'TextEdit', 'Hfoodgrow': 'TextEdit', 'Hincome': 'TextEdit', 'Hfoodsell': 'TextEdit', 'Pop0_14': 'TextEdit', 'Mal0_14': 'TextEdit', 'Fem0_14': 'TextEdit', 'Pop65ov': 'TextEdit', 'Mal65ov': 'TextEdit', 'Fem65ov': 'TextEdit', 'Depratio': 'TextEdit', 'Totmedian': 'TextEdit', 'Malmedian': 'TextEdit', 'Femmedian': 'TextEdit', 'Totmarried': 'TextEdit', 'Malmarried': 'TextEdit', 'Femmarried': 'TextEdit', 'Tot_smam': 'TextEdit', 'Mal_smam': 'TextEdit', 'Fem_smam': 'TextEdit', 'Malhead': 'TextEdit', 'Femhead': 'TextEdit', 'T_migrant': 'TextEdit', 'M_migrant': 'TextEdit', 'F_migrant': 'TextEdit', 'T_provmig': 'TextEdit', 'M_provmig': 'TextEdit', 'F_provmig': 'TextEdit', 'T_attend': 'TextEdit', 'M_attend': 'TextEdit', 'F_attend': 'TextEdit', 'T618_att': 'TextEdit', 'M618_att': 'TextEdit', 'F618_att': 'TextEdit', 'T10_att': 'TextEdit', 'M10_att': 'TextEdit', 'F10_att': 'TextEdit', 'T_grad6': 'TextEdit', 'M_grad6': 'TextEdit', 'F_grad6': 'TextEdit', 'T_grad10': 'TextEdit', 'M_grad10': 'TextEdit', 'F_grad10': 'TextEdit', 'T_qual': 'TextEdit', 'M_qual': 'TextEdit', 'F_qual': 'TextEdit', 'T_literate': 'TextEdit', 'M_literate': 'TextEdit', 'F_literate': 'TextEdit', 'Totactive': 'TextEdit', 'Malactive': 'TextEdit', 'Femactive': 'TextEdit', 'Totemploy': 'TextEdit', 'Malemploy': 'TextEdit', 'Fememploy': 'TextEdit', 'T_educind': 'TextEdit', 'M_educind': 'TextEdit', 'F_educind': 'TextEdit', 'T_medind': 'TextEdit', 'M_medind': 'TextEdit', 'F_medind': 'TextEdit', });
lyr_Major_Rivers_5.set('fieldImages', {'IGDS_CLASS': 'Range', 'IGDS_COLOR': 'Range', 'GROUP': 'Range', 'IGDS_STYLE': 'Range', 'WEIGHT': 'Range', });
lyr_River_6.set('fieldImages', {'IGDS_CLASS': 'Range', 'IGDS_COLOR': 'Range', 'GROUP': 'Range', 'IGDS_STYLE': 'Range', 'WEIGHT': 'Range', });
lyr_Waterways_STREIT_7.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Length': 'TextEdit', 'Villages': 'TextEdit', 'Wards': 'TextEdit', 'LLG': 'TextEdit', 'District': 'TextEdit', 'Impact Pop': 'TextEdit', 'Tools Dis?': 'TextEdit', 'Ward Man': 'TextEdit', 'Contact': 'TextEdit', 'Time 1': '', 'Fare 1': '', 'Time 2': '', 'Fare 2': '', 'Time 3': '', 'Fare 3': '', });
lyr_SiteVisits_Evaluation_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'Agency': 'TextEdit', 'Type': 'TextEdit', 'Date': 'DateTime', 'Remarks': 'TextEdit', });
lyr_Roads_STREIT_9.set('fieldImages', {'Id': 'Range', 'Name': 'TextEdit', 'Length': 'TextEdit', 'Y_min': 'TextEdit', 'Type': 'TextEdit', 'RMG Member': 'TextEdit', 'Contractor': 'TextEdit', 'Status': 'TextEdit', 'Imp Wards': 'TextEdit', 'Imp HH': 'TextEdit', 'Imp Pop': 'TextEdit', });
lyr_Road_PNG_10.set('fieldImages', {'ROAD_NAME': 'TextEdit', 'SURFACE': 'TextEdit', 'CONDITION': 'TextEdit', 'TYPE': 'TextEdit', 'GPS_TIME': 'TextEdit', 'DATAFILE': 'TextEdit', 'GPS_LENGTH': 'TextEdit', });
lyr_Airstrips_STREIT_11.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAME': 'TextEdit', 'TYPE': 'TextEdit', 'CLASS': 'TextEdit', 'RUNWAY_DIM': 'TextEdit', 'STOPWY_DIM': 'TextEdit', 'CLERWY_DIM': 'TextEdit', 'STRIP_DIM': 'TextEdit', 'SLOPE': 'TextEdit', 'RUN_SURF': 'TextEdit', 'STOP_SURF': 'TextEdit', 'ADMIN_AUTH': 'TextEdit', 'STATUS': 'TextEdit', 'DISTRICT': 'TextEdit', 'NAME_1': 'TextEdit', });
lyr_Resource_Centers_STREIT_12.set('fieldImages', {'Name': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Bank_Access_Points_STREIT_13.set('fieldImages', {'Name': 'TextEdit', 'Sno': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'Ward': 'TextEdit', 'Village': 'TextEdit', 'GPS___X': 'TextEdit', 'GPS___Y': 'TextEdit', 'Contact__': 'TextEdit', 'Service_Pr': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Service Pr': 'TextEdit', 'Contact_Pe': 'TextEdit', 'Contact Pe': 'TextEdit', });
lyr_Cocoa_Nurseries_STREIT_14.set('fieldImages', {'Name': 'TextEdit', 'Photo_of_N': 'TextEdit', 'Photo_of_1': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLGs': 'TextEdit', 'Ward_Numbe': 'TextEdit', 'Village_Na': 'TextEdit', '_GPS_readi': 'TextEdit', '_GPS_rea_1': 'TextEdit', 'cluster_gr': 'Range', 'name_Group': 'TextEdit', 'seedlings_': 'TextEdit', 'Who_develo': 'TextEdit', 'If_other__': 'TextEdit', 'any_fee': 'Range', 'supported_': 'TextEdit', 'If_others_': 'TextEdit', 'location': 'TextEdit', 'covered': 'TextEdit', 'water': 'Range', 'before_thi': 'Range', 'Bud_Stick': 'TextEdit', 'budders': 'TextEdit', 'Labour': 'TextEdit', 'polybags': 'TextEdit', 'budding_ta': 'TextEdit', 'Seedlings': 'TextEdit', 'types_of_s': 'TextEdit', 'age_seedli': 'TextEdit', 'size_seedl': 'TextEdit', 'condition': 'TextEdit', 'training': 'Range', 'Name_train': 'TextEdit', 'received_a': 'TextEdit', 'index': 'TextEdit', 'Photo of N': 'TextEdit', 'Ward Numbe': 'Range', 'Village Na': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'cluster gr': 'Range', 'name Group': 'TextEdit', 'seedling_1': 'Range', 'Who develo': 'TextEdit', 'any fee': 'Range', 'supported': 'TextEdit', 'before thi': 'Range', 'Bud Stick': 'TextEdit', 'budding ta': 'Range', 'types of s': 'TextEdit', 'age seedli': 'TextEdit', 'size seedl': 'TextEdit', 'Name train': 'TextEdit', 'received a': 'TextEdit', 'seedling_2': 'TextEdit', 'seedling_3': 'Range', 'If_Others': 'TextEdit', 'If Others': 'TextEdit', 'Farmer_Ben': 'TextEdit', 'Farmer_B_1': 'TextEdit', 'Who_deve_1': 'TextEdit', 'URL': 'TextEdit', 'Farmer Ben': 'TextEdit', 'Who deve_1': 'TextEdit', });
lyr_Fishery_Groups_STREIT_15.set('fieldImages', {'Name': 'TextEdit', 'MSMEID': 'TextEdit', 'GPS_X': 'TextEdit', 'GPS_Y': 'TextEdit', 'LLG': 'TextEdit', 'Village': 'TextEdit', 'Ward': 'TextEdit', 'TypeSME': 'TextEdit', 'ContactPer': 'TextEdit', 'ContactNum': 'TextEdit', 'TotalMembe': 'TextEdit', 'IPAReg': 'TextEdit', 'IRCReg': 'TextEdit', 'BankAccoun': 'TextEdit', 'FAOReg': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Remarks': 'TextEdit', });
lyr_Solar_Systems_STREIT_16.set('fieldImages', {'Name': 'TextEdit', 'Site__': 'TextEdit', 'Province': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_Vanilla_Groups_STREIT_17.set('fieldImages', {'Name': 'TextEdit', 'SMEID': 'TextEdit', 'MSMEID': 'TextEdit', 'GPS_X': 'TextEdit', 'GPS_Y': 'TextEdit', 'District': 'TextEdit', 'LLG': 'TextEdit', 'President': 'TextEdit', 'PContactNo': 'TextEdit', 'NameSME': 'TextEdit', 'Category': 'TextEdit', 'ResPerson': 'TextEdit', 'Men': 'TextEdit', 'Women': 'TextEdit', 'Youth': 'TextEdit', 'No_': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Ward_No': 'TextEdit', 'Ward No': 'TextEdit', });
lyr_EastSepikProvince_3.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Area': 'header label - always visible', 'Geocode': 'header label - always visible', 'Totpop': 'header label - always visible', 'Totmal': 'header label - always visible', 'Totfem': 'header label - always visible', 'Pop_0': 'header label - always visible', 'Mal_0': 'header label - always visible', 'Fem_0': 'header label - always visible', 'Pop_0to4': 'header label - always visible', 'Mal_0to4': 'header label - always visible', 'Fem_0to4': 'header label - always visible', 'Pop_5to8': 'header label - always visible', 'Mal_5to8': 'header label - always visible', 'Fem_5to8': 'header label - always visible', 'Pop_9to14': 'header label - always visible', 'Mal_9to14': 'header label - always visible', 'Fem_9to14': 'header label - always visible', 'Pop_10to19': 'header label - always visible', 'Mal_10to19': 'header label - always visible', 'Fem_10to19': 'header label - always visible', 'Pop_15to19': 'header label - always visible', 'Mal_15to19': 'header label - always visible', 'Fem_15to19': 'header label - always visible', 'Pop_15to49': 'header label - always visible', 'Mal_15to49': 'header label - always visible', 'Fem_15to49': 'header label - always visible', 'Citpop': 'header label - always visible', 'Citmal': 'header label - always visible', 'Citfem': 'header label - always visible', 'Sratio_tot': 'header label - always visible', 'Sratio_cit': 'header label - always visible', 'Citpop18': 'header label - always visible', 'Citmal18': 'header label - always visible', 'Citfem18': 'header label - always visible', 'Citpercent': 'header label - always visible', 'Density': 'header label - always visible', 'Reghh': 'header label - always visible', 'Cithh': 'header label - always visible', 'Hhsize': 'header label - always visible', 'Howner': 'header label - always visible', 'Traddwel': 'header label - always visible', 'Hagric': 'header label - always visible', 'Hfoodgrow': 'header label - always visible', 'Hincome': 'header label - always visible', 'Hfoodsell': 'header label - always visible', 'Pop0_14': 'header label - always visible', 'Mal0_14': 'header label - always visible', 'Fem0_14': 'header label - always visible', 'Pop65ov': 'header label - always visible', 'Mal65ov': 'header label - always visible', 'Fem65ov': 'header label - always visible', 'Depratio': 'header label - always visible', 'Totmedian': 'header label - always visible', 'Malmedian': 'header label - always visible', 'Femmedian': 'header label - always visible', 'Totmarried': 'header label - always visible', 'Malmarried': 'header label - always visible', 'Femmarried': 'header label - always visible', 'Tot_smam': 'header label - always visible', 'Mal_smam': 'header label - always visible', 'Fem_smam': 'header label - always visible', 'Malhead': 'header label - always visible', 'Femhead': 'header label - always visible', 'T_migrant': 'header label - always visible', 'M_migrant': 'header label - always visible', 'F_migrant': 'header label - always visible', 'T_provmig': 'header label - always visible', 'M_provmig': 'header label - always visible', 'F_provmig': 'header label - always visible', 'T_attend': 'header label - always visible', 'M_attend': 'header label - always visible', 'F_attend': 'header label - always visible', 'T618_att': 'header label - always visible', 'M618_att': 'header label - always visible', 'F618_att': 'header label - always visible', 'T10_att': 'header label - always visible', 'M10_att': 'header label - always visible', 'F10_att': 'header label - always visible', 'T_grad6': 'header label - always visible', 'M_grad6': 'header label - always visible', 'F_grad6': 'header label - always visible', 'T_grad10': 'header label - always visible', 'M_grad10': 'header label - always visible', 'F_grad10': 'header label - always visible', 'T_qual': 'header label - always visible', 'M_qual': 'header label - always visible', 'F_qual': 'header label - always visible', 'T_literate': 'header label - always visible', 'M_literate': 'header label - always visible', 'F_literate': 'header label - always visible', 'Totactive': 'header label - always visible', 'Malactive': 'header label - always visible', 'Femactive': 'header label - always visible', 'Totemploy': 'header label - always visible', 'Malemploy': 'header label - always visible', 'Fememploy': 'header label - always visible', 'T_educind': 'header label - always visible', 'M_educind': 'header label - always visible', 'F_educind': 'header label - always visible', 'T_medind': 'header label - always visible', 'M_medind': 'header label - always visible', 'F_medind': 'header label - always visible', });
lyr_SandaunProvince_4.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Area': 'header label - always visible', 'Geocode': 'header label - always visible', 'Totpop': 'header label - always visible', 'Totmal': 'header label - always visible', 'Totfem': 'header label - always visible', 'Pop_0': 'header label - always visible', 'Mal_0': 'header label - always visible', 'Fem_0': 'header label - always visible', 'Pop_0to4': 'header label - always visible', 'Mal_0to4': 'header label - always visible', 'Fem_0to4': 'header label - always visible', 'Pop_5to8': 'header label - always visible', 'Mal_5to8': 'header label - always visible', 'Fem_5to8': 'header label - always visible', 'Pop_9to14': 'header label - always visible', 'Mal_9to14': 'header label - always visible', 'Fem_9to14': 'header label - always visible', 'Pop_10to19': 'header label - always visible', 'Mal_10to19': 'header label - always visible', 'Fem_10to19': 'header label - always visible', 'Pop_15to19': 'header label - always visible', 'Mal_15to19': 'header label - always visible', 'Fem_15to19': 'header label - always visible', 'Pop_15to49': 'header label - always visible', 'Mal_15to49': 'header label - always visible', 'Fem_15to49': 'header label - always visible', 'Citpop': 'header label - always visible', 'Citmal': 'header label - always visible', 'Citfem': 'header label - always visible', 'Sratio_tot': 'header label - always visible', 'Sratio_cit': 'header label - always visible', 'Citpop18': 'header label - always visible', 'Citmal18': 'header label - always visible', 'Citfem18': 'header label - always visible', 'Citpercent': 'header label - always visible', 'Density': 'header label - always visible', 'Reghh': 'header label - always visible', 'Cithh': 'header label - always visible', 'Hhsize': 'header label - always visible', 'Howner': 'header label - always visible', 'Traddwel': 'header label - always visible', 'Hagric': 'header label - always visible', 'Hfoodgrow': 'header label - always visible', 'Hincome': 'header label - always visible', 'Hfoodsell': 'header label - always visible', 'Pop0_14': 'header label - always visible', 'Mal0_14': 'header label - always visible', 'Fem0_14': 'header label - always visible', 'Pop65ov': 'header label - always visible', 'Mal65ov': 'header label - always visible', 'Fem65ov': 'header label - always visible', 'Depratio': 'header label - always visible', 'Totmedian': 'header label - always visible', 'Malmedian': 'header label - always visible', 'Femmedian': 'header label - always visible', 'Totmarried': 'header label - always visible', 'Malmarried': 'header label - always visible', 'Femmarried': 'header label - always visible', 'Tot_smam': 'header label - always visible', 'Mal_smam': 'header label - always visible', 'Fem_smam': 'header label - always visible', 'Malhead': 'header label - always visible', 'Femhead': 'header label - always visible', 'T_migrant': 'header label - always visible', 'M_migrant': 'header label - always visible', 'F_migrant': 'header label - always visible', 'T_provmig': 'header label - always visible', 'M_provmig': 'header label - always visible', 'F_provmig': 'header label - always visible', 'T_attend': 'header label - always visible', 'M_attend': 'header label - always visible', 'F_attend': 'header label - always visible', 'T618_att': 'header label - always visible', 'M618_att': 'header label - always visible', 'F618_att': 'header label - always visible', 'T10_att': 'header label - always visible', 'M10_att': 'header label - always visible', 'F10_att': 'header label - always visible', 'T_grad6': 'header label - always visible', 'M_grad6': 'header label - always visible', 'F_grad6': 'header label - always visible', 'T_grad10': 'header label - always visible', 'M_grad10': 'header label - always visible', 'F_grad10': 'header label - always visible', 'T_qual': 'header label - always visible', 'M_qual': 'header label - always visible', 'F_qual': 'header label - always visible', 'T_literate': 'header label - always visible', 'M_literate': 'header label - always visible', 'F_literate': 'header label - always visible', 'Totactive': 'header label - always visible', 'Malactive': 'header label - always visible', 'Femactive': 'header label - always visible', 'Totemploy': 'header label - always visible', 'Malemploy': 'header label - always visible', 'Fememploy': 'header label - always visible', 'T_educind': 'header label - always visible', 'M_educind': 'header label - always visible', 'F_educind': 'header label - always visible', 'T_medind': 'header label - always visible', 'M_medind': 'header label - always visible', 'F_medind': 'header label - always visible', });
lyr_Major_Rivers_5.set('fieldLabels', {'IGDS_CLASS': 'header label - always visible', 'IGDS_COLOR': 'header label - always visible', 'GROUP': 'header label - always visible', 'IGDS_STYLE': 'header label - always visible', 'WEIGHT': 'header label - always visible', });
lyr_River_6.set('fieldLabels', {'IGDS_CLASS': 'header label - always visible', 'IGDS_COLOR': 'header label - always visible', 'GROUP': 'header label - always visible', 'IGDS_STYLE': 'header label - always visible', 'WEIGHT': 'header label - always visible', });
lyr_Waterways_STREIT_7.set('fieldLabels', {'id': 'header label - always visible', 'Name': 'header label - always visible', 'Length': 'header label - always visible', 'Villages': 'header label - always visible', 'Wards': 'header label - always visible', 'LLG': 'header label - always visible', 'District': 'header label - always visible', 'Impact Pop': 'header label - always visible', 'Tools Dis?': 'header label - always visible', 'Ward Man': 'header label - always visible', 'Contact': 'header label - always visible', 'Time 1': 'header label - always visible', 'Fare 1': 'header label - always visible', 'Time 2': 'header label - always visible', 'Fare 2': 'header label - always visible', 'Time 3': 'header label - always visible', 'Fare 3': 'header label - always visible', });
lyr_SiteVisits_Evaluation_8.set('fieldLabels', {'id': 'header label - always visible', 'Name': 'header label - always visible', 'Agency': 'header label - always visible', 'Type': 'header label - always visible', 'Date': 'header label - always visible', 'Remarks': 'header label - always visible', });
lyr_Roads_STREIT_9.set('fieldLabels', {'Id': 'header label - always visible', 'Name': 'header label - always visible', 'Length': 'header label - always visible', 'Y_min': 'header label - always visible', 'Type': 'header label - always visible', 'RMG Member': 'header label - always visible', 'Contractor': 'header label - always visible', 'Status': 'header label - always visible', 'Imp Wards': 'header label - always visible', 'Imp HH': 'header label - always visible', 'Imp Pop': 'header label - always visible', });
lyr_Road_PNG_10.set('fieldLabels', {'ROAD_NAME': 'header label - always visible', 'SURFACE': 'header label - always visible', 'CONDITION': 'header label - always visible', 'TYPE': 'header label - always visible', 'GPS_TIME': 'header label - always visible', 'DATAFILE': 'header label - always visible', 'GPS_LENGTH': 'header label - always visible', });
lyr_Airstrips_STREIT_11.set('fieldLabels', {'OBJECTID': 'header label - always visible', 'NAME': 'header label - always visible', 'TYPE': 'header label - always visible', 'CLASS': 'header label - always visible', 'RUNWAY_DIM': 'header label - always visible', 'STOPWY_DIM': 'header label - always visible', 'CLERWY_DIM': 'header label - always visible', 'STRIP_DIM': 'header label - always visible', 'SLOPE': 'header label - always visible', 'RUN_SURF': 'header label - always visible', 'STOP_SURF': 'header label - always visible', 'ADMIN_AUTH': 'header label - always visible', 'STATUS': 'header label - always visible', 'DISTRICT': 'header label - always visible', 'NAME_1': 'header label - always visible', });
lyr_Resource_Centers_STREIT_12.set('fieldLabels', {'Name': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', });
lyr_Bank_Access_Points_STREIT_13.set('fieldLabels', {'Name': 'header label - always visible', 'Sno': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'Ward': 'header label - always visible', 'Village': 'header label - always visible', 'GPS___X': 'header label - always visible', 'GPS___Y': 'header label - always visible', 'Contact__': 'header label - always visible', 'Service_Pr': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Service Pr': 'header label - always visible', 'Contact_Pe': 'header label - always visible', 'Contact Pe': 'header label - always visible', });
lyr_Cocoa_Nurseries_STREIT_14.set('fieldLabels', {'Name': 'header label - always visible', 'Photo_of_N': 'header label - always visible', 'Photo_of_1': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLGs': 'header label - always visible', 'Ward_Numbe': 'header label - always visible', 'Village_Na': 'header label - always visible', '_GPS_readi': 'header label - always visible', '_GPS_rea_1': 'header label - always visible', 'cluster_gr': 'header label - always visible', 'name_Group': 'header label - always visible', 'seedlings_': 'header label - always visible', 'Who_develo': 'header label - always visible', 'If_other__': 'header label - always visible', 'any_fee': 'header label - always visible', 'supported_': 'header label - always visible', 'If_others_': 'header label - always visible', 'location': 'header label - always visible', 'covered': 'header label - always visible', 'water': 'header label - always visible', 'before_thi': 'header label - always visible', 'Bud_Stick': 'header label - always visible', 'budders': 'header label - always visible', 'Labour': 'header label - always visible', 'polybags': 'header label - always visible', 'budding_ta': 'header label - always visible', 'Seedlings': 'header label - always visible', 'types_of_s': 'header label - always visible', 'age_seedli': 'header label - always visible', 'size_seedl': 'header label - always visible', 'condition': 'header label - always visible', 'training': 'header label - always visible', 'Name_train': 'header label - always visible', 'received_a': 'header label - always visible', 'index': 'header label - always visible', 'Photo of N': 'header label - always visible', 'Ward Numbe': 'header label - always visible', 'Village Na': 'header label - always visible', 'latitude': 'header label - always visible', 'longitude': 'header label - always visible', 'cluster gr': 'header label - always visible', 'name Group': 'header label - always visible', 'seedling_1': 'header label - always visible', 'Who develo': 'header label - always visible', 'any fee': 'header label - always visible', 'supported': 'header label - always visible', 'before thi': 'header label - always visible', 'Bud Stick': 'header label - always visible', 'budding ta': 'header label - always visible', 'types of s': 'header label - always visible', 'age seedli': 'header label - always visible', 'size seedl': 'header label - always visible', 'Name train': 'header label - always visible', 'received a': 'header label - always visible', 'seedling_2': 'header label - always visible', 'seedling_3': 'header label - always visible', 'If_Others': 'header label - always visible', 'If Others': 'header label - always visible', 'Farmer_Ben': 'header label - always visible', 'Farmer_B_1': 'header label - always visible', 'Who_deve_1': 'header label - always visible', 'URL': 'header label - always visible', 'Farmer Ben': 'header label - always visible', 'Who deve_1': 'header label - always visible', });
lyr_Fishery_Groups_STREIT_15.set('fieldLabels', {'Name': 'header label - always visible', 'MSMEID': 'header label - always visible', 'GPS_X': 'header label - always visible', 'GPS_Y': 'header label - always visible', 'LLG': 'header label - always visible', 'Village': 'header label - always visible', 'Ward': 'header label - always visible', 'TypeSME': 'header label - always visible', 'ContactPer': 'header label - always visible', 'ContactNum': 'header label - always visible', 'TotalMembe': 'header label - always visible', 'IPAReg': 'header label - always visible', 'IRCReg': 'header label - always visible', 'BankAccoun': 'header label - always visible', 'FAOReg': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Remarks': 'header label - always visible', });
lyr_Solar_Systems_STREIT_16.set('fieldLabels', {'Name': 'header label - always visible', 'Site__': 'header label - always visible', 'Province': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', });
lyr_Vanilla_Groups_STREIT_17.set('fieldLabels', {'Name': 'header label - always visible', 'SMEID': 'header label - always visible', 'MSMEID': 'header label - always visible', 'GPS_X': 'header label - always visible', 'GPS_Y': 'header label - always visible', 'District': 'header label - always visible', 'LLG': 'header label - always visible', 'President': 'header label - always visible', 'PContactNo': 'header label - always visible', 'NameSME': 'header label - always visible', 'Category': 'header label - always visible', 'ResPerson': 'header label - always visible', 'Men': 'header label - always visible', 'Women': 'header label - always visible', 'Youth': 'header label - always visible', 'No_': 'header label - always visible', 'X': 'header label - always visible', 'Y': 'header label - always visible', 'Ward_No': 'header label - always visible', 'Ward No': 'header label - always visible', });
lyr_Vanilla_Groups_STREIT_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});