const scriptURL = 'https://script.google.com/macros/s/AKfycbx6Wq9K1FMdqvN0ntlJ2dZBHSi-Z_oFys58ax15bYfbz9cCSS9uFsr-EYFJuzVs8IY7/exec'
const form = document.forms['submit-to-google-sheet']
const msg = document.getElementById("status-msg")

form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
        .then(response => console.log('Success!', response))
        .catch(error => console.error('Error!', error.message))
})

document.getElementById('submit-to-google-sheet').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission for demo purposes

    // Show popup
    document.getElementById('popup').style.display = 'block';
    document.body.classList.add('popup-open');
});

document.getElementById('closeBtn').addEventListener('click', function() {
    // Hide popup
    document.getElementById('popup').style.display = 'none';
    document.body.classList.remove('popup-open');
    document.getElementById('submit-to-google-sheet').reset();
});
