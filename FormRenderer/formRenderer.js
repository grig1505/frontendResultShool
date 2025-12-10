export function renderForm(schema, containerSelector, endpoint) {
	const container = document.querySelector(containerSelector);
	const form = document.createElement('form');
	form.action = endpoint || '#';
	form.method = 'POST';
	container.appendChild(form);

	schema.forEach((field) => {
		const fieldElement = renderField(field);
		form.appendChild(fieldElement);
	});

	const submitButton = document.createElement('button');
	submitButton.type = 'submit';
	submitButton.textContent = 'Отправить';
	form.appendChild(submitButton);
}

function renderField(field) {
	const wrapper = document.createElement('div');
	wrapper.className = 'form-group';

	if (field.label) {
		const label = document.createElement('label');
		label.textContent = field.label;
		label.setAttribute('for', field.name);
		wrapper.appendChild(label);
	}

	wrapper.appendChild(renderElementByType(field));
	return wrapper;
}

function renderElementByType(field) {
	switch (field.type) {
		case 'text':
			return renderInputField(field);
		case 'email':
			return renderInputField(field);
		case 'textarea':
			return renderTextareaField(field);
		case 'select':
			return renderSelectField(field);
		default:
			throw new Error(`Unknown field type: ${field.type}`);
	}
}

// ФУНКЦИИ, КОТОРЫЕ ВОЗВРАЩАЮТ ЭЛЕМЕНТЫ ФОРМЫ

function renderInputField(field) {
	const input = document.createElement('input');
	input.type = field.type;
	input.name = field.name;
	input.id = field.name;
	input.placeholder = field.placeholder || '';
	return input;
}

function renderTextareaField(field) {
	const textarea = document.createElement('textarea');
	textarea.name = field.name;
	textarea.id = field.name;
	textarea.rows = field.rows || 3;
	textarea.placeholder = field.placeholder || '';
	return textarea;
}
function renderSelectField(field) {
	const select = document.createElement('select');
	select.name = field.name;
	select.id = field.name;

	field.options.forEach((option) => {
		const optionElement = document.createElement('option');
		optionElement.value = option.value;
		optionElement.textContent = option.label;
		if (option.disabled) {
			optionElement.disabled = true;
		}
		if (option.selected) {
			optionElement.selected = true;
		}
		select.appendChild(optionElement);
	});

	return select;
}
