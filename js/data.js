/* ============================================================
   MoodTunes — Mock Data
   All screens pull from this single source of truth.
   ============================================================ */

const MOCK_DATA = {

  user: {
    name: 'Gal',
    initials: 'G',
    topGenres: ['Pop', 'Indie', 'Chill', 'Ambient', 'Electronic'],
  },

  songs: [
    {
      id: 1,
      title: 'Golden Hour',
      artist: 'JVKE',
      album: 'this is what falling in love feels like',
      duration: '3:24',
      cover: 'https://picsum.photos/seed/song1/300/300',
      moodTags: ['uplifting', 'chill'],
    },
    {
      id: 2,
      title: 'Blinding Lights',
      artist: 'The Weeknd',
      album: 'After Hours',
      duration: '3:20',
      cover: 'https://picsum.photos/seed/song2/300/300',
      moodTags: ['uplifting', 'energy'],
    },
    {
      id: 3,
      title: 'Sweater Weather',
      artist: 'The Neighbourhood',
      album: 'I Love You.',
      duration: '4:01',
      cover: 'https://picsum.photos/seed/song3/300/300',
      moodTags: ['chill', 'reflective'],
    },
    {
      id: 4,
      title: 'Levitating',
      artist: 'Dua Lipa',
      album: 'Future Nostalgia',
      duration: '3:23',
      cover: 'https://picsum.photos/seed/song4/300/300',
      moodTags: ['uplifting', 'focus'],
    },
    {
      id: 5,
      title: 'Watermelon Sugar',
      artist: 'Harry Styles',
      album: 'Fine Line',
      duration: '2:54',
      cover: 'https://picsum.photos/seed/song5/300/300',
      moodTags: ['uplifting', 'chill'],
    },
    {
      id: 6,
      title: 'good 4 u',
      artist: 'Olivia Rodrigo',
      album: 'SOUR',
      duration: '2:58',
      cover: 'https://picsum.photos/seed/song6/300/300',
      moodTags: ['energy', 'uplifting'],
    },
    {
      id: 7,
      title: 'Stay',
      artist: 'The Kid LAROI',
      album: 'F*CK LOVE 3',
      duration: '2:21',
      cover: 'https://picsum.photos/seed/song7/300/300',
      moodTags: ['reflective', 'chill'],
    },
    {
      id: 8,
      title: 'Heat Waves',
      artist: 'Glass Animals',
      album: 'Dreamland',
      duration: '3:59',
      cover: 'https://picsum.photos/seed/song8/300/300',
      moodTags: ['chill', 'reflective'],
    },
    {
      id: 9,
      title: 'drivers license',
      artist: 'Olivia Rodrigo',
      album: 'SOUR',
      duration: '4:02',
      cover: 'https://picsum.photos/seed/song9/300/300',
      moodTags: ['reflective', 'sad'],
    },
    {
      id: 10,
      title: 'As It Was',
      artist: 'Harry Styles',
      album: "Harry's House",
      duration: '2:37',
      cover: 'https://picsum.photos/seed/song10/300/300',
      moodTags: ['uplifting', 'chill'],
    },
  ],

  artists: [
    {
      id: 1,
      name: 'The Weeknd',
      image: 'https://picsum.photos/seed/artist1/300/300',
      genres: ['R&B', 'Pop', 'Synth-pop'],
    },
    {
      id: 2,
      name: 'Dua Lipa',
      image: 'https://picsum.photos/seed/artist2/300/300',
      genres: ['Pop', 'Dance', 'Electropop'],
    },
    {
      id: 3,
      name: 'Glass Animals',
      image: 'https://picsum.photos/seed/artist3/300/300',
      genres: ['Indie Pop', 'Psychedelic', 'Alt'],
    },
  ],

  playlists: [
    {
      id: 1,
      name: 'Gentle Lift',
      cover: 'https://picsum.photos/seed/pl1/300/300',
      songCount: 8,
      mood: 'uplifting',
    },
    {
      id: 2,
      name: 'Sunday Chill',
      cover: 'https://picsum.photos/seed/pl2/300/300',
      songCount: 12,
      mood: 'chill',
    },
    {
      id: 3,
      name: 'Deep Focus',
      cover: 'https://picsum.photos/seed/pl3/300/300',
      songCount: 10,
      mood: 'focus',
    },
    {
      id: 4,
      name: 'Late Night Drive',
      cover: 'https://picsum.photos/seed/pl4/300/300',
      songCount: 9,
      mood: 'reflective',
    },
    {
      id: 5,
      name: 'Morning Energy',
      cover: 'https://picsum.photos/seed/pl5/300/300',
      songCount: 11,
      mood: 'energy',
    },
  ],

};
