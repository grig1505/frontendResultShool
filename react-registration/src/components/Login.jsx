import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import styles from './Login.module.css';

const sendFormData = (formData) => {
    console.log(formData);
};

const fieldsSchema = yup.object()
    .shape({
		email: yup.string().required('Заполните почту').email('Почта введена неверно'),
		password: yup
		.string()
		.required('Заполните пароль')
		.min(8, 'Пароль должен быть не менее 8 символов')
		.matches(/^\S+$/, 'Пароль должен состоять из букв, цифр и символов')
		.matches(/[a-zA-Z]+/, 'Пароль должен состоять из букв, цифр и символов')
		.matches(/[0-9]+/, 'Пароль должен состоять из букв, цифр и символов')
		.matches(/\W+/, 'Пароль должен состоять из букв, цифр и символов'),
     	repeatPassword: yup
		.string()
		.required('Заполните повтор пароля')
		.oneOf([yup.ref('password'), null], 'Пароли не совпадают'),
    });

export const Login = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: '',
			password: '',
			repeatPassword: '',
        },
        resolver: yupResolver(fieldsSchema),
    });
    const AllError = errors.email?.message || errors.password?.message || errors.repeatPassword?.message;

    return (
        <div className={styles.app}>
            <form onSubmit={handleSubmit(sendFormData)}>
				{AllError && <div className={styles.errorLabel}>{AllError}</div>}
				<ul>
					{Object.keys(errors).map((key) => (
						<li key={key} className={styles.errorLabel}>
							{errors[key]?.message}
						</li>
					))}
				</ul>
                <input placeholder='Email' name="email" type="text" {...register('email')} />
                <input placeholder='Пароль' name="password" type="password" {...register('password')} />
                <input placeholder='Повторите пароль' name="repeatPassword" type="password" {...register('repeatPassword')} />
                <button type="submit" disabled={!!AllError}>Зарегистрироваться</button>
            </form>
        </div>
    );
};
