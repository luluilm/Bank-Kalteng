let ukuranFont = localStorage.getItem('ukuranFont') 
  ? parseInt(localStorage.getItem('ukuranFont')) 
  : 100;

document.body.style.fontSize = ukuranFont + '%';

function ubahUkuranFont(delta) {
  ukuranFont = Math.min(150, Math.max(80, ukuranFont + delta * 10)); // Batas 80% - 150%
  document.body.style.fontSize = ukuranFont + '%';
  localStorage.setItem('ukuranFont', ukuranFont);
}

function search(input) {
  const query = input.value.toLowerCase();
  const container = document.querySelector('.button-group');
  const buttons = container.querySelectorAll('a.button');
  
  buttons.forEach(btn => {
    const text = btn.textContent.toLowerCase();
    btn.style.display = text.includes(query) ? 'flex' : 'none';
  });
}



