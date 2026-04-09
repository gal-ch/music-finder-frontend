/* ============================================================
   Screen 2: Generated Playlist
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Playlist = {

  render() {
    const { playlists, songs } = MOCK_DATA;
    const pl = playlists[0]; // "Gentle Lift"

    const rows = songs.map((song, i) => `
      <div class="song-row">
        <span class="song-row-num">${i + 1}</span>
        <img class="song-cover-sm" src="${song.cover}" alt="${song.title}" loading="lazy">
        <div class="song-col-title">
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist}</div>
        </div>
        <div class="song-col-album">${song.album}</div>
        <span class="song-duration">${song.duration}</span>
        <div class="song-actions">
          <button class="thumb-btn" data-action="like"    data-id="${song.id}" title="Like">👍</button>
          <button class="thumb-btn" data-action="dislike" data-id="${song.id}" title="Dislike">👎</button>
        </div>
      </div>
    `).join('');

    return `
      <div class="playlist-hero">
        <img class="playlist-hero-cover" src="${pl.cover}" alt="${pl.name}" loading="lazy">
        <div class="playlist-hero-content">
          <div class="playlist-generated-tag">Generated for you</div>
          <h1 class="playlist-hero-title">${pl.name}</h1>
          <p class="playlist-hero-meta">${pl.songCount} songs · ${pl.mood} mood</p>
        </div>
      </div>

      <div class="songs-section">
        <div class="song-list-header">
          <span>#</span>
          <span></span>
          <span>Title</span>
          <span>Album</span>
          <span style="text-align:right">Time</span>
          <span></span>
        </div>
        <div class="songs-list">
          ${rows}
        </div>
      </div>
    `;
  },

  init(container) {
    container.querySelectorAll('.thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row      = btn.closest('.song-row');
        const action   = btn.dataset.action;
        const opposite = action === 'like' ? 'dislike' : 'like';

        if (btn.classList.contains('active')) {
          btn.classList.remove('active');
        } else {
          btn.classList.add('active');
          row.querySelector(`[data-action="${opposite}"]`).classList.remove('active');
        }
      });
    });
  },

};
