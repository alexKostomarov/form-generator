declare module 'vuex' {
    import { App } from 'vue';

    export function createStore<S>(options: any): Store<S>;
    export function useStore<S = any>(key?: string | symbol): Store<S>;

    export interface Store<S> {
        readonly state: S;
        dispatch(type: string, payload?: any): Promise<any>;
        commit(type: string, payload?: any): void;
        install(app: App): void;
    }

    export interface ActionContext<S, R> {
        dispatch: (type: string, payload?: any) => Promise<any>;
        commit: Commit;
        state: S;
        rootState: R;
    }
}