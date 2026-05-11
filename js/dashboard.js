async function loadDashboard() {
  try {
    const response = await fetch('/api/dashboard/overview');
    const result = await response.json();

    if (result.status !== 'success') {
      throw new Error(result.message || 'Unable to load dashboard data.');
    }

    const data = result.data;
    document.getElementById('totalShipments').textContent = data.totalShipments;
    document.getElementById('delivered').textContent = data.delivered;
    document.getElementById('inTransit').textContent = data.inTransit;
    document.getElementById('pending').textContent = data.pending;
    document.getElementById('aboutDescription').textContent = data.aboutMe.description;
    document.getElementById('contactEmail').textContent = data.contactMe.email;
    document.getElementById('contactPhone').textContent = data.contactMe.phone;
    document.getElementById('contactLocation').textContent = data.contactMe.location;
    document.getElementById('solutionSummary').textContent = data.solutionSummary;

    const serviceContainer = document.getElementById('servicesList');
    serviceContainer.innerHTML = data.services
      .map(service => `
        <div class="item">
          <h4>${service.title}</h4>
          <p>${service.description}</p>
        </div>
      `)
      .join('');
  } catch (error) {
    console.error(error);
  }
}

loadDashboard();
