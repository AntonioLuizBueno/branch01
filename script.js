document.addEventListener('DOMContentLoaded', () => {
    const chips = document.querySelectorAll('.chip-option');

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            // 1. Remove classe 'active' de todos
            chips.forEach(c => c.classList.remove('active'));
            
            // 2. Adiciona ao que foi clicado
            chip.classList.add('active');
            
            // 3. Marca o input radio interno
            const radio = chip.querySelector('input');
            if (radio) radio.checked = true;

            console.log("Tipo de viagem selecionado:", chip.dataset.value);
        });
    });

    // Lógica separada para o Voo + Hospedagem (Checkbox)
    const comboChip = document.getElementById('combo-option');
    comboChip.addEventListener('click', () => {
        comboChip.classList.toggle('active');
        const checkbox = comboChip.querySelector('input');
        checkbox.checked = !checkbox.checked;
    });
});