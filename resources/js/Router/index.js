import { createWebHistory, createRouter} from "vue-router";

import Store from "../Pages/Store.vue";
import Pos from "../Pages/Pos.vue"
import Transection from"../Pages/Transection.vue";
import Report from"../Pages/Report.vue";
import Nopage from"../Pages/NoPage.vue";

export const routes = [
    {
        name: "root",
        path: "/",
        redirect: "/Store"
    },
    {
        name: "store",
        path: "/store",
        component: Store
    },
    {
        name: "Pos",
        path: "/pos",
        component: Pos
    },
    {
        name: "transection",
        path: "/transection",
        component: Transection
    },
    {
        name: "report",
        path: "/report",
        component: Report
    },
    {
        name: "nopage",
        path: "/:pathMacth(.*)*",
        component: Nopage
    },
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes,
    scrollBehavior(){
        window.scrollTo(0,0)
    }
});

export default router;