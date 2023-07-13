import React, { useEffect, useState } from 'react';

import * as am4core from '@amcharts/amcharts4/core';
import * as am4maps from '@amcharts/amcharts4/maps';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';

const CourierDashboard = () => {
  const [selectedStates, setSelectedStates] = useState<string[]>([]);

  useEffect(() => {
    // Load the necessary modules for amCharts
    am4core.useTheme(am4themes_animated);

    // Create a chart instance
    const chart = am4core.create('map', am4maps.MapChart);

    // Set the map projection
    chart.projection = new am4maps.projections.Miller();

    // Load the Tunisia map data
    chart.geodataSource.url =
      'https://www.amcharts.com/lib/4/geodata/json/tunisiaLow.json';
    chart.geodataSource.load();

    const polygonSeries = chart.series.push(new am4maps.MapPolygonSeries());
    polygonSeries.useGeodata = true;
    polygonSeries.mapPolygons.template.fill = am4core.color('#67b7dc');
    const polygonTemplate = polygonSeries.mapPolygons.template;

    polygonTemplate.tooltipText = '{name}';
    polygonTemplate.nonScalingStroke = true;
    polygonTemplate.strokeWidth = 0.5;

    polygonTemplate.events.on('hit', (event) => {
      const clickedState = (
        event.target.dataItem.dataContext as { name: string }
      ).name;
      const isSelected = selectedStates.includes(clickedState);

      if (isSelected) {
        setSelectedStates(
          selectedStates.filter((state) => state !== clickedState),
        );
      } else {
        setSelectedStates([...selectedStates, clickedState]);
      }
    });

    polygonTemplate.adapter.add('fill', (fill, target) => {
      const dataContext = target.dataItem.dataContext;
      // eslint-disable-next-line no-prototype-builtins
      if (dataContext && dataContext.hasOwnProperty('name')) {
        const stateName = (dataContext as { name: string }).name;
        if (selectedStates.includes(stateName)) {
          return chart.colors.getIndex(1).brighten(-0.5);
        }
      }
      return fill;
    });

    // Add other map-related functionality or markers as needed
    const hs = polygonTemplate.states.create('hover');
    hs.properties.fill = am4core.color('#677935');
    return () => {
      // Clean up resources when the component unmounts
      chart.dispose();
    };
  }, [selectedStates]); // Empty dependency array to run the effect only once

  return (
    <div>
      <div
        id="map"
        style={{ width: '500px', height: '400px', border: '1px solid black' }}
      ></div>
      <div>Wa courier ay company mte3k</div>{' '}
      <div>Selected State: {selectedStates + ' '} </div>
    </div>
  );
};

export default CourierDashboard;
