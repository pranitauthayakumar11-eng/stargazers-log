fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load events.json: ${response.status}`);
    }
    return response.json();
  })
  .then((events) => {
    // Validate that events is an array
    if (!Array.isArray(events)) {
      throw new Error("Events data must be an array");
    }

    const list = document.querySelector("#starred");
    events.forEach((event) => {
      // Validate required fields
      if (!event.name || !event.starred) {
        console.warn("Skipping invalid event:", event);
        return;
      }

      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });
  })
  .catch((error) => {
    console.error("Error loading starred repositories:", error);
    const list = document.querySelector("#starred");
    const errorItem = document.createElement("li");
    errorItem.textContent = "Error loading starred repositories. Please try again later.";
    errorItem.style.color = "red";
    list.appendChild(errorItem);
  });
