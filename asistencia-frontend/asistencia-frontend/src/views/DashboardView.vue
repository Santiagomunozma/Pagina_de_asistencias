<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import { attendancesService } from "../services/attendances";
import { groupsService } from "../services/groups";
import { schedulesService } from "../services/schedules";
import { studentsService } from "../services/students";
import type { Attendance, Group, Schedule, Student } from "../types";

const { t } = useI18n();

const groups = ref<Group[]>([]);
const students = ref<Student[]>([]);
const schedules = ref<Schedule[]>([]);
const attendances = ref<Attendance[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);

const filters = reactive({
  startDate: "",
  endDate: "",
});

const loadData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const [groupsData, studentsData, schedulesData, attendancesData] = await Promise.all([
      groupsService.list(),
      studentsService.list(),
      schedulesService.list(),
      attendancesService.list(),
    ]);
    groups.value = groupsData;
    students.value = studentsData;
    schedules.value = schedulesData;
    attendances.value = attendancesData;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar dashboard";
  } finally {
    loading.value = false;
  }
};

const isWithinRange = (date: string) => {
  if (!filters.startDate && !filters.endDate) return true;
  const value = new Date(date).toISOString().slice(0, 10);
  if (filters.startDate && value < filters.startDate) return false;
  if (filters.endDate && value > filters.endDate) return false;
  return true;
};

const totalAbsences = computed(() =>
  attendances.value.filter(
    (attendance) => attendance.status === "ABSENT" && isWithinRange(attendance.date)
  ).length
);

onMounted(loadData);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("dashboard.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("dashboard.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("calendar.week") }}</span>
    </header>

    <div class="card">
      <div class="card-body">
        <div class="grid gap-3 md:grid-cols-2">
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.startDate") }}</label>
            <input
              v-model="filters.startDate"
              type="date"
              class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.endDate") }}</label>
            <input
              v-model="filters.endDate"
              type="date"
              class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>
    </div>

    <div v-if="loading" class="card">
      <div class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
    </div>
    <div v-else-if="error" class="card">
      <div class="card-body text-sm text-red-600">{{ error }}</div>
    </div>

    <div v-else class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <div class="card">
        <div class="card-body">
          <p class="text-xs text-slate-500">{{ t("dashboard.totalGroups") }}</p>
          <p class="text-2xl font-semibold text-slate-900">{{ groups.length }}</p>
        </div>
      </div>
      <div class="card">
        <div class="card-body">
          <p class="text-xs text-slate-500">{{ t("dashboard.totalStudents") }}</p>
          <p class="text-2xl font-semibold text-slate-900">{{ students.length }}</p>
        </div>
      </div>
      <div class="card">
        <div class="card-body">
          <p class="text-xs text-slate-500">{{ t("dashboard.totalSchedules") }}</p>
          <p class="text-2xl font-semibold text-slate-900">{{ schedules.length }}</p>
        </div>
      </div>
      <div class="card">
        <div class="card-body">
          <p class="text-xs text-slate-500">{{ t("dashboard.totalAbsences") }}</p>
          <p class="text-2xl font-semibold text-slate-900">{{ totalAbsences }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
