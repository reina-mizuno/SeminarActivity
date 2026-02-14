class UI {
    constructor(guestListId, nameInputId, learnInputId) {
        this.guestList = document.getElementById(guestListId);
        this.nameInput = document.getElementById(nameInputId);
        this.learnInput = document.getElementById(learnInputId);
    }

    isImageUrl(text) {
        const imageExtensions = /\.(jpg|jpeg|png|gif|webp|bmp|svg)$/i;
        const ipfsPattern = /^(ipfs:\/\/|https?:\/\/.*ipfs)/i;
        
        try {
            const url = new URL(text.trim());
            return imageExtensions.test(url.pathname) || ipfsPattern.test(text);
        } catch {
            return ipfsPattern.test(text);
        }
    }

    renderEntry({ name, learn }) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        
        let learnContent;
        if (this.isImageUrl(learn)) {
            let imageUrl = learn.trim();
            if (imageUrl.startsWith('ipfs://')) {
                imageUrl = imageUrl.replace('ipfs://', 'https://ipfs.io/ipfs/');
            }
            learnContent = `<img src="${imageUrl}" alt="Shared image" style="max-width: 100%; height: auto; border-radius: 4px; margin-top: 8px;">`;
        } else {
            learnContent = `<span>Learned: ${learn}</span>`;
        }
        
        li.innerHTML = `<div class="guest-info"><strong>${name}</strong>${learnContent}</div>`;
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