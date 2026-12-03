<script lang="ts">
  import type { VirtualScrollManager } from '#lib/managers/VirtualScrollManager/VirtualScrollManager.svelte.ts';
  import type { TimelineAsset } from '#lib/managers/timeline-manager/types.ts';
  import type { ViewerAsset } from '#lib/managers/timeline-manager/viewer-asset.svelte.ts';
  import { lumenUiStore } from '#lib/stores/lumen-ui.svelte.ts';
  import { uploadAssetsStore } from '#lib/stores/upload.ts';
  import { getAssetMediaUrl } from '#lib/utils.ts';
  import type { CommonPosition } from '#lib/utils/layout-utils.ts';
  import { AssetMediaSize } from '@immich/sdk';
  import type { Snippet } from 'svelte';
  import { flip } from 'svelte/animate';
  import { fade, scale } from 'svelte/transition';

  let { isUploading } = uploadAssetsStore;

  type Props = {
    viewerAssets: ViewerAsset[];
    width: number;
    height: number;
    manager: VirtualScrollManager;
    thumbnail: Snippet<
      [
        {
          asset: TimelineAsset;
          position: CommonPosition;
        },
      ]
    >;
    customThumbnailLayout?: Snippet<[asset: TimelineAsset]>;
  };

  const { viewerAssets, width, height, manager, thumbnail, customThumbnailLayout }: Props = $props();

  const transitionDuration = $derived(manager.suspendTransitions && !$isUploading ? 0 : 150);
  const scaleDuration = $derived(transitionDuration === 0 ? 0 : transitionDuration + 100);
</script>

<!-- Image grid -->
<div data-image-grid class="relative overflow-clip" style:height={height + 'px'} style:width={width + 'px'}>
  {#each viewerAssets as viewerAsset (viewerAsset.id)}
    {const position = $derived(viewerAsset.position!)}
    {const asset = $derived(viewerAsset.asset!)}
    {const isLeftEdge = $derived(position.left <= 4)}
    {const isRightEdge = $derived(position.left + position.width >= width - 4)}
    {const edge = $derived(isLeftEdge && isRightEdge ? 'both' : isLeftEdge ? 'left' : isRightEdge ? 'right' : 'center')}

    <!-- note: don't remove data-asset-id - its used by web e2e tests -->
    <div
      data-asset-id={asset.id}
      data-edge={edge}
      class="absolute"
      style:top={position.top + 'px'}
      style:inset-inline-start={position.left + 'px'}
      style:width={position.width + 'px'}
      style:height={position.height + 'px'}
      out:scale|global={{ start: 0.1, duration: scaleDuration }}
      animate:flip={{ duration: transitionDuration }}
    >
      {#if lumenUiStore.isCinema && lumenUiStore.hoveredAssetId === asset.id}
        <img
          transition:fade={{ duration: 260 }}
          src={getAssetMediaUrl({ id: asset.id, size: AssetMediaSize.Thumbnail, cacheKey: asset.thumbhash })}
          alt=""
          aria-hidden="true"
          class="pointer-events-none absolute -inset-3 -z-10 size-[calc(100%+24px)] max-w-none rounded-2xl object-cover opacity-70 blur-xl saturate-150"
        />
      {/if}
      {@render thumbnail({ asset, position })}
      {@render customThumbnailLayout?.(asset)}
    </div>
  {/each}
</div>

<style>
  [data-image-grid] {
    user-select: none;
  }
</style>
