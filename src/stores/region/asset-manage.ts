import { getRegion } from '@/api'
import { defineStore } from 'pinia'

export const useRegionStore = defineStore('region', () => {
  const data = ref<any[]>([])

  getRegion().then((res: { data: any[] }) => {
    // 只获取省市
    const provinceCity = res.data.map((pItem: any) => {
      const { childs, ...other } = pItem
      const province = other

      if (childs) {
        province.childs = childs.map((cItem: any) => {
          // eslint-disable-next-line ts/no-unused-vars
          const { childs, ...other } = cItem
          return other
        })
      }

      return province
    })

    data.value = provinceCity
  })

  return { data }
})
