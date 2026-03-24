<template>
  <div class="HYPrinterContentConfig">
    <div class="box-container1-content" v-show="showLeft">
      <el-card class="box-card">
        <div class="flex flex-wrap mb-2 items-center gap-px" style="display: flex;justify-content: space-between;">
          <el-input style='width:55%;' clearable placeholder="关键字筛选" size='small' v-model="condition"
            @input="searchInfo" @keyup.enter.native="searchInfo">
            <el-button slot="append" icon="el-icon-search" @click="searchInfo"></el-button>
          </el-input>
          <el-checkbox v-model="showSetting" border size="small" style="width: 40%;" @change="searchInfo">只查看已配置料号</el-checkbox>
        </div>

        <div class="flex flex-wrap mb-2 items-center gap-px" style="margin-top: 5px;margin-bottom: 5px;">
          
        </div>

        <el-table class="el-table-css" height="100hv" style="width: 100hv" :data="tableDataItem" highlight-current-row
          @row-click="selectMaterial">
          <el-table-column label="料号" align="center" prop="CITEM_NO"></el-table-column>
          <el-table-column label="类型" align="center" prop="CITEM_TYPE_NAME"></el-table-column>
        </el-table>
        <vxe-pager align="right" size="small" @page-change="pageChangeBasic" :page-sizes="[
          { label: `10条/页`, value: 10 },
          { label: `20条/页`, value: 20 },
          { label: `50条/页`, value: 50 },
          { label: `100条/页`, value: 100 },
          { label: `200条/页`, value: 200 },
          { label: `500条/页`, value: 500 },
        ]" :current-page.sync="pageIndex" :page-size.sync="pageSize" :total="totalRow" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'Sizes',
        ]">
        </vxe-pager>
      </el-card>
    </div>

    <div :class="showLeft ? 'box-container2-content' : 'box-container2-content-full'">
      <el-card class="box-card" style="overflow:auto">
        <el-descriptions title="物料信息" column="2">
          <el-descriptions-item label="物料名称">{{ topInfo.name }}</el-descriptions-item>
          <el-descriptions-item label="物料编码">{{ topInfo.no }}</el-descriptions-item>
          <el-descriptions-item label="物料规格">{{ topInfo.spec }}</el-descriptions-item>
          <el-descriptions-item label="物料类型">{{ topInfo.type }}</el-descriptions-item>
        </el-descriptions>
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
          <template #buttons>
            <el-button size="small" icon="el-icon-s-fold" @click="foldLeft">{{ showLeft ? "收起左侧" : "展开左侧" }}
            </el-button>
            <el-button icon="el-icon-plus" type="primary" size="small" @click="addItem">
              新增
            </el-button>
          </template>

          <template #tools>
            <el-button icon="el-icon-check" type="success" size="small" :loading="saveLoading" @click="saveItems">
              保存
            </el-button>
          </template>

        </vxe-toolbar>

        <el-table :data="tableDataRight" class="el-table-css-right-content" height="100hv" style="width: 100hv"
          v-loading="rightLoading">
          <el-table-column label="序号" align="center" width="60px" prop="CSEQ" class-name="Maincolumn" fixed="left">
          </el-table-column>
          <el-table-column width="120px" label="面别" align="center" prop="CLAYER" class-name="Maincolumn">
            <template slot-scope="scope">
              <el-select v-model="scope.row.CLAYER" placeholder="请选择" size="small">
                <el-option v-for="(item, index) in layers" :key="item" :value="item" :label="item">
                </el-option>
              </el-select>
            </template>
          </el-table-column>

          <el-table-column width="120px" label="标签类型ID" align="center" prop="CREF_ID"
            class-name="Maincolumn">
            <template slot-scope="scope">
              <el-input v-model="scope.row.CREF_ID" size="small">
              </el-input>
            </template>
          </el-table-column>

          <el-table-column label="标签坐标X" align="center" width="120px" prop="CPOSITION_X" class-name="Maincolumn">
            <template slot-scope="scope">
              <el-input v-model="scope.row.CPOSITION_X" size="small" oninput="value = value.replace(/[^0-9.-]/g,'')">
              </el-input>
            </template>
          </el-table-column>
          <el-table-column label="标签坐标Y" align="center" width="120px" prop="CPOSITION_Y" class-name="Maincolumn">
            <template slot-scope="scope">
              <el-input v-model="scope.row.CPOSITION_Y" size="small" oninput="value = value.replace(/[^0-9.-]/g,'')">
              </el-input>
            </template>
          </el-table-column>

          <el-table-column  label="标签内容" align="center" prop="CCONTENT"
            class-name="Maincolumn">
            <template slot-scope="scope">
              <el-input v-model="scope.row.CCONTENT" size="small">
              </el-input>
            </template>
          </el-table-column>



          <el-table-column label="操作" align="center" width="80px" fixed="right">
            <template slot-scope="scope">
              <el-button size="mini" type="danger" @click="handleDelete(scope.$index)">移除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </div>
</template>

<script>
import {
  GetMaterialList,
  GetAQLStdList,
  GetStdList,
  GetTypeList,
  GetNameList,
  GetUnitList,
  GetSettingContent,
  SaveContent,
} from './Api'

