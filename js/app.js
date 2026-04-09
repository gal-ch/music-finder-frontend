/* ============================================================
   MoodTunes — App Router
   Manages screen navigation and initial render.
   ============================================================ */

const App = (() => {
  let current = 'home';

  const SCREEN_IDS = ['home', 'playlist', 'liked', 'search', 'profile', 'library'];

  const MODULE_MAP = {
    home:     () => window.Screens.Home,
    playlist: () => window.Screens.Playlist,
    liked:    () => window.Screens.Liked,
    search:   () => window.Screens.Search,
    profile:  () => window.Screens.Profile,
    library:  () => window.Screens.Library,
  };

  function navigate(screenName) {
    if (screenName === current) return;

    // Deactivate current screen + nav button
    document.getElementById(`screen-${current}`).classList.remove('active');
    const prevBtn = document.querySelector(`.nav-btn[data-screen="${current}"]`);
    if (prevBtn) prevBtn.classList.remove('active');

    // Activate new screen + nav button
    current = screenName;
    document.getElementById(`screen-${current}`).classList.add('active');
    const nextBtn = document.querySelector(`.nav-btn[data-screen="${current}"]`);
    if (nextBtn) nextBtn.classList.add('active');
  }

  function init() {
    // Render every screen and call its init()
    SCREEN_IDS.forEach(id => {
      const container = document.getElementById(`screen-${id}`);
      const mod = MODULE_MAP[id]();
      container.innerHTML = mod.render();
      mod.init(container);
    });

    // Wire up bottom navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.screen));
    });
  }

  return { navigate, init };
})();

window.App = App;

document.addEventListener('DOMContentLoaded', () => App.init());
