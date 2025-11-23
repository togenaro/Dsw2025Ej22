document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');
  const logoutButton = document.getElementById('logout');

  // Evento del botón del menú
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Evento del botón de cerrar sesión
  logoutButton.addEventListener('click', () => {
    window.location.href = 'login.html';
  });

  // ------------------------------------ EJERCICIO 22 ------------------------------------
    const table = document.getElementById("product-table");
    const tbody = document.getElementById("product-table-body");
    const searchInput = document.getElementById("search-input");
    const searchButton = document.getElementById("search-button");

    // Datos simulados (reemplazás por el JSON después)
    /*const data = [
      { codigo: "#1", nombre: "Alfajor", stock: 15, vencimiento: "2024-12-31" },
      { codigo: "#2", nombre: "Chocolate", stock: 8, vencimiento: "2024-11-30" },
      { codigo: "#3", nombre: "Galletas", stock: 20, vencimiento: "2025-01-15" }
    ];*/

    // Cargar datos desde un archivo JSON
      let data = [];
      fetch('products.json')
        .then(response => response.json())
        .then(jsonData => { data = jsonData; })
        .catch(error => console.error('Error al cargar el JSON:', error));

    // Generar tabla inicial (cuando se hace clic en Productos)
      document.getElementById("generarTabla").addEventListener("click", function() {
        mostrarProductos(data);
      });

    // --- FILTRADO ---
      searchButton.addEventListener("click", function() {
        const query = searchInput.value.toLowerCase();
        const filteredData = data.filter( function(item) {
          return item.name.toLowerCase().includes(query);
        });
        mostrarProductos(filteredData);
      });

        
    // Función para mostrar los productos en la tabla
      function mostrarProductos(lista) {
        tbody.innerHTML = ""; // limpiar el cuerpo de la tabla
        lista.forEach(item => { // recorre cada producto del array lista.
          const row = document.createElement("tr");
          Object.values(item).forEach(text => { //recorre cada propiedad del producto
            const cell = document.createElement("td");
            cell.textContent = text;
            row.appendChild(cell);
          });
          tbody.appendChild(row);
        });
        
        table.appendChild(tbody);
        table.setAttribute("border", "1");
      }

    // --------------------------------------------------------------------------------------
});