export default {
  name: 'HYPrinterContentConfig',
  data() {
    return {
      showLeft: true,
      tableDataItem: [],
      condition: "",
      tableDataRight: [],
      rightLoading: false,
      pageIndex: 1,
      pageSize: 100,
      totalRow: 0,
      showSetting: false,

      layers:["TOP", "BOT"],

      qcMode: [{
        label: "计量型",
        value: '1'
      }, {
        label: "计数型",
        value: '2'
      }],
      qcSeverity: [{
        label: "CR",
        value: 'CR'
      }, {
        label: "MA",
        value: 'MA'
      }, {
        label: "MI",
        value: 'MI'
      }],
      multipleSelection: [],
      aqlStdList: [],
      stdList: [],
      unitList: [],
      typeList: [],
      itemNameList: [],
      topInfo: {
        cid: 0,
        name: "/",
        type: "/",
        no: "/",
        spec: "/"
      },
      saveLoading: false,
    }
  },
  created() {
    this.GetInfo()
    this.GetStd()
  },
  methods: {
    GetStd() {
      GetAQLStdList().then(res => {
        if (res.code == 200 && res.data.Success) {
          this.aqlStdList = res.data.Datas
        }
      })
      GetStdList().then(res => {
        if (res.code == 200 && res.data.Success) {
          this.stdList = res.data.Datas
        }
      })
      GetTypeList().then(res => {
        if (res.code == 200 && res.data.Success) {
          this.typeList = res.data.Datas
        }
      })
      GetUnitList().then(res => {
        if (res.code == 200 && res.data.Success) {
          this.unitList = res.data.Datas
        }
      })
    },
    GetInfo() {
      GetMaterialList({
        condition: this.condition,
        setting:this.showSetting,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }).then(res => {
        if (res.code == 200 && res.data.Success) {
          this.tableDataItem = res.data.Datas
          this.totalRow = res.data.TotalRows
        }
      })
    },
    foldLeft() {
      this.showLeft = !this.showLeft
    },
    addItem() {
      if (this.topInfo.cid == 0) {
        this.$message.warning("未选择物料")
        return
      }
      this.tableDataRight.push({
        CSEQ: this.tableDataRight.length + 1
      })
      this.itemNameList.push([])
    },
    saveItems() {
      if (this.topInfo.cid == 0) {
        this.$message.warning("未选择物料")
        return
      }
      if (this.tableDataRight.length == 0) {
        this.$message.warning("提交数据为空")
        return
      }


      let data = {
        itemId: this.topInfo.cid,
        details: this.tableDataRight.map(i => ({
          "CSEQ": i.CSEQ,
          "CLAYER": i.CLAYER,
          "CREF_ID": i.CREF_ID,
          "CPOSITION_X": i.CPOSITION_X,
          "CPOSITION_Y": i.CPOSITION_Y,
          "CCONTENT": i.CCONTENT,
        }))
      }

      this.$confirm('是否确定提交?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.saveLoading = true
        SaveContent(data).then(res => {
          if (res.code == 200 && res.data.Success) {
            this.$message.success(res.data.Content)
          } else {
            this.$message.error(res.data.Content)
          }
          this.saveLoading = false
        })
      })
    },
    pageChangeBasic() {
      this.GetInfo()
    },
    searchInfo() {
      this.pageIndex = 1
      this.GetInfo()
    },
    changeType(indexrow, row) {
      GetNameList({
        typeId: row.CITEM_TYPE
      }).then(res => {
        if (res.code == 200 && res.data.Success) {
          let copy = JSON.parse(JSON.stringify(this.itemNameList));
          copy[indexrow] = res.data.Datas
          this.itemNameList = copy
        }
      })
    },
    handleDelete(index) {
      this.tableDataRight.splice(index, 1)
      this.tableDataRight.forEach((i, idx) => {
        i.CSEQ = idx + 1
      })
      this.itemNameList.splice(index, 1)
    },
    selectMaterial(row) {
      this.topInfo.cid = row.CID
      this.topInfo.name = row.CITEM_NAME
      this.topInfo.no = row.CITEM_NO
      this.topInfo.spec = row.CITEM_SPEC
      this.topInfo.type = row.CITEM_TYPE_NAME

      this.tableDataRight = []
      this.itemNameList = []
      this.rightLoading = true

      GetSettingContent({
        itemId: row.CID
      }).then(res => {
        if (res.code == 200 && res.data.Success) {
          let list = res.data.Datas
          list.forEach((i, index) => {
            this.tableDataRight.push({
              CSEQ: index + 1,
              CLAYER: i.CLAYER,
              CREF_ID: i.CREF_ID,
              CPOSITION_X: i.CPOSITION_X,
              CPOSITION_Y: i.CPOSITION_Y,
              CCONTENT: i.CCONTENT
            })
          })
        }
        this.rightLoading = false
      })
    }
  }
}
</script>

<style>
.HYPrinterContentConfig {
  overflow: visible;
  padding: 5px 10px 0px 10px;
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  height: calc(100vh - 150px);
  box-sizing: border-box;
}

.el-table-css {
  height: calc(100vh - 285px);
  overflow: visible;
}

.el-table-css-right-content {
  height: calc(100vh - 360px);
  overflow: visible;
}

.box-container1-content {
  width: 30%;
  font-size: 14px;
}

.box-container2-content {
  width: 69%;
}

.box-container2-content-full {
  width: 100%;
}

.box-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 10px;
  height: 100%;
  position: relative;
}

.Maincolumn {
  font-weight: bold;
}
</style>

<style scoped>
::v-deep .el-table__body tr.current-row>td {
  color: #0798d2;
  font-weight: bold;
}
</style>