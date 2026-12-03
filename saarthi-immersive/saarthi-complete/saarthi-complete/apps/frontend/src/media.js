// Media mapping is deliberately conservative: only recognizable footage is
// assigned to a destination. Image credits and licenses are shown in the UI.
export const approvedVideos = {
  'creator-inspiration.mp4': { subject: 'Kerala landscapes identified by the in-frame title card', orientation: 'upright', destination: 'kerala' },
  'forest-retreat.mp4': { subject: 'Snow-covered Gulmarg forest and mountain scenery; title card is legible', orientation: 'upright', destination: 'gulmarg' },
  'garden-celebration.mp4': { subject: 'Kashmir forest and river valley with in-frame Kashmir title', orientation: 'upright', destination: 'kashmir' },
  'hero-ladakh.mp4': { subject: 'High-altitude rocky canyon and road scenery consistent with Ladakh', orientation: 'upright (physically re-encoded 180 degrees; audio preserved)', objectPosition: 'center' },
  'style-moments.mp4': { subject: 'Coastal water and shoreline; exact destination is not identifiable', orientation: 'upright (physically re-encoded 180 degrees; audio preserved)', objectPosition: 'center' },
  'table-stories.mp4': { subject: 'Varanasi riverfront ghats and boats at dusk', orientation: 'upright (physically re-encoded 180 degrees; audio preserved)', objectPosition: 'center' },
  'tropical-escape.mp4': { subject: 'Nepal footage with legible in-frame title card', orientation: 'upright', destination: 'nepal' }
};

export const destinationVideos = {
  gulmarg: 'forest-retreat.mp4',
  kashmir: 'garden-celebration.mp4',
  ladakh: 'hero-ladakh.mp4',
  kerala: 'creator-inspiration.mp4',
  nepal: 'tropical-escape.mp4',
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
  varanasi: commonsImage('Varanasi ganga.jpg', 'Prashant Kharote', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Varanasi_ganga.jpg'),
  gulmarg: commonsImage('Snowy forest trail, Gulmarg.jpg', 'Junaidakhter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Snowy_forest_trail,_Gulmarg.jpg'),
  kashmir: commonsImage('Kashmir valley in India.jpg', 'Kriti.kuhoo', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kashmir_valley_in_India.jpg'),
  ladakh: commonsImage('Ladakh Monastery.jpg', 'Michael Hardy / snotch', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Ladakh_Monastery.jpg'),
  rajasthan: commonsImage('Rajasthan Fort.jpg', 'Mantragayatri', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rajasthan_Fort.jpg'),
  kerala: commonsImage('Kerala backwaters, Houseboat, Cruise, India.jpg', 'Vyacheslav Argenberg', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Kerala_backwaters,_Houseboat,_Cruise,_India.jpg'),
  goa: commonsImage('Beach@goa.jpg', 'Shobhit963', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Beach@goa.jpg'),
  sikkim: commonsImage('Enchey Monastery - Gangtok - Sikkim - India.jpg', 'Wingedtree', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Enchey_Monastery_-_Gangtok_-_Sikkim_-_India.jpg'),
  meghalaya: commonsImage('Living-Root-Bridge.jpg', 'Eurich B Nongsteng', 'CC0', 'https://commons.wikimedia.org/wiki/File:Living-Root-Bridge.jpg'),
  'arunachal-pradesh': commonsImage('Landscape as seen Sela Pass, Tawang Dist, Arunachal Pradesh.jpg', '© Kingshuk Mondal', 'CC BY 4.0 via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Landscape_as_seen_Sela_Pass,_Tawang_Dist,_Arunachal_Pradesh.jpg'),
  'spiti-valley': commonsImage('Spiti Valley Landscape.jpg', 'Adityamendiratta', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Spiti_Valley_Landscape.jpg'),
  nepal: commonsImage('Kathmandu,Nepal.jpg', 'Regmis680', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kathmandu,Nepal.jpg'),
  dehradun: commonsImage('Dehradun from Mussoorie.jpg', 'Varunpai11', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dehradun_from_Mussoorie.jpg')
};

export const videoUrl = filename => filename ? `/media/${filename}` : '';
export const videoForDestination = slug => videoUrl(destinationVideos[slug]);
export const videoMetadata = src => approvedVideos[String(src || '').split('/').pop().split('?')[0]] || null;
export const imageForDestination = slug => destinationImages[slug] || null;
export const imageForSource = src => Object.values(destinationImages).find(media => media.url === src) || null;
export const posterForVideo = src => {
  const match=Object.entries(destinationVideos).find(([,filename])=>videoUrl(filename)===src);
  return match?imageForDestination(match[0])?.url:'';
};
