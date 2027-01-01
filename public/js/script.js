
// Form validation
(() => {
    'use strict'

    // Select all forms having data-bs-validate attribute
    const forms = document.querySelectorAll('form[data-bs-validate]')

    for (const form of forms) {

        // Check form when user submits it
        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault()
                event.stopPropagation()
            }

            // Activate Bootstrap validation feedback
            form.classList.add('was-validated')

            // Set aria-invalid for each form control
            for (const control of form.elements) {

                if (control.willValidate) {
                    control.setAttribute(
                        'aria-invalid',
                        String(!control.validity.valid)
                    )
                }

            }
        })

        // Update validation when user types
        form.addEventListener('input', event => {

            const control = event.target

            if (control.willValidate && control.hasAttribute('aria-invalid')) {

                control.setAttribute(
                    'aria-invalid',
                    String(!control.validity.valid)
                )

            }
        })
    }
})()
