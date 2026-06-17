/** 表单校验 */
function initFormValidation() {
  const form = document.getElementById('feedbackForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const categorySelect = document.getElementById('category');
  const messageInput = document.getElementById('message');

  /** 单个字段校验 */
  function validateField(input) {
    if (!input) return true;
    const isValid = input.checkValidity();
    if (!isValid) {
      input.classList.add('is-invalid');
    } else {
      input.classList.remove('is-invalid');
    }
    return isValid;
  }

  /** 实时校验 */
  [nameInput, emailInput, messageInput, categorySelect].forEach(input => {
    if (!input) return;
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        validateField(input);
      }
    });
  });

  /** 表单提交 */
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const inputs = [nameInput, emailInput, messageInput, categorySelect];
    let allValid = true;

    inputs.forEach(input => {
      if (input && !validateField(input)) {
        allValid = false;
      }
    });

    if (allValid) {
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) {
        successMsg.classList.remove('d-none');
        successMsg.textContent = '感谢您的留言！我们将尽快回复。';
      }
      form.reset();
    }
  });
}

document.addEventListener('DOMContentLoaded', initFormValidation);
