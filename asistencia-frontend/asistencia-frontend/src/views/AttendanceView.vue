<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { utils, writeFile } from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { attendancesService } from "../services/attendances";
import { groupsService } from "../services/groups";
import { schedulesService } from "../services/schedules";
import { studentsService } from "../services/students";
import type { Attendance, AttendanceStatus, Group, Schedule, Student } from "../types";

const { t } = useI18n();
const schedules = ref<Schedule[]>([]);
const groups = ref<Group[]>([]);
const students = ref<Student[]>([]);
const loading = ref(false);
const saving = ref(false);
const error = ref<string | null>(null);

const form = reactive({
  scheduleId: "",
  date: new Date().toISOString().slice(0, 10),
});

const range = reactive({
  startDate: "",
  endDate: "",
});

const statusByStudent = reactive<Record<string, AttendanceStatus>>({});
const attendanceByStudent = reactive<Record<string, Attendance>>({});

const statusOptions: AttendanceStatus[] = ["PRESENT", "ABSENT", "LATE"];

const dayLabels = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const selectedSchedule = computed(() =>
  schedules.value.find((schedule) => schedule.id === form.scheduleId)
);

const groupForSchedule = computed(() =>
  groups.value.find((group) => group.id === selectedSchedule.value?.groupId)
);

const scheduleLabel = (schedule: Schedule) => {
  const groupName = groups.value.find((group) => group.id === schedule.groupId)?.name ?? "-";
  const day = dayLabels[schedule.dayOfWeek] ?? schedule.dayOfWeek;
  return `${groupName} | ${day} ${schedule.startTime}-${schedule.endTime}`;
};

const studentsForGroup = computed(() => {
  const groupId = selectedSchedule.value?.groupId;
  if (!groupId) return [];
  return students.value.filter((student) => student.groupId === groupId);
});

const loadBaseData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const [schedulesData, groupsData, studentsData] = await Promise.all([
      schedulesService.list(),
      groupsService.list(),
      studentsService.list(),
    ]);
    schedules.value = schedulesData;
    groups.value = groupsData;
    students.value = studentsData;
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Error al cargar datos";
  } finally {
    loading.value = false;
  }
};

const route = useRoute();

const applyRouteParams = () => {
  const scheduleId = route.query.scheduleId;
  const date = route.query.date;
  if (typeof scheduleId === "string") {
    form.scheduleId = scheduleId;
  }
  if (typeof date === "string") {
    form.date = date;
  }
};

const loadAttendance = async () => {
  if (!form.scheduleId || !form.date) return;
  try {
    const attendances = await attendancesService.list(form.scheduleId, form.date);
    attendances.forEach((attendance) => {
      attendanceByStudent[attendance.studentId] = attendance;
      statusByStudent[attendance.studentId] = attendance.status;
    });
    studentsForGroup.value.forEach((student) => {
      if (!statusByStudent[student.id]) {
        statusByStudent[student.id] = "PRESENT";
      }
    });
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo cargar asistencia";
  }
};

const submit = async () => {
  if (!form.scheduleId || !form.date) return;
  saving.value = true;
  error.value = null;
  try {
    const operations = studentsForGroup.value.map((student) => {
      const status = statusByStudent[student.id] ?? "PRESENT";
      const existing = attendanceByStudent[student.id];
      if (existing) {
        return attendancesService.update(existing.id, { status });
      }
      return attendancesService.create({
        date: form.date,
        status,
        studentId: student.id,
        scheduleId: form.scheduleId,
      });
    });
    await Promise.all(operations);
    await loadAttendance();
  } catch (err) {
    error.value = err instanceof Error ? err.message : "No se pudo guardar asistencia";
  } finally {
    saving.value = false;
  }
};

const isWithinRange = (date: string) => {
  if (!range.startDate && !range.endDate) return true;
  const value = new Date(date).toISOString().slice(0, 10);
  if (range.startDate && value < range.startDate) return false;
  if (range.endDate && value > range.endDate) return false;
  return true;
};

const filteredAttendances = computed(() =>
  Object.values(attendanceByStudent).filter((attendance) => isWithinRange(attendance.date))
);

const filteredAbsences = computed(
  () => filteredAttendances.value.filter((attendance) => attendance.status === "ABSENT").length
);

