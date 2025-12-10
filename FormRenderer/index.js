import { renderForm } from './formRenderer.js';
import { formSchema } from './schema.js';

document.addEventListener('DOMContentLoaded', () => {
	renderForm(formSchema, '#form-container', 'https://example.com/submit');
  
});
