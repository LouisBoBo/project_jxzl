<template lang="">   
    <div class="excelImport">
      <vxe-modal v-if="showExcelModal" v-model="showExcelModal" width="1200"  @close="close('form')" show-zoom resize fullscreen>
            <template #title>
                <span>导入测试项目</span>
            </template>
            <template #default>
                    <Input
                        type="file"
                        ref="excelRef"
                        accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                        @change="onChange"
                        class="excel"
                        style="display:none"
                    />
                    <div style="display:flex;justify-content: space-between">
                        <div style="display:flex">
                            <el-input v-model="filename" placeholder="请选择文件" />
                            <el-button 
                                style="background: #409EFF;color:#fff" slot="append" size="mini" type="primary" 
                                @click="handleUpload"
                            >
                                选择并解析execl
                            </el-button> 
                            <el-button size="mini" type="primary" @click="DownloadFile">下载模板</el-button>                        
                        </div>
                    
                    </div>
                    <div style="padding-top: 20px;height: 400px">
                        <vxe-table
                            border
                            resizable
                            show-overflow
                            ref="xTable"
                            align="center"
                            height="400"
                            :data="excelData"
                            :column-config="{ resizable: true }"
                            :row-config="{ isHover: true }"
                            :edit-config="{trigger: 'click', mode: 'cell',autoClear:'onedit'}" >    
                            
                            <vxe-column  :edit-render="{}" field="CRULE_NAME" title="规则名称" width="110">
                                <template #edit="{ row }">
                                    <vxe-input  type="text" transfer v-model="row.CRULE_NAME">
                                     </vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CRULE_NAME}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  field="CRULE_TYPE" title="类型" :edit-render="{}" width="110">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CRULE_TYPE">  
                                        <el-option
                                            v-for="(item,i) in type"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CIS_MULTI_ITEM" title="是否混产品" width="110">

                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CIS_MULTI_ITEM">  
                                        <el-option
                                            v-for="(item,i) in orNot"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>
                            
                            <vxe-column  :edit-render="{}" field="CIS_MULTI_ORDER" title="是否混工单" width="110">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CIS_MULTI_ORDER">  
                                        <el-option
                                            v-for="(item,i) in orNot"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CIS_MULTI_CYCLE" title="是否混周期" width="110">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CIS_MULTI_CYCLE">  
                                        <el-option
                                            v-for="(item,i) in orNot"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CIS_MULTI_LOT" title="是否混批次" width="110">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CIS_MULTI_LOT">  
                                        <el-option
                                            v-for="(item,i) in orNot"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CIS_MULTI_X" title="是否混叉位" width="110">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CIS_MULTI_X">  
                                        <el-option
                                            v-for="(item,i) in orNot"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CLEN" title="长(mm)" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CLEN"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CLEN}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CWIDTH" title="宽(mm)" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CWIDTH"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CWIDTH}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CHEIGHT" title="高(mm)" width="110" >
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CHEIGHT"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CHEIGHT}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CPKG_WEIGHT" title="包装重量(g)" width="120">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CPKG_WEIGHT"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CPKG_WEIGHT}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CTOTAL_WEIGHT" title="包装总重量(g)" width="120">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CTOTAL_WEIGHT"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CTOTAL_WEIGHT}}</span>
                                </template>
                            </vxe-column>

                            
                            <vxe-column  :edit-render="{}" field="CDEVIATION" title="重量误差范围(g)" width="120">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CDEVIATION"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CDEVIATION}}</span>
                                </template>
                            </vxe-column>

                            
                            <vxe-column  :edit-render="{}" field="CMAX_QTY" title="最大数量" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CMAX_QTY"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CMAX_QTY}}</span>
                                </template>
                            </vxe-column>
                                                      
                            <vxe-column  :edit-render="{}" field="CMIN_QTY" title="最小数量" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CMIN_QTY"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CMIN_QTY}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CBOX_TYPE" title="纸箱类型" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CBOX_TYPE"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CBOX_TYPE}}</span>
                                </template>
                            </vxe-column>

                            <vxe-column  :edit-render="{}" field="CFAIL_RULE" title="叉位运算规则" width="120">
                              <template  slot-scope="scope" clearable>
                                    <el-select  v-model="scope.row.CFAIL_RULE">  
                                        <el-option
                                            v-for="(item,i) in operation"
                                            :key="i"
                                            :label="item.label"
                                            :value="item.value"
                                        />
                                    </el-select>
                              </template>
                            </vxe-column>
                
                            <vxe-column  :edit-render="{}"  field="CREMARK" title="备注" width="110">
                                <template #edit="{ row }">
                                    <vxe-input type="text" transfer v-model="row.CREMARK"></vxe-input>
                                </template>
                                <template #default="{ row }"> 
                                  <span :style="{color: emptyValueRows.includes(row.CSEQ) ? 'red' : ''}">{{row.CREMARK}}</span>
                                </template>
                            </vxe-column>
                       
                        </vxe-table>

                    </div>

                    <div style="text-align:right;padding-top: 20px" >
                        <el-button @click="cancel('form')">取消</el-button>
                        <el-button type="primary" @click="submitForm('form')" :disabled="isDisabled">提交</el-button>
                    </div>

            </template> 
      </vxe-modal>  
    </div>
