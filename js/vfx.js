// vfx.js — Visual effects (particles, floating XP, screen shake, level-up)

const VFX = {
  layer: null,

  init() {
    this.layer = document.getElementById('vfx-layer');
  },

  // Enhanced confetti with different types
  confetti(x, y, count = 30, type = 'celebration') {
    if (!this.layer) return;
    
    const configs = {
      celebration: {
        emojis: ['🎉', '✨', '⭐', '💫', '🌟', '💥', '🎊'],
        colors: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'],
        velocity: 150,
        gravity: 200
      },
      success: {
        emojis: ['✅', '💚', '🎯', '⚡', '💎', '🏆'],
        colors: ['#10b981', '#34d399', '#6ee7b7'],
        velocity: 120,
        gravity: 150
      },
      levelup: {
        emojis: ['👑', '🚀', '💎', '⭐', '🌟', '✨', '🎆'],
        colors: ['#ffd700', '#ffed4e', '#f39c12', '#e67e22'],
        velocity: 200,
        gravity: 100
      }
    };
    
    const config = configs[type] || configs.celebration;
    
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      if (Math.random() > 0.5) {
        particle.textContent = config.emojis[Math.floor(Math.random() * config.emojis.length)];
      } else {
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.backgroundColor = config.colors[Math.floor(Math.random() * config.colors.length)];
        particle.style.borderRadius = '50%';
      }
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.position = 'absolute';
      particle.style.pointerEvents = 'none';
      particle.style.fontSize = '1.5rem';
      particle.style.zIndex = '1000';
      
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const velocity = config.velocity + Math.random() * 100;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;
      
      this.layer.appendChild(particle);
      this.animateParticle(particle, vx, vy, config.gravity);
    }
  },

  animateParticle(particle, vx, vy, gravity = 200) {
    const startTime = Date.now();
    const duration = 2000 + Math.random() * 1000;
    const startX = parseFloat(particle.style.left);
    const startY = parseFloat(particle.style.top);
    const rotationSpeed = (Math.random() - 0.5) * 720; // degrees per second
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;
      
      if (progress >= 1) {
        particle.remove();
        return;
      }
      
      const x = startX + vx * (elapsed / 1000);
      const y = startY + vy * (elapsed / 1000) + (gravity * Math.pow(elapsed / 1000, 2)) / 2;
      const opacity = Math.max(0, 1 - progress);
      const rotation = rotationSpeed * (elapsed / 1000);
      const scale = 1 - progress * 0.3;
      
      particle.style.left = x + 'px';
      particle.style.top = y + 'px';
      particle.style.opacity = opacity;
      particle.style.transform = `rotate(${rotation}deg) scale(${scale})`;
      
      requestAnimationFrame(animate);
    };
    
    animate();
  },

  // Enhanced floating XP with animation
  floatingXP(x, y, amount, type = 'normal') {
    if (!this.layer) return;
    
    const label = document.createElement('div');
    label.className = 'floating-xp';
    
    const colors = {
      normal: 'var(--accent-primary)',
      bonus: '#ffd700',
      perfect: '#ff6b6b',
      streak: '#ff9500'
    };
    
    const prefixes = {
      normal: '+',
      bonus: '🎉 +',
      perfect: '✨ +',
      streak: '🔥 +'
    };
    
    label.textContent = `${prefixes[type] || '+'}${amount} XP`;
    label.style.left = x + 'px';
    label.style.top = y + 'px';
    label.style.color = colors[type] || colors.normal;
    label.style.fontWeight = '700';
    label.style.fontSize = type === 'bonus' ? '2rem' : '1.5rem';
    label.style.textShadow = '2px 2px 4px rgba(0,0,0,0.5)';
    label.style.animation = type === 'bonus' ? 'floatUpBig 1.5s ease-out forwards' : 'floatUp 1s ease-out forwards';
    
    this.layer.appendChild(label);
    
    setTimeout(() => label.remove(), type === 'bonus' ? 1500 : 1000);
  },

  // Pulsing effect for elements
  pulse(element, color = 'var(--accent-primary)', duration = 600) {
    if (!element) return;
    
    const originalBoxShadow = element.style.boxShadow;
    const pulseAnimation = `pulse-${Date.now()}`;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ${pulseAnimation} {
        0% { box-shadow: 0 0 0 0 ${color}; }
        70% { box-shadow: 0 0 0 10px transparent; }
        100% { box-shadow: 0 0 0 0 transparent; }
      }
    `;
    document.head.appendChild(style);
    
    element.style.animation = `${pulseAnimation} ${duration}ms ease-out`;
    
    setTimeout(() => {
      element.style.animation = '';
      element.style.boxShadow = originalBoxShadow;
      style.remove();
    }, duration);
  },

  // Shake effect with different intensities
  shake(element, intensity = 'medium') {
    if (!element) return;
    
    const intensities = {
      light: 5,
      medium: 10,
      strong: 15
    };
    
    const shakeDistance = intensities[intensity] || intensities.medium;
    const shakeAnimation = `shake-${Date.now()}`;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes ${shakeAnimation} {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-${shakeDistance}px); }
        20%, 40%, 60%, 80% { transform: translateX(${shakeDistance}px); }
      }
    `;
    document.head.appendChild(style);
    
    element.style.animation = `${shakeAnimation} 0.5s ease-in-out`;
    
    setTimeout(() => {
      element.style.animation = '';
      style.remove();
    }, 500);
  },

  // Enhanced screen shake
  screenShake(intensity = 'medium') {
    const body = document.body;
    this.shake(body, intensity);
  },

  // Ripple effect
  ripple(x, y, color = 'var(--accent-primary)') {
    if (!this.layer) return;
    
    const ripple = document.createElement('div');
    ripple.style.cssText = `
      position: absolute;
      left: ${x}px;
      top: ${y}px;
      width: 0;
      height: 0;
      border-radius: 50%;
      background: ${color};
      opacity: 0.6;
      pointer-events: none;
      animation: rippleEffect 0.6s ease-out forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes rippleEffect {
        to {
          width: 200px;
          height: 200px;
          left: ${x - 100}px;
          top: ${y - 100}px;
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    this.layer.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
      style.remove();
    }, 600);
  },

  // Sparkle effect
  sparkle(x, y, count = 5) {
    if (!this.layer) return;
    
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.cssText = `
          position: absolute;
          left: ${x + (Math.random() - 0.5) * 100}px;
          top: ${y + (Math.random() - 0.5) * 100}px;
          font-size: 1rem;
          pointer-events: none;
          animation: sparkleEffect 1s ease-out forwards;
        `;
        
        this.layer.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
      }, i * 100);
    }
    
    // Add sparkle animation if not exists
    if (!document.getElementById('sparkle-style')) {
      const style = document.createElement('style');
      style.id = 'sparkle-style';
      style.textContent = `
        @keyframes sparkleEffect {
          0% { opacity: 0; transform: scale(0) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
          100% { opacity: 0; transform: scale(0) rotate(360deg); }
        }
      `;
      document.head.appendChild(style);
    }
  },

  // Level-up overlay
  showLevelUp(level) {
    const overlay = document.getElementById('levelup-overlay');
    if (!overlay) return;
    
    overlay.innerHTML = `
      <div class="glass-panel" style="padding: 3rem; text-align: center; max-width: 500px;">
        <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
        <h1 style="font-size: 2.5rem; margin-bottom: 0.5rem; background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
          Level Up!
        </h1>
        <p style="font-size: 1.5rem; color: var(--text-secondary); margin-bottom: 2rem;">
          You're now a <strong style="color: ${level.color};">${level.name}</strong>!
        </p>
        <button class="btn btn-primary" onclick="VFX.hideLevelUp()">Continue</button>
      </div>
    `;
    
    overlay.classList.remove('hidden');
    
    // Confetti from center
    setTimeout(() => {
      this.confetti(window.innerWidth / 2, window.innerHeight / 2, 50);
    }, 300);
  },

  hideLevelUp() {
    const overlay = document.getElementById('levelup-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  },

  // Badge notification
  showBadge(badge) {
    const notification = document.getElementById('badge-notification');
    if (!notification) return;
    
    notification.innerHTML = `
      <div style="font-size: 4rem; margin-bottom: 1rem;">${badge.icon}</div>
      <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Badge Earned!</h2>
      <p style="font-size: 1.25rem; font-weight: 600; color: var(--accent-primary); margin-bottom: 0.5rem;">
        ${badge.name}
      </p>
      <p style="color: var(--text-secondary);">${badge.description}</p>
    `;
    
    notification.classList.remove('hidden');
    
    setTimeout(() => {
      notification.classList.add('hidden');
    }, 3000);
  },

  // Toast notification
  toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideOutRight 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 3000);
  }
};

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  VFX.init();
});
