export const profileSchema: any = {
    fields: [
        {
            name: 'firstName',
            kind: 'input',
            inputType: 'text',
            label: 'Имя',
            props: { placeholder: 'Введите ваше имя' },
            rules: [{ type: 'required' }]
        },
        {
            name: 'email',
            kind: 'input',
            inputType: 'email',
            label: 'Электронная почта',
            rules: [{ type: 'required' }, { type: 'email' }]
        },
        {
            name: 'password',
            kind: 'input',
            inputType: 'password',
            label: 'Пароль',
            props: { autocomplete: 'new-password' }
        },
        {
            name: 'birthDate',
            kind: 'input',
            inputType: 'date',
            label: 'Дата рождения'
        },
        {
            name: 'phone',
            kind: 'input',
            inputType: 'phone',
            label: 'Номер телефона',
            props: { placeholder: '+7 (___) ___-__-__' }
        },

        {
            name: 'gender',
            kind: 'select',
            label: 'Пол',
            options: [
                { label: 'Не выбрано', value: '' },
                { label: 'Мужской', value: 'male' },
                { label: 'Женский', value: 'female' },
            ]
        },
        {
            name: 'bio',
            kind: 'textarea',
            label: 'О себе',
            props: { rows: 4, placeholder: 'Расскажите немного о ваших навыках...' }
        },
        {
            name: 'agreedToTerms',
            kind: 'checkbox',
            label: 'Я согласен с условиями обработки данных',
            rules: [{ type: 'required' }]
        }
    ]
};
export const settingsSchema: any = {
    fields: [
        {
            name: 'theme',
            kind: 'select',
            label: 'Тема оформления',
            options: [
                { label: 'Светлая', value: 'light' },
                { label: 'Темная', value: 'dark' }
            ]
        },
        { name: 'notifications', kind: 'checkbox', label: 'Включить уведомления' }
    ]
};