<script setup lang="ts">
import { useI18n } from "vue-i18n";

const { t, locale } = useI18n();

const setLocale = (value: string) => {
  locale.value = value;
  localStorage.setItem("locale", value);
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 relative">
    <!-- Watermark -->
    <div 
      class="pointer-events-none fixed inset-0 z-0 opacity-25"
      style="background-image: url('/escudo.png'); background-size: 350px; background-repeat: repeat; background-position: center;"
    ></div>
    <header class="relative z-10 border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <div>
          <h1 class="text-lg font-semibold text-slate-900">{{ t("app.title") }}</h1>
          <p class="text-xs text-slate-500">{{ t("app.subtitle") }}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <nav class="flex flex-wrap items-center gap-2 text-sm">
            <RouterLink to="/dashboard" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.dashboard") }}</span>
            </RouterLink>
            <RouterLink to="/calendar" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.calendar") }}</span>
            </RouterLink>
            <RouterLink to="/attendance" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.attendance") }}</span>
            </RouterLink>
            <RouterLink to="/groups" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.groups") }}</span>
            </RouterLink>
            <RouterLink to="/students" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.students") }}</span>
            </RouterLink>
            <RouterLink to="/schedules" v-slot="{ isActive }">
              <span :class="[
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              ]">{{ t("nav.schedules") }}</span>
            </RouterLink>
          </nav>
          <div class="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 text-xs">
            <button
              class="rounded-full px-2 py-1 font-semibold"
              :class="locale === 'es' ? 'bg-slate-900 text-white' : 'text-slate-600'"
              @click="setLocale('es')"
            >
              ES
            </button>
            <button
              class="rounded-full px-2 py-1 font-semibold"
              :class="locale === 'en' ? 'bg-slate-900 text-white' : 'text-slate-600'"
              @click="setLocale('en')"
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="relative z-10 mx-auto max-w-6xl px-4 py-8">
      <RouterView />
    </main>
  </div>
</template>
