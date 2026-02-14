class UI {
    constructor(guestListId, nameInputId, learnInputId) {
        this.guestList = document.getElementById(guestListId);
        this.nameInput = document.getElementById(nameInputId);
        this.learnInput = document.getElementById(learnInputId);
    }

    renderEntry({ name, learn }) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        li.innerHTML = `<div class="guest-info"><strong>${name}</strong><span>Learned: ${learn}</span></div>`;
        this.guestList.appendChild(li);
    }

    clearInputs() {
        this.nameInput.value = '';
        this.learnInput.value = '';
    }

    getNewEntry() {
        const name = this.nameInput.value.trim();
        const learn = this.learnInput.value.trim();

        if (name === '' || learn === '') {
            alert("Please fill in both fields!");
            return null;
        }
        return { name, learn };
    }
}