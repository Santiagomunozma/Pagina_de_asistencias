<script setup lang="ts">
import { onMounted, reactive, ref } from "vue";
import { useI18n } from "vue-i18n";
import { groupsService } from "../services/groups";
import { schedulesService } from "../services/schedules";
import type { Group, Schedule } from "../types";

const { t } = useI18n();

const schedules = ref<Schedule[]>([]);
const groups = ref<Group[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const editing = ref<Schedule | null>(null);

const days = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const form = reactive({
  groupId: "",
  dayOfWeek: 1,
  startTime: "08:00",
  endTime: "09:00",
});

const loadData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const [schedulesData, groupsData] = await Promise.all([
      schedulesService.list(),
      groupsService.list(),
    ]);
    schedules.value = schedulesData;
    groups.value = groupsData;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar horarios";
  } finally {
    loading.value = false;
  }
};

const resetForm = () => {
  form.groupId = "";
  form.dayOfWeek = 1;
  form.startTime = "08:00";
  form.endTime = "09:00";
  editing.value = null;
};

const submit = async () => {
  if (!form.groupId) return;
  try {
    const payload = {
      groupId: form.groupId,
      dayOfWeek: Number(form.dayOfWeek),
      startTime: form.startTime,
      endTime: form.endTime,
    };
    if (editing.value) {
      await schedulesService.update(editing.value.id, payload);
    } else {
      await schedulesService.create(payload);
    }
    resetForm();
    await loadData();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo guardar";
  }
};

const editSchedule = (schedule: Schedule) => {
  editing.value = schedule;
  form.groupId = schedule.groupId;
  form.dayOfWeek = schedule.dayOfWeek;
  form.startTime = schedule.startTime;
  form.endTime = schedule.endTime;
};

const removeSchedule = async (schedule: Schedule) => {
  if (!confirm(`${t("common.delete")}?`)) return;
  try {
    await schedulesService.remove(schedule.id);
    await loadData();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo eliminar";
  }
};

const groupName = (groupId: string) =>
  groups.value.find((group) => group.id === groupId)?.name ?? "-";

onMounted(loadData);
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("schedules.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("schedules.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("common.total") }}: {{ schedules.length }}</span>
    </header>

    <div class="card">
      <div class="card-body">
        <h3 class="text-sm font-semibold text-slate-700">
          {{ editing ? t("schedules.edit") : t("schedules.new") }}
        </h3>
        <div class="mt-3 grid gap-3 md:grid-cols-5">
        <select v-model="form.groupId" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="" disabled>{{ t("schedules.selectGroup") }}</option>
          <option v-for="group in groups" :key="group.id" :value="group.id">
            {{ group.name }}
          </option>
        </select>
        <select v-model.number="form.dayOfWeek" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option v-for="(day, index) in days" :key="day" :value="index">
            {{ day }}
          </option>
        </select>
        <input v-model="form.startTime" type="time" class="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
        <input v-model="form.endTime" type="time" class="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
        <div class="flex gap-2">
          <button
            class="btn-primary"
            @click="submit"
          >
            {{ editing ? t("common.save") : t("common.create") }}
          </button>
          <button
            v-if="editing"
            class="btn-secondary"
            @click="resetForm"
          >
            {{ t("common.cancel") }}
          </button>
        </div>
        </div>
        <p v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</p>
      </div>
    </div>

    <div class="card">
      <div class="card-header">{{ t("schedules.list") }}</div>
      <div v-if="loading" class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
      <div v-else-if="schedules.length === 0" class="card-body text-sm text-slate-500">
        {{ t("schedules.empty") }}
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-slate-100 text-left text-xs uppercase text-slate-500">
          <tr>
            <th class="px-4 py-2">{{ t("common.group") }}</th>
            <th class="px-4 py-2">{{ t("schedules.day") }}</th>
            <th class="px-4 py-2">{{ t("schedules.start") }}</th>
            <th class="px-4 py-2">{{ t("schedules.end") }}</th>
            <th class="px-4 py-2 text-right">{{ t("common.actions") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="schedule in schedules" :key="schedule.id" class="border-t">
            <td class="px-4 py-2">{{ groupName(schedule.groupId) }}</td>
            <td class="px-4 py-2">{{ days[schedule.dayOfWeek] }}</td>
            <td class="px-4 py-2">{{ schedule.startTime }}</td>
            <td class="px-4 py-2">{{ schedule.endTime }}</td>
            <td class="px-4 py-2 text-right">
              <button class="mr-2 text-blue-600 hover:underline" @click="editSchedule(schedule)">
                {{ t("common.edit") }}
              </button>
              <button class="text-red-600 hover:underline" @click="removeSchedule(schedule)">
                {{ t("common.delete") }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
