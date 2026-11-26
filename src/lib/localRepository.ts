import type { CollectionName, Collections, KitchenRepository } from "@/lib/repository"

const STORAGE_PREFIX = "lcmc:"

type Listener = (items: unknown[]) => void

export const createLocalRepository = (storage: Storage = localStorage): KitchenRepository => {
  const listeners = new Map<CollectionName, Set<Listener>>()

  const read = <K extends CollectionName>(name: K): Collections[K][] => {
    const stored = storage.getItem(STORAGE_PREFIX + name)
    return stored ? (JSON.parse(stored) as Collections[K][]) : []
  }

  const write = (name: CollectionName, items: unknown[]) => {
    storage.setItem(STORAGE_PREFIX + name, JSON.stringify(items))
    listeners.get(name)?.forEach((listener) => listener(items))
  }

  return {
    subscribe: (name, onChange) => {
      const listener = onChange as Listener
      const group = listeners.get(name) ?? new Set<Listener>()
      group.add(listener)
      listeners.set(name, group)
      onChange(read(name))
      return () => {
        group.delete(listener)
      }
    },
    get: async (name, id) => read(name).find((item) => item.id === id) ?? null,
    save: async (name, item) => {
      const others = read(name).filter((existing) => existing.id !== item.id)
      write(name, [...others, item])
    },
    remove: async (name, id) => {
      write(name, read(name).filter((item) => item.id !== id))
    },
  }
}
