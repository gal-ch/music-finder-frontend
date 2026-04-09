/* ============================================================
   Screen 4: Search
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Search = {

  render() {
    const { songs, artists } = MOCK_DATA;
    const topSongs = songs.slice(0, 6);

    const songRows = topSongs.map(song => `
      <div class="search-song-row">
        <img class="song-cover-sm" src="${song.cover}" alt="${song.title}" loading="lazy">
        <div class="song-col-title">
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist} · ${song.album}</div>
        </div>
        <span class="song-duration">${song.duration}</span>
      </div>
    `).join('');

    const artistCards = artists.map(artist => `
      <div class="artist-card">
        <img class="artist-avatar" src="${artist.image}" alt="${artist.name}" loading="lazy">
        <div>
          <div class="artist-name">${artist.name}</div>
          <div class="artist-genres">${artist.genres.join(' · ')}</div>
        </div>
      </div>
    `).join('');

    return `
      <h1 class="screen-title">Search</h1>
      <p class="screen-subtitle">Find songs, artists, and albums.</p>

      <div class="search-bar-wrapper">
        <span class="search-icon">🔍</span>
        <input type="search" class="search-input" placeholder="Songs, artists, albums..." value="chill">
      </div>

      <div class="search-layout">

        <div class="search-songs-col">
          <p class="section-title">Top Songs</p>
          <div>
            ${songRows}
          </div>
        </div>

        <div class="search-artists-col">
          <p class="section-title">Artists</p>
          ${artistCards}
        </div>

      </div>
    `;
  },

  init(_container) {},

};
