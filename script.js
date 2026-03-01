let notes = ["This is my first note", "Remember to buy groceries"];

document.getElementById("noteForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const noteInput = document.getElementById("noteInput");
    const newNote = noteInput.value;
    if (newNote !== "") {
        notes.push(newNote);
        noteInput.value = "";
        displayNotes();
    }
});

function displayNotes() {
    const noteList = document.getElementById("noteList");
    noteList.innerHTML = "";
    notes.forEach(function(note) {
        const noteItem = document.createElement("div");
        noteItem.classList.add("note");
        noteItem.textContent = note;
        noteList.appendChild(noteItem);
    });
}
displayNotes(); 