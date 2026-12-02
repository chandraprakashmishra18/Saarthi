// Media mapping is deliberately conservative: only recognizable footage is
// assigned to a destination. Image credits and licenses are shown in the UI.
export const approvedVideos = {
  'creator-inspiration.mp4': { subject: 'Aerial tropical beach and palm-lined road; exact location is not identifiable', rotation: 180, objectPosition: 'center' },
  'forest-retreat.mp4': { subject: 'Snow-covered Gulmarg forest and mountain scenery; title card is upside down', rotation: 180, objectPosition: 'center' },
  'garden-celebration.mp4': { subject: 'Aerial forest and river scenery; location is not identifiable', rotation: 180, objectPosition: 'center' },
  'hero-ladakh.mp4': { subject: 'High-altitude rocky canyon and road scenery consistent with Ladakh', rotation: 0, objectPosition: 'center' },
  'style-moments.mp4': { subject: 'Coastal water and shoreline; exact destination is not identifiable', rotation: 0, objectPosition: 'center' },
  'table-stories.mp4': { subject: 'Varanasi riverfront ghats and boats at dusk', rotation: 0, objectPosition: 'center' },
  'tropical-escape.mp4': { subject: 'Ladakh mountain and prayer-flag footage; title card is upside down', rotation: 180, objectPosition: 'center' }
};

export const destinationVideos = {
  ladakh: 'hero-ladakh.mp4',
  varanasi: 'table-stories.mp4'
};
export const sampleCreatorVideo = 'style-moments.mp4';
export const religiousVideo = 'table-stories.mp4';

// Wikimedia Commons source files. Each entry carries the attribution that
// must accompany its use. Special:FilePath serves the Commons-hosted image.
const commonsImage = (file, credit, license, page) => ({
  url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1600`,
  credit, license, page
});
export const destinationImages = {
  uttarakhand: commonsImage('River in Valley-of Flowers Uttarakhand India.jpg', 'Daniel Romanson', 'CC0', 'https://commons.wikimedia.org/wiki/File:River_in_Valley-of_Flowers_Uttarakhand_India.jpg'),
  'himachal-pradesh': commonsImage('Kullu valley.jpg', 'Abirami Narayanan', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kullu_valley.jpg'),
  gulmarg: commonsImage('Snowy forest trail, Gulmarg.jpg', 'Junaidakhter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Snowy_forest_trail,_Gulmarg.jpg'),
  ladakh: commonsImage('Ladakh Monastery.jpg', 'Michael Hardy / snotch', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Ladakh_Monastery.jpg'),
  rajasthan: commonsImage('Rajasthan Fort.jpg', 'Mantragayatri', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rajasthan_Fort.jpg'),
  kerala: commonsImage('Kerala backwaters, Houseboat, Cruise, India.jpg', 'Vyacheslav Argenberg', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Houseboat,_Cruise,_India.jpg'),
  goa: commonsImage('Beach@goa.jpg', 'Wikimedia Commons contributor', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Beach@goa.jpg'),
  sikkim: commonsImage('Enchey Monastery - Gangtok - Sikkim - India.jpg', 'Wingedtree', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Enchey_Monastery_-_Gangtok_-_Sikkim_-_India.jpg'),
  meghalaya: commonsImage('Living-Root-Bridge.jpg', 'Eurich B Nongsteng', 'CC0', 'https://commons.wikimedia.org/wiki/File:Living-Root-Bridge.jpg'),
  nepal: commonsImage('Kathmandu,Nepal.jpg', 'Regmis680', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kathmandu,Nepal.jpg'),
  dehradun: commonsImage('Dehradun from Mussoorie.jpg', 'Varunpai11', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dehradun_from_Mussoorie.jpg')
};

export const videoUrl = filename => filename ? `/media/${filename}` : '';
export const videoForDestination = slug => videoUrl(destinationVideos[slug]);
export const videoMetadata = src => approvedVideos[String(src || '').split('/').pop().split('?')[0]] || null;
export const imageForDestination = slug => destinationImages[slug] || null;
export const imageForSource = src => Object.values(destinationImages).find(media => media.url === src) || null;
