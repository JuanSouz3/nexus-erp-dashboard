
const sidebarContainer = document.getElementById("sidebar-container");

if (sidebarContainer) {
    fetch("../components/sidebar.html")
        .then(response => {
            if (!response.ok) {
                throw new Error("Não foi possível carregar o menu.");
            }
            return response.text();
        })
        .then(html => {
            sidebarContainer.innerHTML = html;

            const toggleButton = document.getElementById("toggleSidebar");
            const currentPage = window.location.pathname.split("/").pop()
                || "index.html";

            document.querySelectorAll(".sidebar .nav-link").forEach(link => {
                if (link.getAttribute("href") === currentPage) {
                    link.classList.add("active");
                    link.setAttribute("aria-current", "page");
                }
            });

            if (toggleButton) {
                toggleButton.addEventListener("click", () => {
                    const collapsed = document.body.classList.toggle(
                        "sidebar-collapsed"
                    );

                    toggleButton.setAttribute(
                        "aria-expanded",
                        String(!collapsed)
                    );

                    toggleButton.setAttribute(
                        "aria-label",
                        collapsed ? "Expandir menu" : "Recolher menu"
                    );

                    toggleButton.title = collapsed
                        ? "Expandir menu"
                        : "Recolher menu";
                });
            }
        })
        .catch(error => {
            console.error("Erro ao carregar o menu:", error);
            sidebarContainer.innerHTML =
                '<p class="menu-error">Não foi possível carregar o menu. Abra o projeto com Live Server.</p>';
        });
}

// Avisos temporários para botões que ainda não possuem funcionalidade.
document.querySelectorAll(
    "#new-client-button, #new-sale-button, .edit-button, .delete-button"
).forEach(button => {
    button.addEventListener("click", () => {
        alert("Esta funcionalidade será implementada na próxima etapa.");
    });
});