const exportRows = computed(() =>
  studentsForGroup.value.map((student) => ({
    student: `${student.name} ${student.lastName}`,
    status: statusByStudent[student.id] ?? "PRESENT",
    date: form.date,
  }))
);

const exportExcel = () => {
  const worksheet = utils.json_to_sheet(exportRows.value);
  const workbook = utils.book_new();
  utils.book_append_sheet(workbook, worksheet, "Attendance");
  writeFile(workbook, `attendance_${form.date}.xlsx`);
};

const exportPdf = () => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [[t("common.student"), t("common.status"), t("common.date")]],
    body: exportRows.value.map((row) => [row.student, row.status, row.date]),
  });
  doc.save(`attendance_${form.date}.pdf`);
};

watch(
  () => [form.scheduleId, form.date, studentsForGroup.value.length],
  () => {
    Object.keys(statusByStudent).forEach((key) => delete statusByStudent[key]);
    Object.keys(attendanceByStudent).forEach((key) => delete attendanceByStudent[key]);
    if (form.scheduleId && form.date) {
      loadAttendance();
    }
  }
);

watch(
  () => route.query,
  () => {
    applyRouteParams();
  }
);

onMounted(() => {
  applyRouteParams();
  loadBaseData();
});
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 class="text-2xl font-semibold">{{ t("attendance.title") }}</h2>
        <p class="mt-1 text-sm text-slate-600">{{ t("attendance.subtitle") }}</p>
      </div>
      <span class="chip">{{ t("common.total") }}: {{ studentsForGroup.length }}</span>
    </header>

    <div class="card">
      <div class="card-body">
        <div class="grid gap-3 md:grid-cols-3">
        <select v-model="form.scheduleId" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">{{ t("attendance.selectSchedule") }}</option>
          <option v-for="schedule in schedules" :key="schedule.id" :value="schedule.id">
            {{ scheduleLabel(schedule) }}
          </option>
        </select>
        <input v-model="form.date" type="date" class="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
        <button
          class="btn-primary"
          :disabled="saving"
          @click="submit"
        >
          {{ saving ? t("attendance.saving") : t("attendance.save") }}
        </button>
        </div>
        <div class="mt-3 grid gap-3 md:grid-cols-3">
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.startDate") }}</label>
            <input v-model="range.startDate" type="date" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="text-xs font-semibold text-slate-500">{{ t("common.endDate") }}</label>
            <input v-model="range.endDate" type="date" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div class="flex items-end gap-2">
            <button class="btn-secondary" @click="exportExcel">{{ t("exports.excel") }}</button>
            <button class="btn-secondary" @click="exportPdf">{{ t("exports.pdf") }}</button>
          </div>
        </div>
        <div class="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
          <p class="text-slate-500">{{ t("common.absences") }}</p>
          <p class="text-lg font-semibold text-slate-900">{{ filteredAbsences }}</p>
        </div>
        <p v-if="groupForSchedule" class="mt-3 text-sm text-slate-600">
          {{ t("common.group") }}: <span class="font-semibold">{{ groupForSchedule.name }}</span>
        </p>
        <p v-if="error" class="mt-3 text-sm text-red-600">{{ error }}</p>
      </div>
    </div>

    <div class="card">
      <div class="card-header">{{ t("attendance.list") }}</div>
      <div v-if="loading" class="card-body text-sm text-slate-500">{{ t("common.loading") }}</div>
      <div v-else-if="!form.scheduleId" class="card-body text-sm text-slate-500">
        {{ t("attendance.selectScheduleHint") }}
      </div>
      <div v-else-if="studentsForGroup.length === 0" class="card-body text-sm text-slate-500">
        {{ t("attendance.noStudents") }}
      </div>
      <table v-else class="w-full text-sm">
        <thead class="bg-slate-100 text-left text-xs uppercase text-slate-500">
          <tr>
            <th class="px-4 py-2">{{ t("common.student") }}</th>
            <th class="px-4 py-2">{{ t("common.status") }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in studentsForGroup" :key="student.id" class="border-t">
            <td class="px-4 py-2">{{ student.name }} {{ student.lastName }}</td>
            <td class="px-4 py-2">
              <select
                v-model="statusByStudent[student.id]"
                class="rounded border px-3 py-2 text-sm"
              >
                <option v-for="option in statusOptions" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
