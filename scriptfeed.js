// import { json } from "body-parser";

window.addEventListener("DOMContentLoaded", loadPosts);

let cards = [];
async function loadPosts(params) {

    console.log("feedbtn");

    const res = await fetch("https://imageshare-1.onrender.com/post", {
        method: "GET",

    });
    const data = await res.json();

    cards = data.posts;
    console.log(cards);

    const feedbox = document.querySelector(".feedbox");

    for (const i in cards) {
        feedbox.innerHTML += `            
            <div class="card">
                <img src="${cards[i].image}"
                    alt="">
                <div class="caption">

                    <h6>${cards[i].caption}</h6>
                </div>
                <button id="delbtn" data-index ="${i}">Delete</button>
            </div>`
    }

}

document.querySelector(".feedbox").addEventListener("click",async (e) => {
    if (!e.target.matches("#delbtn"))
        return;

    const btn = e.target;
    const idx = btn.dataset.index;

    const reqdata = {
        id: cards[idx]._id,
        fileid: cards[idx]._fileID
    }
    try {
        const res = await fetch("https://imageshare-1.onrender.com/post", {
            method: "DELETE",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(reqdata)
        })
        alert("Deleted successfully")
        window.location.href = "feed.html";
        console.log(res.message);
        
    }catch(err){
        console.error(err);
    }




})