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
    
    // Handle missing list element
    if (!list) {
      throw new Error("Container element #starred not found in DOM");
    }

    // Handle empty array
    if (events.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.textContent = "No starred repositories yet.";
      emptyItem.style.fontStyle = "italic";
      list.appendChild(emptyItem);
      return;
    }

    events.forEach((event) => {
      // Validate required fields and data types
      if (typeof event.name !== 'string' || typeof event.starred !== 'string') {
        console.warn("Skipping invalid event:", event);
        return;
      }

      if (!event.name.trim() || !event.starred.trim()) {
        console.warn("Skipping event with empty fields:", event);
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
    
    // Handle missing list element in error case
    if (!list) {
      console.error("Cannot display error: #starred element not found");
      return;
    }

    const errorItem = document.createElement("li");
    errorItem.textContent = "Error loading starred repositories. Please try again later.";
    errorItem.style.color = "red";
    list.appendChild(errorItem);
  });
