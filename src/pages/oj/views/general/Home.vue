<template>
<div class="home-container">
  <section class="v2-hero">
    <div class="v2-hero__copy">
      <span v-if="user.id" class="v2-hero__greeting">{{$t('m.V2_Greeting', {name: user.username})}}</span>
      <span class="v2-eyebrow">{{$t('m.V2_Hero_Eyebrow')}}</span>
      <h1>{{$t('m.V2_Hero_Title')}}</h1>
      <p>{{$t('m.V2_Hero_Description')}}</p>
      <div class="v2-actions">
        <router-link to="/problem" class="v2-primary-link">{{$t('m.V2_Explore')}} <Icon type="arrow-right-c"></Icon></router-link>
        <button v-if="user.id" class="v2-secondary-link" type="button" @click="goToPractice">{{$t('m.V2_Practice_Link')}}</button>
        <router-link v-else to="/about" class="v2-secondary-link">{{$t('m.V2_About')}}</router-link>
      </div>
    </div>
    <img src="@/assets/logo-v2.png" class="v2-hero__art" alt="" width="240" height="240"/>
  </section>
    <PersonalPractice v-if="user.id" :user-id="user.id"></PersonalPractice>

  <Row type="flex" justify="space-around">
    <Col :span="22">
    <panel shadow v-if="contests.length" class="contest">
      
      <!-- <div slot="title">
        <Button type="text"  class="contest-title" @click="goContest">{{contests[index].title}}</Button>
      </div> -->

      <div slot="title">
        <Icon type="trophy"/>
        <Button type="text"  class="contest-title" @click="goContest">{{contests[index].title}}</Button>
      </div>

      <Carousel v-model="index" trigger="hover" autoplay :autoplay-speed="6000" class="contest">
        <CarouselItem v-for="(contest, index) of contests" :key="index">
          <div class="contest-content">
            <div class="contest-content-tags">
              <Button type="info" shape="circle" size="small" icon="calendar">
                {{contest.start_time | localtime('YYYY-M-D HH:mm') }}
              </Button>
              <Button type="success" shape="circle" size="small" icon="android-time">
                {{getDuration(contest.start_time, contest.end_time)}}
              </Button>
              <Button type="warning" shape="circle" size="small" icon="trophy">
                {{contest.rule_type}}
              </Button>
            </div>
            <div class="contest-content-description">
              <blockquote v-html="contest.description"></blockquote>
            </div>
          </div>
        </CarouselItem>
      </Carousel>
    </panel>
    <Announcements class="announcement"></Announcements>
    </Col>
  </Row>
</div>
  
</template>

<script>
  import Announcements from './Announcements.vue'
  import api from '@oj/api'
  import time from '@/utils/time'
  import {mapGetters} from 'vuex'
  import PersonalPractice from '@oj/components/PersonalPractice.vue'
  import { CONTEST_STATUS } from '@/utils/constants'

  export default {
    name: 'home',
    components: {
      PersonalPractice,
      Announcements
    },
    data () {
      return {
        contests: [],
        index: 0
      }
    },
    computed: {...mapGetters(['user'])},
    mounted () {
      let params = {status: CONTEST_STATUS.NOT_START}
      api.getContestList(0, 5, params).then(res => {
        this.contests = res.data.data.results
      })
    },
    methods: {
      goToPractice () {
        const section = this.$el.querySelector('.personal-practice')
        if (section) section.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'})
      },
      getDuration (startTime, endTime) {
        return time.duration(startTime, endTime)
      },
      goContest () {
        this.$router.push({
          name: 'contest-details',
          params: {contestID: this.contests[this.index].id}
        })
      }
    }
  }
</script>

<style lang="less" scoped>
  @import (reference) '../../../../styles/theme-oj.less';

  .contest {
    &-title {
      color: @oj-guindo !important;
      font-style: normal;
      font-size: 22px;
      font-weight: bold;
    }
    &-content {
      padding: 0 70px 40px 70px;
      &-description {
        margin-top: 25px;
      }
    }
  }

  .welcome-section {
  text-align: center;
  background: linear-gradient(135deg, @oj-guindo, #6D6E71);
  color: white;
  padding: 35px;
  border-radius: 18px;
  margin-bottom: 30px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);

    h1 {
      margin-top: 10px;
      font-size: 34px;
      font-weight: bold;
    }

    p {
      margin-top: 8px;
      font-size: 18px;
      opacity: 0.95;
    }
  }

  .announcement {
    margin-top: 25px;
    border-left: 6px solid @oj-guindo;
    border-radius: 14px;
    background: white;
    padding: 10px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }

/*   .home-container {
  background: #f8f9fb;
  min-height: 100vh;
  padding: 20px;
} */

  // Título del concurso con el color del tema (en modo oscuro el guindo fijo no se leía) y
  // etiqueta de duración con un verde que da contraste suficiente al texto blanco.
  .contest-title, .contest-title /deep/ span { color: var(--lj-primary) !important; }
  .contest-content-tags .ivu-btn-success { background: #1d7048; border-color: #1d7048; color: #fff; }
</style>
