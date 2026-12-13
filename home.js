const modal      = document.getElementById('contactModal');
const openBtn    = document.getElementById('openContact');
const closeBtn   = document.getElementById('closeContact');
const form       = document.getElementById('contactForm');
const formScreen = document.getElementById('formScreen');
const sentScreen = document.getElementById('sentScreen');
const submitBtn  = document.getElementById('submitBtn');
const formError  = document.getElementById('formError');

function resetModal() {
form.reset();
formScreen.hidden = false;
sentScreen.hidden = true;
formError.hidden = true;
submitBtn.disabled = false;
submitBtn.textContent = 'Submit Form';
}

openBtn.addEventListener('click', () => modal.showModal());
closeBtn.addEventListener('click', () => modal.close());

// Click on the dimmed backdrop closes it too
modal.addEventListener('click', (e) => {
if (e.target === modal) modal.close();
});

// Reset after closing so it's fresh next time
modal.addEventListener('close', resetModal);

form.addEventListener('submit', async (e) => {
e.preventDefault();
submitBtn.disabled = true;
submitBtn.textContent = 'Sending...';
formError.hidden = true;

try {
    const res = await fetch(form.action, {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new FormData(form)
    });
    const data = await res.json();

    if (data.success) {
    formScreen.hidden = true;
    sentScreen.hidden = false;
    } else {
    throw new Error(data.message);
    }
} catch (err) {
    formError.hidden = false;
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit Form';
}
});
