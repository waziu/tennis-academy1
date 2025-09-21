document.addEventListener("DOMContentLoaded", () => {
    // Fade in main content
    const main = document.querySelector("main");
    if(main) main.classList.add("fade-in");

    // Form submission confirmation
    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        form.addEventListener("submit", e => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(form).entries());
            fetch(form.action, {
                method:"POST",
                headers:{"Content-Type":"application/json"},
                body:JSON.stringify(data)
            })
            .then(res=>res.text())
            .then(msg=>{
                alert(msg);
                form.reset();
            })
            .catch(err=>{
                alert("❌ Error submitting form");
                console.error(err);
            });
        });
    });
});
