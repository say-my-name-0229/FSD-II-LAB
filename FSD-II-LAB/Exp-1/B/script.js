function selectElements() {

    let title = document.getElementById("title");
    title.style.color = "blue";

    let message = document.getElementsByClassName("message")[0];
    message.style.color = "green";

    let paragraphs = document.getElementsByTagName("p");
    paragraphs[1].style.backgroundColor = "yellow";

}
