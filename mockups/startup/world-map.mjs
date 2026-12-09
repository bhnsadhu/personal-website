const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[character]);

/** The same Natural Earth land grid as the existing site's Places section. */
export function renderPlacesMap(category, { WORLD_DOTS, DOT_STEP, DOT_TOP }) {
  const cell = 720 / WORLD_DOTS[0].length;
  const height = WORLD_DOTS.length * cell;
  const radius = cell * .28;
  const dots = WORLD_DOTS.flatMap((row, y) => [...row].flatMap((value, x) => value === '#' ? [`M${((x+.5)*cell-radius).toFixed(2)},${((y+.5)*cell).toFixed(2)}a${radius.toFixed(2)},${radius.toFixed(2)} 0 1,0 ${(radius*2).toFixed(2)},0a${radius.toFixed(2)},${radius.toFixed(2)} 0 1,0 ${(-radius*2).toFixed(2)},0`] : [])).join('');
  const places = category.entries.map((entry,index) => ({entry,index,x:((entry.at[1]+180)/DOT_STEP)*cell,y:((DOT_TOP-entry.at[0])/DOT_STEP)*cell}));
  const route = [...places].sort((a,b)=>a.x-b.x).map((place,index,all) => {
    if(!index) return `M${place.x},${place.y}`;
    const previous=all[index-1], middle=(previous.x+place.x)/2;
    return `C${middle},${previous.y-30} ${middle},${place.y-30} ${place.x},${place.y}`;
  }).join(' ');
  return `<div class="places-map" style="--map-ratio:720 / ${height}" aria-label="Places I keep thinking about"><svg viewBox="0 0 720 ${height}" aria-hidden="true"><path class="map-land" d="${dots}"/><path class="map-route" d="${route}" fill="none"/></svg>${places.map(({entry,index,x,y})=>`<a class="map-pin" href="#favorite-${escape(category.slug)}-${index}" style="left:${x/720*100}%;top:${y/height*100}%" aria-label="Read about ${escape(entry.name)}"><span class="map-pin-dot" aria-hidden="true"></span><span class="map-place-name">${escape(entry.name)}</span></a>`).join('')}</div>`;
}
