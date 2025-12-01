function showMessage() {
    const msg = document.getElementById("msg");
    const text = "Start learning Python today and build your future in technology!";

    msg.style.opacity = "0";
    msg.style.fontSize = "18px";
    msg.style.marginTop = "15px";
    msg.style.color = "#306998";
    msg.style.fontWeight = "bold";
    msg.style.transition = "all 0.6s ease";

    msg.innerHTML = "";
    let index = 0;

    setTimeout(() => {
        msg.style.opacity = "1";

        const typingEffect = setInterval(() => {
            msg.innerHTML += text[index];
            index++;

            if (index === text.length) {
                clearInterval(typingEffect);
                msg.style.textShadow = "0px 0px 8px rgba(48,105,152,0.6)";
            }
        }, 35);
    }, 300);
}
