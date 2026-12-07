<template>
  <Panel shadow>
    <div slot="title">{{ contest.title }}</div>
    <div slot="extra">
      <screen-full :height="18" :width="18" class="screen-full"></screen-full>
      <Poptip trigger="click" placement="bottom-end" transfer popper-class="rank-settings-popper">
        <Icon type="android-settings" size="20" class="rank-settings-icon" :title="$t('m.Settings')"></Icon>
        <div slot="content" id="switches">
          <p>
            <span>{{$t('m.Menu')}}</span>
            <i-switch v-model="showMenu"></i-switch>
            <span>{{$t('m.Chart')}}</span>
            <i-switch v-model="showChart"></i-switch>
          </p>
          <p>
            <span>{{$t('m.Auto_Refresh')}}</span>
            <i-switch :disabled="refreshDisabled" v-model="autoRefresh" @on-change="handleAutoRefresh"></i-switch>
          </p>
          <p>
            <span>{{$t('m.Refresh_Interval')}}</span>
            <Select v-model="refreshInterval" @on-change="restartAutoRefresh" size="small" style="width: 80px">
              <Option :value="5000">5s</Option>
              <Option :value="10000">10s</Option>
              <Option :value="30000">30s</Option>
              <Option :value="60000">60s</Option>
            </Select>
          </p>
          <p>
            <Button type="primary" size="small" @click="togglePresentation">
              {{ presentationMode ? $t('m.Exit_Presentation') : $t('m.Presentation_Mode') }}
            </Button>
          </p>
          <p v-if="isContestAdmin">
            <span>{{$t('m.RealName')}}</span>
            <i-switch v-model="showRealName"></i-switch>
          </p>
          <p>
            <Button type="primary" size="small" @click="downloadRankCSV">{{$t('m.download_csv')}}</Button>
          </p>
        </div>
      </Poptip>
    </div>
    <div v-show="showChart" class="echarts" :class="{'echarts--presentation': presentationMode}">
      <ECharts :options="options" ref="chart" auto-resize></ECharts>
    </div>
    <Table v-show="!presentationMode" ref="tableRank" class="auto-resize" :columns="columns" :data="dataRank" disabled-hover></Table>
    <Pagination v-show="!presentationMode"
                :total="total"
                :page-size.sync="limit"
                :current.sync="page"
                @on-change="getContestRankData"
                @on-page-size-change="getContestRankData(1)"
                show-sizer></Pagination>
    <Button v-if="presentationMode" class="exit-presentation" type="error" @click="togglePresentation">
      {{$t('m.Exit_Presentation')}}
    </Button>
  </Panel>
