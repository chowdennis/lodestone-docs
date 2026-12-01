<script setup lang="ts">
// Front page: the module cards grouped under Lodestone's five key jobs.
//
// The data lives in one place: the `jobGroups` array in index.md's frontmatter
// ({ job, secondary?, modules: [{ title, description, link }] }); `secondary` marks "Other".
// Adding a module is one entry there. The cards copy the markup and styles of
// VitePress's own feature cards (VPFeature, which the theme doesn't export), so
// they look the same as the old flat grid; custom.css styles `.VPFeature .title`.
import { useData } from "vitepress";
import { VPLink } from "vitepress/theme";

interface JobModule { title: string; description: string; link: string }
interface JobGroup { job: string; secondary?: boolean; modules: JobModule[] }

const { frontmatter } = useData();
const groups = (frontmatter.value.jobGroups ?? []) as JobGroup[];
</script>

<template>
  <section class="JobGroups">
    <div class="container">
      <div
        v-for="group in groups"
        :key="group.job"
        class="row"
        :class="{ secondary: group.secondary }"
      >
        <div class="label">
          <h3 class="job">{{ group.job }}</h3>
        </div>
        <div class="cards">
          <div v-for="m in group.modules" :key="m.link" class="item">
            <VPLink class="VPFeature" :href="m.link" :no-icon="true" tag="a">
              <article class="box">
                <h4 class="title">{{ m.title }}</h4>
                <p class="details">{{ m.description }}</p>
                <div class="link-text">
                  <p class="link-text-value">
                    Read docs <span class="vpi-arrow-right link-text-icon" />
                  </p>
                </div>
              </article>
            </VPLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Same outer spacing and width as VitePress's feature grid. */
.JobGroups {
  position: relative;
  padding: 0 24px 96px;
}

@media (min-width: 640px) {
  .JobGroups {
    padding: 0 48px 96px;
  }
}

@media (min-width: 960px) {
  .JobGroups {
    padding: 0 64px 96px;
  }
}

.container {
  margin: 0 auto;
  max-width: 1152px;
}

/* One row per job: label on the left, cards on the right. */
.row {
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 32px;
  padding: 32px 0;
}

.row + .row {
  border-top: 1px solid var(--vp-c-divider);
}

/* Without an eyebrow, the job name lines up with the card titles (cards have 24px of padding). */
.label {
  padding-top: 20px;
}

.job {
  margin: 0;
  font-family: "Cormorant Garamond", Georgia, serif;
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

/* "Other": quieter than the five jobs, with a little more space above. */
.row.secondary {
  margin-top: 24px;
}

.row.secondary .job {
  color: var(--vp-c-text-2);
}

/* Below ~768px the label sits above its cards. */
@media (max-width: 767px) {
  .row {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .label {
    padding-top: 0;
  }
}

/* ---- Card: copied from VitePress's VPFeature so it looks the same. ---- */
.VPFeature {
  display: block;
  border: 1px solid var(--vp-c-bg-soft);
  border-radius: 12px;
  height: 100%;
  background-color: var(--vp-c-bg-soft);
  transition: border-color 0.25s, background-color 0.25s;
}

.VPFeature.link:hover {
  border-color: var(--vp-c-brand-1);
}

.box {
  display: flex;
  flex-direction: column;
  padding: 24px;
  height: 100%;
}

.title {
  margin: 0;
  line-height: 24px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.details {
  flex-grow: 1;
  margin: 0;
  padding-top: 8px;
  line-height: 24px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.link-text {
  padding-top: 8px;
}

.link-text-value {
  display: flex;
  align-items: center;
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
}

.link-text-icon {
  margin-left: 6px;
}
</style>
