<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import FullCalendar from "@fullcalendar/vue3";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { groupsService } from "../services/groups";
import { schedulesService } from "../services/schedules";
import { attendancesService } from "../services/attendances";
import { studentsService } from "../services/students";
import type { Attendance, Group, Schedule, Student } from "../types";

const { t } = useI18n();
const router = useRouter();
const schedules = ref<Schedule[]>([]);
const groups = ref<Group[]>([]);
const attendances = ref<Attendance[]>([]);
const students = ref<Student[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const selectedDate = ref<string>("");
const dayLabels = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const palette = [
  "#1E40AF",
  "#B45309",
  "#15803D",
  "#BE123C",
  "#6D28D9",
  "#0E7490",
  "#4B5563",
];

const formatDate = (date: Date) => date.toISOString().slice(0, 10);

const groupName = (groupId: string) =>
  groups.value.find((group) => group.id === groupId)?.name ?? "-";

const groupColor = (groupId: string) => {
  const index = groups.value.findIndex((group) => group.id === groupId);
  if (index === -1) return "#1E293B";
  return palette[index % palette.length];
};

const studentMap = computed(() => {
  const map = new Map<string, string>();
  students.value.forEach((student) => {
    map.set(student.id, `${student.name} ${student.lastName}`);
  });
  return map;
});

const studentName = (studentId: string) => studentMap.value.get(studentId) ?? "-";

const goToAttendance = (scheduleId: string, date: Date) => {
  router.push({
    path: "/attendance",
    query: { scheduleId, date: formatDate(date) },
  });
};

const events = computed(() =>
  schedules.value.map((schedule) => ({
    title: groupName(schedule.groupId),
    daysOfWeek: [schedule.dayOfWeek],
    startTime: schedule.startTime,
    endTime: schedule.endTime,
    backgroundColor: groupColor(schedule.groupId),
    borderColor: groupColor(schedule.groupId),
    textColor: "#FFFFFF",
    extendedProps: { scheduleId: schedule.id },
  }))
);

const schedulesForSelectedDate = computed(() => {
  if (!selectedDate.value) return [];
  const day = new Date(selectedDate.value).getDay();
  return schedules.value.filter((schedule) => schedule.dayOfWeek === day);
});

const absencesForSelectedDate = computed(() => {
  if (!selectedDate.value) return [];
  return attendances.value.filter(
    (attendance) => attendance.status === "ABSENT" && attendance.date.startsWith(selectedDate.value)
  );
});

const calendarOptions = computed(() => ({
  plugins: [dayGridPlugin, interactionPlugin],
  initialView: "dayGridMonth",
  height: "auto",
  events: events.value,
  selectable: true,
  displayEventTime: false,
  dateClick: (info: { dateStr: string }) => {
    selectedDate.value = info.dateStr;
  },
  eventClick: (info: { event: { start: Date | null } }) => {
    if (info.event.start) {
      selectedDate.value = info.event.start.toISOString().slice(0, 10);
    }
  },
}));

const loadData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const [schedulesData, groupsData, attendancesData, studentsData] = await Promise.all([
      schedulesService.list(),
      groupsService.list(),
      attendancesService.list(),
      studentsService.list(),
    ]);
    schedules.value = schedulesData;
    groups.value = groupsData;
    attendances.value = attendancesData;
    students.value = studentsData;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar calendario";
  } finally {
    loading.value = false;
  }
};

onMounted(loadData);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("calendar.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("calendar.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("calendar.week") }}</span>
    </header>

    <div v-if="loading" class="card">
      <div class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
    </div>
    <div v-else-if="error" class="card">
      <div class="card-body text-sm text-red-600">{{ error }}</div>
    </div>

    <div v-else class="grid gap-4 lg:grid-cols-[2fr_1fr]">
      <div class="card">
        <div class="card-body">
          <FullCalendar :options="calendarOptions" />
        </div>
      </div>

      <div class="space-y-4">
        <div class="card">
          <div class="card-header">{{ t("calendar.classesForDate") }}</div>
          <div class="card-body text-sm text-slate-600">
            <p v-if="!selectedDate">{{ t("calendar.selectDate") }}</p>
            <div v-else-if="schedulesForSelectedDate.length === 0" class="text-slate-500">
              {{ t("calendar.noClasses") }}
            </div>
            <div v-else class="space-y-2">
              <div
                v-for="schedule in schedulesForSelectedDate"
                :key="schedule.id"
                class="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
              >
                <div class="font-semibold text-slate-700">{{ groupName(schedule.groupId) }}</div>
                <div class="text-slate-500">
                  {{ dayLabels[schedule.dayOfWeek] }} · {{ schedule.startTime }} - {{ schedule.endTime }}
                </div>
                <button
                  class="mt-2 text-xs font-semibold text-blue-600 hover:underline"
                  @click="goToAttendance(schedule.id, new Date(selectedDate))"
                >
                  {{ t("calendar.takeAttendance") }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">{{ t("calendar.absencesForDate") }}</div>
          <div class="card-body text-sm text-slate-600">
            <p v-if="!selectedDate">{{ t("calendar.selectDate") }}</p>
            <div v-else-if="absencesForSelectedDate.length === 0" class="text-slate-500">
              {{ t("calendar.noAbsences") }}
            </div>
            <ul v-else class="space-y-2">
              <li
                v-for="absence in absencesForSelectedDate"
                :key="absence.id"
                class="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-sm text-red-700"
              >
                {{ studentName(absence.studentId) }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
