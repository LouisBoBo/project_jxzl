<template lang="">
  <div class="productAttributesMore">
    <div
      class="intermediateForm"
      style="display: flex; justify-content: space-between; width: 100%">
      <div style="width: 25%">
            <!-- 表头 -->
            <vxe-toolbar class="toolbarCla" ref="xToolbar">
              <template #buttons>
                <el-button 
                  icon="el-icon-plus" 
                  type="primary" 
                  size="mini" 
                  @click="addMedicine">
                新增
                </el-button>
                <el-input
                    style="width: 180px; margin: 0 10px"
                    size="mini"
                    clearable
                    v-model="keyword"
                    @keyup.enter.native="getAll"
                    placeholder="请输入关键字搜索"
                />
                <el-button
                    type="primary"
                    size="mini"
                    icon="el-icon-search"
                    @click="getAll"
                  >筛选</el-button
                >
              
              </template>
            </vxe-toolbar>
            <el-tabs type="border-card" >
              <el-tab-pane label="产品属性名称">
                <vxe-table
                  ref="tableData"
                  border
                  @cell-click="GetItemAttrFn"
                  :data="tableData" 
                  align="center" 
                  resizable
                  :row-config="{isHover: true, isCurrent:true}">
                  <vxe-column sortable type="seq" title="序号" width="70"></vxe-column>
                  <vxe-column sortable field="CPARAM_KEY" title="名称"></vxe-column>
                </vxe-table>
              </el-tab-pane>
            </el-tabs>
          </div>
          <div style="width: 30%">
            <!-- 表头 -->
            <vxe-toolbar class="toolbarCla" ref="xToolbar">
              <template #buttons>
                <el-input
                    style="visibility: hidden;"
                    size="mini"
                    placeholder="请输入关键字搜索"
                />
               
              </template>
            </vxe-toolbar>
            <el-tabs type="border-card" >
              <el-tab-pane label="产品属性值">
                <vxe-table
                  ref="tableData"
                  border
                  :data="tableData2" 
                  align="center" 
                  resizable
                  :row-config="{isHover: true, isCurrent:true}">
                  <vxe-column sortable type="seq" title="序号" width="70"></vxe-column>
                  <vxe-column sortable field="CPARAM_VALUE" title="值"></vxe-column>
                  <vxe-column sortable title="操作">
                    <template #default="{ row }">
                      <el-button type='text' @click="Edit(row)">编辑</el-button>
                      <el-button type='text' @click="relationBtn(row)">关联</el-button>
                    </template>
                  </vxe-column>
                </vxe-table>
              </el-tab-pane>
            </el-tabs>
          </div>
          <div style="width: 45%">
            <!-- 表头 -->
            <vxe-toolbar class="toolbarCla" ref="xToolbar">
              <template #tools>
                  <el-button
                    type="primary"
                    size="mini"
                    icon="el-icon-plus"
                    @click="addBtn"
                    >新增</el-button
                  >
                  <el-input
                      style="width: 180px; margin: 0 10px"
                      size="mini"
                      v-model="keyword1"
                      @keyup.enter.native="GetItemAttrData"
                      placeholder="请输入关键字搜索"
                  />
                  <el-button
                      type="primary"
                      size="mini"
                      icon="el-icon-search"
                      @click="GetItemAttrData"
                    >筛选</el-button
                  >
              </template>
            </vxe-toolbar>
            <el-tabs type="border-card" >
              <el-tab-pane label="产品">
                <vxe-table 
                  :data="tableData1" 
                  border
                  align="center"   
                  resizable
                  :loading="loading"
                :row-config="{isHover: true, isCurrent:true}"
                >
                  <vxe-column sortable field="CITEM_NO" title="产品编码"></vxe-column>
                  <vxe-column sortable field="CITEM_SPEC" title="产品规格"></vxe-column>
                  <vxe-column sortable>
                    <template #header>
                      操作
                    </template>
                    <template #default="{ row }">
                      <el-button type="text" style="color: red" @click="delBtn(row)">移除</el-button>
                    </template>
                  </vxe-column>
                </vxe-table>
              </el-tab-pane>
            </el-tabs>
          </div>
    </div>


    <vxe-modal 
        v-model="showModal1" 
        v-if="showModal1" 
        :title="`${ruleForm.CPARAM_KEY ? '编辑' : '新增'}产品属性`"
     >
      <template #default>
        <el-form 
            :model="ruleForm" 
            status-icon 
            :rules="rules" 
            ref="ruleForm1" 
            label-width="100px" 
          >
              <el-form-item label="名称" prop="CPARAM_KEY">
                  <el-input v-model="ruleForm.CPARAM_KEY" size="small" :disabled="bool"></el-input>
              </el-form-item>
              <el-form-item label="值" prop="CPARAM_VALUE">
                  <el-input v-model="ruleForm.CPARAM_VALUE" size="small"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="submitForm('ruleForm1')">提交</el-button>
                <el-button @click="resetForm('ruleForm1')">取消</el-button>
              </el-form-item>
          </el-form>
       </template>
    </vxe-modal>



    <itemModal
      :showItemModal="showItemModal"
      @showItemModal="showItemModal = false"
      @postItemData="getItemData"
      ref="itemData"
    ></itemModal>



  </div>
</template>

<script>
import {
  getAll,
  AddItemAttr,
  UpdateItemAttr,
  GetItemAttrData,
  AddItemAttrData,
  DeteleItemAttrData,
  GetItemAttr
} from "./Api";
import itemModal from "./itemModal.vue";

