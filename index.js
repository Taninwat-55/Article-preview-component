const shareBtn = document.querySelector('.share-links');
const sharePopup = document.querySelector('.share-popup');

shareBtn.addEventListener('click', () => {
  sharePopup.classList.toggle('active');
});

document.addEventListener('click', (e) => {
  if (
    sharePopup.classList.contains('active') &&
    !sharePopup.contains(e.target) &&
    !shareBtn.contains(e.target)
  ) {
    sharePopup.classList.remove('active');
  }
});
