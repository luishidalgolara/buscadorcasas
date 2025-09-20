// ========================================
// DATOS DE PROPIEDADES
// ========================================
let properties = [
  {
    id: 1,
    title: "Penthouse Moderno",
    type: "penthouse",
    price: 850000,
    location: "Las Condes, Santiago",
    bedrooms: 3,
    bathrooms: 3,
    area: 180,
    description: "Espectacular penthouse con vista panorámica",
    contact: {
      name: "María González",
      phone: "+56 9 1234 5678",
      email: "maria@luxestate.cl"
    }
  },
  {
    id: 2,
    title: "Casa Familiar",
    type: "casa",
    price: 650000,
    location: "Providencia, Santiago",
    bedrooms: 4,
    bathrooms: 2,
    area: 220,
    description: "Hermosa casa familiar con jardín",
    contact: {
      name: "Carlos Rodríguez",
      phone: "+56 9 8765 4321",
      email: "carlos@anelo.cl"
    }
  },
  {
    id: 3,
    title: "Departamento Moderno",
    type: "departamento",
    price: 450000,
    location: "Ñuñoa, Santiago",
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    description: "Departamento con excelente ubicación",
    contact: {
      name: "Ana Pérez",
      phone: "+56 9 5555 1234",
      email: "ana@anelo.cl"
    }
  },
  {
    id: 4,
    title: "Loft de Lujo",
    type: "loft",
    price: 1200000,
    location: "Vitacura, Santiago",
    bedrooms: 1,
    bathrooms: 1,
    area: 120,
    description: "Exclusivo loft con diseño contemporáneo",
    contact: {
      name: "Roberto Silva",
      phone: "+56 9 7777 8888",
      email: "roberto@anelo.cl"
    }
  }
];

let filteredProperties = [...properties];

// ========================================
// INICIALIZACIÓN
// ========================================
document.addEventListener('DOMContentLoaded', function() {
  initializeEventListeners();
  initializeDragAndDrop();
  displayProperties(properties);
  initHeroSlideshow(); // AGREGADO: Inicializar slideshow
});

// ========================================
// EVENT LISTENERS
// ========================================
function initializeEventListeners() {
  // Formulario de búsqueda
  const searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', handleSearch);
  }

  // Formulario de nueva propiedad
  const addPropertyForm = document.getElementById('add-property-form');
  if (addPropertyForm) {
    addPropertyForm.addEventListener('submit', handleAddProperty);
  }

  // Enlaces de navegación con scroll suave
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', handleSmoothScroll);
  });

  // Modal triggers
  const modalTriggers = document.querySelectorAll('[data-action="open-modal"]');
  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      openModal(this.getAttribute('data-target'));
    });
  });

  // Close modal cuando se hace clic fuera
  window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
      event.target.style.display = 'none';
    }
  });

  // Event listeners para inputs de archivos
  for (let i = 1; i <= 4; i++) {
    const input = document.getElementById(`media-${i}`);
    if (input) {
      input.addEventListener('change', function() {
        handleMediaUpload(i, this);
      });
    }
  }
}

// ========================================
// SLIDESHOW AUTOMÁTICO DEL HERO - CORREGIDO
// ========================================
function initHeroSlideshow() {
  const slides = document.querySelectorAll('.hero-slide');
  
  if (slides.length === 0) {
    console.log('No se encontraron slides para el slideshow');
    return;
  }

  let currentSlide = 0;

  function nextSlide() {
    // Quitar clase active de la slide actual
    slides[currentSlide].classList.remove('active');
    
    // Ir a la siguiente slide (o volver al inicio)
    currentSlide = (currentSlide + 1) % slides.length;
    
    // Agregar clase active a la nueva slide
    slides[currentSlide].classList.add('active');
    
    console.log(`Cambiando a slide ${currentSlide + 1}`);
  }

  // Cambiar slide cada 5 segundos
  setInterval(nextSlide, 5000);
  
  console.log(`Slideshow inicializado con ${slides.length} imágenes`);
}

