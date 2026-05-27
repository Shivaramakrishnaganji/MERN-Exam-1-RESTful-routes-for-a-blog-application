const express = require('express');
const router = express.Router();

let posts = []; 

router.post('/', (req, res) => {
    const newPost = {
        id: posts.length + 1,
        title: req.body.title,
        content: req.body.content
    };
    
    posts.push(newPost);
    res.send("Post created successfully");
});


router.get('/', (req, res) => {
    res.json(posts);
});

router.get('/:id', (req, res) => {
    const postId = req.params.id;
    let foundPost = null;

    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id == postId) {
            foundPost = posts[i];
            break;
        }
    }

    if (foundPost) {
        res.json(foundPost);
    } else {
        res.send("Post not found");
    }
});

router.put('/:id', (req, res) => {
    const postId = req.params.id;
    
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id == postId) {
            posts[i].title = req.body.title;
            posts[i].content = req.body.content;
            return res.send("Post updated successfully");
        }
    }

    res.send("Post not found");
});


router.delete('/:id', (req, res) => {
    const postId = req.params.id;
    
    for (let i = 0; i < posts.length; i++) {
        if (posts[i].id == postId) {
            posts.splice(i, 1);
            return res.send("Post deleted successfully");
        }
    }

    res.send("Post not found");
});

module.exports = router;
