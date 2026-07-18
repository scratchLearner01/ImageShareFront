const postbtn = document.getElementById("postbtn");

postbtn.addEventListener("click", async (ev) => {

    const img = document.getElementById("image").files[0];
    const caption = document.getElementById("caption").value;

    if (!img) {
        alert("Please select an image")
        return;
    }

    const formdata = new FormData();
    formdata.append("image", img);
    formdata.append("caption", caption);

    try {
        const response = await fetch("https://imageshare-1.onrender.com/post", {
            method: "POST",
            body: formdata
        });
        const data = await response.json();
        if (response.ok) {
            alert("Upload successfuly");
            console.log(data);
        }
        else
            alert(data.message);
    } catch (err) {
        console.err(err);
    }
    window.location.href = "feed.html";

});


