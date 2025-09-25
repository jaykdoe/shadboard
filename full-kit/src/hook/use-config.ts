import { useAtom } from "jotai"
import { atomWithStorage } from "jotai/utils"

import { Style } from "@/components/cult/registry/styles"
import { Theme } from "@/components/cult/registry/themes"

type Config = {
  style: Style["name"]
  theme: Theme["name"]
  radius: number
}

const configAtom = atomWithStorage<Config>("config", {
  style: "default",
  theme: "zinc",
  radius: 0.5,
})

export function useConfig() {
  return useAtom(configAtom)
}
