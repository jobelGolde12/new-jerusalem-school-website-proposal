// Interactive admission inquiry preview. No data leaves the page or is stored.
(() => {
  const form = document.getElementById('inquiryForm');
  const result = document.getElementById('inquiryResult');
  if (!form || !result) return;

  const fields = {
    parentName: {
      input: document.getElementById('parentName'),
      error: document.getElementById('parentNameError'),
      message: "Enter the parent or guardian's name.",
    },
    learnerName: {
      input: document.getElementById('learnerName'),
      error: document.getElementById('learnerNameError'),
      message: "Enter the learner's name.",
    },
    gradeLevel: {
      input: document.getElementById('gradeLevel'),
      error: document.getElementById('gradeLevelError'),
      message: 'Choose a grade level.',
    },
    contact: {
      input: document.getElementById('contact'),
      error: document.getElementById('contactError'),
      message: 'Enter a mobile number with at least 7 digits or a valid email address.',
    },
  };

  const output = {
    ref: document.getElementById('resultRef'),
    learner: document.getElementById('resultLearner'),
    grade: document.getElementById('resultGrade'),
    parent: document.getElementById('resultParent'),
    contact: document.getElementById('resultContact'),
    question: document.getElementById('resultQuestion'),
    questionRow: document.getElementById('resultQuestionRow'),
    date: document.getElementById('resultDate'),
  };

  const clean = (value) => value.replace(/\s+/g, ' ').trim();
  const isContact = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.replace(/\D/g, '').length >= 7;

  function setError(name, message) {
    const field = fields[name];
    if (message) {
      field.error.textContent = message;
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.error.textContent = '';
      field.input.removeAttribute('aria-invalid');
    }
  }

  function validateField(name) {
    const field = fields[name];
    const value = clean(field.input.value);
    if (!value) return field.message;
    if (name === 'parentName' && value.length < 2) return field.message;
    if (name === 'learnerName' && value.length < 2) return field.message;
    if (name === 'contact' && !isContact(value)) return field.message;
    return '';
  }

  function validateForm() {
    let firstInvalid = null;
    Object.keys(fields).forEach((name) => {
      const message = validateField(name);
      setError(name, message);
      if (message && !firstInvalid) firstInvalid = fields[name].input;
    });
    return firstInvalid;
  }

  Object.entries(fields).forEach(([name, field]) => {
    const clearIfFixed = () => {
      if (field.error.textContent && !validateField(name)) setError(name, '');
    };
    field.input.addEventListener('input', clearIfFixed);
    field.input.addEventListener('change', clearIfFixed);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstInvalid = validateForm();
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const parent = clean(fields.parentName.input.value);
    const learner = clean(fields.learnerName.input.value);
    const grade = fields.gradeLevel.input.value;
    const contact = clean(fields.contact.input.value);
    const question = clean(document.getElementById('question').value);

    output.ref.textContent = 'NJS-DEMO-0427';
    output.learner.textContent = learner;
    output.grade.textContent = grade;
    output.parent.textContent = parent;
    output.contact.textContent = contact;
    output.question.textContent = question;
    output.questionRow.hidden = !question;

    const today = new Date().toLocaleDateString('en-PH', { day: 'numeric', month: 'long', year: 'numeric' });
    output.date.textContent = `Preview prepared on ${today}. Sample reference only.`;

    form.hidden = true;
    result.hidden = false;

    if (window.Motion && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.Motion.animate(result, { opacity: [0, 1], y: [8, 0] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
    }
    result.focus();
  });

  document.getElementById('resetInquiry').addEventListener('click', () => {
    form.reset();
    Object.keys(fields).forEach((name) => setError(name, ''));
    result.hidden = true;
    form.hidden = false;
    fields.parentName.input.focus();
  });
})();
