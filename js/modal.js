
const helpDialog = document.getElementById("helpDialog");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

if (helpDialog && openModal && closeModal) {

    openModal.addEventListener("click", function() {
        helpDialog.showModal();
    });

    closeModal.addEventListener("click", function() {
        helpDialog.close();
    });

}

