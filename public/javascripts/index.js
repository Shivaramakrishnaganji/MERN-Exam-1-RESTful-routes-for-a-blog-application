    window.onload = function() {
        getPosts();
    };

    function getPosts() {
        fetch('/posts')
            .then(function(response) { return response.json(); })
            .then(function(posts) {
                let list = document.getElementById("postsList");
                list.innerHTML = ""; 
                
                for(let i = 0; i < posts.length; i++) {
                    let post = posts[i];
                    list.innerHTML += `
                        <div class="post">
                            <button class="delete-btn" onclick="deletePost(${post.id})">Delete</button>
                            <button class="edit-btn" onclick="editPost(${post.id}, \`${post.title.replace(/'/g, "\\'")}\`, \`${post.content.replace(/'/g, "\\'")}\`)">Edit</button>
                            <h3>${post.title}</h3>
                            <p>${post.content}</p>
                        </div>
                    `;
                }
            });
    }

    function savePost() {
        let id = document.getElementById("postId").value;
        let title = document.getElementById("title").value;
        let content = document.getElementById("content").value;

        if (title === "" || content === "") {
            alert("Please fill in both fields!");
            return;
        }

        let data = { title: title, content: content };

        if (id !== "") {
            // If we have an ID, we UPDATE (PUT)
            fetch('/posts/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(function() {
                clearForm();
                getPosts(); // Refresh the list
            });
        } else {
            // No ID, so we CREATE (POST)
            fetch('/posts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(function() {
                clearForm();
                getPosts(); // Refresh the list
            });
        }
    }


    function deletePost(id) {
        if (confirm("Are you sure?")) {
            fetch('/posts/' + id, {
                method: 'DELETE'
            }).then(function() {
                getPosts(); 
            });
        }
    }

    function editPost(id, title, content) {
        document.getElementById("postId").value = id;
        document.getElementById("title").value = title;
        document.getElementById("content").value = content;
        document.getElementById("saveBtn").innerText = "Update Post";
    }

    function clearForm() {
        document.getElementById("postId").value = "";
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
        document.getElementById("saveBtn").innerText = "Create Post";
    }