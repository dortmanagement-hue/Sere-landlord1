document.addEventListener('DOMContentLoaded', () => {
  const infoBtn = document.createElement('button');
  infoBtn.textContent = 'Show Info';
  infoBtn.type = 'button';
  infoBtn.style.margin = '12px';

  infoBtn.addEventListener('click', () => {
    const now = new Date().toLocaleString();
    alert(`SERE Landlord — ${now}`);
  });

  const h1 = document.querySelector('h1');
  if (h1) h1.insertAdjacentElement('afterend', infoBtn);

  console.log('script.js loaded');
});

function showMessage() {
  alert("Your website is connected and working!");
}

window.showMessage = showMessage;
