// Visual review of the approved local clips is recorded in docs/media-inventory.md.
// Only destinations with unmistakable on-screen or geographic cues get a video.
export const approvedVideos = {
  'creator-inspiration.mp4': {subject:'Aerial tropical beach and palm-lined road; exact location is not identifiable',rotation:180,objectPosition:'center'},
  'forest-retreat.mp4': {subject:'Snow-covered Gulmarg forest and mountain scenery; title card is upside down',rotation:180,objectPosition:'center'},
  'garden-celebration.mp4': {subject:'Aerial forest and river scenery; location is not identifiable',rotation:180,objectPosition:'center'},
  'hero-ladakh.mp4': {subject:'High-altitude rocky canyon and road scenery consistent with Ladakh',rotation:0,objectPosition:'center'},
  'style-moments.mp4': {subject:'Coastal water and shoreline; exact destination is not identifiable',rotation:0,objectPosition:'center'},
  'table-stories.mp4': {subject:'Varanasi riverfront ghats and boats at dusk',rotation:0,objectPosition:'center'},
  'tropical-escape.mp4': {subject:'Ladakh mountain and prayer-flag footage; title card is upside down',rotation:180,objectPosition:'center'}
};

export const destinationVideos = {
  ladakh:'hero-ladakh.mp4',
  gulmarg:'forest-retreat.mp4',
  varanasi:'table-stories.mp4'
};

export const videoUrl = filename => filename ? `/media/${filename}` : '';
export const videoForDestination = slug => videoUrl(destinationVideos[slug]);
export const videoMetadata = src => approvedVideos[String(src||'').split('/').pop().split('?')[0]] || null;
