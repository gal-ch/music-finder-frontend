/* ============================================================
   Screen 5: User Profile
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Profile = {

  render() {
    const { user, playlists, songs } = MOCK_DATA;

    const genreChips = user.topGenres.map(g => `
      <span class="genre-chip">${g}</span>
    `).join('');

    const recentPls = playlists.slice(0, 3).map(pl => `
      <div class="recent-pl-card">
        <img class="recent-pl-cover" src="${pl.cover}" alt="${pl.name}" loading="lazy">
        <div class="recent-pl-name">${pl.name}</div>
      </div>
    `).join('');

    const miniCovers = songs.slice(0, 8).map(song => `
      <img class="liked-mini-cover" src="${song.cover}" alt="${song.title}" loading="lazy">
    `).join('');

    return `
      <!-- Profile banner -->
      <div class="profile-top">
        <div class="profile-avatar">${user.initials}</div>
        <div class="profile-info">
          <div class="profile-name">${user.name}</div>
          <div class="profile-username">@${user.name.toLowerCase()}</div>
          <div class="genres-list">
            ${genreChips}
          </div>
        </div>
      </div>

      <!-- Two-column section -->
      <div class="profile-layout">

        <div>
          <p class="section-title">Recently Generated</p>
          <div class="recent-playlists">
            ${recentPls}
          </div>
        </div>

        <div>
          <p class="section-title">Liked Songs</p>
          <div class="liked-mini-grid">
            ${miniCovers}
          </div>
        </div>

      </div>
    `;
  },

  init(_container) {},

};
