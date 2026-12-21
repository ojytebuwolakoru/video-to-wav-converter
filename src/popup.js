'use strict';
const startBox = document.getElementById('from');
const endBox = document.getElementById('until');
const note = document.querySelector('[data-demo-status]');
const describePassage = () => {
  const from = Number(startBox.value), until = Number(endBox.value);
  if (startBox.value === '' || endBox.value === '' || from < 0 || until > 24 || from >= until) {
    note.textContent = 'Choose a start before the end, within this 24-second example.';
    return;
  }
  note.textContent = `Demo passage: ${from}–${until} seconds, ${until - from} seconds total. WAV · 16-bit PCM. No audio processed.`;
};
startBox.addEventListener('input', describePassage);
endBox.addEventListener('input', describePassage);
document.querySelector('[data-demo-primary]').addEventListener('click', describePassage);
