/**
 * The ONE place route endpoints live. measure-routes.mjs (distance, drive
 * time) and fetch-route-geometries.mjs (the map polyline) both import it,
 * so the number on a route page and the line on its map can never come
 * from two different points again.
 *
 * Every coordinate was cross-checked against two independent sources,
 * OpenStreetMap (Nominatim) and Wikipedia GeoData, 2026-12-03; they agree
 * within ~1 km. The earlier values were wrong: the Dandeli bus stand sat
 * ~2 km north of the real stand, "Dharwad" was ~48 km south of Dharwad
 * (lat 15.0186), and Londa Junction was ~5 km from the station.
 * Do not "tidy" these without re-checking both sources.
 */
export const DEST = {
  name: 'Dandeli bus stand',
  lon: 74.6218,
  lat: 15.248,
  source: 'OSM Nominatim (Dandeli Bus Stand); Wikipedia Dandeli 15.2523,74.6222',
};

/** `from` must equal the Sanity `route.from` and the page's `routeRefFrom`. */
export const ORIGINS = [
  {
    id: 0,
    slug: 'hubballi-airport',
    from: 'Hubballi Airport (HBX)',
    name: 'Hubballi airport (HBX)',
    lon: 75.0841,
    lat: 15.3617,
    source: 'Wikipedia Hubli Airport 15.3617,75.0847; OSM 15.3605,75.0776',
  },
  {
    id: 1,
    slug: 'hubballi-city',
    from: 'Hubballi city & station',
    name: 'Hubballi city & station',
    lon: 75.1495,
    lat: 15.3501,
    source: 'OSM Hubballi Junction; Wikipedia 15.3500,75.1491',
  },
  {
    id: 2,
    slug: 'alnavar-junction',
    from: 'Alnavar Junction',
    name: 'Alnavar Junction',
    lon: 74.7383,
    lat: 15.4245,
    source: 'OSM Alnavar Junction railway station',
  },
  {
    id: 3,
    slug: 'londa-junction',
    from: 'Londa Junction',
    name: 'Londa Junction',
    lon: 74.4955,
    lat: 15.4489,
    source: 'OSM Londa Junction; Wikipedia article coordinates 15°27′N 74°30′E',
  },
  {
    id: 4,
    slug: 'belagavi-airport',
    from: 'Belagavi Airport (IXG)',
    name: 'Belagavi airport (IXG)',
    lon: 74.6142,
    lat: 15.8593,
    source: 'OSM Belgaum Airport; Wikipedia 15.8592,74.6175',
  },
  {
    id: 5,
    slug: 'dabolim-goa',
    from: 'Dabolim Airport, Goa (GOI)',
    name: 'Dabolim airport, Goa (GOI)',
    lon: 73.8317,
    lat: 15.3806,
    source: 'OSM Goa International Airport; Wikipedia 15.3808,73.8314',
  },
  {
    id: 6,
    slug: 'mopa-goa',
    from: 'Mopa Airport, Goa (GOX)',
    name: 'Mopa airport, Goa (GOX)',
    lon: 73.868,
    lat: 15.7322,
    source:
      'Wikipedia Manohar International Airport 15.7322,73.8680; OSM 15.7309,73.8633',
  },
  {
    id: 7,
    slug: 'dharwad',
    from: 'Dharwad',
    name: 'Dharwad',
    lon: 75.0067,
    lat: 15.4541,
    source: 'OSM Dharwad (town); Wikipedia 15.4583,75.0083',
  },
];
