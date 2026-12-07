<template>
  <div class="setting-main">

    <div class="profile-card">
      <div class="section-title">
        {{ $t('m.Avatar_Setting') }}
      </div>

      <template v-if="!avatarOption.imgSrc">
        <Upload
          type="drag"
          class="mini-container upload-area"
          accept=".jpg,.jpeg,.png,.bmp,.gif"
          action=""
          :before-upload="handleSelectFile"
        >
          <div style="padding: 30px 0">
            <Icon
              type="ios-cloud-upload"
              size="52"
              style="color: #003B4A"
            ></Icon>

            <p class="upload-text">
              {{ $t('m.Drag_Or_Click_To_Upload') }}
            </p>
          </div>
        </Upload>
      </template>

      <template v-else>
        <div class="flex-container">

          <div class="cropper-main inline">
            <vueCropper
              ref="cropper"
              autoCrop
              fixed
              :autoCropWidth="200"
              :autoCropHeight="200"
              :img="avatarOption.imgSrc"
              :outputSize="avatarOption.size"
              :outputType="avatarOption.outputType"
              :info="true"
              @realTime="realTime"
            >
            </vueCropper>
          </div>

          <ButtonGroup vertical class="cropper-btn">
            <Button @click="rotate('left')">
              <Icon type="arrow-return-left" size="20"></Icon>
            </Button>

            <Button @click="rotate('right')">
              <Icon type="arrow-return-right" size="20"></Icon>
            </Button>

            <Button @click="reselect">
              <Icon type="refresh" size="20"></Icon>
            </Button>

            <Button @click="finishCrop">
              <Icon type="checkmark-round" size="20"></Icon>
            </Button>
          </ButtonGroup>

          <div class="cropper-preview" :style="previewStyle">
            <div :style="preview.div">
              <img :src="avatarOption.imgSrc" :style="preview.img">
            </div>
          </div>

        </div>
      </template>
    </div>

    <Modal
      v-model="uploadModalVisible"
      :title="$t('m.Upload_Avatar')"
    >
      <div class="upload-modal">
        <p class="notice">
          {{ $t('m.Avatar_Will_Update_To') }}
        </p>

        <img :src="uploadImgSrc"/>
      </div>

      <div slot="footer">
        <Button
          class="save-btn"
          @click="uploadAvatar"
          :loading="loadingUploadBtn"
        >
          {{ $t('m.Upload_Image') }}
        </Button>
      </div>
    </Modal>

    <div class="profile-card">

      <div class="section-title">
        {{ $t('m.Profile_Setting') }}
      </div>

      <Form
        ref="formProfile"
        :model="formProfile"
        :rules="rules"
      >

        <Row type="flex" :gutter="30" justify="space-around">

          <Col :xs="24" :sm="11">

            <FormItem
              :label="$t('m.Real_Name')"
              prop="real_name"
            >
              <Input
                class="custom-input"
                v-model="formProfile.real_name"
                :maxlength="limits.realName"
              />
            </FormItem>

            <FormItem
              :label="$t('m.School')"
              prop="school"
            >
              <Input
                class="custom-input"
                v-model="formProfile.school"
                :maxlength="limits.school"
              />
            </FormItem>

            <FormItem
              :label="$t('m.Major')"
              prop="major"
            >
              <Input
                class="custom-input"
                v-model="formProfile.major"
                :maxlength="limits.major"
              />
            </FormItem>

            <FormItem
              :label="$t('m.Language_Label')"
              prop="language"
            >
              <Select v-model="formProfile.language">
                <Option
                  v-for="lang in languages"
                  :key="lang.value"
                  :value="lang.value"
                >
                  {{lang.label}}
                </Option>
              </Select>
            </FormItem>

            <FormItem>
              <Button
                class="save-btn"
                type="primary"
                @click="updateProfile"
                :loading="loadingSaveBtn"
              >
                {{ $t('m.Save_Changes') }}
              </Button>
            </FormItem>

          </Col>

          <!-- DERECHA -->
          <Col :xs="24" :sm="11">

            <FormItem
              :label="$t('m.Mood')"
              prop="mood"
            >
              <Input
                class="custom-input"
                v-model="formProfile.mood"
                :maxlength="limits.mood"
              />
            </FormItem>

            <FormItem
              :label="$t('m.Blog')"
              prop="blog"
            >
              <Input
                class="custom-input"
                v-model="formProfile.blog"
                :maxlength="limits.url"
              />
            </FormItem>

            <FormItem
              :label="$t('m.Github')"
              prop="github"
            >
              <Input
                class="custom-input"
                v-model="formProfile.github"
                :maxlength="limits.url"
              />
            </FormItem>

          </Col>

        </Row>
      </Form>

    </div>
  </div>
