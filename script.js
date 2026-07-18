const feedbtn = document.getElementById("feedbtn");
const postbtn = document.getElementById("btnpost");

feedbtn.addEventListener("click", (e) => {
    window.location.href = "feed.html";
})

postbtn.addEventListener("click", (e) => {
    window.location.href = "create_post.html";
})