const noteForm = document.getElementById("note-form");
const noteIdInput = document.getElementById("note-id");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const notesContainer = document.getElementById("notes-container");
const formHeading = document.getElementById("form-heading");
const saveButton = document.getElementById("save-button");
const cancelButton = document.getElementById("cancel-button");
const refreshButton = document.getElementById("refresh-button");
const message = document.getElementById("message");

// Load notes when the page opens
document.addEventListener("DOMContentLoaded", loadNotes);

// Load all notes from the backend
async function loadNotes() {
  try {
    const response = await fetch("/api/notes");

    if (!response.ok) {
      throw new Error("Failed to load notes");
    }

    const notes = await response.json();
    displayNotes(notes);
  } catch (error) {
    console.error(error);
    notesContainer.innerHTML = `
      <p class="error">Unable to load notes.</p>
    `;
  }
}

// Display notes in the page
function displayNotes(notes) {
  if (notes.length === 0) {
    notesContainer.innerHTML = `
      <p class="empty-message">No notes found. Create your first note.</p>
    `;
    return;
  }

  notesContainer.innerHTML = "";

  notes.forEach((note) => {
    const noteCard = document.createElement("article");
    noteCard.className = "note-card";

    const title = document.createElement("h3");
    title.textContent = note.title;

    const content = document.createElement("p");
    content.textContent = note.content;

    const date = document.createElement("div");
    date.className = "note-date";
    date.textContent = `Updated: ${formatDate(note.updated_at)}`;

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const editButton = document.createElement("button");
    editButton.className = "edit-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editNote(note));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteNote(note.id));

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    noteCard.appendChild(title);
    noteCard.appendChild(content);
    noteCard.appendChild(date);
    noteCard.appendChild(actions);

    notesContainer.appendChild(noteCard);
  });
}

// Create or update a note
noteForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = noteIdInput.value;
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    showMessage("Please enter both title and content.", "error");
    return;
  }

  const noteData = {
    title,
    content,
  };

  try {
    const url = id ? `/api/notes/${id}` : "/api/notes";
    const method = id ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(noteData),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Something went wrong");
    }

    showMessage(
      id ? "Note updated successfully." : "Note created successfully.",
      "success"
    );

    resetForm();
    loadNotes();
  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
});

// Fill the form with an existing note
function editNote(note) {
  noteIdInput.value = note.id;
  titleInput.value = note.title;
  contentInput.value = note.content;

  formHeading.textContent = "Edit Note";
  saveButton.textContent = "Update Note";
  cancelButton.style.display = "inline-block";

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Delete a note
async function deleteNote(id) {
  const confirmed = confirm("Are you sure you want to delete this note?");

  if (!confirmed) {
    return;
  }

  try {
    const response = await fetch(`/api/notes/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to delete note");
    }

    showMessage("Note deleted successfully.", "success");
    loadNotes();
  } catch (error) {
    console.error(error);
    showMessage(error.message, "error");
  }
}

// Reset the form
cancelButton.addEventListener("click", resetForm);

function resetForm() {
  noteForm.reset();
  noteIdInput.value = "";
  formHeading.textContent = "Create a Note";
  saveButton.textContent = "Save Note";
  cancelButton.style.display = "none";
}

// Refresh notes
refreshButton.addEventListener("click", loadNotes);

// Show a message to the user
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;

  setTimeout(() => {
    message.textContent = "";
    message.className = "";
  }, 3000);
}

// Format database date
function formatDate(dateString) {
  return new Date(dateString).toLocaleString();
}