</template>

<script>
import api from '@oj/api'
import utils from '@/utils/utils'
// El dist minificado de vue-cropper 0.6.5 llega con `render` como objeto tras nuestro build
// (el recortador no se dibujaba y el avatar no se subía); se compila desde su fuente .vue.
import VueCropper from 'vue-cropper/src/vue-cropper.vue'
import {types} from '@/store'
import {languages} from '@/i18n'
import {LIMITS, maxLengthRule, normalizeRealName, realNameValidator} from '@/utils/accountRules'
import { FormMixin } from '@oj/components/mixins'

export default {
  components: {
    VueCropper
  },
  mixins: [FormMixin],

  data () {
    return {
      loadingSaveBtn: false,
      loadingUploadBtn: false,
      uploadModalVisible: false,

      preview: {},
      uploadImgSrc: '',

      avatarOption: {
        imgSrc: '',
        size: 0.8,
        outputType: 'png'
      },

      languages: languages,
      limits: LIMITS,

      formProfile: {
        real_name: '',
        mood: '',
        major: '',
        blog: '',
        school: '',
        github: '',
        language: ''
      },

      rules: {
        real_name: [
          {
            validator: realNameValidator(this.$i18n),
            trigger: 'blur'
          }
        ],

        school: [
          {
            required: true,
            message: 'La universidad es obligatoria',
            trigger: 'blur'
          },
          maxLengthRule(this.$i18n, LIMITS.school)
        ],

        major: [
          {
            required: true,
            message: 'La carrera es obligatoria',
            trigger: 'blur'
          },
          maxLengthRule(this.$i18n, LIMITS.major)
        ],
        mood: [maxLengthRule(this.$i18n, LIMITS.mood)],

        github: [
          {
            type: 'url',
            message: 'Ingrese una URL válida',
            trigger: 'blur'
          }
        ],

        blog: [
          {
            type: 'url',
            message: 'Ingrese una URL válida',
            trigger: 'blur'
          }
        ]
      }
    }
  },

  mounted () {
    let profile = this.$store.state.user.profile

    Object.keys(this.formProfile).forEach(element => {
      if (profile[element] !== undefined) {
        this.formProfile[element] = profile[element]
      }
    })
  },

  methods: {

    checkFileType (file) {
      if (!/\.(gif|jpg|jpeg|png|bmp|GIF|JPG|PNG)$/.test(file.name)) {
        this.$Notice.warning({
          title: 'Formato no válido',
          desc: 'El archivo ' + file.name + ' no es una imagen válida.'
        })

        return false
      }

      return true
    },

    checkFileSize (file) {
      if (file.size > 2 * 1024 * 1024) {
        this.$Notice.warning({
          title: 'Archivo demasiado grande',
          desc: 'La imagen no puede superar los 2MB.'
        })

        return false
      }

      return true
    },

    handleSelectFile (file) {
      let isOk =
        this.checkFileType(file) &&
        this.checkFileSize(file)

      if (!isOk) {
        return false
      }

      let reader = new window.FileReader()

      reader.onload = (e) => {
        this.avatarOption.imgSrc = e.target.result
      }

      reader.readAsDataURL(file)

      return false
    },

    realTime (data) {
      this.preview = data
    },

    rotate (direction) {
      if (direction === 'left') {
        this.$refs.cropper.rotateLeft()
      } else {
        this.$refs.cropper.rotateRight()
      }
    },

    reselect () {
      this.$Modal.confirm({
        title: this.$i18n.t('m.Confirmation'),
        content: this.$i18n.t('m.Discard_Changes_Confirm'),
        onOk: () => {
          this.avatarOption.imgSrc = ''
        }
      })
    },

    finishCrop () {
      this.$refs.cropper.getCropData(data => {
        this.uploadImgSrc = data
        this.uploadModalVisible = true
      })
    },

    uploadAvatar () {
      this.$refs.cropper.getCropBlob(blob => {
        if (!blob || !blob.size) {
          this.$error(this.$i18n.t('m.Avatar_Upload_Failed'))
          return
        }

        let form = new window.FormData()
        form.append('image', blob, 'avatar.' + this.avatarOption.outputType)

        this.loadingUploadBtn = true

        this.$http.post('upload_avatar', form).then(res => {
          this.loadingUploadBtn = false
          if (res.data.error) {
            this.$error(this.$i18n.t('m.Avatar_Upload_Failed'))
            return
          }

          this.$success(this.$i18n.t('m.Avatar_Updated'))

          this.uploadModalVisible = false

          this.avatarOption.imgSrc = ''

          this.$store.dispatch('getProfile')
        }, () => {
          this.loadingUploadBtn = false

          this.$error(this.$i18n.t('m.Avatar_Upload_Failed'))
        })
      })
    },

    updateProfile () {
      this.$refs.formProfile.validate((valid) => {
        if (!valid) {
          this.$error(this.$i18n.t('m.Fill_Fields_Correctly'))
          return
        }

        this.loadingSaveBtn = true

        let updateData =
          utils.filterEmptyValue(
            Object.assign({}, this.formProfile, {real_name: normalizeRealName(this.formProfile.real_name)})
          )

        api.updateProfile(updateData).then(res => {
          this.$success(this.$i18n.t('m.Profile_Updated'))

          this.$store.commit(
            types.CHANGE_PROFILE,
            {
              profile: res.data.data
            }
          )

          this.loadingSaveBtn = false
        }, _ => {
          this.loadingSaveBtn = false

          this.$error(this.$i18n.t('m.Profile_Update_Failed'))
        })
      })
    }
  },

  computed: {

    previewStyle () {
      return {
        width: this.preview.w + 'px',
        height: this.preview.h + 'px',
        overflow: 'hidden'
      }
    }
  }
}
</script>

