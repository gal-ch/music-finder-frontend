/* ============================================================
   Screen 6: Saved Playlists Library
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Library = {

  render() {
    const { playlists } = MOCK_DATA;

    const cards = playlists.map(pl => `
      <div class="library-card">
        <div class="library-cover-wrap">
          <img class="library-cover" src="${pl.cover}" alt="${pl.name}" loading="lazy">
          <div class="library-play-overlay">
            <button class="play-btn" title="Play ${pl.name}">&#9654;</button>
          </div>
        </div>
        <div class="library-card-body">
          <div class="library-name">${pl.name}</div>
          <div class="library-meta">${pl.songCount} songs</div>
          <span class="mood-tag">${pl.mood}</span>
        </div>
      </div>
    `).join('');

    return `
      <h1 class="screen-title">My Library</h1>
      <p class="screen-subtitle">Your saved playlists 🎧</p>

      <div class="library-grid">
        ${cards}
      </div>
    `;
  },

  init(_container) {},

};
