const input = document.getElementById("username");
const button = document.getElementById("search");
const profileDiv = document.querySelector(".profile");
const reposDiv = document.querySelector(".repos");

button.addEventListener("click", () => {

    const username = input.value.trim();

    if(username === ""){
        alert("Username kiriting!");
        return;
    }

    // 🔹 PROFIL MA'LUMOTI
    fetch(`https://api.github.com/users/${username}`)
        .then(res => {
            if(!res.ok){
                throw new Error("User topilmadi!");
            }
            return res.json();
        })
        .then(data => {


            // 🔹 REPOSITORIES
            return fetch(`https://api.github.com/users/${username}/repos`);
        })
        .then(res => res.json())
        .then(repos => {

            reposDiv.innerHTML = "<h2>Repositories:</h2>";

            repos.forEach(repo => {
                reposDiv.innerHTML += `
                    <div class="repo-card">
                        <h3>${repo.name}</h3>
                    </div>
                `;
            });
        })


});