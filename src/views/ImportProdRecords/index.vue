<template lang="">
    <div class="ImportProdRecords">
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                <Input
                    type="file"
                    ref="excelRef"
                    accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                    @change="onChange"
                    class="excel"
                    style="display: none"
                />

                  <div style="display: flex;align-items:center">
                        <span style="width:200px">选择模板</span>
                        <el-select
                            filterable
                            style="width: 97%"
                            v-model="templateName"
                            placeholder="请选择模板"
                        >
                            <el-option
                                v-for="item in options"
                                :label="item.CTEMPLATE_NAME"
                                :value="item.CTEMPLATE_ID"
                            ></el-option>
                        </el-select>
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <el-input v-model="filename" readonly placeholder="请选择文件" />
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        <el-button
                            icon="el-icon-files"
                            type="primary"
                            @click="handleUpload"
                        >
                          选择文件
                      </el-button>
                      <el-button 
                        type="primary"
                        @click="reset"
                      >清空</el-button>
                  </div>
            </template>
            </vxe-toolbar>
                <vxe-table
                  ref="xTable"
                  class="xTable"
                  border
                  resizable
                  show-overflow
                  :loading="loading"
                  :data="excelData"
                  :column-config="{ resizable: true }"
                
                >
                  <vxe-column 
                    v-for="item in headers" 
                    width="120" 
                    :field="item" 
                    :title="item"
                  >
                  </vxe-column>
              </vxe-table>

     
    </div>
</template>
<script>
    import XEUtils from "xe-utils";
    import * as XLSX from "xlsx";
    import moment from "moment";
    import {
        GetAllTemplate,
        Save
    } from "./Api";
    export default {
        name: "ImportProdRecords",
        data() {
            return {
                excelData:[],
                filename:'',
                templateName:'',
                options:[],
                loading:false,
                base64String:'',
                headers:[],


            };
        },
        created() {
           this.GetAllTemplateFn()
        
        },
        mounted() {
        
        
        },


        methods: {
          reset(){
              this.excelData = []
              this.filename = ''
              this.templateName = ''
              this.options = []
              this.loading = false
              this.base64String = ''
              this.headers = []
          },

            // 获取模板下拉框
            GetAllTemplateFn(){
                GetAllTemplate().then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        this.options = res.data.Datas
                    } else {
                      this.$message.error(res.data.Content || '获取模板下拉框失败')
                    }
                })
            },
            // base64转换
            base64ToArrayBuffer(base64) {
                var binaryString = window.atob(base64);
                var binaryLen = binaryString.length;
                var bytes = new Uint8Array(binaryLen);
                for (var i = 0; i < binaryLen; i++) {
                    var ascii = binaryString.charCodeAt(i);
                    bytes[i] = ascii;
                }
                return bytes;
            },
              
            //点击解析按钮可以转移到点击上传文件输入框
            handleUpload() {
                if (!this.templateName) {
                  this.$message.error('请先选择模板')
                  return
                }
                this.$refs["excelRef"].click();
            },
                  
            //上传文件被触发
            onChange(event) {
                this.excelData = [];
                // 获取文件对象
                const file = event.target.files[0];
                this.filename = file.name;
                this.readFileAsBase64(file);
            },

            readFileAsBase64(file) {
              this.loading = true
              const reader = new FileReader();
              reader.onload = (e) => {
                  const base64String = this.arrayBufferToBase64(e.target.result);
                  this.base64String =`data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${base64String}`;
                  // 转换base64成功之后调用接口
                  let data = {
                    CTEMPLATE_ID:this.templateName,
                    CFILE_NAME:this.filename,
                    CFILE_BASE64:this.base64String
                  }
                  Save(data).then(res=>{
                    if (res.code == 200 && res.data.Success) {
                        if (res.code == 200 && res.data.Success) {
                            // 读取文件内容
                            this.$message.success(res.data.Content)
                            this.readerExcel(file);
                        }
                    } else {
                       this.$message.error(res.data.Content)
                    }
                  }).finally(()=>{
                    this.loading = false
                  })
                  
              };
              reader.onerror = () => {
                this.$message.error('文件读取失败');
              };
              reader.readAsArrayBuffer(file);
              
            },
            arrayBufferToBase64(buffer) {
              const bytes = new Uint8Array(buffer);
              const binary = Array.from(bytes).map(byte => String.fromCharCode(byte)).join('');
              return btoa(binary);
            },

            

            //读取本地上传的execl
            readerExcel(file) {
                this.headers = []
                this.excelData = []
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

                        const wsname = workbook.SheetNames[0];
                        const sheetJson = XLSX.utils.sheet_to_json(workbook.Sheets[wsname], {
                          header: 1,
                          defval: null,
                        });
                        // 标准化 JSON 数据
                        this.excelDataToJson(sheetJson);
                    } catch (e) {
                        return false;
                    }
                };
             },

              excelDataToJson(sheetJson) {
                if (!sheetJson.length) return
                    this.headers = sheetJson[0] 
                    const jsonData = []
                    sheetJson.slice(1).forEach(row => {
                        const rowData = {}
                        this.headers.forEach((header, index) => {
                            rowData[header] = row[index]
                        })
                        jsonData.push(rowData)
                    })
                    this.excelData = jsonData
              },

              //转换日期格式
              formatDate({ cellValue }) {
                return XEUtils.toDateString(cellValue, "yyyy-MM-dd HH:mm:ss");
              },

        },
    };
</script>
<style lang="scss">
.ImportProdRecords {
  padding: 10px;
  background: #fff;
  .vxe-table--body-wrapper {
    height: calc(100vh - 200px);
  }

}
</style>
