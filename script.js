function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('show');
  }

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

function openLightbox(imageSrc) {
    const lightbox = document.createElement('div');
    lightbox.classList.add('lightbox');
    lightbox.innerHTML = `
        <span class="close" onclick="closeLightbox()"></span>
        <img class="lightbox-img" src="${imageSrc}" alt="Lightbox Image">
    `;
    document.body.appendChild(lightbox);

}

function closeLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (lightbox) {
        document.body.removeChild(lightbox);
    }
}

document.querySelectorAll('.project-image').forEach(image => {
    image.addEventListener('click', function() {
        openLightbox(this.src);
    });
});

function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const remarks = document.getElementById('remarks').value;
    let isValid = true;

    if (!name) {
        alert('Name is required.');
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        isValid = false;
    }

    if (!remarks) {
        alert('Remarks cannot be empty.');
        isValid = false;
    }

    return isValid;
}

// Assuming there's a form with an id of 'submissionForm'
document.getElementById('submissionForm').addEventListener('submit', function(e) {
    if (!validateForm()) {
        e.preventDefault();
    }
});

function filterProjects() {
  const filterValue = document.getElementById('filter').value; // Get selected option
  const projects = document.querySelectorAll('.project-card'); // All project cards

  projects.forEach(project => {
    // Show if 'all' is selected or class matches filter
    if (filterValue === 'all' || project.classList.contains(filterValue)) {
      project.style.display = 'block';
    } else {
      project.style.display = 'none';
    }
  });
}
