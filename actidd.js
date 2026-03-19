const btnCargar = document.getElementById("btnCargar");
const menu = document.getElementById("menu");
const divPostsUsuarios = document.getElementById("div-posts-usuarios");

btnCargar.addEventListener("click", () => {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(usuarios => {
            menu.innerHTML = '<option value="">-- Seleccione un usuario --</option>';
            usuarios.forEach(usuario => {
                menu.innerHTML += `<option value="${usuario.id}">${usuario.name}</option>`;
            });
            alert("Usuarios cargados correctamente");
        });
});

menu.addEventListener("change", () => {
    const userId = menu.value;
    if (!userId) {
        divPostsUsuarios.innerHTML = "";
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
        .then(res => res.json())
        .then(posts => {
            divPostsUsuarios.innerHTML = ""; 

            posts.forEach(post => {
                divPostsUsuarios.innerHTML += `
                <div class="col-md-4 mb-4">
                    <div class="card h-100 border-primary">
                        <div class="card-header bg-primary text-white">
                            Post ID: ${post.id}
                        </div>
                        <div class="card-body">
                            <h5 class="card-title">${post.title}</h5>
                            <p class="card-text">${post.body}</p>
                            
                            <div class="d-flex gap-2 mb-3">
                                <button onclick="verComments(${post.id})" class="btn btn-sm btn-info text-white">Ver Comentarios</button>
                                <button onclick="ocultarComments(${post.id})" class="btn btn-sm btn-secondary">Ocultar</button>
                            </div>
                            
                            <div id="comm${post.id}" class="bg-light"></div>
                        </div>
                    </div>
                </div>`;
            });
        });
});

function verComments(postId) {
    const contenedor = document.getElementById(`comm${postId}`);
    
    fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`)
        .then(res => res.json())
        .then(comments => {
            let lista = '<ul class="list-group list-group-flush border mt-2 shadow-sm">';
            comments.forEach(c => {
                lista += `<li class="list-group-item" style="font-size: 0.85rem;">
                            <strong>${c.email}</strong>: ${c.body}
                          </li>`;
            });
            lista += '</ul>';
            contenedor.innerHTML = lista;
        });
}

function ocultarComments(postId) {
    const contenedor = document.getElementById(`comm${postId}`);
    contenedor.innerHTML = "";
}

window.verComments = verComments;
window.ocultarComments = ocultarComments;