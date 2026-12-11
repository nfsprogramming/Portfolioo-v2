const MY_EMAIL = 'you@example.com'; // change this to your email

document.getElementById('contact').addEventListener('submit', event => {
  event.preventDefault(); // the browser has already checked the required fields
  const data = new FormData(event.target);
  const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
  location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById('status').textContent = 'Opening your email app. Press send there to finish.';
});
