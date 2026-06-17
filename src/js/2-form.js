let formData = {
  email: '',
  message: '',
};

const refs = {
  feedbackForm: document.querySelector('.feedback-form'),
};

const fillFeedbackFormFields = () => {
  const formDataFromLS = JSON.parse(
    localStorage.getItem('feedback-form-state')
  );

  if (formDataFromLS === null) {
    return;
  }

  formData = formDataFromLS;
  const formDataFromLsKeys = Object.keys(formDataFromLS);

  formDataFromLsKeys.forEach(key => {
    refs.feedbackForm.elements[key].value = formDataFromLS[key];
  });
};

fillFeedbackFormFields();

const onFeedbaskFormFieldInput = ({ target: formFieldEl }) => {
  try {
    const formFieldName = formFieldEl.name;
    const formFieldValue = formFieldEl.value;

    formData[formFieldName] = formFieldValue;

    localStorage.setItem('feedback-form-state', JSON.stringify(formData));
  } catch (err) {
    console.log(err);
  }
};

const onFeedbackSubmit = event => {
  event.preventDefault();
  const formDataValues = Object.values(formData);

  if (formDataValues.includes('')) {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  localStorage.removeItem('feedback-form-state');
  refs.feedbackForm.reset();
};

refs.feedbackForm.addEventListener('input', onFeedbaskFormFieldInput);
refs.feedbackForm.addEventListener('submit', onFeedbackSubmit);
