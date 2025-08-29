<script setup lang="ts">
  import PageSidebar from './components/PageSidebar.vue';
  import PageHeader from './components/PageHeader.vue';
  import UserInfoCard from './components/UserInfoCard.vue';
  import DocumentList from './components/DocumentList.vue';
</script>

<template>
  <div class="flex min-h-screen bg-light-blue">
    <PageSidebar />
    <div class="flex-1">
      <PageHeader />
      <main class="p-6 bg-[#F2F2F2] h-[calc(100vh-65px)] overflow-auto">
        <section class="max-w-[1600px] mx-auto">
          <UserInfoCard name="Абрамова Екатерина" avatar="/images/ava.png" />
          <DocumentList />
        </section>
      </main>
    </div>
  </div>
</template>

<style scoped></style>