export default {
  name: "productAttributesMore",
  components: {
    itemModal
  },
  data() {
    return {
      dialogVisible: false,
      name: "",
      showExcelModal:false,//Excel表格
      keyword: "", // 关键字搜索
      tableData: [], //模板列表
      tableData1: [], //关联
      input:'', //弹窗输入框
      rowObj:{}, //关联
      ruleForm: {
        CPARAM_KEY: '',
        CPARAM_VALUE: '',
      },
      rules: {
          CPARAM_KEY: [
            { required: true, message: '请输入名称', trigger: 'change' }
          ],
          CPARAM_VALUE: [
            { required: true, message: '请输入值', trigger: 'change' }
          ],
      },
      showModal1:false,
      loading:false,
      keyword1:'',
     
      showItemModal:false,
      bool:false,
      tableData2:[],

    };
  },

  created() {
    this.getAll()
  },
  mounted() {},
  methods: {

    // 单击属性名称获取属性值
    GetItemAttrFn({row}){
      GetItemAttr({name:row.CPARAM_KEY}).then(res=>{
        if (res.code == 200 && res.data.Success) {
          this.tableData2 = res.data.Datas
        }else{
          this.$message.error(res.data.Content)
        }
      })
    },

    getItemData(data){
      let arr = data.map(item=>({
        "CPARAM_KEY":this.rowObj.CPARAM_KEY,
        "CPARAM_VALUE":this.rowObj.CPARAM_VALUE,
        "CITEM_ID":item.CID,
        "CITEM_A_ID":this.rowObj.CID
      }))
      AddItemAttrData(arr).then(res=>{
        if (res.code == 200 && res.data.Success) {
          this.$message.success(res.data.Content)
          this.showItemModal = false
          this.GetItemAttrData()
        }else{
          this.$message.error(res.data.Content)
        }
      })

    },
    //新增产品属性
    addMedicine(){
        this.ruleForm = {
            CPARAM_KEY: '',
            CPARAM_VALUE: '',
        }
        this.bool = false
        this.showModal1 = true
    },
    Edit(row){
      this.bool = true
      this.ruleForm = Object.assign({},row)
      this.showModal1 = true
    },
    // 提交产品属性
    submitForm(formName) {
        this.$refs[formName].validate((valid) => {
          if (valid) {
            if (this.bool) {
              UpdateItemAttr(this.ruleForm).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.resetForm(formName)
                    this.getAll()
                }else{
                    this.$message.error(res.data.Content)
                }
              })
            }else{
              AddItemAttr(this.ruleForm).then(res=>{
                if (res.code == 200 && res.data.Success) {
                    this.$message.success(res.data.Content)
                    this.resetForm(formName)
                    this.getAll()
                }else{
                    this.$message.error(res.data.Content)
                }
              })
            }
           
          } else {
            
            return false;
          }
      });
    },

    resetForm(formName) {
        this.$refs[formName].resetFields();
        this.showModal1 = false
      },

    // 取消
    cancel(){
      this.showModal = false
    },
    // 移除单个
    delBtn(row){  
      this.$confirm('是否删除该条数据, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
       
        DeteleItemAttrData(row).then((res) => {
          if (res.code == 200 && res.data.Success) {
            this.$message.success(res.data.Content);
            this.GetItemAttrData()
          } else {
            this.$message.error(res.data.Content);
          }  
        })
      
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        });          
      });

    },

    reset(){
      this.keyword = ''
      this.getAll()
    },

    // 关联设备
    relationBtn(row) {
      this.loading = true
      this.rowObj = Object.assign({},row)
      let index = this.tableData.findIndex(item => item.CPARAM_KEY === row.CPARAM_KEY)
      this.$refs.tableData.setCurrentRow(this.tableData[index])
      this.GetItemAttrData()
    },

    // 获取产品列表
    GetItemAttrData(){
      if (!this.rowObj.CPARAM_KEY) {
         this.$message.error('请选择产品属性')
         return
      }
      GetItemAttrData({ 
          id:this.rowObj.CID,
          // paramKey:this.rowObj.CPARAM_KEY,
          condition:this.keyword1
      }).then((res) => {
          if (res.code === 200 && res.data.Success) {
            this.tableData1 = res.data.Datas;
          } else {
            this.$message.error(res.data.Content || res.message.msg);
          }
      }).finally(()=>{
          this.loading = false
      })
    },
    // 获取产品属性
    getAll() {
      let params = {
        condition: this.keyword,
      }
      getAll(params).then((res) => {
          if (res.code === 200 && res.data.Success) {
            this.tableData = res.data.Datas;
            this.pageParams.totalResult = res.data.TotalRows * 1
          } else {
            this.$message(res.message.msg);
          }
        })
        .catch((err) => {
        })
    },   


    // 新增
    addBtn() {
      if(!this.rowObj.CPARAM_KEY){
        this.$message.error('请先选择产品属性')
        return
      } 
      this.showItemModal = true
      this.$refs.itemData.GetAllData()
    },
  },
};
</script>
<style lang="scss">
.productAttributesMore {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);

  .vxe-table--body-wrapper {
    height: calc(100vh - 345px);
  }

  .el-form-item__error {
    color: #F56C6C;
    font-size: 12px;
    line-height: 1;
    padding-top: 4px;
    position: absolute;
    top: 62%;
    left: 0;
}
}
</style>
