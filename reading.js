let currentBookName = "";
function handlePDFUpload(event) {
    const file = event.target.files[0]
}
if ( file && file.type == "application/pdf"  ) {
    currentBookName = file.name.replace(".pdf" , "");
    const fileURL= URL.createObjectURL(file);
    document.getElementById('upload-box').style.display- 'none';
    document.getElementById('reader-workspace').style.display = 'block';
    document.getElementById('current-book-title').innerText = `📖 Reading: ${currentBookName}`;
    document.getElementById('pdf-viewer').src = fileURL; 
}
else {
    alert("Please upload a PDF file");
}
function resetUpload() {
    document.getElementById('reader-workspace').style.display = 'none';
    document.getElementById('upload-box').style.display = 'block';
    document.getElementById('pdf-viewer').src = '';
}
function downloadPDF() {
    if(currentBookName) return;
    const shelf = document.getElementById('book-keeper');
    const emptyMsg = shelf.querySelector('.the-base');
    if (emptyMsg) emptyMsg.remove();
    const bookSpine = document.createElement('div');
    bookSpine.className = 'book-spine';
    bookSpine.innertext = currentBookName;
    bookSpine.title = currentBookName;
    shelf.appendChild(bookSpine);
}