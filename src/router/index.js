import { createRouter, createWebHistory } from "vue-router";
import ChangelogView from "../views/ChangelogPage.vue";
import Landing from "../Landing.vue";

const routes = [
  {
    path: "/",
    name: "app",
    component: Landing,
  },
  {
    path: "/changelog",
    name: "changelog",
    component: ChangelogView,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 };
  },
});

export default router;
