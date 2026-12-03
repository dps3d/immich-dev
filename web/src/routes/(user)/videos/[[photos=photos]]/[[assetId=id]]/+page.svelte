<script lang="ts">
  import MediaTimelinePage from '#lib/components/timeline/MediaTimelinePage.svelte';
  import { t } from 'svelte-i18n';
</script>

<MediaTimelinePage mediaType="video" showMemories={false} emptyText={$t('lumen_no_videos')} />
