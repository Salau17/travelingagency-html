document.getElementById('trackBtn').addEventListener('click', async () => {
  const trackingInput = document.getElementById('trackingInput');
  const trackingId = trackingInput.value.trim();
  const resultSection = document.getElementById('resultSection');
  const emptySection = document.getElementById('emptySection');

  if (!trackingId) {
    resultSection.hidden = true;
    emptySection.querySelector('p').textContent = 'Please enter a valid tracking number to continue.';
    emptySection.hidden = false;
    return;
  }

  try {
    const response = await fetch(`/api/shipments/track?trackingId=${encodeURIComponent(trackingId)}`);
    const result = await response.json();

    if (result.status !== 'success') {
      resultSection.hidden = true;
      emptySection.querySelector('p').textContent = result.message || 'Shipment not found.';
      emptySection.hidden = false;
      return;
    }

    const shipment = result.data;
    document.getElementById('resultId').textContent = shipment.trackingId;
    document.getElementById('resultStatus').textContent = shipment.status;
    document.getElementById('resultSender').textContent = shipment.sender;
    document.getElementById('resultReceiver').textContent = shipment.receiver;
    document.getElementById('resultOrigin').textContent = shipment.origin;
    document.getElementById('resultDestination').textContent = shipment.destination;
    document.getElementById('resultWeight').textContent = shipment.weight;
    document.getElementById('resultDelivery').textContent = shipment.estimatedDelivery;

    const timeline = document.getElementById('timeline');
    timeline.innerHTML = shipment.timeline
      .map(step => `
        <div class="timeline-item">
          <strong>${step.step}</strong>
          <p>${step.date} · ${step.location}</p>
        </div>
      `)
      .join('');

    emptySection.hidden = true;
    resultSection.hidden = false;
  } catch (error) {
    resultSection.hidden = true;
    emptySection.querySelector('p').textContent = 'There was an error loading shipment details.';
    emptySection.hidden = false;
    console.error(error);
  }
});
