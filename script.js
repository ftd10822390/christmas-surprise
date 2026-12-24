const snow = document.getElementById('snow');
for (let i = 0; i < 75; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > 0.45 ? '❄' : '•';
  flake.style.left = Math.random() * 100 + 'vw';
  flake.style.fontSize = (8 + Math.random() * 13) + 'px';
  flake.style.animationDuration = (7 + Math.random() * 12) + 's';
  flake.style.animationDelay = (-Math.random() * 18) + 's';
  snow.appendChild(flake);
}
document.getElementById('giftButton').addEventListener('click', () => {
  const message = document.getElementById('message');
  message.classList.remove('hidden');
  document.getElementById('giftButton').textContent = '❤️ Gift opened!';
  document.getElementById('giftButton').disabled = true;
  message.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
