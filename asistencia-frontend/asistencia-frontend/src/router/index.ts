import { createRouter, createWebHistory } from "vue-router";
import GroupsView from "../views/GroupsView.vue";
import StudentsView from "../views/StudentsView.vue";
import SchedulesView from "../views/SchedulesView.vue";
import AttendanceView from "../views/AttendanceView.vue";
import CalendarView from "../views/CalendarView.vue";
import DashboardView from "../views/DashboardView.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", redirect: "/dashboard" },
    { path: "/dashboard", component: DashboardView },
    { path: "/groups", component: GroupsView },
    { path: "/students", component: StudentsView },
    { path: "/schedules", component: SchedulesView },
    { path: "/attendance", component: AttendanceView },
    { path: "/calendar", component: CalendarView },
  ],
});

export default router;
