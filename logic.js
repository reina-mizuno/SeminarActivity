document.addEventListener('DOMContentLoaded', () => {
    const ui = new UI('guest-list', 'nameInput', 'learnInput');
    const storage = new Storage('guestbook_entries');

    // Load existing entries on startup
    const entries = storage.getEntries();
    entries.forEach(entry => ui.renderEntry(entry));

    // Handle form submission
    document.getElementById('addEntryButton').addEventListener('click', () => {
        const newEntry = ui.getNewEntry();
        if (newEntry) {
            storage.saveEntry(newEntry.name, newEntry.learn);
            ui.renderEntry(newEntry);
            ui.clearInputs();
        }
    });
});