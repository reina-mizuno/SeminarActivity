class Storage {
    constructor(key) {
        this.key = key;
    }

    getEntries() {
        const savedData = localStorage.getItem(this.key);
        return savedData ? JSON.parse(savedData) : [];
    }

    saveEntry(name, learn) {
        const entries = this.getEntries();
        entries.push({ name, learn });
        localStorage.setItem(this.key, JSON.stringify(entries));
    }
}