// Add event listeners to all "View Details" buttons
document.addEventListener("DOMContentLoaded", function () {
  const viewDetailsButtons = document.querySelectorAll(".view-details-btn");

  viewDetailsButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Placeholder functionality - opens a new tab
      window.open("#", "_blank");
    });
  });
});
