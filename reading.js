let currentBookName = "";
function registerReader() {
    const nameInput = document.getElementById('codename').value.trim();
    if (!nameInput) {
        alert("Psst! Tell us what to call you first 🍄");
        return;
    }
    document.getElementById('greeting-text').innerText = `Good evening, ${nameInput}!`;
    document.getElementById('logging-in-stuff').style.display = 'none';
    document.getElementById('main-app-wrapper').style.display = 'block';
}
function switchReader() {
    document.getElementById('main-app-wrapper').style.display = 'none';
    document.getElementById('logging-in-stuff').style.display = 'flex';
    document.getElementById('codename').value = "";
}
function switchTab(tabName, clickedBtn) {
    const allTabs = document.querySelectorAll('.reading-tab');
    allTabs.forEach(tab => tab.style.display = 'none');
    const allBtns = document.querySelectorAll('.action-butn');
    allBtns.forEach(btn => btn.classList.remove('active'));
    document.getElementById(`${tabName}-tab`).style.display = 'block';
    clickedBtn.classList.add('active');
}
function handlePDFUpload(event) {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf") {
        currentBookName = file.name.replace(".pdf", "");
        const fileURL = URL.createObjectURL(file);
        document.getElementById('upload-box').style.display = 'none';
        document.getElementById('reader-workspace').style.display = 'block';
        document.getElementById('current-book-title').innerText = `📖 Reading: ${currentBookName}`;
        document.getElementById('pdf-viewer').src = `${fileURL}#toolbar=0&navpanes=0`;
    } else {
        alert("Please upload a valid PDF file! 📄");
    }
}
function resetUpload() {
    document.getElementById('reader-workspace').style.display = 'none';
    document.getElementById('upload-box').style.display = 'block';
    document.getElementById('pdf-input').value = '';
    document.getElementById('pdf-viewer').src = '';
}
function saveCurrentBookToShelf() {
    if (!currentBookName) return;
    const shelf = document.getElementById('book-keeper');
    const emptyMsg = shelf.querySelector('.the-base');
    if (emptyMsg) emptyMsg.remove();
    const bookSpine = document.createElement('div');
    bookSpine.className = 'saved-book-spine';
    bookSpine.innerText = currentBookName;
    bookSpine.title = currentBookName;
    shelf.appendChild(bookSpine);
    alert(`"${currentBookName}" was added to your shelf! 🏷️🌿`);
}