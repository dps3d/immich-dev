<script lang="ts">
  import NavigationBar from '#lib/components/shared-components/navigation-bar/NavigationBar.svelte';
  import UserSidebar from '#lib/components/shared-components/side-bar/UserSidebar.svelte';
  import { assetViewerManager } from '#lib/managers/asset-viewer-manager.svelte.ts';
  import { PERSISTENT_SHELL_CONTEXT, userLayoutStore } from '#lib/stores/user-layout.svelte.ts';
  import { openFileUploadDialog } from '#lib/utils/file-uploader.ts';
  import { setContext, type Snippet } from 'svelte';
  import { page } from '$app/state';
  import DragAndDropUploadOverlay from './DragAndDropUploadOverlay.svelte';

  const NON_SHELL_ROUTE_PREFIXES = [
    '/(user)/albums/[albumId=id]',
    '/(user)/memories/[id]',
    '/(user)/partners/[userId]',
    '/(user)/people/[personId]',
    '/(user)/search',
    '/(user)/share/[key]',
    '/(user)/s/[slug]',
    '/(user)/workflows/[workflowId]',
  ];

  interface Props {
    children?: Snippet;
  }

  let { children }: Props = $props();

  const hasPersistentShell = $derived(
    Boolean(page.route.id) && !NON_SHELL_ROUTE_PREFIXES.some((prefix) => page.route.id?.startsWith(prefix)),
  );

  setContext(PERSISTENT_SHELL_CONTEXT, () => hasPersistentShell);

  // $page.data.asset is loaded by route specific +page.ts loaders if that
  // route contains the assetId path.
  $effect.pre(() => {
    if (page.data.asset) {
      assetViewerManager.setAsset(page.data.asset);
    } else {
      assetViewerManager.showAssetViewer(false);
    }
    const asset = page.url.searchParams.get('at');
    assetViewerManager.gridScrollTarget = { at: asset };
  });
</script>

<div class:display-none={assetViewerManager.isViewing}>
  {#if hasPersistentShell}
    <header class:hidden={userLayoutStore.hideNavbar}>
      <NavigationBar onUploadClick={() => openFileUploadDialog()} />
    </header>
    <div
      tabindex="-1"
      class="relative z-0 grid grid-cols-[--spacing(0)_auto] overflow-hidden sidebar:grid-cols-[--spacing(64)_auto]
        {userLayoutStore.hideNavbar
        ? 'h-dvh pt-(--navbar-height) max-md:pt-(--navbar-height-md)'
        : 'h-[calc(100dvh-var(--navbar-height))] max-md:h-[calc(100dvh-var(--navbar-height-md))]'}"
    >
      {#if userLayoutStore.customSidebar}
        {@render userLayoutStore.customSidebar()}
      {:else}
        <UserSidebar />
      {/if}

      <main class="relative">
        {@render children?.()}
      </main>
    </div>
  {:else}
    {@render children?.()}
  {/if}
</div>
<DragAndDropUploadOverlay />

<style>
  :root {
    overscroll-behavior: none;
  }
  .display-none {
    display: none;
  }
</style>
