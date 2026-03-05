const messagesbox = document.querySelector('.messages');
const nameinput = document.querySelector('#nameinput');
const messageinput = document.querySelector('#messageinput');
const outputmessage = document.querySelector('#outputmessage');
const sendbutton = document.querySelector('#sendbutton');

async function getMessages() {
    const db = await fetch('https://tinkr.tech/sdb/edremchat');
    const documents = await db.json();
    let messages = [];
    for (const key in documents) {
        messages.push(documents[key]);
        console.log(messages)
    }
    return messages;
}

async function putMessagesRecentlySent() {
    for (const message of messagesbox.children) {
        messagesbox.removeChild(message);
    }

    const messages = await getMessages();
    for (const message of messages) {
        console.log(message)
        const messagediv = document.createElement('div');
        messagediv.className = "message";
        const usernamespan = document.createElement('span')
        usernamespan.className = "username";
        const text = document.createElement('span')
        text.className = "text";

        usernamespan.textContent = message.name;
        text.textContent = message.message;
        messagediv.appendChild(usernamespan);
        messagediv.appendChild(text);
        messagesbox.appendChild(messagediv);
        
    }
}

async function sendMessage(name, message) {
    const response = await fetch('https://tinkr.tech/sdb/edremchat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, message: message})
    });
    const data = await response.json();
    console.log(data);
    putMessagesRecentlySent();
    return;
}

sendbutton.addEventListener('click', async function() {
    if (messageinput.value.length > 0 && nameinput.value.length > 0) {
        await sendMessage(nameinput.value, messageinput.value)
        outputmessage.textContent = 'sent';
    }
    else {
        console.log(await getMessages());
        outputmessage.textContent = "fill out message and name";
    }
});

putMessagesRecentlySent();