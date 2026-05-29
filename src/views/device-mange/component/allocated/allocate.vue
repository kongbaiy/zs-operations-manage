<template>
    <div class="container">
        <div class="container-left">
            <zs-title :text="$t('system.deviceManage.hospitalInfo')">
                <zs-table :data="tableData">
                    <el-table-column
                        property="name"
                    >
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.hospital') }}
                        </template>
                        <template #default>
                            <el-input />
                        </template>
                    </el-table-column>

                    <el-table-column
                        property="name"
                        :label="$t('system.deviceManage.department')"
                    >
                        <template #default>
                            <el-input />
                        </template>
                    </el-table-column>

                    <el-table-column
                        property="name"
                    >
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.assetsManage.hospitalOrder') }}
                        </template>
                        <template #default>
                            <el-select class="search-select">
                                <el-option label="Zone one" value="shanghai" />
                                <el-option label="Zone two" value="beijing" />
                            </el-select>
                        </template>
                    </el-table-column>
                </zs-table>

                <div class="prompt">
                    <img src="@/assets/images/icon/prompt.svg" alt="提示" class="prompt-icon">
                    提示：此处填写内容将为下面清单的设备统一维护产生信息
                </div>
            </zs-title>

            <zs-title :text="$t('system.deviceManage.deviceList')">
                <zs-table :data="tableData">
                    <el-table-column
                        property="name"
                        :label="$t('deviceNumber')"
                    />
                    <el-table-column
                        property="name"
                        :label="$t('deviceModel')"
                    />
                    <el-table-column
                        property="name"
                        :label="$t('system.deviceManage.agent')"
                    />
                    <el-table-column
                        property="name"
                    >
                        <template #header>
                            <span class="color-danger">*</span>
                            {{ $t('system.deviceManage.IoTCardNumber') }}
                        </template>
                    </el-table-column>
                    <el-table-column
                        property="name"
                        :label="$t('system.deviceManage.accessories')"
                    />
                    <el-table-column
                        property="name"
                        width="80"
                        :label="$t('operate')"
                    >
                        <template #default>
                            <el-button type="danger" link>
                                <ep-delete />
                            </el-button>
                        </template>
                    </el-table-column>
                </zs-table>
            </zs-title>
        </div>

        <div class="container-right">
            <p class="module-title pb-2.2">
                {{ $t('system.deviceManage.availableCardNumber') }}
            </p>
            <el-form>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item>
                            <el-input />
                        </el-form-item>
                    </el-col>
                    <el-col :span="4">
                        <el-button type="primary">
                            查询
                        </el-button>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item>
                            <el-select>
                                <el-option label="Zone one" value="shanghai" />
                                <el-option label="Zone two" value="beijing" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item>
                            <el-select>
                                <el-option label="Zone one" value="shanghai" />
                                <el-option label="Zone two" value="beijing" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item>
                            <el-select>
                                <el-option label="Zone one" value="shanghai" />
                                <el-option label="Zone two" value="beijing" />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <zs-table :data="tableData">
                <el-table-column type="selection" width="60" />
                <el-table-column :label="$t('index[0]')" width="80">
                    <template #default="scope">
                        {{ scope.row.date }}
                    </template>
                </el-table-column>
                <el-table-column
                    property="name"
                    label="ICCID"
                />
                <el-table-column
                    property="name"
                    :label="$t('system.assetsManage.operators')"
                />
                <el-table-column
                    property="name"
                    :label="$t('system.assetsManage.belongProvince')"
                />
                <el-table-column
                    property="name"
                    :label="$t('system.assetsManage.belongCity')"
                />
                <el-table-column
                    property="name"
                    :label="$t('system.assetsManage.postage')"
                />
            </zs-table>
        </div>
    </div>
</template>

<script lang="ts" setup>
const tableData = reactive([
  { name: 'label' },
])

onMounted(() => {
  resetScrollBarWrapPadding('0')
})

onUnmounted(() => {
  resetScrollBarWrapPadding('20px')
})

function resetScrollBarWrapPadding(value: string) {
  const elScrollbarWrap = document.querySelector('.el-main .el-scrollbar__wrap') as HTMLElement
  elScrollbarWrap.style.setProperty('padding', value)
}
</script>

<style lang="scss" scoped>
.container {
    @apply relative flex h-full;

    .container-left,
    .container-right {
        @apply p-y-6.25 p-x-4.5 w-50% h-full;
    }

    .container-right {
        @apply b-l-1px b-l-solid b-#D9D9D9;
    }
}

.prompt {
    @apply inline-flex items-center p-y-1 p-x-3 font-size-3.5 color-#FB5A5A bg-[rgba(245,108,108,0.08)] rd-1;

    .prompt-icon {
        @apply mr-1 w-4.5 h-4.5;
    }
}
</style>
