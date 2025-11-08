/*
  Vanilla React implementation without JSX.
  This file defines a Contact Form component similar to the one in the assignment.  It uses the
  React UMD build copied locally (see index.html) and does not depend on Babel or external CDNs.
*/

// Wrap everything in a try/catch so runtime errors surface in the DOM
try {
  /**
   * A contact form implemented as a class component because the bundled React (v16.0.0)
   * does not include hooks like useState.  We manage form data and errors in component state.
   */
  class App extends React.Component {
    constructor(props) {
      super(props);
      this.state = {
        formData: {
          name: '',
          email: '',
          phone: '',
          message: ''
        },
        errors: {},
        responseMessage: '',
        isSubmitting: false
      };
      this.handleChange = this.handleChange.bind(this);
      this.handleSubmit = this.handleSubmit.bind(this);
      this.validate = this.validate.bind(this);
    }

    // Validate the form fields and return an object of errors
    validate() {
      const { formData } = this.state;
      const errs = {};
      if (!formData.name.trim()) errs.name = 'Name is required';
      if (!formData.email.trim()) {
        errs.email = 'Email is required';
      } else {
        const emailRegex = /\S+@\S+\.\S+/;
        if (!emailRegex.test(formData.email)) errs.email = 'Enter a valid email address';
      }
      if (!formData.phone.trim()) errs.phone = 'Phone number is required';
      if (!formData.message.trim()) errs.message = 'Message is required';
      return errs;
    }

    // Update state when an input changes
    handleChange(e) {
      const { name, value } = e.target;
      this.setState((prev) => ({
        formData: Object.assign({}, prev.formData, { [name]: value })
      }));
    }

    // Handle form submission
    async handleSubmit(e) {
      e.preventDefault();
      this.setState({ responseMessage: '' });
      const validationErrors = this.validate();
      this.setState({ errors: validationErrors });
      if (Object.keys(validationErrors).length > 0) {
        return;
      }
      this.setState({ isSubmitting: true });
      try {
        const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.state.formData)
        });
        if (response.ok) {
          this.setState({
            formData: { name: '', email: '', phone: '', message: '' },
            responseMessage: 'Form submitted successfully.',
            isSubmitting: false
          });
        } else {
          let msg = 'There was an error submitting the form.';
          try {
            const data = await response.json();
            if (data && data.message) msg = data.message;
          } catch (_) {}
          this.setState({ responseMessage: msg, isSubmitting: false });
        }
      } catch (error) {
        this.setState({ responseMessage: 'Network error. Please try again later.', isSubmitting: false });
      }
    }

    render() {
      const { formData, errors, responseMessage, isSubmitting } = this.state;
      return React.createElement(
        'div',
        { className: 'form-container' },
        [
          React.createElement(
            'form',
            { key: 'form', onSubmit: this.handleSubmit, noValidate: true },
            [
              // Name field
              React.createElement(
                'label',
                { key: 'label-name' },
                [
                  'Name',
                  React.createElement('input', {
                    key: 'input-name',
                    type: 'text',
                    name: 'name',
                    value: formData.name,
                    onChange: this.handleChange,
                    placeholder: 'Your Name'
                  }),
                  errors.name
                    ? React.createElement('span', { key: 'err-name', className: 'error' }, errors.name)
                    : null
                ]
              ),
              // Email field
              React.createElement(
                'label',
                { key: 'label-email' },
                [
                  'Email',
                  React.createElement('input', {
                    key: 'input-email',
                    type: 'email',
                    name: 'email',
                    value: formData.email,
                    onChange: this.handleChange,
                    placeholder: 'you@example.com'
                  }),
                  errors.email
                    ? React.createElement('span', { key: 'err-email', className: 'error' }, errors.email)
                    : null
                ]
              ),
              // Phone field
              React.createElement(
                'label',
                { key: 'label-phone' },
                [
                  'Phone',
                  React.createElement('input', {
                    key: 'input-phone',
                    type: 'tel',
                    name: 'phone',
                    value: formData.phone,
                    onChange: this.handleChange,
                    placeholder: 'Phone Number'
                  }),
                  errors.phone
                    ? React.createElement('span', { key: 'err-phone', className: 'error' }, errors.phone)
                    : null
                ]
              ),
              // Message field
              React.createElement(
                'label',
                { key: 'label-message' },
                [
                  'Message',
                  React.createElement('textarea', {
                    key: 'input-message',
                    name: 'message',
                    value: formData.message,
                    onChange: this.handleChange,
                    placeholder: 'Write your message here...',
                    rows: 4
                  }),
                  errors.message
                    ? React.createElement('span', { key: 'err-message', className: 'error' }, errors.message)
                    : null
                ]
              ),
              // Submit button
              React.createElement(
                'button',
                {
                  key: 'submit-btn',
                  type: 'submit',
                  disabled: isSubmitting
                },
                'Submit'
              )
            ]
          ),
          responseMessage
            ? React.createElement(
                'div',
                { key: 'response', className: 'response-message' },
                responseMessage
              )
            : null
        ]
      );
    }
  }

  // Render the application
  ReactDOM.render(
    React.createElement(App),
    document.getElementById('root')
  );
} catch (err) {
  var root = document.getElementById('root');
  if (root) {
    root.innerText = 'Application error: ' + err;
  }
  console.error(err);
}