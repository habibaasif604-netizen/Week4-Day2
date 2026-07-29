const userGrid = document.getElementById('user-grid');

function fetchUsers() {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response failed');
            }
            return response.json();
        })
        .then(users => {
            renderUsers(users);
        })
        .catch(error => {
            console.error('Error fetching users:', error);
            userGrid.innerHTML = `<p style="color: red;">Failed to load user profiles.</p>`;
        });
}

function renderUsers(users) {
    userGrid.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Username:</strong> @${user.username}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
        `;
        userGrid.appendChild(card);
    });
}

fetchUsers();