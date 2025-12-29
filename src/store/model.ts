
export interface ProfileModel {
    firstName: string;
    email: string;
    password?: string;
    birthDate: string;
    phone: string;
    gender: 'male' | 'female' | '';
    bio: string;
    agreedToTerms: boolean;
}

export interface SettingsModel {
    notifications: boolean;
    theme: 'light' | 'dark' | 'system';
}
