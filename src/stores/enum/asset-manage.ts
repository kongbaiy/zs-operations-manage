import { getMap } from '@/api'
import { defineStore } from 'pinia'

interface ILabelValue {
  label: string
  value: any
}

interface IEnum {
  operatorList: ILabelValue[]
  assetsType: ILabelValue[]
  tariffType: ILabelValue[]
  iotCardType: ILabelValue[]
  iotCardUseType: ILabelValue[]
  assetsUseServiceType: ILabelValue[]
  attachmentType: ILabelValue[]
  r2NewDeviceType: ILabelValue[]
  maintainedDeviceType: ILabelValue[]
  allocationStateType: ILabelValue[]
  assignedDeviceStateType: ILabelValue[]
}

export const useEnumStore = defineStore('enum', () => {
  const data = ref<IEnum>()

  getMap().then((res: { data: IEnum | undefined }) => {
    data.value = res.data
  })

  return {
    data,
  }
})
