(() => {
  if (window.takumiKibakuInstalled) return;
  window.takumiKibakuInstalled = true;
  document.addEventListener('click', event => {
    const button = event.target.closest('.tk-glaze .tg-cast');
    if (!button) return;
    const hero = button.closest('.tg-hero');
    const bounds = hero.getBoundingClientRect();
    const x = event.detail ? event.clientX - bounds.left : bounds.width * .7;
    const y = event.detail ? event.clientY - bounds.top : bounds.height * .4;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layer = document.createElement('div');
    layer.className = 'tg-effects';
    layer.setAttribute('aria-hidden', 'true');
    const bird = document.createElement('span');
    bird.className = 'tg-flight';
    layer.append(bird);
    hero.append(layer);
    const startX = bounds.width * .63;
    const startY = bounds.height * .58;
    const facingLeft = x < startX;
    const direction = facingLeft ? -1 : 1;
    const slope = Math.atan2(y - startY, Math.abs(x - startX)) * 180 / Math.PI;
    const tilt = Math.max(-35, Math.min(35, slope)) * direction;
    const orientation = 'translate(-50%,-50%) rotate(' + tilt + 'deg) scaleX(' + direction + ')';
    const flight = bird.animate([
      {left: startX + 'px', top: startY + 'px', opacity: 0, transform: orientation + ' scale(.35)'},
      {left: startX + 'px', top: startY + 'px', opacity: 1, offset: .12, transform: orientation + ' scale(.45)'},
      {left: x + 'px', top: y + 'px', opacity: 1, transform: orientation + ' scale(.8)'}
    ], {duration: reduced ? 0 : 480, easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'forwards'});
    flight.finished.then(() => {
      bird.remove();
      const blast = document.createElement('div');
      blast.className = 'tg-blast';
      blast.style.left = x + 'px';
      blast.style.top = y + 'px';
      layer.append(blast);
      if (reduced) {
        blast.classList.add('tg-reduced');
        setTimeout(() => layer.remove(), 180);
        return;
      }
      blast.innerHTML = '<i class="tg-flash"></i><i class="tg-ring"></i><i class="tg-ring tg-ring-two"></i>';
      for (let i = 0; i < 9; i++) {
        const puff = document.createElement('i');
        puff.className = 'tg-smoke';
        const a = i * Math.PI * 2 / 9;
        puff.style.setProperty('--dx', Math.cos(a) * 48 + 'px');
        puff.style.setProperty('--dy', Math.sin(a) * 37 - 19 + 'px');
        puff.style.animationDelay = i * 12 + 'ms';
        blast.append(puff);
      }
      for (let i = 0; i < 18; i++) {
        const shard = document.createElement('i');
        shard.className = 'tg-shard';
        const a = i * Math.PI * 2 / 18;
        const distance = 38 + Math.random() * 54;
        shard.style.setProperty('--dx', Math.cos(a) * distance + 'px');
        shard.style.setProperty('--dy', Math.sin(a) * distance + 23 + 'px');
        shard.style.setProperty('--spin', (i % 2 ? 270 : -210) + 'deg');
        blast.append(shard);
      }
      setTimeout(() => layer.remove(), 1450);
    }).catch(() => layer.remove());
  });
})();
