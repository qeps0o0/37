document.addEventListener('DOMContentLoaded', () => {
    loadStatus();
    loadMessages();
    initMessageForm();
});

async function loadStatus() {
    const statusBlock = document.getElementById('statusBlock');

    if (!statusBlock) {
        return;
    }

    try {
        const response = await fetch('/api/status');
        const data = await response.json();

        statusBlock.innerHTML = `
            <span class="badge text-bg-success status-badge">${data.status}</span>
            <span>${data.message}</span>
        `;
    } catch (error) {
        statusBlock.innerHTML = `
            <span class="badge text-bg-danger status-badge">error</span>
            <span>Сервер недоступен</span>
        `;
    }
}

async function loadMessages() {
    const container = document.getElementById('messagesContainer');

    if (!container) {
        return;
    }

    try {
        const response = await fetch('/api/messages');
        const messages = await response.json();

        if (!messages.length) {
            container.innerHTML = '<div class="alert alert-warning">Записей пока нет</div>';
            return;
        }

        container.innerHTML = messages.map((item) => {
            return `
                <div class="col-md-4">
                    <div class="card h-100 shadow-sm">
                        <div class="card-body">
                            <h3 class="h5">${item.name}</h3>
                            <p>${item.text}</p>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    } catch (error) {
        container.innerHTML = '<div class="alert alert-danger">Ошибка загрузки данных</div>';
    }
}

function initMessageForm() {
    const form = document.getElementById('messageForm');

    if (!form) {
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const data = {
            name: document.getElementById('name').value,
            text: document.getElementById('text').value
        };

        const response = await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const message = document.getElementById('formMessage');

        if (response.ok) {
            message.innerHTML = '<div class="alert alert-success">Запись добавлена</div>';
            form.reset();
            loadMessages();
        } else {
            message.innerHTML = '<div class="alert alert-danger">Ошибка добавления</div>';
        }
    });
}
