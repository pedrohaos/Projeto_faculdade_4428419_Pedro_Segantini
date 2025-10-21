const modal = (btnModal, boxModal) => {
    btnModal.onclick = () => {
        boxModal.showModal();
    }

    boxModal.onclick = (e) => {
        if (e.target === boxModal) {
            boxModal.close();
        }
    };
}

modal(btn__perfil, perfil__modal);
modal(btn__agendar, modal__agendar);