// ========================================
// FUNCIONES DE BÚSQUEDA
// ========================================
function handleSearch(event) {
  event.preventDefault();
  
  const location = document.getElementById('search-location').value.toLowerCase();
  const type = document.getElementById('property-type').value;
  const minPrice = parseFloat(document.getElementById('min-price').value) || 0;
  const maxPrice = parseFloat(document.getElementById('max-price').value) || Infinity;

  filteredProperties = properties.filter(property => {
    const matchesLocation = !location || property.location.toLowerCase().includes(location);
    const matchesType = !type || property.type === type;
    const matchesPrice = property.price >= minPrice && property.price <= maxPrice;
    
    return matchesLocation && matchesType && matchesPrice;
  });

  displayProperties(filteredProperties);
  
  // Scroll a la sección de propiedades
  document.getElementById('properties').scrollIntoView({ 
    behavior: 'smooth' 
  });
}

// ========================================
// FUNCIONES DE DISPLAY
// ========================================
function displayProperties(propertiesToShow) {
  const grid = document.getElementById('properties-grid');
  if (!grid) return;

  grid.innerHTML = '';

  if (propertiesToShow.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-secondary);">
        <h3>No se encontraron propiedades</h3>
        <p>Intenta con otros criterios de búsqueda</p>
      </div>
    `;
    return;
  }

  propertiesToShow.forEach((property, index) => {
    const propertyCard = createPropertyCard(property, index + 1);
    grid.innerHTML += propertyCard;
  });

  // Re-inicializar event listeners para los nuevos elementos
  reinitializeMediaListeners();
}

function createPropertyCard(property, mediaId) {
  return `
    <div class="property-card">
      <div class="property-media">
        <div class="media-upload-zone" onclick="triggerMediaUpload(${mediaId})">
          <div class="upload-icon">📷</div>
          <p>Subir fotos o videos</p>
          <span class="upload-hint">Haz clic para agregar media</span>
        </div>
        <input type="file" id="media-${mediaId}" accept="image/*,video/*" multiple style="display: none;">
        <div class="media-preview" id="preview-${mediaId}"></div>
        <div class="property-price">${property.price.toLocaleString()}</div>
      </div>
      <div class="property-content">
        <h3 class="property-title">${property.title}</h3>
        <div class="property-details">
          <div class="detail-item">
            <div class="detail-value">${property.bedrooms}</div>
            <div>Dormitorios</div>
          </div>
          <div class="detail-item">
            <div class="detail-value">${property.bathrooms}</div>
            <div>Baños</div>
          </div>
          <div class="detail-item">
            <div class="detail-value">${property.area}m²</div>
            <div>Área</div>
          </div>
        </div>
        <div class="property-location">📍 ${property.location}</div>
        <p>${property.description}</p>
        <div class="contact-info">
          <strong>Contacto:</strong><br>
          ${property.contact.name}<br>
          📞 ${property.contact.phone}<br>
          ✉️ ${property.contact.email}
        </div>
      </div>
    </div>
  `;
}

function reinitializeMediaListeners() {
  // Re-agregar event listeners para los inputs de archivos después de re-render
  const inputs = document.querySelectorAll('input[type="file"][id^="media-"]');
  inputs.forEach(input => {
    const mediaId = input.id.split('-')[1];
    input.addEventListener('change', function() {
      handleMediaUpload(parseInt(mediaId), this);
    });
  });
}

// ========================================
// FUNCIONES DE MEDIA UPLOAD
// ========================================
function triggerMediaUpload(propertyId) {
  const input = document.getElementById(`media-${propertyId}`);
  if (input) {
    input.click();
  }
}

function handleMediaUpload(propertyId, input) {
  const files = Array.from(input.files);
  const preview = document.getElementById(`preview-${propertyId}`);
  const uploadZone = preview?.previousElementSibling;

  if (!preview || !uploadZone || files.length === 0) return;

  // Ocultar zona de upload y mostrar preview
  uploadZone.style.display = 'none';
  preview.classList.add('has-media');
  
  // Mostrar el primer archivo (imagen o video)
  const file = files[0];
  const fileURL = URL.createObjectURL(file);
  
  let mediaHTML = '';
  
  if (file.type.startsWith('image/')) {
    mediaHTML = `<img src="${fileURL}" alt="Propiedad ${propertyId}">`;
  } else if (file.type.startsWith('video/')) {
    mediaHTML = `<video src="${fileURL}" controls muted>Tu navegador no soporta videos.</video>`;
  }
  
  // Agregar contador si hay múltiples archivos
  if (files.length > 1) {
    mediaHTML += `<div class="media-counter">+${files.length - 1} más</div>`;
  }
  
  preview.innerHTML = mediaHTML;

  // Agregar evento para volver a la zona de upload al hacer clic
  preview.addEventListener('click', function() {
    resetMediaUpload(propertyId);
  });

  console.log(`Archivos subidos para propiedad ${propertyId}:`, files.map(f => f.name));
}

function resetMediaUpload(propertyId) {
  const preview = document.getElementById(`preview-${propertyId}`);
  const uploadZone = preview?.previousElementSibling;
  const input = document.getElementById(`media-${propertyId}`);

  if (preview && uploadZone && input) {
    uploadZone.style.display = 'flex';
    preview.classList.remove('has-media');
    preview.innerHTML = '';
    input.value = '';
  }
}

// ========================================
// FUNCIONES DE DRAG & DROP
// ========================================
function initializeDragAndDrop() {
  const uploadZones = document.querySelectorAll('.media-upload-zone');
  
  uploadZones.forEach(zone => {
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
      zone.addEventListener(eventName, preventDefaults, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      zone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      zone.addEventListener(eventName, unhighlight, false);
    });

    zone.addEventListener('drop', handleDrop, false);
  });
}

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

function highlight(e) {
  e.currentTarget.style.borderColor = 'var(--accent-primary)';
  e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
}

function unhighlight(e) {
  e.currentTarget.style.borderColor = 'var(--border-primary)';
  e.currentTarget.style.backgroundColor = 'var(--bg-tertiary)';
}

function handleDrop(e) {
  const dt = e.dataTransfer;
  const files = dt.files;
  const propertyCard = e.target.closest('.property-card');
  const input = propertyCard?.querySelector('input[type="file"]');
  
  if (input && files.length > 0) {
    const mediaId = input.id.split('-')[1];
    input.files = files;
    handleMediaUpload(parseInt(mediaId), input);
  }
}

// ========================================
// FUNCIONES DE MODAL
// ========================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'block';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = 'none';
  }
}

// ========================================
// AGREGAR NUEVA PROPIEDAD
// ========================================
function handleAddProperty(event) {
  event.preventDefault();
  
  const title = document.getElementById('property-title').value;
  const type = document.getElementById('new-property-type').value;
  const price = parseFloat(document.getElementById('property-price').value);
  const location = document.getElementById('property-location').value;

  if (!title || !type || !price || !location) {
    alert('Por favor, completa todos los campos requeridos.');
    return;
  }

  const newProperty = {
    id: properties.length + 1,
    title: title,
    type: type,
    price: price,
    location: location,
    bedrooms: 2, // Valores por defecto
    bathrooms: 1,
    area: 80,
    description: "Nueva propiedad agregada por el usuario",
    contact: {
      name: "Contacto Usuario",
      phone: "+56 9 0000 0000",
      email: "contacto@anelo.cl"
    }
  };

  properties.push(newProperty);
  filteredProperties = [...properties];
  displayProperties(filteredProperties);
  
  closeModal('add-property-modal');
  alert('¡Propiedad publicada exitosamente!');
  
  // Limpiar formulario
  document.getElementById('add-property-form').reset();
  
  // Scroll a la nueva propiedad
  setTimeout(() => {
    document.getElementById('properties').scrollIntoView({ 
      behavior: 'smooth' 
    });
  }, 100);
}

// ========================================
// SMOOTH SCROLLING
// ========================================
function handleSmoothScroll(e) {
  e.preventDefault();
  const targetId = this.getAttribute('href');
  const targetElement = document.querySelector(targetId);
  
  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}
