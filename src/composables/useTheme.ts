import {watch,  computed} from 'vue';
import { useStore } from 'vuex';

export function useTheme() {

    const store = useStore();

    const theme = computed(() => store.state.settings.theme);

    const applyTheme = (currentTheme: string) => {

        const root = document.documentElement;

        let targetTheme = currentTheme;

        if (currentTheme === 'system') {
            targetTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        if (targetTheme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

    };

    const initTheme = () => {

        watch(theme, (newTheme) => {
            applyTheme(newTheme);
        }, { immediate: true });


        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        mediaQuery.addEventListener('change', () => {
            if (store.state.settings.theme === 'system') {
                applyTheme('system');
            }
        });
    };

    return {
        initTheme,
        currentTheme: theme
    };
}