</template>
<script>
  import { mapActions } from 'vuex'

  import Pagination from '@oj/components/Pagination'
  import ContestRankMixin from './contestRankMixin'
  import utils from '@/utils/utils'
  import { mobileColumns, isMobile } from '@/utils/responsive'

  export default {
    name: 'acm-contest-rank',
    components: {
      Pagination
    },
    mixins: [ContestRankMixin],
    data () {
      return {
        total: 0,
        page: 1,
        contestID: '',
        columns: [
          {
            align: 'center',
            width: 60,
            render: (h, params) => {
              return h('span', {}, params.index + (this.page - 1) * this.limit + 1)
            }
          },
          {
            title: this.$i18n.t('m.User_User'),
            align: 'center',
            render: (h, params) => {
              return h('a', {
                style: {
                  display: 'inline-block',
                  'max-width': '150px'
                },
                on: {
                  click: () => {
                    this.$router.push(
                      {
                        name: 'user-home',
                        query: {username: params.row.user.username}
                      })
                  }
                }
              }, params.row.user.username)
            }
          },
          {
            title: this.$i18n.t('m.Total_Score'),
            align: 'center',
            render: (h, params) => {
              return h('a', {
                on: {
                  click: () => {
                    this.$router.push({
                      name: 'contest-submission-list',
                      query: {username: params.row.user.username}
                    })
                  }
                }
              }, params.row.total_score)
            }
          }
        ],
        dataRank: [],
        options: {
          title: {
            text: this.$i18n.t('m.Top_10_Teams'),
            left: 'center'
          },
          animationDurationUpdate: 600,
          animationEasingUpdate: 'cubicInOut',
          tooltip: {
            trigger: 'axis'
          },
          toolbox: {
            show: true,
            feature: {
              dataView: {
                show: true,
                readOnly: true,
                title: this.$i18n.t('m.toolbox_data_view'),
                lang: [
                  this.$i18n.t('m.toolbox_data_view'),
                  this.$i18n.t('m.toolbox_data_view_close'),
                  this.$i18n.t('m.toolbox_data_view_refresh')
                ]
              },
              magicType: {
                show: true,
                type: ['line', 'bar'],
                title: {
                  line: this.$i18n.t('m.toolbox_switch_line'),
                  bar: this.$i18n.t('m.toolbox_switch_bar')
                }
              },
              saveAsImage: {
                show: true,
                title: this.$i18n.t('m.save_as_image')
              }
            },
            right: '10%'
          },
          calculable: true,
          xAxis: [
            {
              type: 'category',
              data: ['root'],
              boundaryGap: true,
              axisLabel: {
                interval: 0,
                showMinLabel: true,
                showMaxLabel: true,
                align: 'center',
                formatter: (value, index) => {
                  return utils.breakLongWords(value, 14)
                }
              },
              axisTick: {
                alignWithLabel: true
              }
            }
          ],
          yAxis: [
            {
              type: 'value'
            }
          ],
          series: [
            {
              name: this.$i18n.t('m.Score'),
              type: 'bar',
              barMaxWidth: '80',
              data: [0],
              markPoint: {
                data: [
                  {type: 'max', name: 'max'}
                ]
              }
            }
          ]
        }
      }
    },
    created () {
      // Antes de dibujar la tabla: iView no recalcula si el ancho cambia después.
      mobileColumns(this.columns)
    },
    mounted () {
      this.contestID = this.$route.params.contestID
      this.getContestRankData(1)
      if (this.contestProblems.length === 0) {
        this.getContestProblems().then((res) => {
          this.addTableColumns(res.data.data)
        }, () => {})  // concurso sin empezar o sin acceso: el aviso ya se mostró
      } else {
        this.addTableColumns(this.contestProblems)
      }
    },
    methods: {
      ...mapActions(['getContestProblems']),
      applyToChart (rankData) {
        let [usernames, scores] = [[], []]
        rankData.forEach(ele => {
          usernames.push(ele.user.username)
          scores.push(ele.total_score)
        })
        if (this.$refs.chart) {
          this.$refs.chart.mergeOptions({
            xAxis: [{data: usernames}],
            series: [{data: scores}]
          })
        }
      },
      applyToTable (data) {
        // deepcopy
        let dataRank = JSON.parse(JSON.stringify(data))
        // 从submission_info中取出相应的problem_id 放入到父object中,这么做主要是为了适应iview table的data格式
        // 见https://www.iviewui.com/components/table
        dataRank.forEach((rank, i) => {
          let info = rank.submission_info
          Object.keys(info).forEach(problemID => {
            dataRank[i][problemID] = info[problemID]
          })
        })
        this.dataRank = dataRank
      },
      addTableColumns (problems) {
        problems.forEach(problem => {
          this.columns.push({
            align: 'center',
            key: problem.id,
            width: isMobile() ? 80 : null,
            renderHeader: (h, params) => {
              return h('Tooltip', {
                props: {
                  content: this.$i18n.t('m.Author') + ': ' + (problem.created_by ? problem.created_by.username : '-'),
                  placement: 'top',
                  transfer: true
                }
              }, [
                h('a', {
                  'class': {
                    'emphasis': true
                  },
                  on: {
                    click: () => {
                      this.$router.push({
                        name: 'contest-problem-details',
                        params: {
                          contestID: this.contestID,
                          problemID: problem._id
                        }
                      })
                    }
                  }
                }, [
                  h('div', {style: {fontWeight: 'bold'}}, problem._id),
                  h('div', {style: {fontSize: '12px', fontWeight: 'normal', lineHeight: '1.2', marginTop: '2px'}}, problem.title)
                ])
              ])
            },
            render: (h, params) => {
              return h('span', params.row[problem.id])
            }
          })
        })
      },
      downloadRankCSV () {
        utils.downloadFile(`contest_rank?download_csv=1&contest_id=${this.$route.params.contestID}&force_refrash=${this.forceUpdate ? '1' : '0'}`)
      }
    }
  }
</script>
<style scoped lang="less">
  .echarts {
    margin: 20px auto;
    height: 400px;
    width: 98%;
  }

  .echarts--presentation {
    height: 78vh;
  }

  .exit-presentation {
    position: fixed;
    top: 14px;
    right: 16px;
    z-index: 1000;
  }

  .rank-settings-icon {
    cursor: pointer;
  }

  .screen-full {
    margin-right: 8px;
  }

  #switches {
    p {
      margin-top: 5px;
      &:first-child {
        margin-top: 0;
      }
      span {
        margin-left: 8px;
      }
    }
  }
</style>
