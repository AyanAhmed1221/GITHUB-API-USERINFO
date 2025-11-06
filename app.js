let inpdiv = document.getElementById("input")

function searchname() {
    let username = document.getElementById("username").value.trim()
    let newdiv = document.createElement("div")
    newdiv.className = "info"
    if (username.length === 0) {
        alert("Please enter a username")
        return;
    }
    fetch(`https://api.github.com/users/${username}`)
        .then((response) => {
            username.trim()
            if (!response.ok) {
                 alert("User not found")
            }
            return response.json()
        })
        .then((data) => {
            let oldcard = document.querySelector('.info')
            if (oldcard) {
                oldcard.remove()
            }
            newdiv.innerHTML = `
                <img src="${data.avatar_url}" class="profile-pic">
                <h2>${data.name}</h2>
                <p class="bio">${data.bio}</p>
                <p>Followers: ${data.followers} | Following: ${data.following}</p>
                <p>Public Repositories: ${data.public_repos}</p>
                <a href="${data.html_url}" class="profile-link">View Profile</a>
            `
            inpdiv.appendChild(newdiv)
        })
        .catch(error => {
            alert(error.message)
        });
    }