<template lang="">
    <div class="InspectList2">
        <!-- 表头 -->
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                <div style="display: flex; align-items: center; width: 100%">
                    <div style="display: flex; align-items: center">
                        <span>工序：</span>
                        <el-select
                            filterable
                            style="width: 150px"
                           v-model="working"
                            size="mini"
                            :filter-method="prodCode"
                          >
                            <el-option
                                v-for="item in procedure"
                                :key="item.CID"
                                :label="item.CPROCESS_NAME"
                                :value="item.CID"
                              >
                            </el-option>
                        </el-select>
                    </div>

                    <!-- 工单编号 -->
                    <div style="display: flex; align-items: center;margin:0 10px">
                        <span>工单编号：</span>
                        <el-input
                            style="width: 150px; margin: 0 5px"
                            size="mini"
                            v-model="orderValue"
                            @keyup.enter.native="screenBtn"
                            placeholder="工单编号"
                        />
                    </div>

                    <div style="display: flex; align-items: center">
                    <span>型号：</span>
                    <el-input
                        style="width: 150px; margin: 0 5px"
                        size="mini"
                        v-model="typeValue"
                        @keyup.enter.native="screenBtn"
                        placeholder="产品编码/型号"
                    />
                </div>

                <!-- 流程卡号 -->
                <!-- <div style="display: flex; align-items: center">
                    <span>流程卡号：</span>
                    <el-input
                        style="width: 60%; margin: 0 5px"
                        size="mini"
                        v-model="listP"
                        @keyup.enter.native="screenBtn"
                        placeholder="流程卡号"
                    />
                </div> -->

                <div style="display: flex; align-items: center">
                    <span>班次：</span>
                    <el-select
                        filterable
                        style="width: 150px"
                        size="mini"
                        v-model="classes"
                      >
                        <el-option
                            v-for="item in product"
                            :key="item.CID"
                            :label="item.CSHIFT"
                            :value="item.CSHIFT"
                          >
                        </el-option>
                    </el-select>
                </div>

                   
                </div>
            </template>
            <template #tools>

                    <div style="display: flex; align-items: center;margin-left:5px">
                                         <!-- 时间 -->
                    <span>时间：</span>
                    <el-date-picker
                        size="mini"
                        style="width:280px;margin-right:5px"
                        v-model="dataValue"
                        value-format="yyyy-MM-dd HH:mm:ss"
                        type="datetimerange"
                        align="right"
                        :default-time="[
                          timeDate,
                          timeDate === '20:00:00' ? '08:00:00' : '20:00:00',
                        ]"
                    >
                    </el-date-picker>
                        <vxe-button
                            size="mini"
                            status="primary"
                            content="查询"
                            icon="el-icon-search"
                            @click="screenBtn"
                        ></vxe-button>
                        <vxe-button
                            status="info"
                            content="重置"
                            @click="reset"
                            size="mini"
                          icon="el-icon-refresh-right"
                        ></vxe-button>
                        <vxe-button
                            size="mini"
                            icon="el-icon-upload"
                            @click="exportAllDataEvent"
                          >导出</vxe-button
                        >
                    </div>
            </template>
        </vxe-toolbar>
        <vxe-toolbar class="toolbarCla" ref="xToolbar">
            <template #buttons>
                <!-- 产品型号 -->
               
            </template>
        </vxe-toolbar>
        <vxe-table
            border
            ref="xTable1"
            show-overflow
            :data="tableData"
            :export-config="{}"
            :footer-method="footerMethod"
            :loading="loading"
            resizable
            @cell-dblclick="handleTableRow"
            :row-config="{ isHover: true, isCurrent: true }"
            show-footer
            >
          <vxe-column sortable field="CPROCESS_NAME" title="工序" width="10%"></vxe-column>
          <vxe-column sortable field="CITEM_NO" title="产品型号" width="10%"></vxe-column>
          <vxe-column sortable field="CTEMPLATE_ITEM_NAME" title="项目名称" width="8%"></vxe-column>
          <vxe-column sortable field="CSTANDARD_MIN_VALUE" title="上限" width="8%"></vxe-column>
          <vxe-column sortable field="CSTANDARD_MAX_VALUE" title="下限" width="8%"></vxe-column>
          <vxe-column sortable field="CTEMPLATE_ITEM_DESC" title="送检要求" width="8%"></vxe-column>
        
          <vxe-column sortable field="CINSPECT_TYPE" title="检验类型" width="120">
            <template #default="{ row }">
              <span>{{ row.CINSPECT_TYPE == '1' ? '首件' : (row.CINSPECT_TYPE == '2' ? '复测' : (row.CINSPECT_TYPE == '3' ? '批量' : (row.CINSPECT_TYPE == '4' ? '工艺试验' : '类型分析')))}}</span>
            </template>
          </vxe-column>
        
          <vxe-column sortable
            field="CSCAN_BARCODE"
            title="工单编号"
            width="10%"
          ></vxe-column>
          <vxe-column sortable field="CSUBMIT_QTY" title="送检数量" width="7%"></vxe-column>
          <vxe-column sortable field="CUNIT" title="单位" width="7%"></vxe-column>
          <vxe-column sortable field="CSUBMIT_TIME" title="送检时间" width="10%">
            <template #default="{ row }">
              <span>{{ getTime(row.CSUBMIT_TIME) }}</span>
            </template>
          </vxe-column>
          <vxe-column sortable
            field="CSUBMIT_USER_NAME"
            title="送检人"
            width="7%"
          ></vxe-column>
       
          <vxe-column sortable
            field="CSUBMIT_REMARK"
            title="送检备注"
            width="7%"
          ></vxe-column>
          <vxe-column sortable title="操作" width="6%" fixed="right">
            <template #default="{ row }">
              <el-button type="text" @click="editAssay(row)">检验</el-button>
              <!-- <el-button type="text" @click="UploadBtn(row)">自动检验</el-button> -->
            </template>
          </vxe-column>
        </vxe-table>
        <!-- 分页 -->
        <vxe-pager
          align="right"
          size="small"
          @page-change="pageChange"
          :current-page.sync="pageParams.currentPage"
          :page-size.sync="pageParams.pageSize"
          :total="pageParams.totalResult"
          :layouts="[
            'PrevJump',
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'NextJump',
            'Sizes',
            'FullJump',
            'Total',
          ]"
        >
        </vxe-pager>

        <!-- 详情弹窗 -->
        <vxe-modal
          v-model="showEdit"
          v-if="showEdit"
          width="700"
          @close="close('form')"
          title="编辑检验记录"
          >
          <template #default>
            <div style="overflow:hidden">

                <div style="display: flex; align-items: center;margin:15px 0">
                  <span style="width: 100px">项 目 名 称 ：</span>
                  <span>{{eidtForm.CTEMPLATE_ITEM_NAME}}</span>
                  
                </div>
                <div style="display: flex; align-items: center;margin:15px 0">
                  <span style="width: 100px">送 检 要 求 ：</span>
                  <span>{{eidtForm.CTEMPLATE_ITEM_DESC}}</span>
                  
                </div>

                <div style="display: flex; align-items: center;margin:15px 0">
                  <span style="width: 100px">检验人工号：</span>
                  <el-input 
                    @keyup.native.enter="getUserName"
                    v-model="CSTAFF_NO" 
                    placeholder="回车查询检验人"
                  ></el-input>
                </div>


                <div style="display: flex; align-items: center;margin:15px 0">
                  <span style="width: 100px">检&nbsp;&nbsp;验 &nbsp;&nbsp;&nbsp;人 ：</span>
                  <span>{{userName}}</span>
                  
                </div>

                <div style="display: flex; align-items: center;margin:15px 0">
                          <span style="width:100px">报 废 数 量 :</span>
                          <el-input
                          type="number"
                          @mousewheel.native.prevent   
                         	@DOMMouseScroll.native.prevent 
                          v-model="CSCRAP_QTY"
                          placeholder="请输入数量"
                          >
                          <template slot="append">PCS</template></el-input>
                      </div>

                 <!-- <div v-for="(item,index) in eidtForm.CTEXTBOX_QTY" :key="index">
                    <div style="display: flex; align-items: center;margin:15px 0">
                      <span style="width: 100px">{{`录入值${index+1}：`}}</span>
                      <el-input v-model="inputValues[index]" :placeholder="`请输入录入值${index+1}`"></el-input>
                    </div>
                 </div> -->

                <div style="display: flex; align-items: center;margin:15px 0">
                    <span style="width: 100px">备&nbsp;&nbsp;&nbsp;&nbsp;注：</span>
                    <el-input
                        type="textarea"
                        :rows="2"
                        placeholder="请输入内容"
                        v-model="eidtForm.CREMARK">
                    </el-input>
                </div>

                
                <div style="display: flex; flex-wrap: wrap;">
                    <div v-for="(item, index) in eidtForm.CTEXTBOX_QTY" :key="index" style="width: 33.33%; box-sizing: border-box; padding-right: 15px;">
                        <div style="margin-bottom: 15px;display:flex;align-items:center">
                            <span style="width: 100px">{{`录入值${index+1}：`}}</span>
                            <el-input v-model="inputValues[index]" :placeholder="`请输入录入值${index+1}`"></el-input>
                            
                        </div>
                    </div>
                </div>



                <div style="display: flex; width: 200px; align-items: center;margin:15px 0">
                    <span style="width: 35%">判断结果:</span>
                    <el-radio-group v-model="CRESULT" @change="getChange">
                        <el-radio :label="1">ACC</el-radio>
                        <el-radio :label="2">REJ</el-radio>
                    </el-radio-group>
                </div>

                <div>


                      <el-upload
                          style="display: inline-block;width:300px"
                          :show-file-list="false"
                          :http-request="(e) => httpRequest4(e, eidtForm)"
                          action=""
                          ref="upload"
                          :file-list="imgList"
                          :on-remove="handleRemove"
                          :on-preview="downloadImage"
                          :accept="accept"
                           multiple
                          :before-upload="beforeAvatarUpload"
                      >
                          <el-button type="primary" size="mini">上传图片</el-button>
                      </el-upload>

                    <vxe-table
                      border
                      height="200"
                      resizable
                      show-overflow
                      :data="imgList">
                      <vxe-column field="CIMAGE_NAME" title="文件名称" sortable></vxe-column>
                      <vxe-column field="sex" title="操作">
                         <template #default="{ row }">
                            <el-button 
                              type="text" 
                              size="small" 
                              v-show="!['pptx','docx','xlsx','pdf'].includes(getFileExtension(row.CIMAGE_NAME))"   
                              @click="submitSavaImg(row)"
                            >预览</el-button>

                            <el-button 
                                type="text" 
                                size="small" 
                                @click="close_img(row)"
                            >删除</el-button>
                         </template>
                      </vxe-column>
                    
                    </vxe-table>
             

                </div>
               

                <div
                    style="
                      display: flex;
                      align-items: center;
                      justify-content: flex-end;
                      margin-top: 10px;
                    "
                  >
                    <el-button type="primary" @click="Update">提交</el-button>
                    <el-button @click="cancelAssay">取消</el-button>
                </div>
              </div>
          </template>
        </vxe-modal>

        <vxe-modal show-zoom v-model="showEdit1" width="900">
          <template #title>
            <span>{{ "预览图片" }}</span>
          </template>
          <template #default>
            <div style="height: 500px">
                <el-image
                    style="
                    height: 480px;
                    width: 100%;
                    margin-bottom: 10px;
                    position: relative;
                    text-align: center;
                    background: #ccc;
                    border: 1px solid #ccc;
                  "
                  :src="CIMAGE_PATH"
                >
                </el-image>
            </div>
          </template>
        </vxe-modal>


        <vxe-modal v-model="showUpload"  title="上传文件">
          <!-- :http-request="(e) => httpRequest4(e, rowValue)" -->
          <template #default>
            <el-upload
              class="upload-demo"
              drag
              action="#"
              :on-change="fileChange"
              :show-file-list="false"
              :http-request="(e) => httpRequest(e, rowValue)"
               multiple>
              <i class="el-icon-upload"></i>
              <div class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
              <!-- <div class="el-upload__tip" slot="tip">只能上传jpg/png文件，且不超过500kb</div> -->
            </el-upload>
              
          </template>
        </vxe-modal>

    </div>
