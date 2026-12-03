import type { Snippet } from 'svelte';

export const PERSISTENT_SHELL_CONTEXT = Symbol('persistent-user-shell');

class UserLayoutStore {
  hideNavbar = $state(false);
  customSidebar = $state<Snippet | undefined>(undefined);
}

export const userLayoutStore = new UserLayoutStore();
