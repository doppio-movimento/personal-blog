import React, { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';

const Travels = (props) => {
    const mapContainerRef = useRef();
    const mapRef = useRef();

    useEffect(() => {
        const presqueIsle = [-68.0159, 46.6812];
        const portland = [-70.2553, 43.6615];
        const cleveland = [-81.6944, 41.4993];
        const omaha = [-95.998, 41.2524];
        const laramie = [-105.5911, 41.3114];
        const jackson = [-110.7624, 43.4799];
        const lasVegas = [-115.1398, 36.1699];
        const sanJose = [-121.8863, 37.3382];
        const seligman = [-112.873, 35.3172];
        const portlandOR = [-122.6765, 45.5231];
        const vancouver = [-123.1216, 49.2827];
        const elko = [-115.7631, 40.8324];
        const denver = [-104.9903, 39.7392];
        const desMoines = [-93.6091, 41.5868];
        const orono = [-68.6739, 44.8831];
        const woodland = [-68.1209, 46.8823];
        const richmond = [-77.436, 37.5407];
        const miami = [-80.1918, 25.7617];

        mapboxgl.accessToken = ''

        mapRef.current = new mapboxgl.Map({
            container: mapContainerRef.current,
            center: [-100, 38.3],
            zoom: 4.1,
            style: 'mapbox://styles/nolanrh88/cm9zt1d20005n01s1awsa1pyj',
        });

        mapRef.current.on('load', async () => {
            const trips = [
                {
                    name: 'trip1',
                    color: '#0000ff',
                    stops: [
                        presqueIsle,
                        portland,
                        cleveland,
                        omaha,
                        laramie,
                        jackson,
                        lasVegas,
                        sanJose,
                    ],
                },
                { name: 'trip2', color: '#ffffff', stops: [sanJose, seligman] },
                {
                    name: 'trip3',
                    color: '#77ddff',
                    stops: [seligman, sanJose, portlandOR, vancouver],
                },
                {
                    name: 'trip4',
                    color: '#00ff00',
                    stops: [
                        vancouver,
                        portlandOR,
                        elko,
                        denver,
                        desMoines,
                        cleveland,
                        orono,
                        woodland,
                    ],
                },
                {
                    name: 'trip5',
                    color: '#ff0000',
                    stops: [woodland, orono, portland, richmond, miami],
                },
            ];
            for (const trip of trips) {
                let waypointStr = trip['stops']
                    .map((coord) => coord.join(','))
                    .join(';');

                let response = await fetch(
                    `https://api.mapbox.com/directions/v5/mapbox/driving/${waypointStr}?geometries=geojson&access_token=${mapboxgl.accessToken}`,
                );
                let json = await response.json();
                let route = json.routes[0].geometry;
                mapRef.current.addSource(trip['name'], {
                    type: 'geojson',
                    data: { type: 'Feature', properties: {}, geometry: route },
                });
                mapRef.current.addLayer({
                    id: trip['name'],
                    type: 'line',
                    source: trip['name'],
                    layout: {
                        'line-join': 'round',
                        'line-cap': 'round',
                    },
                    paint: {
                        'line-color': trip['color'],
                        'line-width': 3,
                        'line-opacity': 0.4,
                    },
                });
            }
        });

        return () => mapRef.current?.remove();
    }, []);

    return (
        <div className="h-full overflow-hidden rounded" ref={mapContainerRef} />
    );
};

export default Travels;
