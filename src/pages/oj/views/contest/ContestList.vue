<template>
  <Row type="flex">
    <Col :span="24">
    <Panel id="contest-card" shadow>
      <div slot="title" class="contest-panel-title">
        <Icon type="trophy"/>
        {{query.rule_type === '' ? $t('m.Contest_List_All') : $t('m.Contest_List_Rule', {rule: query.rule_type})}}
      </div>
      <div slot="extra">
        <ul class="filter">
          <li>
            <Dropdown placement="bottom-start" @on-click="onRuleChange">
              <span>
                {{query.rule_type === '' ? this.$i18n.t('m.Rule') : this.$i18n.t('m.' + query.rule_type)}}
                <Icon type="arrow-down-b"></Icon>
              </span>
              <Dropdown-menu slot="list">
                <Dropdown-item name="">{{$t('m.All')}}</Dropdown-item>
                <Dropdown-item name="OI">{{$t('m.OI')}}</Dropdown-item>
                <Dropdown-item name="ACM">{{$t('m.ACM')}}</Dropdown-item>
              </Dropdown-menu>
            </Dropdown>
          </li>
          <li>
            <Dropdown placement="bottom-start" @on-click="onStatusChange">
              <span>{{query.status === '' ? this.$i18n.t('m.Status') : this.$i18n.t('m.' + CONTEST_STATUS_REVERSE[query.status].name.replace(/ /g,"_"))}}
                <Icon type="arrow-down-b"></Icon>
              </span>
              <Dropdown-menu slot="list">
                <Dropdown-item name="">{{$t('m.All')}}</Dropdown-item>
                <Dropdown-item name="0">{{$t('m.Underway')}}</Dropdown-item>
                <Dropdown-item name="1">{{$t('m.Not_Started')}}</Dropdown-item>
                <Dropdown-item name="-1">{{$t('m.Ended')}}</Dropdown-item>
              </Dropdown-menu>
            </Dropdown>
          </li>
          <li>
            <Input id="keyword" @on-enter="changeRoute" @on-click="changeRoute" v-model="query.keyword"
                   icon="ios-search-strong" :placeholder="$t('m.Search_Word')"/>
          </li>
        </ul>
      </div>
      <empty-state v-if="contests.length == 0" icon="ios-trophy-outline" :message="$t('m.No_contest')"></empty-state>
      <ol id="contest-list" class="list-stagger">
        <li v-for="contest in contests" :key="contest.title" class="contest-card" @click="goContest(contest)">
          <Row type="flex" justify="space-between" align="middle">
            <img class="trophy" src="../../../../assets/Cup.png"/>
            <Col :span="18" class="contest-main">
            <p class="title">
              <span class="entry">{{contest.title}}</span>
              <template v-if="contest.contest_type != 'Public'">
                <Icon type="ios-locked-outline" size="20"></Icon>
              </template>
            </p>
            <ul class="detail">
              <li>
                <Icon type="calendar" color="#003B4A"></Icon>
                {{contest.start_time | localtime('YYYY-M-D HH:mm') }}
              </li>
              <li>
                <Icon type="android-time" color="#003B4A"></Icon>
                {{getDuration(contest.start_time, contest.end_time)}}
              </li>
              <li>
                <Button size="small" shape="circle" @click.stop="onRuleChange(contest.rule_type)">
                  {{contest.rule_type}}
                </Button>
              </li>
            </ul>
            </Col>
            <Col :span="4" class="contest-status-col" style="text-align: center">
            <Tag type="dot" :color="CONTEST_STATUS_REVERSE[contest.status].color" class="contest-status">{{$t('m.' + CONTEST_STATUS_REVERSE[contest.status].name.replace(/ /g, "_"))}}</Tag>
            </Col>
          </Row>
        </li>
      </ol>
    </Panel>
    <Pagination :total="total" :page-size.sync="limit" @on-change="changeRoute" :current.sync="page" :show-sizer="true" @on-page-size-change="changeRoute"></Pagination>
    </Col>
  </Row>

</template>

