/* ============================================================
   Screen 3: Liked Songs / Taste Profile
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Liked = {

  render() {
    const { songs } = MOCK_DATA;
    const filters = ['All', 'Uplifting', 'Chill', 'Focus', 'Reflective', 'Sad'];

    const filterPills = filters.map((f, i) => `
      <button class="filter-pill ${i === 0 ? 'active' : ''}" data-filter="${f.toLowerCase()}">${f}</button>
    `).join('');

    const songCards = songs.map(song => `
      <div class="liked-card">
        <img class="liked-card-cover" src="${song.cover}" alt="${song.title}" loading="lazy">
        <div class="liked-card-body">
          <div class="liked-card-title">${song.title}</div>
          <div class="liked-card-artist">${song.artist}</div>
          <span class="mood-tag">${song.moodTags[0]}</span>
        </div>
      </div>
    `).join('');

    return `
      <h1 class="screen-title">Taste Profile</h1>
      <p class="screen-subtitle">Songs you've loved ❤️</p>

      <div class="filter-pills">
        ${filterPills}
      </div>

      <div class="liked-grid">
        ${songCards}
      </div>
    `;
  },

  init(container) {
    container.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        container.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
    });
  },

};