</template>
<script>
    import {
        GetSubmissionWeb,
        GetSubmissionProcess,
        Save,
        SaveImage,
        UploadImages,
        SaveImages,
        GetStandardImg,
        DeleteStandardImg,
        staff,
        SaveFile
    } from "./Api";
    import {  getLocalStorageStore } from '@/util/setStore'
    import moment from "moment";
    export default {
        name: "InspectList2",
        components: {},
        data() {
            return {
                yulanId: "",
                imgList: [],
                showEdit1: false,
                eidtForm: {},
                dataValue: [],
                showImage: false,
                loading1: false,
                userName:'',
                rowValue:{},
                CIMAGE_PATH:'',
                accept: '.xls, .xlsx, .pdf, .png, .doc, .docx,.xbm, .tif, jfif, ico, .tift, .gif, .svg,.jpeg, .svgz, .jpg,  .webp,.bmp, .pjp, .apng, .pjpeg,  .avif, .image/png', 
                procedure: [], //工序
                working: '', //工序
                orderValue: '', //工单号
                typeValue: '', //产品型号
                keyword: '', //关键词搜索
                tableData: [], //表单数据
                showEdit: false, //弹窗
                listP: '', //流程卡号
                workCmo: [], //流程卡号
                classes: '', //班次
                inputValues:[],
                moment,
                showUpload:false,
                 Data:null,
                 arr:[],
                CRESULT: 1,
                product: [
                    {
                      CID: 1,
                      CSHIFT: "白班",
                    },
                    {
                      CID: 2,
                      CSHIFT: "晚班",
                    },
                ], //班次
                pageParams: {
                    currentPage: 1,
                    pageSize: 10,
                    totalResult: 10,
                }, //分页
                id: 0, //post提交
                title: '',
                loading: false,
                imageList: [],
                itemID: '',
                CSCRAP_QTY:0, //报废数
                CSTAFF_NO:'', //员工工号
                uploadedList:[],  
            };
        },
        computed: {
            timeDate() {
              let timeDate = new Date();
              let Y = timeDate.getFullYear();
              let H = timeDate.getHours();
              let M = timeDate.getMonth() + 1;
              let D = timeDate.getDate();
              M = M < 10 ? "0" + M : M;
              D = D < 10 ? "0" + D : D;
              if (H >= 8 && H < 20) {
                return "08:00:00";
              } else {
                return "20:00:00";
              }
            },
        },
        created() {
            this.setTimeValue()
            this.GetSubmissionWeb()
            this.GetSubmissionProcess()
        },
        mounted() {},
        methods: {
          httpRequest(file,row){
            const formData = new FormData()
            // 将文件对象添加到 FormData 中
            formData.append("formFile", file.file)
            this.Data = formData
          },
          // 获取文件后缀名的方法
          getFileExtension(fileName) {
              return fileName.slice(((fileName.lastIndexOf(".") - 1) >>> 0) + 2);
          },


          fileChange(file, fileList){        
            this.uploadFileList = []
            this.blobToDataURL(file.raw, base64Url =>{   
                  SaveFile({
                    "CID": this.rowValue.CID,
                    "CLOG_ITEM_ID":this.rowValue.CLOG_ITEM_ID,
                    "CMO_LOT": this.rowValue.CMO_LOT,
                    "CITEM_NAME": this.rowValue.CITEM_NAME,
                    CFILE_NAME: file.name,
                    CFILE_CONTENT:base64Url
                  }).then(async res=>{
                    if(res.code == 200 && res.data.Success){
                      this.$message.success(res.data.Content)
                      this.$set(this.rowValue,'CRESULT',res.data.Datas.CRESULT)
                     
                     this.arr = res.data.Datas.CINPUT_VALUE.split(',')
                  
                      UploadImages(this.Data).then((res) => {
                          if (res.code === 200 && res.data.Success) {
                              var params = [
                                  {
                                    CPL_LOG_ITEM_ID: this.rowValue.CLOG_ITEM_ID,
                                    CIMAGE_NAME: file.name,
                                    CIMAGE_PATH:
                                      "http://" +
                                      res.data.Datas.CSTORAGE_HOST +
                                      "/" +
                                      res.data.Datas.CFILE_PATH,
                                  },
                              ]
                              this.showUpload = false
                              this.editAssay(this.rowValue,1)

                              SaveImages(params).then((res) => {
                                  if (res.code === 200 && res.data.Success) {
                                    this.getImg({Id:this.rowValue.CLOG_ITEM_ID})
                                    this.$message.success(res.data.Content)
                                  } else {
                                    this.$message.error(res.data.Content)
                                  }
                              })
                          } else {
                              this.$message.error(res.data.Content)
                          }
                        })
                    }else{
                      this.$message.error(res.data.Content)
                    }
                  })
                  
                })

                    
          },

          blobToDataURL(blob, cb){
            let reader = new FileReader()
            reader.onload = function (evt) {
                let base64 = evt.target.result
                cb(base64)
            }
            reader.readAsDataURL(blob)
        },


          UploadBtn(row){
            this.showUpload = true
            this.rowValue = Object.assign({},row)
          },
          beforeAvatarUpload(file) {
           
          },

           // 获取员工姓名
           getUserName(){

            staff({staffNo:this.CSTAFF_NO}).then(res=>{
              if(res.code == 200 && res.data.Success){
                this.userName = res.data.Datas.CDISPLAY_NAME
              }else {
                this.$message.error(res.data.Content)
              }
            })
          },


            //删除图片
            close_img(row) {
                DeleteStandardImg({ Id: row.CID }).then((res) => {
                    if (res.code === 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        // this.editAssay(this.rowValue,1)
                        const param = {
                          Id: row.CID,
                        }
                        // GetStandardImg(param).then((res) => {
                        //     if (res.code === 200 && res.data.Success) {
                        //         if (res.data.Datas.length > 0) {
                        //            this.imgList = res.data.Datas
                                   this.editAssay(this.eidtForm,1)
                        //         } else {
                        //            this.imgList = []
                        //         }
                        //     } else {
                        //       this.$message.error(res.data.Content)
                        //     }
                        // })
                    } else {
                       this.$message.error(res.data.Content)
                    }
                })
            },



            submitSavaImg(row) {
              console.log(row,'row');
                this.yulanId = row.CID
                this.CIMAGE_PATH = row.CIMAGE_PATH
                this.showEdit1 = true

                // const param = {
                //   Id: row.CLOG_ITEM_ID,
                // }
                // GetStandardImg(param).then((res) => {
                //     if (res.code === 200 && res.data.Success) {
                //         if (res.data.Datas.length > 0) {
                //             this.showEdit1 = true
                //             this.imgList = res.data.Datas
                //         } else {
                //             this.$message.error("暂无图片")
                //         }
                //     } else {
                //         this.$message.error(res.data.Content)
                //     }
                // })
            },


            handleRemove(file, fileList) {
              DeleteStandardImg({ Id: file.CID }).then((res) => {
                    if (res.code === 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.getImg({Id:this.eidtForm.CLOG_ITEM_ID})
                       
                    } else {
                       this.$message.error(res.data.Content)
                    }
                })
              console.log(file, fileList)
            }, 

            httpRequest4(file, row) {
                const formData = new FormData()
                // 将文件对象添加到 FormData 中
                formData.append("formFile", file.file)
             
                UploadImages(formData).then((res) => {
                  if (res.code === 200 && res.data.Success) {
                      var params = [
                          {
                            CPL_LOG_ITEM_ID: row.CLOG_ITEM_ID,
                            CIMAGE_NAME: file.file.name,
                            CIMAGE_PATH:
                              "http://" +
                              res.data.Datas.CSTORAGE_HOST +
                              "/" +
                              res.data.Datas.CFILE_PATH,
                          },
                      ]
                    

                      SaveImages(params).then((res) => {
                          if (res.code === 200 && res.data.Success) {
                            this.getImg({Id:this.eidtForm.CLOG_ITEM_ID})
                            this.$message.success(res.data.Content)
                          } else {
                            this.$message.error(res.data.Content)
                          }
                      })
                  } else {
                      this.$message.error(res.data.Content)
                  }
                })
            },

       

            //  取消
            colesImage() {
              this.showImage = false
            },


            // 提交图片
            saveImage() {
                SaveImage(
                    this.imageList.map((item) => {
                      item.CPL_LOG_ITEM_ID = this.itemID
                      return item
                    })
                ).then((res) => {
                    if (res.code == 200 && res.data.Success) {
                        this.$message.success(res.data.Content)
                        this.showImage = false
                    } else {
                        this.$message.error(res.data.Content)
                    }
                })
            },

            getChange(val) {
              this.CRESULT = val
            },


            downloadImage(file){
             console.log(file)
              const link = document.createElement('a')
                link.href = file.CIMAGE_PATH
                link.download = file.CIMAGE_NAME // 设置下载文件的名称
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
            },
      

            // 点击一整行显示弹窗
            handleTableRow({ row }) {
                this.editAssay(row)
            },

            // 检验按钮
            editAssay(row,index) {
                var userInfo=getLocalStorageStore('userInfo')
                this.userName = ''
                this.CSCRAP_QTY=0, //报废数
                this.CSTAFF_NO=userInfo?.CUSER_NAME //员工工号
                if (index === 1) {
                  this.inputValues = this.arr
                }else {
                  this.inputValues = []
                }
               
                this.eidtForm = Object.assign({}, row)
                this.showEdit = true
                this.getUserName()
                this.getImg({Id:row.CLOG_ITEM_ID})
            },

            // 获取图片
            getImg(params){
              GetStandardImg(params).then((res) => {
                  if (res.code === 200 && res.data.Success) {
                      if (res.data.Datas.length > 0) {
                          // this.showEdit1 = true
                          res.data.Datas.map(item=>{
                              item.name = item.CIMAGE_NAME
                              item.url = item.CIMAGE_PATH

                          })
                          this.imgList = res.data.Datas
                      } else {
                        this.imgList = []
                          // this.$message.error("暂无图片")
                      }
                  } else {
                      this.$message.error(res.data.Content)
                  }
              })
            },
       
            // 取消
            cancelAssay() {
                this.showEdit = false
                this.eidtForm = {}
            },

            // 提交
            Update() {
              // if(this.userName === ''){
              //   this.$message.error("请查询员工账号")
              //   return
              // }
              // if (this.inputValues.length < this.eidtForm.CTEXTBOX_QTY) {
              //     this.$message.error("请录入全部录入值")
              //     return
              // }
            
           
              // if(this.userName = ''){
              //   this.$message.error("请查询员工账号")
              //   return
              // }
              let data = {
                "CID":this.eidtForm.CID,
                "CLOG_ITEM_ID": this.eidtForm.CLOG_ITEM_ID,
                "CINPUT_VALUE": this.inputValues.join(','),
                "CSTAFF_NO":this.CSTAFF_NO,
                "CSCRAP_QTY":this.CSCRAP_QTY,
                "CREMARK": this.eidtForm.CREMARK,
                "CRESULT": this.CRESULT
              }
             
              Save(data).then((res) => {
                if (res.code == 200 && res.data.Success) {
                  this.$message.success(res.data.Content)
                  this.showEdit = false
                  this.eidtForm = {}
                  this.GetSubmissionWeb()
                } else {
                  this.$message.error(res.data.Content)
                }
              })
            },


            sumNum(list, field) {
                let count = 0
                list.forEach((item) => {
                  count += Number(item[field])
                })
                return count
            },
          
            footerMethod({ columns, data }) {
              const sums = []
              columns.forEach((column, columnIndex) => {
                if (columnIndex === 0) {
                  sums.push("和值")
                } else {
                  let sumCell = null
                  switch (column.property) {
                    case "CSUBMIT_QTY":
                      sumCell = this.sumNum(data, column.property)
                      break
                  }
                  sums.push(sumCell)
                }
              })
              // 返回一个二维数组的表尾合计
              return [sums]
            },

            close() {
                this.showEdit = false
                this.eidtForm = {}
            },

            exportAllDataEvent() {
              this.loading = true
              let params = {
                orderNo: this.orderValue, //工单编号
                processId: this.working == "" ? 0 : this.working,
                moLot: this.listP,
                itemNo: this.typeValue,
                shift: this.classes,
                pageIndex: this.pageParams.currentPage,
                pageSize: this.pageParams.pageSize,
                startDt: this.dataValue[0],
                endDt: this.dataValue[1],
              }
              GetSubmissionWeb(params).then((res) => {
                if (res.code == 200 && res.data.Success) {
                  res.data.Datas.forEach((item) => {
                    if (item.CSUBMIT_TIME == null) {
                      item.CSUBMIT_TIME = ""
                    } else {
                      item.CSUBMIT_TIME = this.getTime(item.CSUBMIT_TIME)
                    }
                  })
                  this.$refs.xTable1.exportData({
                    filename: "送检记录",
                    type: "xlsx",
                    isHeader: true,
                    isFooter: true,
                    data: res.data.Datas,
                  })
                  this.loading = false
                } else {
                  this.$message.error(res.data.Content)
                }
              })
              this.loading = false
            },

       

          // 默认时间设置
          setTimeValue() {
            let timeDate = new Date()
            let Y = timeDate.getFullYear()
            let H = timeDate.getHours()
            let M = timeDate.getMonth() + 1
            let D = timeDate.getDate()
            M = M < 10 ? "0" + M : M
            D = D < 10 ? "0" + D : D
            if (this.timeDate === "08:00:00") {
              this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`
              this.dataValue[1] = `${Y}-${M}-${D} ${
                this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
              }`
            } else {
              this.dataValue[0] = `${Y}-${M}-${D} ${this.timeDate}`
              this.dataValue[1] = moment(`${Y}-${M}-${D}`)
                .add(+1, "day")
                .format(
                  `YYYY-MM-DD ${
                    this.timeDate === "20:00:00" ? "08:00:00" : "20:00:00"
                  }`
                )
            }
          },
        
          // 获取列表数据
          GetSubmissionWeb() {
            let params = {
              orderNo: this.orderValue, //工单编号
              processId: this.working == '' ? 0 : this.working,
              moLot: this.listP,
              itemNo: this.typeValue,
              shift: this.classes,
              pageIndex: this.pageParams.currentPage,
              pageSize: this.pageParams.pageSize,
              startDt: this.dataValue[0],
              endDt: this.dataValue[1],
            }
            GetSubmissionWeb(params)
              .then((res) => {
                if (res.code === 200 && res.data.Success) {
                  this.tableData = res.data.Datas
                  this.pageParams.totalResult = res.data.TotalRows * 1
                  this.loading = false
                } else {
                  this.$message(res.message.msg)
                }
                this.loading = false
              })
          },

          // 工序
          GetSubmissionProcess() {
              let params = {
                  condition: this.working,
                  number: 20,
              }
              GetSubmissionProcess(params).then((res) => {
                  if (res.code == 200 && res.data.Success) {
                      this.procedure = res.data.Datas
                  } else {
                      this.$message.error("获取数据失败")
                  }
              })
          },

          // 模糊搜索
          prodCode(val) {
              let params = {
                  condition: val,
                  number: 20,
              }
              GetSubmissionProcess(params).then((res) => {
                  if (res.code == 200 && res.data.Success) {
                      this.procedure = res.data.Datas
                  } else {
                      this.$message.error(res.data.Content)
                  }
              })
          },

        

          // 重置
          reset() {
              this.working = '' //工序
              this.orderValue = '' // 工单编号
              this.listP = '' //流程卡号
              this.classes = '' //班次
              this.typeValue = '' //型号
              this.GetSubmissionWeb()
              this.setTimeValue()
              this.$set(this.dataValue)
          },

          // 筛选
          screenBtn() {

              this.loading = true
              this.GetSubmissionWeb()
          },
          //分页
          pageChange(val) {
              this.loading = true
              this.pageParams.currentPage = val.currentPage
              this.pageParams.pageSize = val.pageSize
              this.GetSubmissionWeb()
          },

          getTime(date) {
            if (date == null) {
              return
            }
            var dateString = new Date(date) // 注意js里面的getMonth是从0开始的
            let H =
              dateString.getHours() < 10
                ? "0" + dateString.getHours()
                : dateString.getHours()
            let M =
              dateString.getMinutes() < 10
                ? "0" + dateString.getMinutes()
                : dateString.getMinutes()
            let S =
              dateString.getSeconds() < 10
                ? "0" + dateString.getSeconds()
                : dateString.getSeconds()
            let FormattedDateTime =
              dateString.getFullYear() +
              "-" +
              (dateString.getMonth() + 1) +
              "-" +
              dateString.getDate() +
              " " +
              H +
              ":" +
              M +
              ":" +
              S
            return FormattedDateTime
          },
        },
    }
</script>
<style lang="scss">
.InspectList2 {
  padding: 5px 10px 0px 10px;
  background: #fff;
  height: calc(100vh - 127px);
  .vxe-table--body-wrapper {
    height: calc(100vh - 359px);
  }
  .vxe-table--render-default .vxe-body--column > .vxe-cell {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: 3;
  }

  .vxe-body--column {
    cursor: move;
    font-size: 12px;
  }
}
</style>
