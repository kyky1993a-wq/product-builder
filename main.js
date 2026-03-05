const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", async function(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    
    status.innerHTML = "보내는 중...";
    
    fetch(event.target.action, {
        method: form.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            status.innerHTML = "문의가 성공적으로 전송되었습니다. 감사합니다!";
            status.className = "success";
            form.reset();
        } else {
            response.json().then(data => {
                if (Object.hasOwn(data, 'errors')) {
                    status.innerHTML = data["errors"].map(error => error["message"]).join(", ");
                } else {
                    status.innerHTML = "오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
                }
                status.className = "error";
            })
        }
    }).catch(error => {
        status.innerHTML = "오류가 발생했습니다. 네트워크 연결을 확인해주세요.";
        status.className = "error";
    });
});
