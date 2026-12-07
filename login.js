
const form = document.getElementById("auth-form");
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const nameField = document.getElementById("name-field");
const confirmField = document.getElementById("confirm-field");
const rememberRow = document.getElementById("remember-row");
const nameInput = document.getElementById("name");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const title = document.getElementById("form-title");
const eyebrow = document.getElementById("form-eyebrow");
const description = document.getElementById("form-description");
const submit = document.getElementById("submit-button");
const switchText = document.getElementById("switch-text");
const message = document.getElementById("form-message");
const forgot = document.getElementById("forgot-password");

let mode = "login";

function setMode(nextMode) {
    mode = nextMode;
    const registering = mode === "register";

    loginTab.classList.toggle("active", !registering);
    registerTab.classList.toggle("active", registering);

    loginTab.setAttribute("aria-selected", String(!registering));
    registerTab.setAttribute("aria-selected", String(registering));

    nameField.hidden = !registering;
    confirmField.hidden = !registering;
    rememberRow.hidden = registering;
    forgot.hidden = registering;

    nameInput.required = registering;
    confirmPassword.required = registering;
    password.autocomplete = registering ? "new-password" : "current-password";

    eyebrow.textContent = registering ? "COMECE SUA JORNADA" : "BEM-VINDO DE VOLTA";
    title.textContent = registering ? "Crie sua conta." : "Que bom ter você aqui.";
    description.textContent = registering
        ? "Preencha seus dados para começar."
        : "Entre com seus dados para acessar o sistema.";

    submit.innerHTML = registering
        ? 'Criar minha conta <span>→</span>'
        : 'Entrar na minha conta <span>→</span>';

    switchText.innerHTML = registering
        ? 'Já tem uma conta? <button type="button" id="switch-button">Entrar</button>'
        : 'Ainda não tem uma conta? <button type="button" id="switch-button">Cadastre-se</button>';

    message.textContent = "";
    document.getElementById("switch-button").addEventListener("click", () => {
        setMode(mode === "login" ? "register" : "login");
    });
}

loginTab.addEventListener("click", () => setMode("login"));
registerTab.addEventListener("click", () => setMode("register"));

document.getElementById("toggle-password").addEventListener("click", event => {
    const button = event.currentTarget;
    const showing = password.type === "password";

    password.type = showing ? "text" : "password";
    button.textContent = showing ? "Ocultar" : "Mostrar";
    button.setAttribute("aria-label", showing ? "Ocultar senha" : "Mostrar senha");
});

forgot.addEventListener("click", () => {
    message.textContent = "A recuperação de senha será implementada com o backend.";
});

form.addEventListener("submit", event => {
    event.preventDefault();
    message.textContent = "";

    if (!form.reportValidity()) return;

    if (mode === "register" && password.value !== confirmPassword.value) {
        message.textContent = "As senhas não coincidem.";
        confirmPassword.focus();
        return;
    }

    message.textContent = mode === "register"
        ? "Validação demonstrativa concluída. O cadastro real ainda não está conectado."
        : "Tela demonstrativa: o login real será configurado com o backend.";
});

setMode("login");
