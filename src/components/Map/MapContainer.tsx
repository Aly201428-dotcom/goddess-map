import { useEffect, useRef, useCallback } from 'react';
import * as d3 from 'd3';
import type { GeoProjection } from 'd3';
import { useStore } from '../../store/useStore';
import GoddessNode from './GoddessNode';
import FlowLine from './FlowLine';
import type { Goddess } from '../../types/goddess';
import chinaGeoData from '../../data/china-geo.json';

export default function MapContainer() {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomGroupRef = useRef<SVGGElement>(null);
  const mapGroupRef = useRef<SVGGElement>(null);
  const projectionRef = useRef<GeoProjection | null>(null);

  const goddesses = useStore((s) => s.goddesses);
  const selectedGoddessId = useStore((s) => s.selectedGoddessId);
  const setSelectedGoddess = useStore((s) => s.setSelectedGoddess);
  const showAllFlowLines = useStore((s) => s.showAllFlowLines);
  const compareIds = useStore((s) => s.compareIds);
  const toggleCompare = useStore((s) => s.toggleCompare);

  const selectedGoddess = goddesses.find((g) => g.id === selectedGoddessId);

  useEffect(() => {
    if (!svgRef.current || !mapGroupRef.current || !zoomGroupRef.current) return;

    const svg = d3.select(svgRef.current);
    const mapGroup = d3.select(mapGroupRef.current);
    const zoomGroup = d3.select(zoomGroupRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    const projection = d3.geoMercator()
      .center([104, 35])
      .scale(550)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath(projection);
    projectionRef.current = projection;

    // Zoom behavior — applies transform to zoomGroup (everything inside)
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.5, 8])
      .on('zoom', (event) => {
        zoomGroup.attr('transform', event.transform.toString());
      });

    svg.call(zoom);

    const geoData = chinaGeoData;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const features = (geoData as any).features;

    mapGroup.selectAll('path.province')
      .data(features)
      .enter()
      .append('path')
      .attr('class', 'province')
      .attr('d', path as unknown as string)
      .attr('fill', 'var(--map-fill)')
      .attr('stroke', 'var(--province-stroke)')
      .attr('stroke-width', 0.5);

    mapGroup.append('path')
      .datum(geoData)
      .attr('d', path as unknown as string)
      .attr('fill', 'none')
      .attr('stroke', 'var(--map-outline)')
      .attr('stroke-width', 1.5)
      .attr('opacity', 0.7);

    mapGroup.selectAll('text.province-label')
      .data(features)
      .enter()
      .append('text')
      .attr('class', 'province-label')
      .attr('transform', (d: d3.GeoPermissibleObjects) => {
        const centroid = path.centroid(d);
        return `translate(${centroid[0]},${centroid[1]})`;
      })
      .attr('font-size', 9)
      .attr('fill', 'var(--text-secondary)')
      .attr('opacity', 0.5)
      .attr('text-anchor', 'middle')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .text((d: any) => d.properties?.name || '');

    const handleResize = () => {
      if (!svgRef.current) return;
      const w = svgRef.current.clientWidth;
      const h = svgRef.current.clientHeight;
      projection.translate([w / 2, h / 2]);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const project = useCallback((coords: { lat: number; lng: number }): [number, number] => {
    if (!projectionRef.current) return [0, 0];
    const p = projectionRef.current([coords.lng, coords.lat]);
    return p || [0, 0];
  }, []);

  const handleNodeClick = useCallback((goddess: Goddess, shiftKey: boolean) => {
    if (shiftKey) {
      toggleCompare(goddess.id);
    } else {
      setSelectedGoddess(goddess.id);
    }
  }, [setSelectedGoddess, toggleCompare]);

  const flowGoddesses = showAllFlowLines
    ? goddesses.filter((g) => g.evolution.type === 'usurpation' && g.evolution.usurperCoordinates)
    : selectedGoddess && selectedGoddess.evolution.type === 'usurpation' && selectedGoddess.evolution.usurperCoordinates
      ? [selectedGoddess]
      : [];

  return (
    <svg ref={svgRef} className="map-svg">
      {/* Zoom group — everything inside moves together */}
      <g ref={zoomGroupRef}>
        {/* D3-rendered map */}
        <g ref={mapGroupRef} />

        {/* React-rendered nodes */}
        <g className="nodes-group">
          {goddesses.map((goddess) => {
            const pos = project(goddess.coordinates);
            const isSelected = goddess.id === selectedGoddessId;
            const isInCompare = compareIds.includes(goddess.id);

            return (
              <GoddessNode
                key={goddess.id}
                goddess={goddess}
                x={pos[0]}
                y={pos[1]}
                isSelected={isSelected}
                isInCompare={isInCompare}
                onClick={(shiftKey) => handleNodeClick(goddess, shiftKey)}
              />
            );
          })}
        </g>

        {/* Flow lines */}
        <g className="flow-lines-group">
          {flowGoddesses.map((goddess) => {
            const from = project(goddess.coordinates);
            const to = project(goddess.evolution.usurperCoordinates!);
            return (
              <FlowLine
                key={`flow-${goddess.id}`}
                from={from}
                to={to}
                color="var(--node-darkred)"
              />
            );
          })}
        </g>
      </g>
    </svg>
  );
}
