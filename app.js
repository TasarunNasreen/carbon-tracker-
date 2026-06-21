const $ = (selector) => document.querySelector(selector);
const toast = (message) => {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
};

document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach((nav) => nav.classList.remove('active'));
  item.classList.add('active');
  toast(`${item.dataset.tab} view selected`);
}));

$('#completeChallenge').addEventListener('click', (event) => {
  event.currentTarget.textContent = '✓ Completed · +40 pts';
  event.currentTarget.disabled = true;
  toast('Beautiful work — 2.3 kg CO₂e avoided!');
});

$('#joinButton').addEventListener('click', (event) => {
  event.currentTarget.textContent = '✓ Joined';
  toast('You joined Bengaluru goes car-free');
});

const modal = $('#modalBackdrop');
$('#coachButton').addEventListener('click', () => { modal.hidden = false; $('#modalClose').focus(); });
$('#modalClose').addEventListener('click', () => { modal.hidden = true; $('#coachButton').focus(); });
modal.addEventListener('click', (event) => { if (event.target === modal) modal.hidden = true; });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') modal.hidden = true; });

$('#setReminder').addEventListener('click', () => { modal.hidden = true; toast('Smart reminder set for Saturday morning'); });
$('#notifyButton').addEventListener('click', () => toast('You’re all caught up'));
$('#detailsButton').addEventListener('click', () => toast('Transport is your biggest opportunity this month'));
$('#reportButton').addEventListener('click', () => toast('June report: 18% lower emissions, 6 actions completed'));
