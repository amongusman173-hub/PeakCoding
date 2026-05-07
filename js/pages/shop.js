// shop.js — XP Shop

class ShopPage {
  render(container, params) {
    const xp = Storage.getXP();
    const owned = Storage.get('shop_owned', []);

    const items = [
      { id:'anim_sea',      name:'🌊 Ocean Theme',    icon:'🌊', desc:'Animated deep blue ocean background',  cost:200,  type:'anim_theme' },
      { id:'anim_galaxy',   name:'🌌 Galaxy Theme',   icon:'🌌', desc:'Animated galaxy background (no light/dark)',cost:400, type:'anim_theme' },
      { id:'anim_forest',   name:'🌲 Forest Theme',   icon:'🌲', desc:'Animated calm green forest background', cost:200,  type:'anim_theme' },
      { id:'anim_aurora',   name:'🌈 Aurora Theme',   icon:'🌈', desc:'Animated aurora borealis background',   cost:500,  type:'anim_theme' },
      { id:'badge_star',    name:'⭐ Star Badge',      icon:'⭐', desc:'Show off your dedication',              cost:100,  type:'badge' },
      { id:'badge_fire',    name:'🔥 Fire Badge',      icon:'🔥', desc:'For the most dedicated learners',       cost:150,  type:'badge' },
      { id:'badge_diamond', name:'💎 Diamond Badge',   icon:'💎', desc:'Ultra rare prestige badge',             cost:500,  type:'badge' },
      { id:'badge_crown',   name:'👑 Crown Badge',     icon:'👑', desc:'The ultimate achievement',              cost:1000, type:'badge' },
      { id:'heart_refill',  name:'Heart Refill',      icon:'❤️', desc:'Instantly refill all 5 hearts',         cost:50,   type:'consumable' },
      { id:'hint_pack',     name:'Hint Pack (x5)',    icon:'💡', desc:'5 free hints, no heart cost',            cost:75,   type:'consumable' },
      { id:'streak_shield', name:'Streak Shield',     icon:'🛡️', desc:'Protect your streak for 1 day',         cost:100,  type:'consumable' },
    ];

    container.innerHTML = `
      <div style="max-width:900px;margin:0 auto;padding:1.5rem;">
        <header style="margin-bottom:1.5rem;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <div style="display:flex;align-items:center;gap:1rem;">
            <button class="btn btn-secondary" id="shop-back-btn">← Back</button>
            <div>
              <h1 style="font-size:1.75rem;margin-bottom:0.25rem;">🛒 Shop</h1>
              <p style="color:var(--text-secondary);font-size:0.9rem;">Spend your ⭐ XP on themes, badges, and boosts</p>
            </div>
          </div>
          <div style="background:var(--bg-tertiary);padding:0.75rem 1.25rem;border-radius:var(--radius-lg);font-weight:700;font-size:1.1rem;">
            ⭐ ${xp} XP available
          </div>
        </header>

        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem;" id="shop-grid"></div>
      </div>
    `;

    document.getElementById('shop-back-btn')?.addEventListener('click', () => App.navigate('home'));

    const grid = document.getElementById('shop-grid');
    items.forEach(item => {
      const isOwned = owned.includes(item.id);
      const canAfford = xp >= item.cost;

      const card = document.createElement('div');
      card.className = 'glass-panel';
      card.style.cssText = `padding:1.25rem;text-align:center;opacity:${isOwned ? '0.7' : '1'};`;
      card.innerHTML = `
        <div style="font-size:2.5rem;margin-bottom:0.5rem;">${item.icon}</div>
        <div style="font-weight:700;margin-bottom:0.25rem;">${item.name}</div>
        <div style="font-size:0.8rem;color:var(--text-secondary);margin-bottom:1rem;">${item.desc}</div>
        <div style="font-size:0.9rem;font-weight:700;color:var(--accent-primary);margin-bottom:0.75rem;">⭐ ${item.cost} XP</div>
        <button class="btn ${isOwned ? 'btn-secondary' : canAfford ? 'btn-primary' : 'btn-secondary'}"
          style="width:100%;font-size:0.875rem;${!canAfford && !isOwned ? 'opacity:0.5;' : ''}"
          ${isOwned || !canAfford ? 'disabled' : ''}
          data-id="${item.id}" data-cost="${item.cost}" data-type="${item.type}">
          ${isOwned ? '✅ Owned' : canAfford ? 'Buy' : `Need ${item.cost - xp} more XP`}
        </button>
      `;

      if (!isOwned && canAfford) {
        card.querySelector('button').addEventListener('click', (e) => {
          const btn = e.currentTarget;
          const id = btn.dataset.id;
          const cost = parseInt(btn.dataset.cost);
          const type = btn.dataset.type;

          if (confirm(`Buy ${item.name} for ${cost} XP?`)) {
            const currentXP = Storage.getXP();
            if (currentXP < cost) {
              VFX.toast('Not enough XP!', 'error');
              return;
            }
            // Deduct XP — use setXP directly to avoid going negative
            Storage.setXP(currentXP - cost);

            // Apply item
            const newOwned = Storage.get('shop_owned', []);
            newOwned.push(id);
            Storage.set('shop_owned', newOwned);

            if (type === 'consumable') {
              if (id === 'heart_refill') Storage.setHearts(5);
              if (id === 'hint_pack') Storage.set('free_hints', (Storage.get('free_hints', 0)) + 5);
              if (id === 'streak_shield') Storage.set('streak_shield', true);
            }
            if (type === 'anim_theme') {
              // Auto-apply the theme when purchased
              const themeId = id.replace('anim_', '');
              Storage.setSetting('animTheme', themeId);
              if (typeof LabsPage !== 'undefined') LabsPage.applyAnimTheme(themeId);
            }

            VFX.toast(`Purchased ${item.name}!`, 'success');
            App.updateUI();
            // Re-render
            App.navigate('shop');
          }
        });
      }

      grid.appendChild(card);
    });
  }
}