<script>
  import api from '@oj/api'
  import { mapGetters } from 'vuex'
  import utils from '@/utils/utils'
  import Pagination from '@/pages/oj/components/Pagination'
  import EmptyState from '@/components/EmptyState.vue'
  import time from '@/utils/time'
  import { CONTEST_STATUS_REVERSE, CONTEST_TYPE } from '@/utils/constants'

  const limit = 10

  export default {
    name: 'contest-list',
    components: {
      Pagination,
      EmptyState
    },
    data () {
      return {
        page: 1,
        query: {
          status: '',
          keyword: '',
          rule_type: ''
        },
        limit: limit,
        total: 0,
        rows: '',
        contests: [],
        CONTEST_STATUS_REVERSE: CONTEST_STATUS_REVERSE,
//      for password modal use
        cur_contest_id: ''
      }
    },
    beforeRouteEnter (to, from, next) {
      api.getContestList(0, limit).then((res) => {
        next((vm) => {
          vm.contests = res.data.data.results
          vm.total = res.data.data.total
        })
      }, (res) => {
        next()
      })
    },
    methods: {
      init () {
        let route = this.$route.query
        this.query.status = route.status || ''
        this.query.rule_type = route.rule_type || ''
        this.query.keyword = route.keyword || ''
        this.page = parseInt(route.page) || 1
        this.limit = parseInt(route.limit) || 10
        this.getContestList(this.page)
      },
      getContestList (page = 1) {
        let offset = (page - 1) * this.limit
        api.getContestList(offset, this.limit, this.query).then((res) => {
          this.contests = res.data.data.results
          this.total = res.data.data.total
        })
      },
      changeRoute () {
        let query = Object.assign({}, this.query)
        query.page = this.page
        query.limit = this.limit

        this.$router.push({
          name: 'contest-list',
          query: utils.filterEmptyValue(query)
        })
      },
      onRuleChange (rule) {
        this.query.rule_type = rule
        this.page = 1
        this.changeRoute()
      },
      onStatusChange (status) {
        this.query.status = status
        this.page = 1
        this.changeRoute()
      },
      goContest (contest) {
        this.cur_contest_id = contest.id
        if (contest.contest_type !== CONTEST_TYPE.PUBLIC && !this.isAuthenticated) {
          this.$error(this.$i18n.t('m.Please_login_first'))
          this.$store.dispatch('changeModalStatus', {visible: true})
        } else {
          this.$router.push({name: 'contest-details', params: {contestID: contest.id}})
        }
      },

      getDuration (startTime, endTime) {
        return time.duration(startTime, endTime)
      },

      /* Modificación 05/12/2026 */
      getStatusColor (status) {
        if (status === 0) return '#7B1E3A'   // En curso (guindo)
        if (status === 1) return '#6D6E71'   // Próximo (plomo)
        if (status === -1) return '#B0B0B0'  // Finalizado (gris claro)
      }
    },
    computed: {
      ...mapGetters(['isAuthenticated', 'user'])
    },
    watch: {
      '$route' (newVal, oldVal) {
        if (newVal !== oldVal) {
          this.init()
        }
      }
    }

  }
</script>
<style lang="less" scoped>
  @import (reference) '../../../../styles/theme-oj.less';
  .filter li {
    margin-right: 15px;
  }

  .filter .ivu-dropdown {
    color: var(--lj-primary);
    font-weight: bold;
  }

  .filter .ivu-input {
    border-radius: 8px;
  }

  .filter .ivu-btn-info {
    background: #7B1E3A;
    border-color: #7B1E3A;
  }
  #contest-card {
    #keyword {
      width: 80%;
      margin-right: 30px;
    }
    #no-contest {
      text-align: center;
      font-size: 16px;
      padding: 20px;
    }
    #contest-list {
      // Las tarjetas quedan dentro del panel en lugar de sobresalir por sus bordes.
      padding: 0 20px 4px;
      > li {
        padding: 20px;
        margin-bottom: 18px;
        list-style: none;
        border-left: 6px solid @oj-guindo;
        border-radius: 12px;
        background: var(--lj-surface);
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        transition: 0.3s;
        cursor: pointer;

        &:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 18px rgba(0,0,0,0.12);

          .contest-main .title .entry {
            color: var(--lj-primary);
            text-decoration: underline;
          }
        }

        .trophy {
          height: 40px;
          margin-left: 10px;
          margin-right: -20px;
        }
        .contest-main {
          .title {
            font-size: 18px;
            .entry {
              color: var(--lj-primary);
              font-weight: bold;
              transition: color 0.2s;
            }
          }
          li {
            display: inline-block;
            padding: 10px 0 0 10px;
            &:first-child {
              padding: 10px 0 0 0;
            }
          }
        }
      }
    }
  }

  .contest-panel-title {
    color: var(--lj-primary);
    font-weight: bold;
    font-size: 22px;
    letter-spacing: 0.5px;
  }

  // Móvil: sin trofeo, el contenido ocupa todo el ancho y el estado va en una sola línea.
  @media (max-width: 768px) {
    #contest-card #contest-list { padding: 0 4px 4px; }
    #contest-card #contest-list > li {
      padding: 14px;
      .trophy { display: none; }
      .ivu-row-flex { flex-wrap: wrap; }
      .contest-main { width: 100%; flex: 1 1 100%; }
      .contest-main .title { font-size: 16px; }
      .contest-status-col { width: auto; flex: none; margin-top: 10px; text-align: left !important; }
    }
    #contest-card #keyword { width: 100%; margin-right: 0; }
    .contest-status { white-space: nowrap; }
  }
</style>