</template>
<script>
import Sortable from "sortablejs"
import XEUtils from "xe-utils";
import * as XLSX from "xlsx";
import { Import,DownloadFile } from './Api'
export default {
  name: "excelImport",
  data() {
    return {
      tableValue:[],
      frequency:{},  
      isDisabled:false,
      inputValue:'',
      orNot:[{
        label:'是',
        value:'Y'
      },{
        label:'否',
        value:'N'
      }],
      type:[{
        label:'内箱',
        value:'2'
      },{
        label:'外箱',
        value:'1' 
      }],
      operation:[{
        label:'四舍五入',
        value:'0'
      },{
        label:'向上取整',
        value:'1'
      },{
        label:'向下取整',
        value:'2'
      }],
      pageParams: {
          currentPage: 1,
          pageSize: 10,
          totalResult: 10,
        },
      excelData: [], //导入弹窗的表格数据
      rules: {},
      filename: "", //选择的文件名
      CTEMPLATE_TYPE_ID: "", //导入弹窗中选择的模板类型
      CTEMPLATE_NAME: "", //导入弹窗中的模板名称
      CTEMPLATE_DESC: "", //导入弹窗中的模板描述
      form: {
        //版本升级弹窗中模板cid、模板名称、描述,变更说明
        CID: 0,
        CCHANGE_REMARK: "",
        CTEMPLATE_NAME: "",
        CTEMPLATE_DESC: "",
      },
    };
  },
  props:{
    showExcelModal:{
        type:Boolean,
        default:false
    }
  },

  // 当导入必填为空
  watch: {
    excelData: {
      deep: true,
      handler(newValue) {
        let emptyArr =  newValue.filter(item => (item.CRULE_NAME==='' || item.CRULE_TYPE === '' || item.CFAIL_RULE === ''))
        this.emptyValueRows = emptyArr.map(item => item.CSEQ)
      }
    }
  },

  mounted() {
    this.rowDrop();
    console.log(this.showExcelModal, 'mounted')
  },
  beforeDestroy() {
    if (this.sortable) {
      this.sortable.destroy();
    }
  },
  methods: {
       // 下载模板
       DownloadFile(){        
        DownloadFile({fileName:'包装规则模板.xlsx'}).then(res=>{
                if(res.code == 200 && res.data.Success){                                  
                        const fileName = '包装规则模板.xlsx'
                        const sampleArr = this.base64ToArrayBuffer(res.data.Datas); // 这里先调用base64ToArrayBuffer将base64转为二进制流         
                       this.saveByteArray(fileName, sampleArr) // 然后将文件名称和数据流直接给到saveByteArray方法进行下载
                }else {
                    this.$message.error(res.data.Content)
                }
              })
              },
                  // base64转换
        base64ToArrayBuffer(base64){
            var binaryString = window.atob(base64)
            var binaryLen = binaryString.length
            var bytes = new Uint8Array(binaryLen)
            for (var i = 0; i < binaryLen; i++) {
                var ascii = binaryString.charCodeAt(i)
                bytes[i] = ascii
            }
            return bytes
        },
        saveByteArray(reportName, byte){
            const link = document.createElement('a') // 创建a标签
                const blob = new Blob([byte], {
                type: 'application/vnd.ms-excel;charset=utf-8',
                }) // response就是接口返回的文件流
                const objectUrl = URL.createObjectURL(blob)
                link.href = objectUrl
                link.download = reportName
                link.click() // 下载文件
                URL.revokeObjectURL(objectUrl)
            },
   // 行拖动
   rowDrop() {
      this.$nextTick(() => {
        let xTable = this.$refs.xTable;
        this.sortable = Sortable.create(
          xTable.$el.querySelector(".body--wrapper>.vxe-table--body tbody"),
          {
            handle: ".vxe-body--row",
            animation: 150,
            onEnd: ({ newIndex, oldIndex }) => {
              this.excelData.splice(newIndex, 0, this.excelData.splice(oldIndex, 1)[0]);
              var newArray = this.excelData.slice(0);
              this.excelData = [];
              this.$nextTick(function () {
                this.excelData = newArray;
                this.excelData.forEach((item, index) => item.CSEQ = index + 1)
              }); 
            },
          }
        );
      });
    },
   //转换日期格式
   formatDate({ cellValue }) {
    return XEUtils.toDateString(cellValue, "yyyy-MM-dd HH:mm:ss");
  },
 
    // 关闭弹窗
    close(){
      this.$emit('showExcelModal',false)
    },
    //点击解析按钮可以转移到点击上传文件输入框
    handleUpload() {
      this.$refs["excelRef"].click();
    },
   //新增或编辑弹窗关闭
   cancel(){
     this.$emit('showExcelModal',false)
   },
    //上传文件被触发
    onChange(event) {
      this.excelData = [];
      // 获取文件对象
      const file = event.target.files[0];
      this.filename = file.name;
      // 读取文件内容
      this.readerExcel(file);
    },
    //读取本地上传的execl
    readerExcel(file) {
      const fileReader = new FileReader();
      // 以二进制的方式读取表格内容
      fileReader.readAsBinaryString(file);
      // 表格内容读取完成
      fileReader.onload = (event) => {
        try {
          const fileData = event.target.result;
          const workbook = XLSX.read(fileData, {
            type: "binary",
          });
          // 表格是有序列表，因此可以取多个 Sheet，这里取第一个 Sheet
          const wsname = workbook.SheetNames[0];
          const sheetJson = XLSX.utils.sheet_to_json(workbook.Sheets[wsname], {
            header: 1,
            defval: null,
          });
        //   this.CTEMPLATE_NAME = sheetJson[0][0]; //从execl读取到的模板名称
        //   this.CTEMPLATE_DESC = sheetJson[1][0]; //从execl读取到的模板描述
          // 标准化 JSON 数据
          this.excelDataToJson(sheetJson);

        } catch (e) {
          return false;
        }
      };
    },

    // 标准化 导入execl JSON 数据
    excelDataToJson(sheetJson) {
      if (!sheetJson.length) return;
      // 将表格对应的文字转换为 key
      sheetJson = sheetJson.filter(arr=>{
          return arr.some(item=>{
            return item !== null
          })
      })
      sheetJson.forEach((item, index) => {
        //导入的execl是前两行是模板名称和模板描述
        if (index >= 1) {           
          //将读取的execl数据用字段存储
          this.excelData.push({
            "CRULE_NAME":item[0],
            "CRULE_TYPE":item[1],/*1外箱2内箱*/
            "CIS_MULTI_ITEM":item[2], /*Y是N否*/
            "CIS_MULTI_ORDER":item[3],
            "CIS_MULTI_CYCLE":item[4],
            "CIS_MULTI_LOT":item[5],
            "CIS_MULTI_X":item[6],
            "CLEN":item[7],
            "CWIDTH":item[8],
            "CHEIGHT":item[9],
            "CPKG_WEIGHT":item[10],
            "CTOTAL_WEIGHT":item[11],
            "CDEVIATION":item[12],
            "CMAX_QTY":item[13],
            "CMIN_QTY":item[14],
            "CBOX_TYPE":item[15],
            "CFAIL_RULE":item[16], /*0四省五略1向下取整2向上取整*/
            "CREMARK":item[17]
          });
        //   this.rowDrop();
        }
      });
    },

    //导入模板
    submitForm(formName) {
      if (!this.filename) {
        this.$message({
          message: "execl文件不能为空，请选择execl文件",
          type: "error",
        });
        return;
      }
      if (this.excelData.length > 0) {
        let bool = 0;
        let obj = {};

        try {
          this.excelData.forEach((item, index) => {     
            if (
              item.CRULE_NAME === null ||
              item.CRULE_NAME === ""
            ) {
              bool = 1;
              obj = { message: `第${index + 1}行规则名称不能为空`, value: 0 };
              throw new Error();
            }

            if (item.CRULE_TYPE === null || item.CRULE_TYPE === "") {
              bool = 1;
              obj = { message: `第${index + 1}行类型不能为空`, value: 3 };
              throw new Error();
            }
            if((typeof item.CLEN == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行长必须为数字`, value: 3 };
              throw new Error();
            }
            if((typeof item.CWIDTH == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行宽必须为数字`, value: 3 };
              throw new Error();
            }
            if((typeof item.CHEIGHT == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行高必须为数字`, value: 3 };
              throw new Error();
            }
            if((typeof item.CPKG_WEIGHT == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行包装重量必须为数字`, value: 3 };
              throw new Error();
            }
            if((typeof item.CTOTAL_WEIGHT == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行包装总重量必须为数字`, value: 3 };
              throw new Error();
            }

            if((typeof item.CDEVIATION == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行包装误差范围必须为数字`, value: 3 };
              throw new Error();
            }
            
            if((typeof item.CMAX_QTY == 'string')){
              bool = 1;
              obj = { message: `第${index + 1}行最大数量必须为数字`, value: 3 };
              throw new Error();
            }
            if(item.CRULE_TYPE== '外箱'){
                item.CRULE_TYPE = '1'
            } else {
                item.CRULE_TYPE = '2'
            }
            if(item.CIS_MULTI_ITEM == '是'){
                item.CIS_MULTI_ITEM = 'Y'
            }else {
                item.CIS_MULTI_ITEM = 'N'
            }
            if(item.CIS_MULTI_ORDER=='是'){
                item.CIS_MULTI_ORDER = 'Y'
            }else {
                item.CIS_MULTI_ORDER = 'N'
            }
            if(item.CIS_MULTI_LOT=='是'){
                item.CIS_MULTI_LOT = 'Y'
            }else {
                item.CIS_MULTI_LOT = 'N'
            }
            if(item.CIS_MULTI_CYCLE=='是'){
                item.CIS_MULTI_CYCLE = 'Y'
            }else {
                item.CIS_MULTI_CYCLE= 'N'
            }
            if(item.CIS_MULTI_X=='是'){
                item.CIS_MULTI_X = 'Y'
            }else {
                item.CIS_MULTI_X = 'N'
            }
            if(item.CFAIL_RULE=='四舍五入'){
                item.CFAIL_RULE= '0'
            } else if(item.CFAIL_RULE =='向下取整'){
                item.CFAIL_RULE= '1'
            } else {
                item.CFAIL_RULE = '2'
            }
          });
        } catch (error) {}

        if (bool == 1) {
          this.$message({
            message: obj.message,
            type: "error",
          });
          return;
        } else {
         this.isDisabled = true
        Import(this.excelData).then(res=>{
            if(res.code == 200 && res.data.Success){
                this.$message.success(res.data.Content)
                this.$emit('showExcelModal',false)
                this.$parent.GetAllDatas()
            }else {
                this.$message.error(res.data.Content)
            }
            this.isDisabled = false
        })
        }
      } else {
        this.$message({
          message: "模板中不存在项目",
          type: "error",
        });
        return;
      }
     
    },
     
  },
};
</script>
<style lang="scss">
.excelImport {
  .vxe-table--render-default .vxe-body--column>.vxe-cell {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 3;
  }
  .el-input-group__append{
    background-color:#409EFF
  }
}
</style>
