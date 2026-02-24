export function useCanonical() {
  const route = useRoute()
  const config = useRuntimeConfig()
  const siteUrl = (config.public.siteUrl as string).replace(/\/$/, '')

  const canonical = computed(() => `${siteUrl}${route.path}`)

  useHead({
    link: [{ rel: 'canonical', href: canonical }]
  })

  return { canonical }
}
