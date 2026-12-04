import React, {useMemo, useState} from 'react';
import {ArrowUpRight, MapPin, Search} from 'lucide-react';

// Approximate editorial locations for discovery, not navigation.
const places=[
  {name:'Ladakh',region:'North India',experience:'Mountains',lat:34.15,lon:77.58,guide:'ladakh',note:'High mountain roads, monasteries and wide open skies.'},
  {name:'Gulmarg',region:'North India',experience:'Mountains',lat:34.05,lon:74.38,guide:'gulmarg',note:'A Himalayan meadow edged by pine forest.'},
  {name:'Kashmir',region:'North India',experience:'Culture & heritage',lat:34.08,lon:74.88,guide:'kashmir',note:'Lakes, gardens and mountain valley life.'},
  {name:'Himachal Pradesh',region:'North India',experience:'Adventure',lat:32.1,lon:77.2,guide:'himachal-pradesh',note:'Cedar forests, village paths and high passes.'},
  {name:'Spiti Valley',region:'North India',experience:'Adventure',lat:32.25,lon:78.0,guide:'spiti-valley',note:'A high desert valley; allow time to acclimatise.'},
  {name:'Dehradun',region:'North India',experience:'Nature',lat:30.32,lon:78.03,guide:'dehradun',note:'A foothill city between forest and valley.'},
  {name:'Uttarakhand',region:'North India',experience:'Nature',lat:30.1,lon:79.2,guide:'uttarakhand',note:'River valleys, forest trails and Himalayan towns.'},
  {name:'Rajasthan',region:'West India',experience:'Culture & heritage',lat:26.9,lon:75.8,guide:'rajasthan',note:'Fort cities, desert horizons and craft traditions.'},
  {name:'Goa',region:'West India',experience:'Food & coast',lat:15.3,lon:74.0,guide:'goa',note:'Old neighbourhoods, local food and quieter shores.'},
  {name:'Kerala',region:'South India',experience:'Food & nature',lat:10.2,lon:76.3,guide:'kerala',note:'Backwaters, spice gardens and green coastlines.'},
  {name:'Varanasi',region:'Central India',experience:'Culture & heritage',lat:25.32,lon:83.0,guide:'varanasi',note:'River rituals, old lanes and a deep food culture.'},
  {name:'Meghalaya',region:'East India',experience:'Nature',lat:25.5,lon:91.3,guide:'meghalaya',note:'Rain-shaped hills and living-root bridges.'},
  {name:'Sikkim',region:'East India',experience:'Mountains',lat:27.5,lon:88.5,guide:'sikkim',note:'Monastery paths, forests and mountain views.'},
  {name:'Arunachal Pradesh',region:'East India',experience:'Adventure',lat:27.5,lon:93.5,guide:'arunachal-pradesh',note:'Remote valleys and vibrant local traditions.'},
  {name:'Nepal',region:'Beyond India',experience:'Culture & heritage',lat:27.7,lon:85.3,guide:'nepal',note:'Kathmandu Valley heritage and Himalayan landscapes.'},
];
const bounds={west:67.5,east:97.5,south:5.5,north:37.5};
const pinStyle=place=>({left:`${((place.lon-bounds.west)/(bounds.east-bounds.west))*100}%`,top:`${((bounds.north-place.lat)/(bounds.north-bounds.south))*100}%`});

export default function TravelMap({destinations=[],onOpenGuide}){
  const [query,setQuery]=useState(''),[region,setRegion]=useState('All regions'),[selected,setSelected]=useState(places[0]),[origin,setOrigin]=useState(''),[destination,setDestination]=useState('Ladakh');
  const regions=['All regions',...new Set(places.map(place=>place.region))];
  const indexed=useMemo(()=>places.map(place=>{
    const guide=destinations.find(item=>item.slug===place.guide)||destinations.find(item=>item.name?.toLowerCase()===place.name.toLowerCase());
    return {...place,guideItem:guide};
  }),[destinations]);
  const filtered=indexed.filter(place=>{
    const search=`${place.name} ${place.region} ${place.experience} ${place.note}`.toLowerCase();
    return (region==='All regions'||place.region===region)&&search.includes(query.trim().toLowerCase());
  });
  const searchUrl=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination||'India travel destinations')}`;
  const directionsUrl=`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin||'India')}&destination=${encodeURIComponent(destination||'Ladakh')}`;
  return <main className="inner-page travel-map-page">
    <section className="map-heading"><p className="section-kicker">FIND YOUR WAY IN</p><h1>India, at<br/><em>your own pace.</em></h1><p>Explore a few places to begin. Locations are approximate and intended for discovery, not navigation.</p></section>
    <section className="map-controls" aria-label="Map filters">
      <label className="map-search"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search place, region or experience" aria-label="Search destinations"/></label>
      <label>REGION<select value={region} onChange={event=>setRegion(event.target.value)}>{regions.map(value=><option key={value}>{value}</option>)}</select></label>
      <a className="dark-btn map-search-link" href={searchUrl} target="_blank" rel="noreferrer">Search in Google Maps <ArrowUpRight size={15}/></a>
    </section>
    <section className="map-layout">
      <div className="map-canvas" aria-label="OpenStreetMap with approximate destination markers">
        <iframe title="OpenStreetMap destination overview" src="https://www.openstreetmap.org/export/embed.html?bbox=67.5%2C5.5%2C97.5%2C37.5&amp;layer=mapnik" loading="lazy"/>
        <div className="map-pins">{filtered.map(place=><button key={place.guide} className={`map-pin ${selected?.guide===place.guide?'selected':''}`} style={pinStyle(place)} onClick={()=>setSelected(place)} aria-label={`Select ${place.name}`} title={place.name}><MapPin size={15}/><span>{place.name}</span></button>)}</div>
        <div className="map-attribution">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a></div>
      </div>
      <aside className="map-place-panel"><span className="section-kicker">A PLACE TO START</span>{selected?<><p className="map-place-region">{selected.region} · {selected.experience}</p><h2>{selected.name}</h2><p>{selected.note}</p><div className="map-place-actions">{selected.guideItem&&<button className="dark-btn" onClick={()=>onOpenGuide?.(selected.guideItem)}>Open Saarthi guide <ArrowUpRight size={15}/></button>}<a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selected.name)}`} target="_blank" rel="noreferrer">Find on Google Maps <ArrowUpRight size={14}/></a></div></>:<p>Select a marker to see a place.</p>}
        <div className="map-directions"><span className="section-kicker">MAKE A ROUTE</span><label>FROM<select value={origin} onChange={event=>setOrigin(event.target.value)}><option value="">Choose an origin</option>{indexed.map(place=><option key={place.guide} value={place.name}>{place.name}</option>)}</select></label><label>TO<select value={destination} onChange={event=>setDestination(event.target.value)}>{indexed.map(place=><option key={place.guide} value={place.name}>{place.name}</option>)}</select></label><a href={directionsUrl} target="_blank" rel="noreferrer">Open directions in Google Maps <ArrowUpRight size={14}/></a></div>
      </aside>
    </section>
    <section className="map-results"><div className="map-results-heading"><span className="section-kicker">CURATED PLACES</span><span>{filtered.length} places</span></div><div className="map-result-grid">{filtered.map(place=><button key={place.guide} className={`map-result ${selected?.guide===place.guide?'active':''}`} onClick={()=>setSelected(place)}><span>{place.region} · {place.experience}</span><strong>{place.name}</strong><small>{place.note}</small></button>)}{!filtered.length&&<p>No places match that search. Try another name or region.</p>}</div></section>
  </main>;
}
