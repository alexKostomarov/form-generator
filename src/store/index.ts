import {type ActionContext, createStore} from 'vuex';
import type { ProfileModel, SettingsModel} from "@/store/model.ts";

export interface RootState {
    profile: ProfileModel
    settings: SettingsModel;
}

export default createStore<RootState>({
    state: {
        profile: {
            firstName: '',
            email: '',
            password: '',
            birthDate: '',
            phone: '',
            gender: '',
            bio: '',
            agreedToTerms: false
        },
        settings: {
            notifications: true,
            theme: 'dark'
        }
    },

    mutations: {

        UPDATE_DATA(state: RootState, { key, data }: { key: keyof RootState, data: any }) {
            state[key] = { ...state[key], ...data };
        }
    },
    actions: {
        saveProfile({ commit }: ActionContext<RootState, RootState>, payload: ProfileModel) {
            commit('UPDATE_DATA', { key: 'profile', data: payload });
            console.log('UPDATE_DATA',payload)
        },
        saveSettings({ commit }: ActionContext<RootState, RootState>, payload: SettingsModel) {
            commit('UPDATE_DATA', { key: 'settings', data: payload });
        }
    }
});