<style lang="less" scoped>

.setting-main {
  padding: 25px;
  background: transparent;
}

.section-title {
  font-size: 22px;
  font-weight: bold;
  color: var(--lj-text);
  margin-bottom: 25px;
  border-left: 5px solid var(--lj-primary);
  padding-left: 12px;
}

.profile-card {
  background: var(--lj-surface);
  border: 1px solid var(--lj-border);
  border-radius: 16px;
  padding: 25px;
  margin-bottom: 30px;
  box-shadow: var(--lj-shadow);
}

.upload-area {
  border-radius: 14px;
  background: #BDF2D4;
}

.upload-text {
  color: var(--lj-muted);
  font-size: 15px;
  margin-top: 10px;
}

.inline {
  display: inline-block;
}

.copper-img {
  width: 400px;
  height: 300px;
}

.flex-container {
  flex-wrap: wrap;
  justify-content: flex-start;
  margin-bottom: 10px;

  .cropper-main {
    flex: none;
    .copper-img;
  }

  .cropper-btn {
    flex: none;
    vertical-align: top;
    margin-left: 10px;
  }

  .cropper-preview {
    flex: none;
    margin-left: 20px;
    box-shadow: 0 0 8px rgba(0,0,0,0.1);
    border-radius: 12px;
    overflow: hidden;
    .copper-img;
  }
}

.custom-input /deep/ input {
  border-radius: 10px;
  border: 1px solid #987284;
  transition: all 0.3s;
}

.custom-input /deep/ input:focus {
  border-color: #003B4A;
  box-shadow: 0 0 6px rgba(0,59,74,0.3);
}

.save-btn {
  white-space: nowrap;
  background: #003B4A !important;
  border-color: #003B4A !important;
  color: #fff !important;
  border-radius: 10px;
  padding: 10px 25px;
  font-weight: bold;
}

.save-btn:hover {
  background: #852344 !important;
  border-color: #852344 !important;
}

.upload-modal {
  text-align: center;

  .notice {
    font-size: 16px;
    color: #664D59;
    margin-bottom: 15px;
  }

  img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    border: 4px solid #BDF2D4;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }
}

</style>
