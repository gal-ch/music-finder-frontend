/* ============================================================
   Screen 1: Home / Mood Entry
   ============================================================ */

window.Screens = window.Screens || {};

window.Screens.Home = {

  render() {
    const { user } = MOCK_DATA;
    return `
      <div class="home-header">
        <p class="home-greeting-sub">Good evening 🌙</p>
        <h1 class="home-greeting">Hey, ${user.name} 👋</h1>
        <p class="screen-subtitle">Set your mood and we'll generate the perfect playlist.</p>
      </div>

      <div class="home-layout">

        <!-- Left: sliders -->
        <div class="home-left-col">

          <div class="mood-card">
            <div class="mood-label-row">
              <span class="mood-label-text">Energy Level</span>
              <span class="slider-val" id="energy-value">65</span>
            </div>
            <input type="range" min="0" max="100" value="65" id="energy-slider">
            <div class="slider-ends">
              <span>😴 Low</span>
              <span>⚡ High</span>
            </div>
          </div>

          <div class="mood-card">
            <div class="mood-label-row">
              <span class="mood-label-text">Emotion</span>
              <span class="slider-val" id="emotion-value">Neutral 😐</span>
            </div>
            <input type="range" min="0" max="4" value="2" id="emotion-slider">
            <div class="slider-ends">
              <span>😢 Sad</span>
              <span>😊 Happy</span>
            </div>
          </div>

        </div>

        <!-- Right: intent + CTA -->
        <div class="home-right-col">

          <div class="intent-section">
            <p class="section-title">What's your intent?</p>
            <div class="intent-grid">
              <button class="intent-btn active" data-intent="relax">😌 Relax</button>
              <button class="intent-btn"        data-intent="lift">🚀 Lift me up</button>
              <button class="intent-btn"        data-intent="reflect">🌊 Reflect</button>
              <button class="intent-btn"        data-intent="focus">🎯 Focus</button>
            </div>
          </div>

          <button class="cta-btn" id="generate-btn">✨ Generate Playlist</button>

        </div>

      </div>
    `;
  },

  init(container) {
    // Energy slider
    const energySlider = container.querySelector('#energy-slider');
    const energyValue  = container.querySelector('#energy-value');
    energySlider.addEventListener('input', () => {
      energyValue.textContent = energySlider.value;
    });

    // Emotion slider
    const emotionSlider = container.querySelector('#emotion-slider');
    const emotionValue  = container.querySelector('#emotion-value');
    const labels = ['Sad 😢', 'A bit down 😕', 'Neutral 😐', 'Pretty good 🙂', 'Happy 😊'];
    emotionSlider.addEventListener('input', () => {
      emotionValue.textContent = labels[+emotionSlider.value];
    });

    // Intent buttons — single selection
    container.querySelectorAll('.intent-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.intent-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Generate → Playlist screen
    container.querySelector('#generate-btn').addEventListener('click', () => {
      window.App.navigate('playlist');
    });
  },

};
