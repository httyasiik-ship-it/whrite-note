const noteInput = document.getElementById('noteInput');
const saveNoteBtn = document.getElementById('saveNote');
const notesList = document.getElementById('notesList');


let notes = JSON.parse(localStorage.getItem('notes')) || [];

// دالة عرض الملاحظات في الصفحة
function displayNotes() {
  notesList.innerHTML = '';
  notes.forEach((noteText, index) => {
    const li = document.createElement('li');
    li.textContent = noteText;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.title = 'حذف الملاحظة';

deleteBtn.onclick =() => {
      notes.splice(index, 1);
      saveNotes();
      displayNotes();
    };

    li.appendChild(deleteBtn);
    notesList.appendChild(li);
  });
}

function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// حدث زر الحفظ
saveNoteBtn.addEventListener('click', () => {
  const text = noteInput.value.trim();
  if (text === '') {
    alert('يرجى كتابة الملاحظة أولاً.');
    return;
  }
  notes.push(text);
  saveNotes();
  displayNotes();
  noteInput.value = '';
});

// عرض الملاحظات عند تحميل الصفحة
displayNotes();


