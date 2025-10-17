document.addEventListener("DOMContentLoaded", init);

function init() {
    const seed = 'username';
    const cachedUser = localStorage.getItem(`github-user-${seed}`);
    
    // Repopulate the form if there is cached data
    if (cachedUser) {
        document.getElementById('username').value = cachedUser;
        fetchUserData(cachedUser);
    }

    // Add event listener for form submission
    document.getElementById('userForm').addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('username').value;
        fetchUserData(username);
    });
}

function fetchUserData(username) {
    const url = `https://api.github.com/users/${username}`;
    
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('User not found');
            }
            return response.json();
        })
        .then(data => {
            displayUserInfo(data);
            // Cache the successful lookup in localStorage
            localStorage.setItem(`github-user-username`, username);
        })
        .catch(error => {
            displayError(error.message);
        });
}

function displayUserInfo(data) {
    const userInfoDiv = document.getElementById('userInfo');
    userInfoDiv.innerHTML = `
        <h3>${data.login}</h3>
        <img src="${data.avatar_url}" alt="${data.login}'s avatar" class="img-fluid rounded-circle" width="100">
        <p><strong>Followers:</strong> ${data.followers}</p>
        <p><strong>Public Repos:</strong> ${data.public_repos}</p>
        <p><strong>Profile URL:</strong> <a href="${data.html_url}" target="_blank">${data.html_url}</a></p>
    `;
}

function displayError(message) {
    const userInfoDiv = document.getElementById('userInfo');
    userInfoDiv.innerHTML = `<div class="alert alert-danger">${message}</div>`;
}

### Explanation of Key Functionality:
1. **HTML Structure**: The HTML file contains a form for user input and a section to display user information.
2. **CSS Styling**: Basic styling is applied using Bootstrap for responsiveness and a clean layout.
3. **JavaScript Functionality**:
   - The `init` function checks for cached data in `localStorage` and repopulates the form if found.
   - The `fetchUserData` function makes an API call to GitHub to retrieve user data and handles errors appropriately.
   - The `displayUserInfo` function updates the UI with the fetched user data.
   - The `displayError` function shows an error message if the user is not found.

### Accessibility:
- The form elements have associated labels for better accessibility.
- The image has an `alt` attribute for screen readers.

### Responsiveness:
- The layout is responsive due to Bootstrap's grid system and utility classes.

### Error Handling:
- The application handles errors gracefully by displaying a user-friendly message when a user is not found.

This project is ready to be tested and deployed. You can simply create the files as specified and open `index.html` in a web browser to see it in action.