const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
const clearBtn = document.querySelector(".clear-btn");

function saveNotes() {
  const notes = [];
  document.querySelectorAll(".input-box").forEach(note => {
    notes.push(note.innerText.trim());
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

function loadNotes() {
  const saved = JSON.parse(localStorage.getItem("notes") || "[]");
  notesContainer.innerHTML = "";
  saved.forEach(text => {
    const note = createNoteElement(text);
    notesContainer.appendChild(note);
  });
}

function createNoteElement(text = "") {
  const noteDiv = document.createElement("div");
  const inputBox = document.createElement("p");
  const img = document.createElement("img");

  noteDiv.className = "note";
  inputBox.className = "input-box";
  inputBox.contentEditable = "true";
  inputBox.innerText = text;
  img.src = "./images/delete.png";
  img.alt = "delete";

  noteDiv.appendChild(inputBox);
  noteDiv.appendChild(img);

  inputBox.addEventListener("keyup", saveNotes);
  img.addEventListener("click", () => {
    noteDiv.remove();
    saveNotes();
  });

  return noteDiv;
}

createBtn.addEventListener("click", () => {
  const newNote = createNoteElement();
  notesContainer.appendChild(newNote);
  newNote.querySelector(".input-box").focus();
  saveNotes();
});

clearBtn.addEventListener("click", () => {
  if (confirm("Clear all notes?")) {
    localStorage.removeItem("notes");
    notesContainer.innerHTML = "";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    document.execCommand("insertLineBreak");
    event.preventDefault();
  }
});

loadNotes();
